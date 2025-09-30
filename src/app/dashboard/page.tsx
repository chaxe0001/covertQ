
'use client';

import { AlertTriangle, ArrowRight, BrainCircuit, Calendar, ChevronDown, CheckCircle, FileText, Flame, GitBranch, Sparkles, Target, Users, MousePointerClick, ShoppingCart, TrendingUp, Video } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Bar, BarChart as RechartsBarChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase-client';
import { sub, format, startOfHour } from 'date-fns';


const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
};


const FunnelStep = ({ icon: Icon, title, value, loss, isLast = false, rate }: { icon: React.ElementType, title: string, value: number, isLast?: boolean, rate: string, loss?: string }) => (
    <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-muted rounded-full">
                <Icon className="h-5 w-5 text-primary"/>
            </div>
            <div>
                <p className="font-bold">{value.toLocaleString('pt-BR')}</p>
                <p className="text-xs text-muted-foreground">{title}</p>
            </div>
        </div>
        <div className="text-right">
             <p className="font-bold text-sm">{rate}</p>
             {!isLast && <p className="text-xs text-red-400">{loss}</p>}
        </div>
    </div>
);

const getDateFilter = (range: string) => {
    const now = new Date();
    switch (range) {
        case 'Últimas 24 horas':
            return sub(now, { days: 1 });
        case 'Últimos 7 dias':
            return sub(now, { days: 7 });
        case 'Últimos 30 dias':
            return sub(now, { days: 30 });
        case 'Este mês':
            return new Date(now.getFullYear(), now.getMonth(), 1);
        case 'Mês passado':
            const lastMonth = sub(now, { months: 1 });
            return new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1);
        default:
            return sub(now, { days: 1 });
    }
}


export default function DashboardPage() {
    const [timeRange, setTimeRange] = useState('Últimas 24 horas');
    const [metrics, setMetrics] = useState({
        visitors: 0,
        conversions: 0,
        conversionRate: 0,
        hotLeads: 0,
    });
    const [chartData, setChartData] = useState<any[]>([]);
    const [hotLeadsData, setHotLeadsData] = useState<any[]>([]);
    const [funnelData, setFunnelData] = useState({
        visitors: 0,
        engaged: 0,
        checkout: 0,
        purchased: 0,
    });

    useEffect(() => {
        const fetchData = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const fromDate = getDateFilter(timeRange).toISOString();
            
            // Fetch sessions
            const { data: sessions, error: sessionError } = await supabase
                .from('sessions')
                .select('session_id, visitor_score, utm_source, visitor_name, created_at')
                .eq('api_key', user.id)
                .gte('created_at', fromDate);

            if (sessionError) console.error("Error fetching sessions:", sessionError);

            // Fetch events
            const { data: events, error: eventsError } = await supabase
                .from('events')
                .select('session_id, event_type, created_at, page_url')
                .eq('api_key', user.id)
                .gte('created_at', fromDate);
            
            if (eventsError) console.error("Error fetching events:", eventsError);


            if (sessions && events) {
                const uniqueVisitors = new Set(sessions.map(s => s.session_id)).size;
                const conversions = events.filter(e => e.event_type === 'form_submit').length;
                const hotLeads = sessions.filter(s => s.visitor_score >= 85).length;
                
                setMetrics({
                    visitors: uniqueVisitors,
                    conversions: conversions,
                    conversionRate: uniqueVisitors > 0 ? (conversions / uniqueVisitors) * 100 : 0,
                    hotLeads: hotLeads,
                });
                
                // Process chart data
                const hourlyScores: { [key: string]: { total: number, count: number } } = {};
                sessions.forEach(s => {
                    const hour = format(startOfHour(new Date(s.created_at)), 'HH:00');
                    if (!hourlyScores[hour]) hourlyScores[hour] = { total: 0, count: 0 };
                    hourlyScores[hour].total += s.visitor_score;
                    hourlyScores[hour].count++;
                });

                const formattedChartData = Object.entries(hourlyScores).map(([hour, data]) => ({
                    hour,
                    score: Math.round(data.total / data.count)
                })).sort((a, b) => a.hour.localeCompare(b.hour));
                setChartData(formattedChartData);
                
                // Process hot leads data
                const sortedHotLeads = sessions
                    .filter(s => s.visitor_score >= 85)
                    .sort((a, b) => b.visitor_score - a.visitor_score)
                    .slice(0, 5)
                    .map(lead => ({
                        name: lead.visitor_name || `Visitante Anônimo`,
                        lastActivity: lead.utm_source ? `Origem: ${lead.utm_source}` : 'Origem desconhecida',
                        score: lead.visitor_score,
                        time: format(new Date(lead.created_at), 'p'),
                    }));
                setHotLeadsData(sortedHotLeads);
                
                // Funnel Data
                const engagedSessions = new Set(events.filter(e => e.event_type === 'click' || e.event_type === 'scroll').map(e => e.session_id));
                const checkoutSessions = new Set(events.filter(e => e.page_url?.includes('checkout')).map(e => e.session_id));
                const purchasedSessions = new Set(events.filter(e => e.event_type === 'form_submit').map(e => e.session_id));
                setFunnelData({
                    visitors: uniqueVisitors,
                    engaged: engagedSessions.size,
                    checkout: checkoutSessions.size,
                    purchased: purchasedSessions.size,
                });
            }
        };

        fetchData();
        const intervalId = setInterval(fetchData, 5000); // Poll every 5 seconds

        return () => clearInterval(intervalId); // Cleanup on component unmount
        
    }, [timeRange]);

    const getFunnelRates = () => {
        const { visitors, engaged, checkout, purchased } = funnelData;
        const engagedRate = visitors > 0 ? (engaged / visitors) * 100 : 0;
        const checkoutRate = engaged > 0 ? (checkout / engaged) * 100 : 0;
        const purchaseRate = checkout > 0 ? (purchased / checkout) * 100 : 0;

        return {
            visitorsToEngaged: `${engagedRate.toFixed(1)}%`,
            engagedToCheckout: `${checkoutRate.toFixed(1)}%`,
            checkoutToPurchase: `${purchaseRate.toFixed(1)}%`,
            totalConversion: visitors > 0 ? `${((purchased / visitors) * 100).toFixed(1)}%` : '0.0%',
        };
    };
    const funnelRates = getFunnelRates();


    return (
        <div className="p-4 sm:p-8 space-y-8">
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Bem-vindo ao ConvertIQ</h1>
                    <p className="text-muted-foreground">Seu centro de comando para inteligência comportamental.</p>
                </div>
                <div className="flex items-center gap-2 mt-4 sm:mt-0">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <Calendar className="mr-2 h-4 w-4" />
                                {timeRange}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem onSelect={() => setTimeRange('Últimas 24 horas')}>Últimas 24 horas</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setTimeRange('Últimos 7 dias')}>Últimos 7 dias</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setTimeRange('Últimos 30 dias')}>Últimos 30 dias</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setTimeRange('Este mês')}>Este mês</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setTimeRange('Mês passado')}>Mês passado</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>
            
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Visitantes</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.visitors.toLocaleString('pt-BR')}</div>
                        <p className="text-xs text-muted-foreground">+0.0% desde ontem</p>
                    </CardContent>
                </Card>
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Conversões</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.conversions.toLocaleString('pt-BR')}</div>
                        <p className="text-xs text-muted-foreground">+0.0% desde ontem</p>
                    </CardContent>
                </Card>
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.conversionRate.toFixed(1)}%</div>
                        <p className="text-xs text-muted-foreground">+0.0% desde ontem</p>
                    </CardContent>
                </Card>
                <Card className="border-primary/50 bg-primary/10 text-primary">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-primary">Leads Quentes ({timeRange})</CardTitle>
                        <Flame className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metrics.hotLeads.toLocaleString('pt-BR')}</div>
                        <p className="text-xs text-primary/80">Prontos para comprar</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                     <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Score Médio por Hora</CardTitle>
                            <CardDescription>Visualização da qualidade dos leads ao longo do dia.</CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                             <ChartContainer config={chartConfig} className="h-full w-full aspect-video min-h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RechartsLineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                                        <XAxis dataKey="hour" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                        <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} domain={[60, 90]}/>
                                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" hideLabel />} />
                                        <Line dataKey="score" type="natural" stroke="hsl(var(--primary))" strokeWidth={2} dot={true} />
                                    </RechartsLineChart>
                                </ResponsiveContainer>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-1 space-y-8">
                     <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Funil de Conversão ({timeRange})</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FunnelStep icon={Users} title="Visitantes" value={funnelData.visitors} rate="100%" loss={`-${(100 - parseFloat(funnelRates.visitorsToEngaged)).toFixed(1)}%`} />
                            <FunnelStep icon={MousePointerClick} title="Engajaram" value={funnelData.engaged} rate={funnelRates.visitorsToEngaged} loss={`-${(100 - parseFloat(funnelRates.engagedToCheckout)).toFixed(1)}%`} />
                            <FunnelStep icon={ShoppingCart} title="Iniciaram Checkout" value={funnelData.checkout} rate={funnelRates.engagedToCheckout} loss={`-${(100 - parseFloat(funnelRates.checkoutToPurchase)).toFixed(1)}%`} />
                            <FunnelStep icon={CheckCircle} title="Finalizaram Compra" value={funnelData.purchased} rate={funnelRates.checkoutToPurchase} isLast />
                        </CardContent>
                    </Card>

                    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                         <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Flame className="text-primary" /> Leads Mais Quentes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {hotLeadsData.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">Nenhum lead quente no período.</p>
                            ) : hotLeadsData.map((lead, index) => (
                                <div key={index} className="flex items-center justify-between text-sm">
                                    <div>
                                        <p className="font-semibold">{lead.name}</p>
                                        <p className="text-xs text-muted-foreground">{lead.lastActivity}</p>
                                    </div>
                                    <div className="text-right">
                                        <Badge className="bg-primary/20 text-primary border-primary/30 mb-1">{lead.score}% Score</Badge>
                                        <p className="text-xs text-muted-foreground">{lead.time}</p>
                                    </div>
                                </div>
                            ))}
                             <Button variant="outline" size="sm" className="w-full mt-2" asChild>
                                <Link href="/dashboard/sessions">Ver todas as sessões</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

    