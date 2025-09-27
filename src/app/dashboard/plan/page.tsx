
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { CheckCircle, Flame, XCircle, BarChart2, Database, FileUp, Cpu, Bell, Bot, BarChart, FileDigit, DatabaseZap, Eye, TestTube2, GitBranch, Zap, BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const PlanCard = ({ plan, isCurrent, isPopular }) => (
  <Card
    className={cn(
      "w-full border-border/20 bg-card/30 backdrop-blur-sm rounded-xl transition-all duration-300 relative overflow-hidden flex flex-col",
      isCurrent ? "border-primary ring-2 ring-primary" : "hover:border-primary/50 hover:-translate-y-1",
      isPopular && !isCurrent && "border-primary/50"
    )}
  >
    {isPopular && (
      <Badge variant="default" className="absolute top-4 right-4 bg-primary/80 border-primary/50 text-primary-foreground backdrop-blur-sm">
        <Flame className="mr-2 h-4 w-4" /> Mais Popular
      </Badge>
    )}
     <CardHeader className="p-6">
      <CardTitle className="text-2xl font-bold font-headline">{plan.name}</CardTitle>
      <CardDescription>{plan.description}</CardDescription>
      <div className="flex items-baseline gap-2 mt-4">
        <span className="text-3xl font-bold">R$ {plan.price}</span>
        <span className="text-muted-foreground text-sm">/mês</span>
      </div>
      {plan.extra && <p className="text-sm font-medium text-foreground mt-1">{plan.extra}</p>}
    </CardHeader>
    <CardContent className="p-6 pt-0 flex-1">
       <ul className="space-y-3 text-sm">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <feature.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>
    </CardContent>
    <CardFooter className="p-6 mt-auto">
       <Button className="w-full text-md h-11 glow-effect" disabled={isCurrent}>
        {isCurrent ? 'Seu Plano Atual' : `Mudar para ${plan.name}`}
      </Button>
    </CardFooter>
  </Card>
);


export default function PlanPage() {
    const currentPlanName = 'Pro';

    const plans = [
        {
            name: 'Starter',
            price: '197',
            description: 'Para quem está começando a analisar o comportamento dos usuários.',
            cta: 'Começar agora',
            features: [
                { icon: Eye, text: '50.000 Pageviews/mês' },
                { icon: BarChart, text: 'Heatmaps Ilimitados' },
                { icon: Database, text: 'Gravações de Sessão (1.000/mês)' },
                { icon: TestTube2, text: '1 Teste A/B ativo' },
            ],
        },
        {
            name: 'Pro',
            price: '497',
            description: 'Para negócios em crescimento que precisam de mais poder de análise.',
            cta: 'Selecionar Plano Pro',
            features: [
                { icon: Eye, text: '100.000 Pageviews/mês' },
                { icon: BarChart, text: 'Heatmaps Ilimitados' },
                { icon: Database, text: 'Gravações de Sessão Ilimitadas' },
                { icon: TestTube2, text: 'Testes A/B Ilimitados' },
                { icon: Zap, text: 'Automações (10 ativas)' },
                { icon: BrainCircuit, text: 'Sugestões da IA' },
            ],
        },
        {
            name: 'Agency',
            price: '997',
            description: 'Para agências e empresas com múltiplos clientes e alto tráfego.',
            cta: 'Selecionar Plano Agency',
            features: [
                { icon: Eye, text: 'Pageviews Ilimitados' },
                { icon: BarChart, text: 'Heatmaps Ilimitados (White Label)' },
                { icon: Database, text: 'Sessões Ilimitadas (Multi-cliente)' },
                { icon: TestTube2, text: 'Testes A/B Ilimitados' },
                { icon: Zap, text: 'Automações Ilimitadas' },
                { icon: Cpu, text: 'Acesso completo à API' },
            ],
        },
    ];

  const currentPlanDetails = plans.find(p => p.name === currentPlanName);

  return (
    <div className="p-4 sm:p-8">
      <header className="pb-4 border-b border-border/20">
        <h1 className="text-2xl font-bold font-headline">Plano e Assinatura</h1>
        <p className="text-muted-foreground">Gerencie seu plano e veja os limites de uso.</p>
      </header>
      
      <div className="mt-6 grid gap-8">
        <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Visão Geral do seu Plano {currentPlanDetails.name}</CardTitle>
                <CardDescription>Acompanhe o uso dos seus recursos neste ciclo de faturamento.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-sm font-medium">Pageviews</span>
                           <span className="text-sm text-muted-foreground">47.834 / 100.000</span>
                        </div>
                        <Progress value={(47834/100000)*100} />
                    </div>
                     <div>
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-sm font-medium">Automações Ativas</span>
                           <span className="text-sm text-muted-foreground">3 / 10</span>
                        </div>
                        <Progress value={(3/10)*100} />
                    </div>
                </div>
                <div className="text-xs text-muted-foreground">
                    Seu ciclo de faturamento renova em 21 dias.
                </div>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch justify-center gap-8 w-full">
            {plans.map(plan => (
                <PlanCard 
                    key={plan.name}
                    plan={plan}
                    isCurrent={plan.name === currentPlanName}
                    isPopular={plan.name === 'Pro'}
                />
            ))}
        </div>

      </div>
    </div>
  );
}

    