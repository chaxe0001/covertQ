
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { CheckCircle, Flame, XCircle, BarChart2, Database, FileUp, Cpu, Bell, Bot, BarChart, FileDigit, DatabaseZap } from 'lucide-react';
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
            name: 'Iniciante',
            price: '19,90',
            description: 'Para quem está começando a capturar leads de forma profissional.',
            cta: 'Começar agora',
            features: [
                { icon: BarChart, text: '2 formulários ativos' },
                { icon: FileDigit, text: '500 leads/mês' },
                { icon: Database, text: 'Retenção dos leads por 15 dias' },
                { icon: FileUp, text: 'Exportação em CSV' },
            ],
        },
        {
            name: 'Pro',
            price: '49,90',
            extra: 'R$ 0,10 por lead adicional',
            description: 'Para sites ativos, capturas frequentes e páginas de vendas.',
            cta: 'Selecionar Plano Pro',
            features: [
                { icon: BarChart, text: '10 formulários ativos' },
                { icon: FileDigit, text: '5.000 leads/mês' },
                { icon: Database, text: 'Retenção dos leads por 30 dias' },
                { icon: FileUp, text: 'Upload de arquivos e gravação de áudio' },
                { icon: Bot, text: 'Captura automática de dados (IP, UTM, etc)' },
                { icon: Bell, text: 'Notificações por e-mail' },
            ],
        },
        {
            name: 'Expert',
            price: '99,90',
            extra: 'R$ 0,05 por lead adicional',
            description: 'Para agências, criadores e empresas com alto tráfego.',
            cta: 'Selecionar Plano Expert',
            features: [
                { icon: BarChart2, text: 'Formulários ilimitados' },
                { icon: FileDigit, text: '20.000 leads/mês' },
                { icon: DatabaseZap, text: 'Retenção dos leads por 60 dias' },
                { icon: Cpu, text: 'Webhooks + Acesso à API' },
                { icon: Bell, text: 'Notificações avançadas (Slack)' },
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
                           <span className="text-sm font-medium">Leads Capturados</span>
                           <span className="text-sm text-muted-foreground">1.203 / 5.000</span>
                        </div>
                        <Progress value={(1203/5000)*100} />
                    </div>
                     <div>
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-sm font-medium">Formulários Ativos</span>
                           <span className="text-sm text-muted-foreground">3 / 10</span>
                        </div>
                        <Progress value={(3/10)*100} />
                    </div>
                </div>
                <div className="text-xs text-muted-foreground">
                    Seu ciclo de faturamento renova em 15 dias.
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

    