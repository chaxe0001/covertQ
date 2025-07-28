
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowRight, BrainCircuit, Code, FileText, Globe, MapPin, Mic, PenTool, Phone, Pilcrow, Send, Users, Wifi } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const heroPhrases = [
    'atenção',
    'intenção',
    'dados',
    'leads perfeitos'
];

export default function Home() {
    const [phraseIndex, setPhraseIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
        setPhraseIndex((prevIndex) => (prevIndex + 1) % heroPhrases.length);
        }, 2000); // Change phrase every 2 seconds

        return () => clearInterval(intervalId);
    }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
        <header className="fixed top-0 left-0 right-0 z-20 p-4 sm:p-6 flex justify-between items-center">
            <Link href="/plans" passHref>
              <Button variant="ghost">Planos</Button>
            </Link>
            <div className="animate-fade-in-down opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
                <ThemeToggle />
            </div>
        </header>

        <main className="flex flex-1 flex-col items-center z-10">

            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center text-center min-h-screen p-4 w-full max-w-4xl mx-auto">
                <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full">
                    <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight">
                        O que você quer capturar?
                    </h1>
                     <h2 className="text-5xl md:text-7xl font-bold font-headline tracking-tight text-primary mt-2 h-20">
                        {heroPhrases[phraseIndex]}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Um script. Uma linha. E seu site começa a pensar.
                    </p>
                    
                    <form className="mt-8 w-full max-w-xl mx-auto">
                        <div className="relative">
                            <Input
                                type="text"
                                placeholder="ex: nome, email, localização, IP, arquivos..."
                                className="h-14 w-full rounded-full bg-background/50 pl-6 pr-48 text-lg"
                            />
                            <Button type="submit" size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 rounded-full glow-effect">
                                Criar meu script inteligente
                            </Button>
                        </div>
                    </form>

                    <p className="mt-4 text-sm text-muted-foreground">
                      Sem plugins. Sem back-end. Sem limites.
                    </p>
                </div>
            </section>

            {/* Como Funciona Section */}
            <section id="how-it-works" className="w-full py-20 sm:py-32">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-12">Copie. Cole. Controle tudo.</h2>
                    <div className="relative flex flex-col items-start gap-12 pl-8">
                         <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border/50" />
                        
                        <div className="flex items-start gap-6 text-left relative">
                            <div className="absolute left-[-32px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                                <PenTool className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">Crie seu formulário com IA</h3>
                                <p className="text-muted-foreground mt-2">Monte campos personalizados com ajuda inteligente.</p>
                            </div>
                        </div>

                         <div className="flex items-start gap-6 text-left relative">
                            <div className="absolute left-[-32px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                                <Code className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">Receba um script sob medida</h3>
                                <p className="text-muted-foreground mt-2">Um código leve, rápido e invisível.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 text-left relative">
                            <div className="absolute left-[-32px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                                <Send className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">Cole no seu site, blog ou página</h3>
                                <p className="text-muted-foreground mt-2">Em segundos, tudo integrado.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 text-left relative">
                            <div className="absolute left-[-32px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                                <BrainCircuit className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">Visualize os dados em tempo real</h3>
                                <p className="text-muted-foreground mt-2">Leads com origem, IP, localização e mais.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

             {/* O que captura Section */}
            <section id="features" className="w-full py-20 sm:py-32 bg-background/50">
                <div className="container mx-auto max-w-5xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-12">O que ele captura?</h2>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <Users className="h-8 w-8 mb-4 text-primary" />
                            <h3 className="font-bold text-lg">Nome, email, telefone, CPF</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <FileText className="h-8 w-8 mb-4 text-primary" />
                            <h3 className="font-bold text-lg">Arquivos, links, áudios</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                             <Globe className="h-8 w-8 mb-4 text-primary" />
                            <h3 className="font-bold text-lg">IP, localização, referrer</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                             <Pilcrow className="h-8 w-8 mb-4 text-primary" />
                            <h3 className="font-bold text-lg">Data/hora, nota, assinatura</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <MapPin className="h-8 w-8 mb-4 text-primary" />
                            <h3 className="font-bold text-lg">UTM e origem de campanha</h3>
                        </Card>
                         <Card className="p-6 text-left bg-primary/10 border-primary/20 transition-all hover:border-primary/50">
                            <p className="text-lg font-medium text-primary-foreground h-full flex items-center justify-center">"Se está no seu formulário, ele chega no seu painel."</p>
                        </Card>
                    </div>
                </div>
            </section>
            
            {/* Dashboard Preview Section */}
            <section id="dashboard" className="w-full py-20 sm:py-32">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">Seu novo centro de inteligência de leads</h2>
                    <div className="bg-transparent p-4 rounded-lg">
                        <Image src="https://placehold.co/1200x600.png" alt="Dashboard Preview" width={1200} height={600} className="rounded-lg shadow-2xl border-2 border-primary/20" data-ai-hint="dashboard analytics" />
                    </div>
                </div>
            </section>


            {/* Final CTA Section */}
            <section id="final-cta" className="w-full py-20 sm:py-32">
                <div className="container mx-auto max-w-3xl text-center">
                    <h2 className="text-4xl md:text-6xl font-bold font-headline">Um simples script pode mudar o destino do seu negócio.</h2>
                    <p className="mt-4 text-lg text-muted-foreground">O LeadPlug transforma visitantes em dados. E dados em decisões.</p>
                     <Button size="lg" className="mt-8 glow-effect">
                        <Link href="/plans">Ver Planos e Começar</Link>
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </section>
        </main>
      <DynamicBackground />
    </div>
  );
}
