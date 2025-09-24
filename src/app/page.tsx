
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowRight, BarChart, BrainCircuit, CheckCircle, Flame, GitBranch, Sparkles, TestTube2, Video } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';


const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="p-6 bg-card/30 border border-border/20 rounded-lg">
        <Icon className="h-8 w-8 text-primary mb-4" />
        <h3 className="text-xl font-bold font-headline">{title}</h3>
        <p className="text-muted-foreground mt-2">{description}</p>
    </div>
);

const PlanCard = ({ plan, isPopular, onSelectPlan }) => (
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
            name: 'Starter',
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
            name: 'Agency',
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
                <span className="text-xl font-bold font-headline">ConvertIQ</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link href="#features" className="hover:text-primary transition-colors">Recursos</Link>
                <Link href="#plans" className="hovertext-primary transition-colors">Preços</Link>
                <Link href="/login" className="hovertext-primary transition-colors">Login</Link>
            </nav>
            <div className="flex items-center gap-2">
                <Button asChild>
                    <Link href="/registro">Começar Teste Grátis</Link>
                </Button>
                <ThemeToggle />
            </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center z-10 font-body">

        <section className="flex flex-col items-center justify-center text-center p-4 w-full pt-24 sm:pt-32">
            <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full max-w-4xl mx-auto">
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
                    <Button size="lg" variant="outline" asChild className="h-12 text-base">
                        <Link href="#video-demo">Ver demonstração</Link>
                    </Button>
                </div>
                 <div className="mt-16 w-full aspect-video max-w-4xl mx-auto bg-muted/30 rounded-xl border border-border/20 flex items-center justify-center">
                    <p className="text-muted-foreground">Animação visual aqui</p>
                </div>
            </div>
        </section>

        <section id="features" className="w-full py-24 sm:py-32">
            <div className="container mx-auto max-w-6xl text-center px-4">
                 <h2 className="text-3xl md:text-5xl font-bold tracking-tighter font-headline">O Fim do "Achismo" na Otimização</h2>
                 <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Ferramentas de análise comportamental que geram receita.</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
                    <FeatureCard icon={Flame} title="Heatmaps em Tempo Real" description="Veja exatamente onde os usuários clicam, movem o mouse e até onde rolam a página."/>
                    <FeatureCard icon={Video} title="Gravações de Sessão" description="Assista a replays da jornada completa de cada visitante, filtrados por comportamento e origem."/>
                    <FeatureCard icon={Sparkles} title="IA Preditiva de Conversão" description="Nossa IA atribui um 'hot score' a cada visitante, prevendo quem está prestes a comprar."/>
                    <FeatureCard icon={TestTube2} title="Testes A/B Inteligentes" description="Crie e gerencie testes A/B para headlines, botões e cores, com sugestões da nossa IA."/>
                    <FeatureCard icon={BarChart} title="Funil de Conversão Visual" description="Identifique os maiores pontos de abandono em seu funil, desde a visita até a compra."/>
                    <FeatureCard icon={BrainCircuit} title="Sugestões Automáticas" description="Receba insights acionáveis gerados por IA para otimizar suas páginas e aumentar a conversão."/>
                </div>
            </div>
        </section>

        <section id="plans" className="w-full py-24 sm:py-32 bg-muted/20">
          <div className="container mx-auto max-w-5xl text-center px-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter font-headline">Planos para todos os tamanhos de ambição</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Comece de graça. Escale sem limites. Cancele quando quiser.</p>
          </div>
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 items-start justify-center gap-8 w-full max-w-7xl px-4">
            <PlanCard plan={plans[0]} isPopular={false} onSelectPlan={() => {}} />
            <PlanCard plan={plans[1]} isPopular={true} onSelectPlan={() => {}} />
            <PlanCard plan={plans[2]} isPopular={false} onSelectPlan={() => {}} />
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
