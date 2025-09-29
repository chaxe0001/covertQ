

'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowRight, BarChart, BrainCircuit, CheckCircle, Flame, GitBranch, Sparkles, TestTube2, Video, Calendar, ChevronDown, UsersRound, Target, FileText, MousePointerClick, MoveVertical } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Bar as RechartsBar, BarChart as RechartsBarChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';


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


const FeatureShowcase = ({ icon: Icon, title, description, children, reverse = false }) => (
    <div className={cn("grid md:grid-cols-2 gap-12 items-center", reverse && "md:grid-flow-col-dense")}>
        <div className={cn("flex flex-col items-start text-left", reverse && "md:col-start-2")}>
            <div className="p-3 bg-primary/20 rounded-lg mb-4">
                <Icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-3xl font-bold font-headline">{title}</h3>
            <p className="text-muted-foreground mt-4 text-lg">{description}</p>
        </div>
        <div className={cn("w-full h-full min-h-[400px] rounded-xl border border-border/20 flex items-center justify-center p-4 sm:p-8 bg-muted/20", reverse && "md:col-start-1")}>
            {children}
        </div>
    </div>
);


const PlanCard = ({ plan, isPopular }) => (
  <Card
    className={cn(
      "w-full max-w-sm border-border/20 bg-background/30 backdrop-blur-sm rounded-2xl transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden",
      isPopular && "border-primary/50 shadow-primary/20"
    )}
  >
    {isPopular && (
      <Badge variant="default" className="absolute top-4 right-4 bg-primary/80 border-primary/50 text-primary-foreground backdrop-blur-sm">
        <Flame className="mr-2 h-4 w-4" /> Mais Popular
      </Badge>
    )}
    <CardHeader className="p-8">
      <CardTitle className="text-3xl font-bold font-headline">{plan.name}</CardTitle>
      <div className="flex items-baseline gap-2 mt-4">
        <span className="text-4xl font-bold">R$ {plan.price}</span>
        <span className="text-muted-foreground">/mês</span>
      </div>
    </CardHeader>
    <CardContent className="p-8 pt-0">
      <Button asChild className="w-full text-lg h-12 bg-primary/90 hover:bg-primary glow-effect">
        <Link href="/registro">{plan.cta}</Link>
      </Button>
      <ul className="mt-8 space-y-4 text-left">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export default function Home() {
    const plans = [
        {
            name: 'Iniciante',
            price: '197',
            cta: 'Começar agora',
            features: [ '50.000 Pageviews/mês', 'Heatmaps Ilimitados', '1.000 Gravações de Sessão/mês', '1 Teste A/B ativo' ],
        },
        {
            name: 'Pro',
            price: '497',
            cta: 'Selecionar Plano Pro',
            features: [ '100.000 Pageviews/mês', 'Sessões Ilimitadas', 'Testes A/B Ilimitados', 'Automações e Alertas', 'Sugestões da IA' ],
        },
        {
            name: 'Agência',
            price: '997',
            cta: 'Falar com Vendas',
            features: [ 'Pageviews Ilimitados', 'White Label Completo', 'Multi-clientes', 'Acesso à API', 'Consultoria Mensal' ],
        },
    ];

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden text-foreground">
      <header className="sticky top-0 z-20 p-4 sm:p-6 bg-background/50 backdrop-blur-sm border-b border-border/20">
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/" passHref>
                <span className="text-2xl font-bold font-headline">ConvertIQ</span>
            </Link>
            <div className="flex items-center gap-2">
                <Button asChild variant="ghost">
                    <Link href="/login">Login</Link>
                </Button>
                <Button asChild size="lg">
                    <Link href="/registro">Começar Teste Grátis</Link>
                </Button>
                <ThemeToggle />
            </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center z-10 font-body">

        <section className="flex flex-col items-center justify-center text-center p-4 w-full pt-24 sm:pt-32">
            <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full container mx-auto">
                 <Badge variant="outline" className="mb-4 border-primary/50 text-primary bg-primary/10">O que seus dados não contam</Badge>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter font-headline">
                   Você sabe de onde vêm. Descubra por que não compram.
                </h1>
                <p className="mt-4 text-lg sm:text-xl md:text-2xl text-muted-foreground tracking-tight max-w-3xl mx-auto">
                   Cole 1 script. Veja exatamente onde cada visitante clica, hesita e abandona. Nossa IA revela as oportunidades de conversão que seus analytics escondem.
                </p>
                 <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" asChild className="h-12 text-base">
                        <Link href="/registro">Descobrir minhas oportunidades <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </div>
                <div className="mt-16 w-full p-4 sm:p-8 border border-border/20 rounded-2xl bg-background/30 backdrop-blur-sm shadow-2xl">
                    <div className="p-4 sm:p-0 space-y-8 max-w-7xl mx-auto">
                        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold font-headline text-left">Dashboard de Inteligência</h1>
                                <p className="text-muted-foreground text-left">Visão em tempo real do comportamento dos seus visitantes.</p>
                            </div>
                            <div className="flex items-center gap-2 mt-4 sm:mt-0">
                                <Button variant="outline">
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Últimas 24 horas
                                    <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </header>
                        
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                             <Card className="border-border/20 bg-card/30 backdrop-blur-sm md:col-span-1 lg:col-span-1">
                                <CardHeader className="pb-2 text-left">
                                    <CardDescription>Visitantes Hoje</CardDescription>
                                    <CardTitle className="text-4xl">2.847</CardTitle>
                                </CardHeader>
                            </Card>
                            <Card className="border-border/20 bg-card/30 backdrop-blur-sm md:col-span-1 lg:col-span-1">
                                <CardHeader className="pb-2 text-left">
                                    <CardDescription>Leads Quentes Identificados</CardDescription>
                                    <CardTitle className="text-4xl text-primary flex items-center gap-2">
                                        <Flame /> 127
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                             <Card className="border-border/20 bg-card/30 backdrop-blur-sm md:col-span-1 lg:col-span-1">
                                <CardHeader className="pb-2 text-left">
                                    <CardDescription>Taxa de Conversão</CardDescription>
                                    <CardTitle className="text-4xl">3.4%</CardTitle>
                                </CardHeader>
                            </Card>
                             <Card className="border-border/20 bg-card/30 backdrop-blur-sm md:col-span-1 lg:col-span-1">
                                <CardHeader className="pb-2 text-left">
                                    <CardDescription>Receita Gerada (24h)</CardDescription>
                                    <CardTitle className="text-4xl">R$8.432</CardTitle>
                                </CardHeader>
                            </Card>
                        </div>

                        <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                            <Card className="lg:col-span-2 border-border/20 bg-card/30 backdrop-blur-sm">
                                <CardHeader className="text-left">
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
                                 <CardHeader className="text-left">
                                    <CardTitle>Conversão por Fonte</CardTitle>
                                    <CardDescription>Qual origem traz os melhores resultados?</CardDescription>
                                </CardHeader>
                                <CardContent className="pl-0">
                                     <ChartContainer config={sourceChartConfig} className="h-full w-full aspect-[4/3]">
                                        <ResponsiveContainer width="100%" height={250}>
                                            <RechartsBarChart data={sourceData} layout="vertical" margin={{ left: 10, right: 20 }}>
                                                <XAxis type="number" hide />
                                                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}/>
                                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border) / 0.5)"/>
                                                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" hideLabel />} />
                                                <RechartsBar dataKey="conversão" radius={5} barSize={20}>
                                                </RechartsBar>
                                            </RechartsBarChart>
                                        </ResponsiveContainer>
                                     </ChartContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <section id="features" className="w-full py-24 sm:py-32">
            <div className="container mx-auto max-w-6xl text-center px-4">
                 <h2 className="text-3xl md:text-5xl font-bold tracking-tighter font-headline">O Fim do "Achismo" na Otimização</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Ferramentas de análise comportamental que geram receita.</p>
                <div className="space-y-24 mt-16">
                     <FeatureShowcase 
                        icon={Flame}
                        title="Heatmaps em Tempo Real"
                        description="Veja exatamente onde os usuários clicam, movem o mouse e até onde rolam a página. Entenda quais elementos chamam a atenção e quais são completamente ignorados."
                    >
                        <Card className="w-full h-full bg-background shadow-inner">
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <CardTitle className="text-base">Heatmap de Cliques</CardTitle>
                                    <div className="flex items-center gap-2">
                                        <Button variant="secondary" size="sm"><MousePointerClick className="mr-2 h-4 w-4"/> Cliques</Button>
                                        <Button variant="ghost" size="sm"><MoveVertical className="mr-2 h-4 w-4"/> Rolagem</Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="relative p-0">
                                <div className="p-4 bg-muted/30 rounded-lg text-left">
                                    <h3 className="font-bold text-lg">Domine o Excel em 30 Dias</h3>
                                    <p className="text-sm text-muted-foreground">Transforme sua carreira com nosso curso completo.</p>
                                    <div className="aspect-video bg-foreground/20 rounded-md mt-4 flex items-center justify-center relative">
                                        <p className="text-muted-foreground text-sm">[Player de Vídeo]</p>
                                        <div className="absolute top-[45%] left-[50%] w-8 h-8 rounded-full bg-red-500/30 backdrop-blur-sm border-2 border-red-400 animate-pulse" />
                                        <div className="absolute top-[48%] left-[51%] w-4 h-4 rounded-full bg-orange-500/50" data-ai-hint="heatmap click visualization" />
                                    </div>
                                    <div className="mt-4">
                                        <Button className="w-full relative">
                                            Quero minha vaga agora
                                            <div className="absolute top-[30%] left-[48%] w-16 h-8 rounded-full bg-red-500/40 backdrop-blur-sm border-2 border-red-400" />
                                            <div className="absolute top-[40%] left-[50%] w-6 h-6 rounded-full bg-yellow-400/60" data-ai-hint="heatmap click visualization" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </FeatureShowcase>
                    <FeatureShowcase 
                        icon={Video}
                        title="Gravações de Sessão"
                        description="Assista a replays da jornada completa de cada visitante, como um filme. Veja cada clique, movimento do mouse e preenchimento de formulário para entender a experiência do usuário em primeira mão."
                        reverse={true}
                    >
                        <Card className="w-full h-full bg-background shadow-inner flex flex-col">
                            <CardHeader>
                                <CardTitle className="text-base">Sessão de João C. - Score: 87</CardTitle>
                                <CardDescription className="text-xs">São Paulo, SP - Desktop</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 grid grid-cols-3 gap-4">
                                <div className="col-span-1 bg-muted rounded-md p-2 space-y-2 overflow-y-auto text-xs text-left">
                                    <p className="font-bold">Timeline</p>
                                    <p>00:02 - Iniciou vídeo</p>
                                    <p>02:15 - Rolou p/ Depoimentos</p>
                                    <p>04:30 - Pausou vídeo</p>
                                    <p className="text-primary font-bold">06:10 - Clicou no CTA</p>
                                    <p>06:45 - Iniciou checkout</p>
                                    <p className="text-destructive font-bold">08:12 - Abandonou</p>
                                </div>
                                <div className="col-span-2 bg-muted rounded-md flex items-center justify-center">
                                    <p className="text-muted-foreground font-semibold">[ Replay da Tela ]</p>
                                </div>
                            </CardContent>
                        </Card>
                    </FeatureShowcase>
                    <FeatureShowcase 
                        icon={Sparkles}
                        title="IA Preditiva de Conversão"
                        description="Nossa IA analisa o comportamento em tempo real para atribuir um 'hot score' a cada visitante, prevendo quem está prestes a comprar. Receba alertas e acione automações para fechar mais vendas."
                    >
                         <Card className="w-full h-full bg-background shadow-inner">
                            <CardHeader>
                                <CardTitle className="text-base">Lead Scoring em Tempo Real</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex justify-around items-end h-48">
                                    <div className="text-center">
                                        <div className="h-16 w-16 bg-blue-500/20 rounded-lg flex items-end">
                                             <div className="h-[40%] w-full bg-blue-500 rounded-b-lg"/>
                                        </div>
                                        <p className="text-xs mt-1">Visitante A</p>
                                        <Badge variant="outline">Score: 34</Badge>
                                    </div>
                                    <div className="text-center">
                                        <div className="h-32 w-16 bg-yellow-500/20 rounded-lg flex items-end">
                                             <div className="h-[75%] w-full bg-yellow-500 rounded-b-lg"/>
                                        </div>
                                        <p className="text-xs mt-1">Visitante B</p>
                                        <Badge className="bg-yellow-500/20 text-yellow-400">Morno: 68</Badge>
                                    </div>
                                    <div className="text-center">
                                        <div className="h-40 w-16 bg-primary/20 rounded-lg flex items-end">
                                             <div className="h-[92%] w-full bg-primary rounded-b-lg"/>
                                        </div>
                                        <p className="text-xs mt-1">Visitante C</p>
                                        <Badge><Flame className="h-3 w-3 mr-1"/> Quente: 92</Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </FeatureShowcase>
                    <FeatureShowcase 
                        icon={TestTube2}
                        title="Testes A/B Inteligentes"
                        description="Crie e gerencie testes A/B para headlines, botões e cores com facilidade. Nossa IA sugere o que testar e declara o vencedor com base em significância estatística, garantindo que você tome decisões baseadas em dados."
                        reverse={true}
                    >
                        <Card className="w-full h-full bg-background shadow-inner">
                            <CardHeader>
                                <CardTitle className="text-base">Teste A/B: Cor do Botão</CardTitle>
                                <CardDescription className="text-xs">Status: Concluído (99% Confiança)</CardDescription>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-4 text-center">
                                <div className="p-4 bg-muted rounded-lg border border-red-500/50">
                                    <p className="font-bold">🔴 Variante A</p>
                                    <p className="text-2xl font-bold mt-2">1.8%</p>
                                    <p className="text-xs text-muted-foreground">Conversão</p>
                                </div>
                                <div className="p-4 bg-muted rounded-lg border-2 border-green-500">
                                    <p className="font-bold flex items-center justify-center gap-2">🟢 Variante B <Badge className="bg-green-500/20 text-green-400">Vencedor</Badge></p>
                                    <p className="text-2xl font-bold mt-2 text-green-400">3.4%</p>
                                    <p className="text-xs text-muted-foreground">+89% de Aumento</p>
                                </div>
                            </CardContent>
                        </Card>
                    </FeatureShowcase>
                </div>
            </div>
        </section>

        <section id="plans" className="w-full py-24 sm:py-32 bg-muted/20">
          <div className="container mx-auto max-w-5xl text-center px-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter font-headline">Planos para todos os tamanhos de ambição</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Comece de graça. Escale sem limites. Cancele quando quiser.</p>
          </div>
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 items-start justify-center gap-8 w-full max-w-7xl px-4">
            <PlanCard plan={plans[0]} isPopular={false} />
            <PlanCard plan={plans[1]} isPopular={true} />
            <PlanCard plan={plans[2]} isPopular={false} />
          </div>
           <div className="text-center mt-12 text-muted-foreground">
                <p>"Mais de 847 infoprodutores e agências já descobriram onde perdiam dinheiro com o ConvertIQ."</p>
            </div>
        </section>
        
        <section id="final-cta" className="w-full py-32 sm:py-48 px-4 text-center">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter font-headline">Pare de adivinhar. Comece a ver.</h2>
                <p className="mt-4 text-xl text-muted-foreground">Descubra as oportunidades de conversão escondidas no comportamento dos seus usuários.</p>
                 <Button size="lg" asChild className="mt-8 h-14 text-lg">
                    <Link href="/registro">Começar meu teste grátis por 7 dias</Link>
                </Button>
            </div>
        </section>
      </main>
        
        <footer className="w-full py-8 text-muted-foreground text-sm z-10 border-t border-border/20 px-4">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-bold">ConvertIQ</span>
                <div className="flex items-center gap-4">
                    <Link href="#" className="hover:text-foreground transition-colors">Termos de Uso</Link>
                    <Link href="#" className="hover:text-foreground transition-colors">Política de Privacidade</Link>
                </div>
                <span className="text-center sm:text-right">© 2025 ConvertIQ. Todos os direitos reservados.</span>
            </div>
        </footer>

        <DynamicBackground />
    </div>
  );
}
