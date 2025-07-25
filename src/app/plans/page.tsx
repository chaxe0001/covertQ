
'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Star, Zap, Flame, Gem, Users, Calendar, RadioTower, ShieldQuestion, BrainCircuit, Bot, Infinity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const PlanCard = ({ plan, isPopular, isAnnual, onTogglePeriod }) => (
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
        {isAnnual && plan.annualPrice ? (
          <>
            <span className="text-4xl font-bold">R$ {plan.annualPrice}</span>
            <span className="text-muted-foreground">/ano</span>
          </>
        ) : (
          <>
            <span className="text-4xl font-bold">R$ {plan.price}</span>
            <span className="text-muted-foreground">/mês</span>
          </>
        )}
      </div>
      {plan.annualPrice && (
        <div className="flex items-center justify-center mt-4">
          <span className={cn('text-sm', !isAnnual && 'font-bold')}>Mensal</span>
          <button onClick={onTogglePeriod} className="mx-2 relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-primary/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-background">
              <span className={cn('pointer-events-none block h-5 w-5 rounded-full bg-primary shadow-lg ring-0 transition-transform', isAnnual ? 'translate-x-5' : 'translate-x-0')}/>
          </button>
          <span className={cn('text-sm', isAnnual && 'font-bold')}>Anual</span>
        </div>
      )}
    </CardHeader>
    <CardContent className="p-8 pt-0">
      <Button className="w-full text-lg h-12 bg-primary/90 hover:bg-primary glow-effect">
        {plan.cta}
      </Button>
      <ul className="mt-8 space-y-4 text-left">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <feature.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export default function PlansPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Gratuito',
      price: '0',
      cta: 'Começar agora',
      features: [
        { icon: Star, text: '1 transformação ativa por vez (“Quero ser X”)' },
        { icon: Bot, text: 'IA com limite de 3 mensagens por dia' },
        { icon: BrainCircuit, text: 'Acesso à trilha básica de aprendizado' },
        { icon: RadioTower, text: 'Simulador de rotina (modo texto simples)' },
        { icon: Users, text: 'Visualização de comunidade (sem postar)' },
        { icon: ShieldQuestion, text: '1 missão simples por semana' },
        { icon: Calendar, text: '1 evento público gratuito/mês' },
      ],
    },
    {
      name: 'Quero Ser PRO',
      price: '29,90',
      annualPrice: '149,90',
      cta: 'Liberar acesso total',
      features: [
        { icon: Infinity, text: 'Transformações ilimitadas' },
        { icon: Bot, text: 'IA com uso ilimitado e respostas personalizadas' },
        { icon: BrainCircuit, text: 'Trilha completa e personalizada para cada objetivo' },
        { icon: Zap, text: 'Simulador de rotina com vídeos, sons e integração com apps' },
        { icon: Users, text: 'Acesso completo à comunidade' },
        { icon: Star, text: 'Missões diárias, desafios e recompensas' },
        { icon: ShieldQuestion, text: 'Modo oculto ativado (exploração anônima)' },
        { icon: Zap, text: 'Conexão com apps externos (Spotify, YouTube, etc)' },
        { icon: Calendar, text: 'Acesso prioritário a eventos e conteúdos' },
        { icon: Gem, text: 'Ganho diário de moedas para desbloquear recursos extras' },
      ],
    },
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-10 p-4 sm:p-6 flex justify-between items-center">
        <div className="flex items-center gap-4 animate-fade-in-down">
          <Link href="/" passHref>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h2 className="text-2xl font-bold font-headline tracking-tight">PLANOS</h2>
        </div>
        <div className="animate-fade-in-down opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center z-0 pt-24 sm:pt-32">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full max-w-4xl">
           <PlanCard plan={plans[0]} isPopular={false} isAnnual={isAnnual} onTogglePeriod={() => setIsAnnual(!isAnnual)} />
           <PlanCard plan={plans[1]} isPopular={true} isAnnual={isAnnual} onTogglePeriod={() => setIsAnnual(!isAnnual)} />
        </div>
      </main>

      <DynamicBackground />
    </div>
  );
}
