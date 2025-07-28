
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { User, Type, MapPin, Hash, Paperclip, Mic, Pilcrow, Calendar, Star, FileText, MousePointerClick, BarChart, Download, ArrowLeft, CheckCircle2, Zap, Flame, Gem, Users, RadioTower, ShieldQuestion, BrainCircuit, Bot, Infinity, FileDown, Globe, Phone, Building, Briefcase, MessageSquare, List, CheckSquare, ChevronDown, Video, Link as LinkIcon, Palette, Clock, Timer, GitBranch, Terminal, Shield, Fingerprint, LocateFixed, Waypoints, Target, Scan, UserCheck, Mail, CaseSensitive, ListOrdered, CircleDot, Square, SlidersHorizontal, Image as ImageIcon, VideoIcon, Signature, PaintBucket, Route, UserRound, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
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

export default function Home() {

  const handleSelectPlan = (planName: string) => {
    // Logic to handle plan selection
    console.log(`${planName} selected`);
    // You might want to redirect to a signup page, for example:
    // router.push(`/signup?plan=${planName}`);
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
        { icon: FileDown, text: 'CSV incluso' },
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
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden text-foreground">
      <header className="absolute top-0 left-0 right-0 z-20 p-4 sm:p-6">
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/" passHref>
                <span className="text-xl font-bold">LeadPlug</span>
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

            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center min-h-screen p-4 w-full max-w-5xl mx-auto">
                <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full">
                    <h1 className="text-6xl md:text-7xl font-bold tracking-tighter">
                        Cole um script. Capture tudo.
                    </h1>
                    <p className="mt-4 text-xl md:text-2xl text-muted-foreground tracking-tight max-w-2xl mx-auto">
                        O sistema de captura de dados que funciona em qualquer site, com qualquer formulário.
                    </p>

                    <div className="mt-12 w-full max-w-md mx-auto">
                        <Input
                            type="text"
                            placeholder="ex: nome, localização, intenção, arquivos..."
                            className="h-12 w-full rounded-md bg-background/50 text-center text-lg border-2 border-border focus:border-primary transition-colors"
                        />
                        <p className="mt-4 text-xs text-muted-foreground">
                            Nenhuma configuração. Nenhuma linha de código.
                        </p>
                    </div>
                </div>
            </section>

             {/* Sobre Section */}
            <section id="about" className="w-full py-24 sm:py-32">
                <div className="container mx-auto max-w-5xl">
                   <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="text-left">
                            <p className="text-2xl md:text-3xl leading-tight">
                                O LeadPlug é um sistema de coleta embutida.
                                Crie um formulário. Cole um script. Veja os dados fluírem para o seu painel.
                            </p>
                        </div>
                        <div className="bg-muted/30 p-4 rounded-lg border border-border">
                            <pre className="text-sm text-foreground overflow-x-auto">
                                <code>
                                    &lt;script src="https://leadplug.io/v1/script.js"&gt;&lt;/script&gt;<br/>
                                    &lt;script&gt;<br/>
                                    &nbsp;&nbsp;LeadPlug.init(&#123;<br/>
                                    &nbsp;&nbsp;&nbsp;&nbsp;formId: 'seu-id-unico',<br/>
                                    &nbsp;&nbsp;&nbsp;&nbsp;target: '#meu-form-div'<br/>
                                    &nbsp;&nbsp;&#125;);<br/>
                                    &lt;/script&gt;
                                </code>
                            </pre>
                        </div>
                   </div>
                </div>
            </section>


            {/* Como Funciona Section */}
            <section id="how-it-works" className="w-full py-24 sm:py-32">
                <div className="container mx-auto max-w-5xl text-center">
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="p-8 bg-transparent border-border text-left">
                            <h3 className="text-2xl font-bold mb-2">1.</h3>
                            <p className="text-lg">Crie seu formulário do jeito que quiser.</p>
                        </Card>
                         <Card className="p-8 bg-transparent border-border text-left">
                            <h3 className="text-2xl font-bold mb-2">2.</h3>
                            <p className="text-lg">Copie o script gerado automaticamente.</p>
                        </Card>
                         <Card className="p-8 bg-transparent border-border text-left">
                            <h3 className="text-2xl font-bold mb-2">3.</h3>
                            <p className="text-lg">Cole no seu site. Pronto.</p>
                        </Card>
                    </div>
                     <p className="mt-12 text-md text-muted-foreground">
                        A coleta é instantânea. Os dados são seus. O painel é limpo.
                    </p>
                </div>
            </section>

             {/* Tipos de Dados Suportados Section */}
            <section id="features" className="w-full py-24 sm:py-32">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Todos os dados que você pode imaginar.</h2>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                            De campos básicos a coletas automáticas e invisíveis, o LeadPlug captura tudo.
                        </p>
                    </div>
                    <div className="space-y-12">
                        {Object.entries(dataTypes).map(([category, items]) => (
                            <div key={category}>
                                <h3 className="text-2xl font-bold font-headline mb-6 text-center">{category}</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                    {items.map((item, index) => (
                                        <Card key={index} className="p-4 bg-transparent border-border/80 transition-all duration-300 hover:border-primary/50 hover:bg-muted/30 hover:-translate-y-1">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-primary/10 rounded-md">
                                                    <item.icon className="w-5 h-5 text-primary" />
                                                </div>
                                                <span className="font-medium">{item.text}</span>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Dashboard Preview Section */}
            <section id="dashboard" className="w-full py-24 sm:py-32">
                <div className="container mx-auto max-w-5xl text-center">
                    <div className="bg-muted/20 p-4 rounded-lg border-2 border-border/50">
                        <Image src="https://placehold.co/1200x600.png" alt="Dashboard Preview" width={1200} height={600} className="rounded-lg shadow-2xl filter grayscale" data-ai-hint="dashboard analytics" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mt-12">📊 Painel de leads com:</h2>
                    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
                       <div className="flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> Histórico completo</div>
                       <div className="flex items-center gap-2"><MousePointerClick className="w-5 h-5 text-primary" /> Filtros por formulário</div>
                       <div className="flex items-center gap-2"><BarChart className="w-5 h-5 text-primary" /> Origem da captura</div>
                       <div className="flex items-center gap-2"><Download className="w-5 h-5 text-primary" /> Exportação em CSV</div>
                    </div>
                    <p className="mt-8 text-muted-foreground">Sem gráficos coloridos. Sem distração. Só os dados que importam.</p>

                    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full max-w-4xl mx-auto mt-24">
                        <PlanCard plan={plans[0]} isPopular={false} onSelectPlan={handleSelectPlan} />
                        <PlanCard plan={plans[1]} isPopular={true} onSelectPlan={handleSelectPlan} />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section id="final-cta" className="w-full py-32 sm:py-48">
                <div className="container mx-auto max-w-3xl text-center font-mono">
                    <p className="text-xl md:text-2xl">Se você tem um site, você tem tráfego.</p>
                    <p className="text-xl md:text-2xl mt-2">Com o LeadPlug, você tem controle.</p>
                    <p className="text-2xl md:text-4xl font-bold mt-8">Crie. Cole. Capture.</p>
                     <Button variant="ghost" size="lg" className="mt-12 text-lg">
                        <Link href="/registro">Começar agora</Link>
                    </Button>
                </div>
            </section>
        </main>
        
        <footer className="w-full py-8 text-muted-foreground text-sm z-10 border-t border-border/20">
            <div className="container mx-auto flex items-center justify-between">
                <span className="font-bold">LeadPlug</span>
                <div className="flex items-center gap-4">
                    <Link href="#" className="hover:text-foreground transition-colors">suporte</Link>
                    <Link href="/login" className="hover:text-foreground transition-colors">login</Link>
                </div>
                <span>© 2025 LeadPlug. Todos os direitos reservados.</span>
            </div>
        </footer>

        <DynamicBackground />
    </div>
  );
}
