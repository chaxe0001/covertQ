
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { User, Type, MapPin, Hash, Paperclip, Mic, Pilcrow, Calendar, Star, FileText, MousePointerClick, BarChart, Download } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import Image from 'next/image';

const dataTypes = [
  { icon: User, text: 'Nome' },
  { icon: Type, text: 'Email' },
  { icon: MapPin, text: 'Localização' },
  { icon: Hash, text: 'CPF' },
  { icon: Paperclip, text: 'Arquivo' },
  { icon: Mic, text: 'Áudio' },
  { icon: Pilcrow, text: 'Assinatura' },
  { icon: Calendar, text: 'Data/Hora' },
  { icon: Type, text: 'Mensagem' },
  { icon: Star, text: 'Avaliação' },
];

export default function Home() {

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden text-foreground bg-background">
      <header className="absolute top-0 left-0 right-0 z-20 p-4 sm:p-6">
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/" passHref>
                <span className="text-xl font-bold">LeadPlug</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link href="#how-it-works" className="hover:text-primary transition-colors">Como Funciona</Link>
                <Link href="#features" className="hover:text-primary transition-colors">Recursos</Link>
                <Link href="#" className="hover:text-primary transition-colors">Suporte</Link>
                <Link href="#" className="hover:text-primary transition-colors">Login</Link>
            </nav>
            <div className="flex items-center gap-2">
                <Button asChild>
                    <Link href="/plans">Crie sua Conta Grátis</Link>
                </Button>
                <ThemeToggle />
            </div>
        </div>
    </header>

        <main className="flex flex-1 flex-col items-center z-10 font-headline">

            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center min-h-screen p-4 w-full max-w-5xl mx-auto">
                <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full">
                    <h1 className="text-8xl md:text-9xl font-bold tracking-tighter">
                        LeadPlug
                    </h1>
                    <p className="mt-4 text-2xl md:text-3xl text-muted-foreground tracking-tight">
                        Cole um script. Capture tudo.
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
                <div className="container mx-auto max-w-5xl">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {dataTypes.map((item, index) => (
                             <Card key={index} className="p-4 bg-transparent border-border/80">
                                <div className="flex items-center gap-3">
                                    <item.icon className="w-5 h-5 text-muted-foreground" />
                                    <span className="font-medium">{item.text}</span>
                                </div>
                            </Card>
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
                </div>
            </section>

            {/* Final CTA Section */}
            <section id="final-cta" className="w-full py-32 sm:py-48">
                <div className="container mx-auto max-w-3xl text-center font-mono">
                    <p className="text-xl md:text-2xl">Se você tem um site, você tem tráfego.</p>
                    <p className="text-xl md:text-2xl mt-2">Com o LeadPlug, você tem controle.</p>
                    <p className="text-2xl md:text-4xl font-bold mt-8">Crie. Cole. Capture.</p>
                     <Button variant="ghost" size="lg" className="mt-12 text-lg">
                        <Link href="/plans">Começar agora</Link>
                    </Button>
                </div>
            </section>
        </main>
        
        <footer className="w-full py-8 text-muted-foreground text-sm z-10 border-t border-border/20">
            <div className="container mx-auto flex items-center justify-between">
                <span className="font-bold">LeadPlug</span>
                <div className="flex items-center gap-4">
                    <Link href="#" className="hover:text-foreground transition-colors">suporte</Link>
                    <Link href="#" className="hover:text-foreground transition-colors">login</Link>
                </div>
                <span>© 2025 LeadPlug. Todos os direitos reservados.</span>
            </div>
        </footer>

        <DynamicBackground />
    </div>
  );
}
