
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowRight, BrainCircuit, Code, FileDown, FileText, Globe, PenTool, Pilcrow, RadioTower, Send, ShieldQuestion, Users, Wifi, Zap } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function Home() {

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
                    <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Você escreve a intenção. Nós moldamos o formulário.
                        <br />
                        Um script. Um clique. Um novo canal de dados.
                    </p>

                    <form className="mt-8 w-full max-w-xl mx-auto">
                        <div className="relative">
                            <Input
                                type="text"
                                placeholder="ex: dados precisos, intenções, oportunidades invisíveis..."
                                className="h-14 w-full rounded-full bg-background/50 pl-6 pr-48 text-lg"
                            />
                            <Button type="submit" size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 rounded-full glow-effect">
                                Gerar demonstração
                            </Button>
                        </div>
                    </form>
                </div>
            </section>

             {/* O que é o LeadPlug? Section */}
            <section id="about" className="w-full py-20 sm:py-24 text-center">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-3xl font-bold font-headline">LeadPlug é um sistema de coleta inteligente de dados.</h2>
                    <p className="text-muted-foreground mt-4">
                        Cole um único script no seu site e transforme qualquer interação em lead qualificado, com dados avançados processados em tempo real.
                    </p>
                    <p className="mt-4 font-semibold text-lg">Leve. Invisível. Modular.</p>
                </div>
            </section>


            {/* Como Funciona Section */}
            <section id="how-it-works" className="w-full py-20 sm:py-24">
                <div className="container mx-auto max-w-6xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-12">Como funciona?</h2>
                    <Carousel
                        opts={{
                            align: "start",
                        }}
                        className="w-full"
                        >
                        <CarouselContent>
                            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                                <Card className="h-full bg-transparent border-border/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3"><PenTool className="w-6 h-6 text-primary"/>1. Criação Inteligente</CardTitle>
                                    </CardHeader>
                                    <CardContent><p className="text-left">Escolha os campos. Personalize tudo. Sem código.</p></CardContent>
                                </Card>
                            </CarouselItem>
                            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                                <Card className="h-full bg-transparent border-border/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3"><Code className="w-6 h-6 text-primary"/>2. Script Gerado</CardTitle>
                                    </CardHeader>
                                    <CardContent><p className="text-left">Um código leve pronto para ser colado no seu site.</p></CardContent>
                                </Card>
                            </CarouselItem>
                            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                               <Card className="h-full bg-transparent border-border/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3"><Send className="w-6 h-6 text-primary"/>3. Injeção Invisível</CardTitle>
                                    </CardHeader>
                                    <CardContent><p className="text-left">O formulário aparece como se fosse nativo.</p></CardContent>
                                </Card>
                            </CarouselItem>
                            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                                <Card className="h-full bg-transparent border-border/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3"><FileDown className="w-6 h-6 text-primary"/>4. Coleta Total</CardTitle>
                                    </CardHeader>
                                    <CardContent><p className="text-left">Receba nome, IP, localização, UTM, arquivos e mais.</p></CardContent>
                                </Card>
                            </CarouselItem>
                             <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                                <Card className="h-full bg-transparent border-border/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3"><BrainCircuit className="w-6 h-6 text-primary"/>5. Painel Limpo</CardTitle>
                                    </CardHeader>
                                    <CardContent><p className="text-left">Acompanhe tudo em tempo real, com filtros e exportações.</p></CardContent>
                                </Card>
                            </CarouselItem>
                        </CarouselContent>
                        <CarouselPrevious className="ml-12" />
                        <CarouselNext className="mr-12" />
                    </Carousel>
                </div>
            </section>

             {/* O que captura Section */}
            <section id="features" className="w-full py-20 sm:py-24 bg-background/50">
                <div className="container mx-auto max-w-5xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-12">O que você pode capturar?</h2>
                     <div className="flex flex-wrap items-center justify-center gap-4 text-lg">
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20"><Globe className="w-5 h-5 text-primary" /> IP</div>
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20"><RadioTower className="w-5 h-5 text-primary" /> Localização</div>
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20"><Zap className="w-5 h-5 text-primary" /> UTM</div>
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20"><Users className="w-5 h-5 text-primary" /> CPF</div>
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20"><FileText className="w-5 h-5 text-primary" /> Arquivos</div>
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20"><Pilcrow className="w-5 h-5 text-primary" /> Assinatura</div>
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">... e mais</div>
                    </div>
                </div>
            </section>
            
            {/* Dashboard Preview Section */}
            <section id="dashboard" className="w-full py-20 sm:py-24">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">O painel não é só onde você vê os dados. <br /> É onde você entende quem está chegando.</h2>
                    <div className="bg-transparent p-4 rounded-lg">
                        <Image src="https://placehold.co/1200x600.png" alt="Dashboard Preview" width={1200} height={600} className="rounded-lg shadow-2xl border-2 border-primary/20" data-ai-hint="dashboard analytics" />
                    </div>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                        <Card className="p-4 text-center bg-transparent border-border/20">
                            <h3 className="font-bold">Formulários por campanhas</h3>
                        </Card>
                         <Card className="p-4 text-center bg-transparent border-border/20">
                            <h3 className="font-bold">Exportação em CSV</h3>
                        </Card>
                         <Card className="p-4 text-center bg-transparent border-border/20">
                            <h3 className="font-bold">Histórico detalhado</h3>
                        </Card>
                         <Card className="p-4 text-center bg-transparent border-border/20">
                            <h3 className="font-bold">Visualizador de origem</h3>
                        </Card>
                         <Card className="p-4 text-center bg-transparent border-border/20">
                            <h3 className="font-bold">Filtros inteligentes</h3>
                        </Card>
                         <Card className="p-4 text-center bg-transparent border-border/20">
                            <h3 className="font-bold">Pronto para integrações</h3>
                        </Card>
                    </div>
                </div>
            </section>

             {/* Recursos avançados Section */}
            <section id="advanced-features" className="w-full py-20 sm:py-24 bg-background/50">
                <div className="container mx-auto max-w-5xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-headline mb-12">Recursos avançados e o futuro do projeto</h2>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <h3 className="font-bold text-lg">🔌 Integração com SimulaFunil</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <h3 className="font-bold text-lg">🔁 Webhooks, Zapier, Slack</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <h3 className="font-bold text-lg">🧠 Captura de contexto</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <h3 className="font-bold text-lg">📲 WhatsApp automático</h3>
                        </Card>
                        <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <h3 className="font-bold text-lg">📈 Leads virando jornadas</h3>
                        </Card>
                         <Card className="p-6 text-left bg-transparent border-border/20 transition-all hover:border-primary/50 hover:bg-primary/5">
                            <h3 className="font-bold text-lg">🧩 Embeds flexíveis</h3>
                        </Card>
                    </div>
                </div>
            </section>


            {/* Final CTA Section */}
            <section id="final-cta" className="w-full py-20 sm:py-32">
                <div className="container mx-auto max-w-3xl text-center">
                    <h2 className="text-4xl md:text-6xl font-bold font-headline">LeadPlug é para quem entende que dados são ativos.</h2>
                    <p className="mt-4 text-lg text-muted-foreground">Você já tem visitantes. Agora você tem inteligência para capturar tudo.</p>
                     <Button size="lg" className="mt-8 glow-effect">
                        <Link href="/plans">Começar com um formulário</Link>
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </section>
        </main>
      <DynamicBackground />
    </div>
  );
}

    