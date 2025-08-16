
'use client';

import { FileText, Settings, Users, PlusCircle, Code, MoreVertical, Calendar, ChevronDown, Download, FileDown, AreaChart, BarChart, LineChart, TrendingUp, UsersRound, MousePointerSquare, Target, Activity, FilePieChart, FileDigit, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useIsMobile } from '@/hooks/use-mobile';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';


const chartData = [
  { date: '01/07', leads: 12 },
  { date: '02/07', leads: 15 },
  { date: '03/07', leads: 22 },
  { date: '04/07', leads: 18 },
  { date: '05/07', leads: 25 },
  { date: '06/07', leads: 21 },
  { date: '07/07', leads: 30 },
];

const chartConfig = {
  leads: {
    label: 'Leads',
    color: 'hsl(var(--primary))',
  },
};

const MetricCard = ({ title, value, change, icon: Icon }) => (
    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{change}</p>
        </CardContent>
    </Card>
);


export default function DashboardPage() {
    const isMobile = useIsMobile();
    const forms = [
        { name: 'Formulário Principal', status: 'Ativo', captures: 324, createdAt: '26/07/2025' },
        { name: 'LP Download Checklist', status: 'Inativo', captures: 212, createdAt: '21/07/2025' },
        { name: 'Quiz Funil 01', status: 'Ativo', captures: 99, createdAt: '18/07/2025' },
    ];
    
    const topPages = [
        { page: '/ebook-planejamento', leads: 183 },
        { page: '/blog/como-criar-form', leads: 95 },
        { page: '/landing/whatsapp', leads: 73 },
    ];

    if (isMobile) {
        return (
             <div className="p-4 sm:p-8">
                <header className="flex items-center justify-between pb-4 border-b border-border/20">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">Visão Geral</h1>
                        <p className="text-sm text-muted-foreground">Relatório e formulários.</p>
                    </div>
                     <Button asChild size="sm">
                        <Link href="/dashboard/formulario">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Novo
                        </Link>
                    </Button>
                </header>
                <div className="mt-6 space-y-4">
                    <MetricCard title="Total de Leads" value="1.289" change="+12.2% último mês" icon={UsersRound} />
                    <MetricCard title="Leads (Mês)" value="432" change="+20.1% semana passada" icon={CalendarDays} />
                    
                    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Leads por Dia</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-0">
                            <ChartContainer config={chartConfig} className="h-full w-full aspect-video">
                                <ResponsiveContainer width="100%" height={200}>
                                    <RechartsLineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                                        <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                        <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                                        <Line type="monotone" dataKey="leads" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                                    </RechartsLineChart>
                                </ResponsiveContainer>
                            </ChartContainer>
                        </CardContent>
                    </Card>

                    {forms.map(form => (
                        <Card key={form.name} className="border-border/20 bg-card/30 backdrop-blur-sm">
                            <CardContent className="p-4 flex flex-col gap-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold">{form.name}</p>
                                        <Badge variant={form.status === 'Ativo' ? 'default' : 'secondary'} className={`mt-1 text-xs ${form.status === 'Ativo' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}`}>
                                            {form.status}
                                        </Badge>
                                    </div>
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild><Link href="/dashboard/leads">Ver Leads</Link></DropdownMenuItem>
                                            <DropdownMenuItem asChild><Link href="/dashboard/editor">Editar</Link></DropdownMenuItem>
                                            <DropdownMenuItem asChild><Link href="/dashboard/embed">Script</Link></DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                                <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>Capturas: <span className="font-medium text-foreground">{form.captures}</span></span>
                                    <span>Criado em: <span className="font-medium text-foreground">{form.createdAt}</span></span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="p-8 space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Visão Geral</h1>
                    <p className="text-muted-foreground">Relatório de desempenho e gerenciamento dos formulários.</p>
                </div>
                 <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Calendar className="mr-2 h-4 w-4" />
                        Últimos 7 dias
                        <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline">
                        <FileDown className="mr-2 h-4 w-4" />
                        Exportar CSV
                    </Button>
                     <Button variant="outline">
                        <FilePieChart className="mr-2 h-4 w-4" />
                        Gerar PDF
                    </Button>
                </div>
            </header>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <MetricCard title="Total de Leads" value="1.289" icon={UsersRound} />
                <MetricCard title="Leads (Mês)" value="432" icon={CalendarDays} />
                <MetricCard title="Formulários Ativos" value="6" icon={FileText} />
                <MetricCard title="Taxa de Envio" value="38%" icon={Target} />
                <MetricCard title="Média Diária" value="17" icon={Activity} />
            </div>

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                <Card className="lg:col-span-2 border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Tendência de Leads</CardTitle>
                        <CardDescription>Visualização da captura de leads no período selecionado.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ChartContainer config={chartConfig} className="h-full w-full aspect-video">
                            <ResponsiveContainer width="100%" height={300}>
                                <RechartsLineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                                    <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" hideLabel />} />
                                    <Line dataKey="leads" type="natural" stroke="hsl(var(--primary))" strokeWidth={2} dot={true} />
                                </RechartsLineChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
                 <div className="space-y-8">
                    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Top Origens</CardTitle>
                            <CardDescription>Páginas que mais geraram leads.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Página</TableHead>
                                        <TableHead className="text-right">Leads</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {topPages.map(page => (
                                        <TableRow key={page.page}>
                                            <TableCell className="font-medium truncate max-w-40">{page.page}</TableCell>
                                            <TableCell className="text-right">{page.leads}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div>
                <header className="flex items-center justify-between pb-4">
                    <div>
                        <h2 className="text-2xl font-bold font-headline">Meus Formulários</h2>
                        <p className="text-muted-foreground">Gerencie e visualize todos os seus formulários.</p>
                    </div>
                     {!isMobile && (
                        <Button asChild>
                            <Link href="/dashboard/formulario">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Novo Formulário
                            </Link>
                        </Button>
                     )}
                </header>

                <div className="mt-2">
                    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome do Formulário</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Capturas (no período)</TableHead>
                                        <TableHead>Criado em</TableHead>
                                        <TableHead className="text-right">Ações</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {forms.map((form) => (
                                        <TableRow key={form.name}>
                                            <TableCell className="font-medium">{form.name}</TableCell>
                                            <TableCell>
                                                <Badge variant={form.status === 'Ativo' ? 'default' : 'secondary'} className={form.status === 'Ativo' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                                                    {form.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{form.captures}</TableCell>
                                            <TableCell>{form.createdAt}</TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button variant="outline" size="sm" asChild>
                                                    <Link href="/dashboard/leads">Ver Leads</Link>
                                                </Button>
                                                {!isMobile && (
                                                    <>
                                                        <Button variant="outline" size="sm" asChild>
                                                            <Link href="/dashboard/editor">Editar</Link>
                                                        </Button>
                                                        <Button variant="outline" size="sm" asChild>
                                                            <Link href="/dashboard/embed">
                                                                <Code className="mr-2 h-4 w-4" />
                                                                Script
                                                            </Link>
                                                        </Button>
                                                    </>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>

        </div>
    );
}
