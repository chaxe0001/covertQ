
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { User, Hash, Paperclip, Mic, Calendar, Star, FileText, MousePointerClick, BarChart, Download, ArrowLeft, Zap, Flame, Users, RadioTower, ShieldQuestion, BrainCircuit, Bot, Infinity, FileDown, Globe, Phone, Briefcase, MessageSquare, CheckSquare, ChevronDown, Link as LinkIcon, Palette, Clock, Timer, Shield, Fingerprint, LocateFixed, Target, Scan, UserCheck, Mail, CaseSensitive, ListOrdered, CircleDot, ImageIcon, VideoIcon, Signature, Route, UserRound, ShieldAlert, SlidersHorizontal, Filter, Loader2, Copy, Check, XCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';


const dataTypes = {
  'Campos Básicos': [
    { icon: User, text: 'Nome completo' },
    { icon: Mail, text: 'Email' },
    { icon: Phone, text: 'Telefone' },
    { icon: Hash, text: 'CPF / CNPJ' },
    { icon: Briefcase, text: 'Cargo / profissão' },
    { icon: MessageSquare, text: 'Mensagem longa' },
    { icon: CaseSensitive, text: 'Texto curto' },
    { icon: ListOrdered, text: 'Número' },
  ],
  'Campos de Arquivo e Mídia': [
    { icon: Paperclip, text: 'Upload de arquivos' },
    { icon: ImageIcon, text: 'Imagem (upload ou câmera)' },
    { icon: Mic, text: 'Gravação de áudio' },
    { icon: VideoIcon, text: 'Gravação de vídeo' },
    { icon: LinkIcon, text: 'Link (URL externa)' },
  ],
  'Campos de Escolha / Interação': [
    { icon: CircleDot, text: 'Escolha única (Radio)' },
    { icon: CheckSquare, text: 'Múltipla escolha (Checkbox)' },
    { icon: ChevronDown, text: 'Select dropdown' },
    { icon: Star, text: 'Avaliação (estrelas / nota)' },
    { icon: SlidersHorizontal, text: 'Slider (arrastar valor)' },
  ],
  'Campos de Tempo': [
    { icon: Calendar, text: 'Data' },
    { icon: Clock, text: 'Hora' },
    { icon: Timer, text: 'Duração / Intervalo' },
  ],
  'Campos Visuais': [
      { icon: Signature, text: 'Assinatura (desenho)' },
      { icon: Palette, text: 'Seletor de cor' },
  ],
  'Campos Automáticos / Invisíveis': [
    { icon: Fingerprint, text: 'IP do visitante' },
    { icon: LocateFixed, text: 'Localização geográfica' },
    { icon: Route, text: 'Referrer (URL anterior)' },
    { icon: Target, text: 'Página de origem (URL)' },
    { icon: Scan, text: 'Navegador e SO' },
    { icon: UserRound, text: 'User Agent' },
    { icon: Timer, text: 'Tempo na página' },
    { icon: Route, text: 'Parâmetros UTM' },
    { icon: Fingerprint, text: 'ID de sessão' },
    { icon: UserCheck, text: 'Visitante novo ou recorrente' },
  ],
   'Campos de Controle': [
    { icon: Shield, text: 'Campo oculto (hidden)' },
    { icon: ShieldAlert, text: 'Campo anti-spam (honeypot)' },
    { icon: Hash, text: 'Chave de campanha ou tag' },
    { icon: FileText, text: 'ID do formulário' },
  ],
};

const allItems = Object.values(dataTypes).flat();
const row1 = allItems.slice(0, 13);
const row2 = allItems.slice(13, 26);
const row3 = allItems.slice(26, 38);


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
            <feature.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

const Scroller = ({ items, direction, speed }) => {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) {
      scroller.setAttribute("data-animated", "true");
      scroller.setAttribute("data-direction", direction);
      scroller.style.setProperty("--animation-duration", `${speed}s`);

      const scrollerInner = scroller.querySelector(".scroller__inner");
      if (scrollerInner) {
        Array.from(scrollerInner.children).forEach((item) => {
          const duplicatedItem = item.cloneNode(true) as HTMLElement;
          duplicatedItem.setAttribute("aria-hidden", "true");
          scrollerInner.appendChild(duplicatedItem);
        });
      }
    }
  }, [direction, speed]);

  return (
    <div className="scroller" ref={scrollerRef}>
      <div className="scroller__inner">
        {items.map((item, index) => (
          <Card key={index} className="p-4 bg-muted/20 border-border/50 flex-shrink-0 w-auto">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-md">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="font-medium whitespace-nowrap">{item.text}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const HowItWorksAnimation = () => {
    const [step, setStep] = useState(0); // 0: initial, 1: pasting, 2: browser view, 3: filling form
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [buttonState, setButtonState] = useState<'idle' | 'sending' | 'sent'>('idle');
    const [pastedScript, setPastedScript] = useState('');

    const nameFull = 'Maria Clara';
    const emailFull = 'maria.clara@email.com';
    const scriptText = '<script src="https://leadplug.app/FORM-ID.js" defer></script>';
    
    const type = (setter, text, index = 0, speed = 40, callback) => {
        if (index < text.length) {
            setter(prev => prev + text[index]);
            setTimeout(() => type(setter, text, index + 1, speed, callback), speed);
        } else if (callback) {
            setTimeout(callback, 500);
        }
    };
    
    const resetAll = () => {
      setName('');
      setEmail('');
      setButtonState('idle');
      setPastedScript('');
      setStep(0);
    }

    const runAnimation = () => {
        setTimeout(() => {
            setStep(1); 
            type(setPastedScript, scriptText, 0, 40, () => {
                setTimeout(() => {
                    setStep(2); 
                    setTimeout(() => {
                        setStep(3); 
                        type(setName, nameFull, 0, 80, () => {
                            type(setEmail, emailFull, 0, 80, () => {
                                setButtonState('sending');
                                setTimeout(() => {
                                    setButtonState('sent');
                                    setTimeout(() => {
                                      resetAll();
                                      setTimeout(runAnimation, 1000);
                                    }, 2000); 
                                }, 1000);
                            });
                        });
                    }, 1000);
                }, 1500);
            });
        }, 500);
    };

    useEffect(() => {
        const animationTimeout = setTimeout(runAnimation, 1000);
        return () => clearTimeout(animationTimeout);
    }, []);

    const codeSnippetBefore = `<!DOCTYPE html>
<html>
<head>
  <title>Meu Site</title>
</head>
<body>
  <h1>Bem-vindo!</h1>

  <!-- É só colar o script aqui -->
  `;

    const codeSnippetAfter = `
</body>
</html>`;


    return (
        <div className={cn("w-full max-w-lg md:max-w-2xl mx-auto min-h-[350px] md:min-h-[400px] bg-background/30 border border-border/20 rounded-xl backdrop-blur-sm shadow-2xl dark:shadow-primary/10 transition-all duration-500 flex items-center justify-center relative overflow-hidden")}>
            {/* Code View */}
            <div className={cn("absolute inset-0 transition-opacity duration-500", step >= 2 ? 'opacity-0' : 'opacity-100')}>
                <div className="p-4 bg-muted/30 h-full font-mono text-left text-[10px] sm:text-xs md:text-sm text-gray-500 dark:text-gray-400 overflow-auto">
                    <pre><code>{codeSnippetBefore}</code></pre>
                    <pre><code className="text-primary">{pastedScript}<span className={cn("animate-ping", step === 1 && pastedScript.length < scriptText.length ? 'inline-block' : 'hidden')}>|</span></code></pre>
                    <pre><code>{codeSnippetAfter}</code></pre>
                </div>
            </div>

            {/* Browser/Form View */}
            <div className={cn("absolute inset-0 transition-opacity duration-500 p-4 sm:p-8", step >= 2 ? 'opacity-100' : 'opacity-0 pointer-events-none')}>
              <div className="w-full h-full border border-border/30 rounded-lg shadow-inner bg-background/50">
                  <header className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 border-b border-border/30">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                  </header>
                  <main className={cn("p-4 sm:p-8 transition-opacity duration-500", step >= 2 ? 'opacity-100' : 'opacity-0')}>
                      <h2 className="text-lg sm:text-xl font-bold text-center mb-4">Fale Conosco</h2>
                      <div className="space-y-4">
                          <div className="space-y-2">
                              <label className="text-xs sm:text-sm font-medium text-muted-foreground">Nome</label>
                              <div className="w-full h-8 sm:h-10 px-3 py-2 rounded-md bg-muted/50 border border-border/50 text-foreground flex items-center text-xs sm:text-sm">
                                  {name}{step === 3 && name.length < nameFull.length && <span className="animate-ping">|</span>}
                              </div>
                          </div>
                          <div className="space-y-2">
                              <label className="text-xs sm:text-sm font-medium text-muted-foreground">Email</label>
                              <div className="w-full h-8 sm:h-10 px-3 py-2 rounded-md bg-muted/50 border border-border/50 text-foreground flex items-center text-xs sm:text-sm">
                                  {email}{step === 3 && name.length === nameFull.length && email.length < emailFull.length && <span className="animate-ping">|</span>}
                              </div>
                          </div>
                          <Button disabled className="w-full h-9 sm:h-11 transition-all text-sm sm:text-base" variant={buttonState === 'sent' ? 'secondary' : 'default'}>
                              {buttonState === 'idle' && 'Enviar'}
                              {buttonState === 'sending' && <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enviando...</>}
                              {buttonState === 'sent' && <>Enviado com sucesso!</>}
                          </Button>
                      </div>
                  </main>
              </div>
            </div>
        </div>
    );
};


export default function Home() {

  const handleSelectPlan = (planName: string) => {
    console.log(`${planName} selecionado`);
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
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden text-foreground">
      <header className="sticky top-0 z-20 p-4 sm:p-6 bg-background/50 backdrop-blur-sm border-b border-border/20">
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/" passHref>
                <span className="text-xl font-bold">ScriptLead</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link href="#how-it-works" className="hover:text-primary transition-colors">Como Funciona</Link>
                <Link href="#features" className="hover:text-primary transition-colors">Recursos</Link>
                <Link href="#" className="hover:text-primary transition-colors">Suporte</Link>
                <Link href="/login" className="hover:text-primary transition-colors">Login</Link>
            </nav>
            <div className="flex items-center gap-2">
                <Button asChild>
                    <Link href="/registro">Crie sua Conta Grátis</Link>
                </Button>
                <ThemeToggle />
            </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center z-10 font-headline">

        <section className="flex flex-col items-center justify-center text-center p-4 w-full pt-24 sm:pt-32">
            <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full max-w-5xl mx-auto">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter">
                    Cole um script. Capture tudo.
                </h1>
                <p className="mt-4 text-lg sm:text-xl md:text-2xl text-muted-foreground tracking-tight max-w-2xl mx-auto">
                    O sistema de captura de dados que funciona em qualquer site, com qualquer formulário.
                </p>

                <div className="mt-12 w-full">
                   <HowItWorksAnimation />
                </div>
            </div>
        </section>

        <section id="how-it-works" className="w-full py-24 sm:py-32">
            <div className="container mx-auto max-w-5xl text-center">
                <div className="grid md:grid-cols-3 gap-8">
                    <Card className="p-8 bg-transparent border-none md:border-border text-left">
                        <h3 className="text-2xl font-bold mb-2">1.</h3>
                        <p className="text-lg">Crie seu formulário do jeito que quiser.</p>
                    </Card>
                     <Card className="p-8 bg-transparent border-none md:border-border text-left">
                        <h3 className="text-2xl font-bold mb-2">2.</h3>
                        <p className="text-lg">Copie o script gerado automaticamente.</p>
                    </Card>
                     <Card className="p-8 bg-transparent border-none md:border-border text-left">
                        <h3 className="text-2xl font-bold mb-2">3.</h3>
                        <p className="text-lg">Cole no seu site. Pronto.</p>
                    </Card>
                </div>
                 <p className="mt-12 text-md text-muted-foreground">
                    A coleta é instantânea. Os dados são seus. O painel é limpo.
                </p>
            </div>
        </section>

        <section id="features" className="w-full py-24 sm:py-32 overflow-hidden">
            <div className="container mx-auto max-w-6xl text-center px-4 mb-16">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">Todos os dados que você pode imaginar.</h2>
            </div>
            <div className="space-y-4">
                <Scroller items={row1} direction="right" speed={50} />
                <Scroller items={row2} direction="left" speed={45} />
                <Scroller items={row3} direction="right" speed={55} />
            </div>
        </section>

        <section id="plans" className="w-full py-24 sm:py-32">
          <div className="container mx-auto max-w-5xl text-center px-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 flex items-center justify-center gap-4">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary"><path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M22 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Painel de leads com:
            </h2>
            <div className="flex justify-center flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
              <span className="flex items-center gap-2"><FileText size={16} /> Histórico completo</span>
              <span className="flex items-center gap-2"><Filter size={16} /> Filtros por formulário</span>
              <span className="flex items-center gap-2"><BarChart size={16} /> Origem da captura</span>
              <span className="flex items-center gap-2"><Download size={16} /> Exportação em CSV</span>
            </div>
            <p className="mt-4 text-md text-muted-foreground">Sem gráficos coloridos. Sem distração. Só os dados que importam.</p>
          </div>
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 items-start justify-center gap-8 w-full max-w-7xl px-4">
            <PlanCard plan={plans[0]} isPopular={false} onSelectPlan={handleSelectPlan} />
            <PlanCard plan={plans[1]} isPopular={true} onSelectPlan={handleSelectPlan} />
            <PlanCard plan={plans[2]} isPopular={false} onSelectPlan={handleSelectPlan} />
          </div>
        </section>
        
        <section id="final-cta" className="w-full py-32 sm:py-48 px-4">
            <div className="container mx-auto max-w-3xl text-center font-mono">
                <p className="text-lg md:text-2xl">Se você tem um site, você tem tráfego.</p>
                <p className="text-lg md:text-2xl mt-2">Com o ScriptLead, você tem controle.</p>
                <p className="text-xl md:text-4xl font-bold mt-8">Crie. Cole. Capture.</p>
                 <Button variant="ghost" size="lg" className="mt-12 text-lg">
                    <Link href="/registro">Começar agora</Link>
                </Button>
            </div>
        </section>
      </main>
        
        <footer className="w-full py-8 text-muted-foreground text-sm z-10 border-t border-border/20 px-4">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-bold">ScriptLead</span>
                <div className="flex items-center gap-4">
                    <Link href="#" className="hover:text-foreground transition-colors">suporte</Link>
                    <Link href="/login" className="hover:text-foreground transition-colors">login</Link>
                </div>
                <span className="text-center sm:text-right">© 2025 ScriptLead. Todos os direitos reservados.</span>
            </div>
        </footer>

        <DynamicBackground />
    </div>
  );
}
