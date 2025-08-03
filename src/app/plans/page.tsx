
'use client';

import Link from 'next/link';
import { ArrowLeft, Flame, Star, Users, BrainCircuit, FileDown, Infinity, Bot, Zap, Globe, RadioTower, ShieldQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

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
      <Button className="w-full text-lg h-12 bg-primary/90 hover:bg-primary glow-effect" onClick={() => onSelectPlan(plan.name)}>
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
  const router = useRouter();

  const handleSelectPlan = (planName: string) => {
    console.log(`${planName} selecionado`);
    router.push('/registro');
  };

  const plans = [
    {
      name: 'Gratuito',
      price: '0',
      cta: 'Começar agora',
      features: [
        { icon: Star, text: '1 script ativo' },
        { icon: Users, text: '30 leads/mês' },
        { icon: BrainCircuit, text: 'Campos essenciais' },
        { icon: RadioTower, text: 'Dashboard básico' },
        { icon: FileDown, text: 'Exportação CSV inclusa' },
      ],
    },
    {
      name: 'PRO',
      price: '29,90',
      cta: 'Liberar acesso total',
      features: [
        { icon: Infinity, text: 'Scripts e leads ilimitados' },
        { icon: Bot, text: 'IA para criação de formulários' },
        { icon: Zap, text: 'Campos avançados (upload, áudio, assinatura...)' },
        { icon: Globe, text: 'IP, localização, referrer, UTM' },
        { icon: RadioTower, text: 'Notificações por e-mail, Slack, Zapier' },
        { icon: Zap, text: 'Integração com SimulaFunil' },
        { icon: ShieldQuestion, text: 'Suporte prioritário' },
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
           <PlanCard plan={plans[0]} isPopular={false} onSelectPlan={handleSelectPlan} />
           <PlanCard plan={plans[1]} isPopular={true} onSelectPlan={handleSelectPlan} />
        </div>
      </main>

      <DynamicBackground />
    </div>
  );
}

    