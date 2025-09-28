
'use client';

import { AlertTriangle, ArrowRight, BrainCircuit, Calendar, ChevronDown, CheckCircle, FileText, Flame, GitBranch, Sparkles, Target, Users, MousePointerClick, ShoppingCart, TrendingUp, Video } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Bar, BarChart as RechartsBarChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const chartData = [
  { hour: '08:00', score: 65 },
  { hour: '09:00', score: 68 },
  { hour: '10:00', score: 72 },
  { hour: '11:00', score: 78 },
  { hour: '12:00', score: 75 },
  { hour: '13:00', score: 81 },
  { hour: '14:00', score: 85 },
];

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
};

const hotLeadsData = [
    { name: 'Ana Silva', score: 94, lastActivity: 'Finalizou compra', time: 'agora' },
    { name: 'João Costa', score: 87, lastActivity: 'Abandonou carrinho', time: '2m' },
    { name: 'Carlos Lima', score: 82, lastActivity: 'Assistiu 95% VSL', time: '5m' },
];

const FunnelStep = ({ icon: Icon, title, value, loss, isLast = false, rate }) => (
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
    return (
        <div className="p-4 sm:p-8 space-y-8">
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Bem-vindo ao ConvertIQ</h1>
                    <p className="text-muted-foreground">Seu centro de comando para inteligência comportamental.</p>
                </div>
                <div className="flex items-center gap-2 mt-4 sm:mt-0">
                    <Button variant="outline">
                        <Calendar className="mr-2 h-4 w-4" />
                        Últimas 24 horas
                        <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </header>
            
            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    <Card className="border-primary/50 bg-primary/10">
                        <CardHeader>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                                <div>
                                     <CardTitle className="text-primary flex items-center gap-2"><AlertTriangle /> 3 Oportunidades Críticas Detectadas</CardTitle>
                                     <CardDescription className="text-primary/80">Ações recomendadas pela nossa IA para aumentar suas conversões agora.</CardDescription>
                                </div>
                                <Button asChild className="mt-2 sm:mt-0">
                                    <Link href="/dashboard/analytics">Ver Análise Completa</Link>
                                </Button>
                            </div>
                        </CardHeader>
                    </Card>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Visão Geral (24h)</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-4 text-center">
                                <div className="p-3 bg-muted/50 rounded-lg">
                                    <p className="text-xs text-muted-foreground">Visitantes</p>
                                    <p className="text-2xl font-bold">2.847</p>
                                </div>
                                 <div className="p-3 bg-muted/50 rounded-lg">
                                    <p className="text-xs text-muted-foreground">Conversões</p>
                                    <p className="text-2xl font-bold">97</p>
                                </div>
                                 <div className="p-3 bg-muted/50 rounded-lg">
                                    <p className="text-xs text-muted-foreground">Taxa Conv.</p>
                                    <p className="text-2xl font-bold">3.4%</p>
                                </div>
                                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                    <p className="text-xs">Hot Leads</p>
                                    <p className="text-2xl font-bold">127</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Teste A/B Mais Impactante</CardTitle>
                                <CardDescription>Cor do botão: Verde vs. Vermelho</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-around items-center text-center">
                                    <div>
                                        <p className="font-bold text-2xl text-green-400">3.4%</p>
                                        <p className="text-xs text-muted-foreground">Verde</p>
                                    </div>
                                    <div className="text-muted-foreground font-bold text-lg">vs</div>
                                     <div>
                                        <p className="font-bold text-2xl">1.8%</p>
                                        <p className="text-xs text-muted-foreground">Vermelho</p>
                                    </div>
                                </div>
                                <div className="text-center p-2 bg-primary/10 rounded-lg">
                                    <p className="text-xs text-primary">Impacto do Vencedor: <span className="font-bold">+89% Conversões</span></p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold font-headline mb-4 flex items-center gap-2"><Sparkles className="text-primary"/> Sugestões da IA</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                             <Card className="border-border/20 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <CardTitle className="text-md font-semibold">Abandono no campo "telefone"</CardTitle>
                                    <CardDescription className="text-xs">89% dos abandonos no checkout mobile ocorrem neste campo. Considere torná-lo opcional.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button variant="link" asChild className="p-0 h-auto text-xs">
                                        <Link href="/dashboard/heatmaps">Ver Heatmap <ArrowRight className="ml-1 h-3 w-3" /></Link>
                                    </Button>
                                </CardContent>
                            </Card>
                            <Card className="border-border/20 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <CardTitle className="text-md font-semibold">VSL pouco efetiva no Facebook</CardTitle>
                                    <CardDescription className="text-xs">Visitantes do Facebook abandonam 2.3x mais no minuto 2:15. Crie uma VSL mais curta para esta fonte de tráfego.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                     <Button variant="link" asChild className="p-0 h-auto text-xs">
                                        <Link href="/dashboard/sessions">Ver Sessões <ArrowRight className="ml-1 h-3 w-3" /></Link>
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
                            <FunnelStep icon={Users} title="Visitantes" value={2847} rate="100%" loss="-26%" />
                            <FunnelStep icon={MousePointerClick} title="Engajaram" value={2108} rate="74%" loss="-61%" />
                            <FunnelStep icon={ShoppingCart} title="Iniciaram Checkout" value={822} rate="29%" loss="-88%" />
                            <FunnelStep icon={CheckCircle} title="Finalizaram Compra" value={97} rate="3.4%" isLast />
                        </CardContent>
                    </Card>

                    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                         <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Flame className="text-primary" /> Leads Mais Quentes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {hotLeadsData.map(lead => (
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


    