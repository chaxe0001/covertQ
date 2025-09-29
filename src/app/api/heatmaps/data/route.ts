
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerSupabaseClient } from '@/lib/supabase-client';

// Helpers
function getDateFilter(range: string): string | null {
  const now = new Date();
  
  switch (range) {
    case 'today':
      return new Date(now.setHours(0, 0, 0, 0)).toISOString();
    case 'yesterday':
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      return new Date(yesterday.setHours(0, 0, 0, 0)).toISOString();
    case 'last_7_days':
      const week = new Date(now);
      week.setDate(week.getDate() - 7);
      return week.toISOString();
    case 'last_30_days':
      const month = new Date(now);
      month.setDate(month.getDate() - 30);
      return month.toISOString();
    case 'last_90_days':
      const quarter = new Date(now);
      quarter.setDate(quarter.getDate() - 90);
      return quarter.toISOString();
    default:
      return null;
  }
}

function getScoreFilter(range: string): { min: number; max: number } | null {
  switch (range) {
    case 'hot':
      return { min: 80, max: 100 };
    case 'warm':
      return { min: 50, max: 79 };
    case 'cold':
      return { min: 0, max: 49 };
    default:
      return null;
  }
}

function aggregateClicksToGrid(events: any[]) {
  const gridSize = 20; // pixels
  const grid: Map<string, any> = new Map();

  events.forEach(event => {
    if (event.x_coordinate === null || event.y_coordinate === null) return;
    const gridX = Math.floor(event.x_coordinate / gridSize) * gridSize;
    const gridY = Math.floor(event.y_coordinate / gridSize) * gridSize;
    const key = `${gridX},${gridY}`;

    if (!grid.has(key)) {
      grid.set(key, {
        x: gridX + (gridSize / 2),
        y: gridY + (gridSize / 2),
        count: 0,
        elements: new Set()
      });
    }

    const point = grid.get(key);
    point.count++;
    if (event.element_selector) {
      point.elements.add(event.element_selector);
    }
  });

  if (grid.size === 0) return [];

  // Normaliza intensidades
  const maxCount = Math.max(...Array.from(grid.values()).map(p => p.count));
  
  return Array.from(grid.values()).map(point => ({
    x: point.x,
    y: point.y,
    count: point.count,
    intensity: maxCount > 0 ? (point.count / maxCount) * 100 : 0,
    elements: Array.from(point.elements)
  }));
}

function getTopElements(events: any[]) {
  const elementCounts = new Map<string, number>();
  
  events.forEach(event => {
    if (event.element_selector) {
      elementCounts.set(
        event.element_selector,
        (elementCounts.get(event.element_selector) || 0) + 1
      );
    }
  });

  return Array.from(elementCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([selector, count]) => ({ selector, count }));
}

export async function GET(req: Request) {
  const cookieStore = cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ success: false, error: 'Não autorizado.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page_url = searchParams.get('page_url');
    const utm_source = searchParams.get('utm_source');
    const device_type = searchParams.get('device_type');
    const date_range = searchParams.get('date_range');
    const score_range = searchParams.get('score_range');
    
    // Query base para eventos de clique
    let query = supabase
      .from('events')
      .select('*, sessions(*)')
      .eq('user_id', user.id)
      .eq('event_type', 'click')
      .not('x_coordinate', 'is', null)
      .not('y_coordinate', 'is', null);

    // Aplica filtros
    if (page_url) {
      query = query.eq('page_url', page_url);
    }

    // Filtro de data
    const dateFilter = getDateFilter(date_range as string);
    if (dateFilter) {
      query = query.gte('created_at', dateFilter);
    }

    if (utm_source) {
      query = query.eq('sessions.utm_source', utm_source);
    }
    if (device_type) {
      query = query.eq('sessions.device_type', device_type);
    }

    if (score_range) {
      const scoreFilter = getScoreFilter(score_range as string);
      if (scoreFilter) {
        query = query.gte('sessions.visitor_score', scoreFilter.min);
        query = query.lte('sessions.visitor_score', scoreFilter.max);
      }
    }

    // Busca eventos
    const { data: events, error: eventsError } = await query;
    if (eventsError) throw eventsError;

    // Busca screenshot da página
    const { data: screenshot } = await supabase
      .from('page_screenshots')
      .select('screenshot_url')
      .eq('user_id', user.id)
      .eq('page_url', page_url)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    // Agrega cliques por coordenadas (grid de 20x20 pixels)
    const heatmapGrid = aggregateClicksToGrid(events);

    // Estatísticas
    const validSessionIds = new Set(events.map(e => e.session_id));
    const sessionsForStats = events.map(e => e.sessions).filter(s => s);
    const avg_score = sessionsForStats.length > 0
        ? sessionsForStats.reduce((sum, s) => sum + (s.visitor_score || 0), 0) / sessionsForStats.length
        : 0;

    const stats = {
      total_clicks: events.length,
      unique_visitors: validSessionIds.size,
      avg_score: Math.round(avg_score),
      top_elements: getTopElements(events)
    };

    return NextResponse.json({
      heatmap_data: heatmapGrid,
      screenshot_url: screenshot?.screenshot_url || `https://picsum.photos/seed/${page_url}/1280/2000`,
      stats,
      filters_applied: {
        page_url,
        utm_source,
        device_type,
        date_range,
        score_range
      }
    });

  } catch (error: any) {
    console.error('Erro ao buscar heatmap:', error);
    return NextResponse.json({ error: 'Erro interno do servidor', details: error.message }, { status: 500 });
  }
}
