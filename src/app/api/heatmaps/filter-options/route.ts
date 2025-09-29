
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerSupabaseClient } from '@/lib/supabase-client';

export async function GET(req: Request) {
  const cookieStore = cookies();
  const supabase = createServerSupabaseClient(cookieStore);
  
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ success: false, error: 'Não autorizado.' }, { status: 401 });
    }

    // Busca páginas únicas trackadas
    const { data: pages, error: pagesError } = await supabase
      .from('events')
      .select('page_url')
      .eq('user_id', user.id);
    
    if (pagesError) throw pagesError;

    const uniquePages = [...new Set(pages?.map(p => p.page_url) || [])];

    // Busca fontes UTM únicas
    const { data: sessions, error: sessionsError } = await supabase
      .from('sessions')
      .select('utm_source')
      .eq('user_id', user.id)
      .not('utm_source', 'is', null);

    if (sessionsError) throw sessionsError;

    const uniqueSources = [...new Set(sessions?.map(s => s.utm_source) || [])];

    return NextResponse.json({
      pages: uniquePages,
      sources: uniqueSources
    });

  } catch (error: any) {
    console.error('Erro ao buscar opções de filtro:', error);
    return NextResponse.json({ error: 'Erro ao buscar opções', details: error.message }, { status: 500 });
  }
}
