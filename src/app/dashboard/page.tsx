
'use client';

import { AlertTriangle, ArrowRight, BrainCircuit, Calendar, ChevronDown, FileText, Flame, GitBranch, Sparkles, Target, UsersRound } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Bar, BarChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';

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

const sourceData = [
    { name: 'Facebook', conversão: 1.8, fill: 'var(--color-facebook)' },
    { name: 'Google', conversão: 3.2, fill: 'var(--color-google)' },
    { name: 'Instagram', conversão: 1.2, fill: 'var(--color-instagram)' },
    { name: 'Direto', conversão: 4.1, fill: 'var(--color-direct)' },
]

const sourceChartConfig = {
    conversão: { label: 'Conversão (%)' },
    facebook: { label: 'Facebook', color: '#3b5998' },
    google: { label: 'Google', color: '#4285F4' },
    instagram: { label: 'Instagram', color: '#E1306C' },
    direct: { label: 'Direto', color: '#A0A0A0' },
}

const QuickAccessCard = ({ title, value, icon: Icon, href }) => (
    <Link href={href} className="block hover:-translate-y-1 transition-transform">
        <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <Icon className="h-8 w-8 text-primary" />
                    <span className="text-3xl font-bold">{value}</span>
                </div>
            </CardHeader>
            <CardContent>
                <p className="font-semibold">{title}</p>
            </CardContent>
        </Card>
    </Link>
);


const SuggestionCard = ({ title, description, href }) => (
    <Card className="border-border/20 bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-colors">
        <CardHeader>
            <CardTitle className="text-md font-semibold">{title}</CardTitle>
            <CardDescription className="text-xs">{description}</CardDescription>
        </CardHeader>
        <CardContent>
            <Button variant="link" asChild className="p-0 h-auto">
                <Link href={href}>Ver detalhes <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </CardContent>
    </Card>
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
            
            <Card className="border-primary/50 bg-primary/10">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                             <CardTitle className="text-primary flex items-center gap-2"><AlertTriangle /> 3 Oportunidades Críticas Detectadas</CardTitle>
                             <CardDescription className="text-primary/80">Ações recomendadas pela nossa IA para aumentar suas conversões agora.</CardDescription>
                        </div>
                        <Button asChild>
                            <Link href="/dashboard/analytics">Ver Análise Completa</Link>
                        </Button>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                 <Card className="border-border/20 bg-card/30 backdrop-blur-sm md:col-span-1 lg:col-span-1">
                    <CardHeader className="pb-2">
                        <CardDescription>Visitantes Hoje</CardDescription>
                        <CardTitle className="text-4xl">2.847</CardTitle>
                    </CardHeader>
                </Card>
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm md:col-span-1 lg:col-span-1">
                    <CardHeader className="pb-2">
                        <CardDescription>Hot Leads Identificados</CardDescription>
                        <CardTitle className="text-4xl text-primary flex items-center gap-2">
                            <Flame /> 127
                        </CardTitle>
                    </CardHeader>
                </Card>
                <QuickAccessCard title="Heatmaps Ativos" value="23" icon={Flame} href="/dashboard/heatmaps" />
                <QuickAccessCard title="Testes A/B Rodando" value="5" icon={GitBranch} href="/dashboard/ab-tests" />
            </div>

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                <Card className="lg:col-span-2 border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Score Médio por Hora</CardTitle>
                        <CardDescription>Visualização da qualidade dos leads ao longo do dia.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ChartContainer config={chartConfig} className="h-full w-full aspect-video">
                            <ResponsiveContainer width="100%" height={250}>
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
                <Card className="lg:col-span-1 border-border/20 bg-card/30 backdrop-blur-sm">
                     <CardHeader>
                        <CardTitle>Conversão por Fonte</CardTitle>
                        <CardDescription>Qual origem traz os melhores resultados?</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-0">
                         <ChartContainer config={sourceChartConfig} className="h-full w-full aspect-[4/3]">
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={sourceData} layout="vertical" margin={{ left: 10, right: 20 }}>
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}/>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border) / 0.5)"/>
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" hideLabel />} />
                                    <Bar dataKey="conversão" radius={5} barSize={20}>
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                         </ChartContainer>
                    </CardContent>
                </Card>
            </div>
            
            <div>
                 <header className="flex items-center justify-between pb-4">
                    <div>
                        <h2 className="text-2xl font-bold font-headline flex items-center gap-2"><Sparkles className="text-primary"/> Sugestões da IA</h2>
                        <p className="text-muted-foreground">Ações rápidas para otimizar suas conversões.</p>
                    </div>
                </header>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-2">
                    <SuggestionCard 
                        title='Abandono no campo "telefone"' 
                        description="89% dos abandonos no checkout ocorrem neste campo. Considere torná-lo opcional."
                        href="/dashboard/sessions"
                    />
                    <SuggestionCard 
                        title="VSL pouco efetiva para tráfego do Facebook" 
                        description="Visitantes do Facebook abandonam 2.3x mais no minuto 2:15. Crie uma versão mais curta."
                        href="/dashboard/heatmaps"
                    />
                     <SuggestionCard 
                        title="Otimizar Cor do Botão" 
                        description='O teste A/B "Cor do Botão" indica que o verde converte 89% a mais que o vermelho.'
                        href="/dashboard/ab-tests"
                    />
                </div>
            </div>

        </div>
    );
}

    