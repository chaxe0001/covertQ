
'use client';

import Link from 'next/link';
import { ArrowLeft, Flame, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
      <CardDescription>{plan.description}</CardDescription>
      <div className="flex items-baseline gap-2 mt-4">
        <span className="text-4xl font-bold">R$ {plan.price}</span>
        <span className="text-muted-foreground">/mês</span>
      </div>
      {plan.extra && <p className="text-sm font-medium text-foreground mt-2">{plan.extra}</p>}
    </CardHeader>
    <CardContent className="p-8 pt-0">
      <Button className="w-full text-lg h-12 bg-primary/90 hover:bg-primary glow-effect" onClick={() => onSelectPlan(plan.name)}>
        {plan.cta}
      </Button>
      <ul className="mt-8 space-y-4 text-left">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <feature.icon className={cn("h-5 w-5 mt-0.5 shrink-0", feature.icon === CheckCircle ? 'text-primary' : 'text-muted-foreground')} />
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
        name: 'Iniciante',
        price: '19,90',
        description: 'Para quem está começando a capturar leads de forma profissional.',
        cta: 'Começar agora',
        features: [
            { icon: CheckCircle, text: '2 formulários ativos' },
            { icon: CheckCircle, text: '500 leads/mês' },
            { icon: CheckCircle, text: 'Retenção dos leads por 30 dias' },
            { icon: CheckCircle, text: 'Campos de texto, email, telefone, CPF, radio, checkbox, select, data e hora' },
            { icon: CheckCircle, text: 'Exportação CSV manual' },
            { icon: XCircle, text: 'Sem upload de arquivos' },
            { icon: XCircle, text: 'Sem campos avançados' },
            { icon: XCircle, text: 'Sem dados automáticos (IP, UTM, etc)' },
            { icon: XCircle, text: 'Sem notificações' },
        ],
    },
    {
        name: 'Pro',
        price: '49,90',
        extra: 'R$ 0,05 por lead adicional',
        description: 'Para sites ativos, capturas frequentes e páginas de vendas.',
        cta: 'Selecionar Plano Pro',
        features: [
            { icon: CheckCircle, text: '10 formulários ativos' },
            { icon: CheckCircle, text: '5.000 leads/mês' },
            { icon: CheckCircle, text: 'Retenção dos leads por 60 dias' },
            { icon: CheckCircle, text: 'Todos do Starter' },
            { icon: CheckCircle, text: 'Upload de arquivos, assinatura, slider, áudio' },
            { icon: CheckCircle, text: 'Captura automática de IP, localização, UTM' },
            { icon: CheckCircle, text: 'Notificações por email' },
            { icon: CheckCircle, text: 'Suporte padrão' },
        ],
    },
    {
        name: 'Expert',
        price: '99,90',
        extra: 'R$ 0,05 por lead adicional',
        description: 'Para agências, criadores e empresas com alto tráfego.',
        cta: 'Falar com um especialista',
        features: [
            { icon: CheckCircle, text: 'Formulários ilimitados' },
            { icon: CheckCircle, text: '20.000 leads/mês incluídos' },
            { icon: CheckCircle, text: 'Retenção dos leads por 90 dias' },
            { icon: CheckCircle, text: 'Todos os campos desbloqueados' },
            { icon: CheckCircle, text: 'Webhooks e acesso à API' },
            { icon: CheckCircle, text: 'Notificações por email e Slack' },
            { icon: CheckCircle, text: 'Dashboard avançado com filtros' },
            { icon: CheckCircle, text: 'Suporte prioritário (WhatsApp + email)' },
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
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start justify-center gap-8 w-full max-w-7xl px-4">
           <PlanCard plan={plans[0]} isPopular={false} onSelectPlan={handleSelectPlan} />
           <PlanCard plan={plans[1]} isPopular={true} onSelectPlan={handleSelectPlan} />
           <PlanCard plan={plans[2]} isPopular={false} onSelectPlan={handleSelectPlan} />
        </div>
      </main>

      <DynamicBackground />
    </div>
  );
}
