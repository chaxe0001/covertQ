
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
import { useState } from 'react';

// Dados estáticos removidos para simular um ambiente real
const chartData: any[] = [];
const hotLeadsData: any[] = [];

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
};


const FunnelStep = ({ icon: Icon, title, value, loss, isLast = false, rate }: { icon: React.ElementType, title: string, value: number, loss: string, isLast?: boolean, rate: string }) => (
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


export default function DashboardPage() {
    const [timeRange, setTimeRange] = useState('Últimas 24 horas');
    // Estas métricas viriam de uma API (ex: useSWR ou React Query)
    const metrics = {
        visitors: 0,
        conversions: 0,
        conversionRate: 0,
        hotLeads: 0,
    };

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
                        <CardTitle className="text-sm font-medium text-primary">Leads Quentes (24h)</CardTitle>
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
                     <div>
                        <h2 className="text-xl font-bold font-headline mb-4 flex items-center gap-2"><Sparkles className="text-primary"/> Sugestões da IA</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                             <Card className="border-border/20 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <CardTitle className="text-md font-semibold flex items-center gap-2"><AlertTriangle className="text-yellow-400" /> Abandono no checkout mobile</CardTitle>
                                    <CardDescription className="text-xs">89% dos abandonos no checkout mobile ocorrem no campo "telefone". Considere torná-lo opcional.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button variant="link" asChild className="p-0 h-auto text-xs">
                                        <Link href="/dashboard/heatmaps">Ver Heatmap <ArrowRight className="ml-1 h-3 w-3" /></Link>
                                    </Button>
                                </CardContent>
                            </Card>
                            <Card className="border-border/20 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <CardTitle className="text-md font-semibold flex items-center gap-2"><GitBranch className="text-green-400" /> Teste A/B vencedor</CardTitle>
                                    <CardDescription className="text-xs">O teste "Cor do Botão" mostra que verde converte 89% a mais. Implemente a variante vencedora para todos os visitantes.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                     <Button variant="link" asChild className="p-0 h-auto text-xs">
                                        <Link href="/dashboard/ab-tests">Ver Testes A/B <ArrowRight className="ml-1 h-3 w-3" /></Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-8">
                     <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Funil de Conversão (24h)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FunnelStep icon={Users} title="Visitantes" value={0} rate="100%" loss="-0%" />
                            <FunnelStep icon={MousePointerClick} title="Engajaram" value={0} rate="0%" loss="-0%" />
                            <FunnelStep icon={ShoppingCart} title="Iniciaram Checkout" value={0} rate="0%" loss="-0%" />
                            <FunnelStep icon={CheckCircle} title="Finalizaram Compra" value={0} rate="0%" isLast />
                        </CardContent>
                    </Card>

                    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                         <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Flame className="text-primary" /> Leads Mais Quentes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {hotLeadsData.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">Nenhum lead quente nas últimas 24 horas.</p>
                            ) : hotLeadsData.map(lead => (
                                <div key={lead.name} className="flex items-center justify-between text-sm">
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

    