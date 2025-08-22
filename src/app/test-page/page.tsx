
'use client';

import React, { Suspense, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, Zap, Users, Shield, ArrowRight, MessageSquare, X } from 'lucide-react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';


const EmbeddedForm = () => (
    <Card className="w-full max-w-md shadow-2xl shadow-primary/10 bg-[#121212] border-[#444444] rounded-xl p-4 sm:p-8">
        <CardHeader className="text-center p-0">
            <CardTitle className="text-2xl font-bold text-white">Quero acesso antecipado!</CardTitle>
            <CardDescription className="text-[#A0A0A0]">Receba o convite em primeira mão.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-0 mt-6">
            <div className="space-y-2 text-left">
                <Label htmlFor="preview-name" className="text-white text-sm">Nome completo</Label>
                <Input id="preview-name" placeholder="Seu nome" className="bg-[#1F1F1F] border-[#444444] h-11 text-base text-white placeholder:text-muted-foreground" />
            </div>
            <div className="space-y-2 text-left">
                <Label htmlFor="preview-email" className="text-white text-sm">Seu melhor e-mail</Label>
                <Input id="preview-email" type="email" placeholder="voce@empresa.com" className="bg-[#1F1F1F] border-[#444444] h-11 text-base text-white placeholder:text-muted-foreground" />
            </div>
             <div className="space-y-2 text-left">
                <Label htmlFor="preview-job" className="text-white text-sm">Seu cargo</Label>
                <Input id="preview-job" placeholder="Ex: Gestor de Projetos" className="bg-[#1F1F1F] border-[#444444] h-11 text-base text-white placeholder:text-muted-foreground" />
            </div>
             <Button className="w-full h-12 text-base mt-4 bg-[#8B5CF6] hover:bg-[#7c4ee3] text-white shadow-lg shadow-primary/20">
               Garantir minha vaga
            </Button>
        </CardContent>
    </Card>
);


const FloatingForm = () => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <>
            <Button 
                className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-20" 
                onClick={() => setIsVisible(v => !v)}
                aria-label="Abrir formulário"
            >
                {isVisible ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
            </Button>
             <div className={cn(
                "fixed bottom-28 right-6 w-[calc(100%-3rem)] max-w-sm transition-all duration-300 ease-in-out z-10",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}>
                <Card className="w-full shadow-2xl shadow-primary/20 bg-white/5 border-white/10 rounded-xl">
                    <CardHeader className="text-center">
                        <CardTitle className="text-xl font-bold">Quero acesso antecipado!</CardTitle>
                        <CardDescription className="text-gray-400">Deixe seu contato abaixo.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2 text-left">
                            <Label htmlFor="float-name" className="text-gray-300">Nome</Label>
                            <Input id="float-name" placeholder="Seu nome" className="bg-black/40 border-white/20 h-11" />
                        </div>
                        <div className="space-y-2 text-left">
                            <Label htmlFor="float-email" className="text-gray-300">E-mail</Label>
                            <Input id="float-email" type="email" placeholder="voce@empresa.com" className="bg-black/40 border-white/20 h-11" />
                        </div>
                         <Button className="w-full h-11 text-base mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                           Garantir minha vaga
                        </Button>
                    </CardContent>
                </Card>
             </div>
        </>
    );
};

function TestPageContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') || 'embedded';

  return (
    <>
      <Head>
        <title>Fluxo AI - Onde o trabalho flui e a IA organiza.</title>
      </Head>
      <div className="font-sans bg-[#0A0A0A] text-white antialiased">
        
        {/* Header */}
        <header className="sticky top-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-lg border-b border-white/10">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold tracking-tighter text-white">
              Fluxo <span className="text-primary">AI</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Recursos</Link>
              <Link href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Preços</Link>
              <Link href="#" className="text-sm text-gray-300 hover:text-white transition-colors">Contato</Link>
            </nav>
            <Button variant="outline" className="hidden md:flex border-white/20 bg-transparent hover:bg-white/10 hover:text-white">
              Fazer Login
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="overflow-hidden">
          <section className="container mx-auto px-6 py-24 sm:py-32 text-center relative">
            <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#2d2d2d_1px,transparent_1px)] [background-size:32px_32px]"></div>
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary bg-primary/10">Em breve: A revolução da produtividade</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
              Onde o trabalho flui,<br/> e a <span className="text-primary">IA</span> organiza.
            </h1>
            <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-400">
              Cansado de gerenciar tarefas em planilhas e perder o controle? O Fluxo AI automatiza o seu workflow, prioriza tarefas e entrega relatórios inteligentes para que você foque no que realmente importa.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" className="h-12 text-base bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                Entrar na lista de espera <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
             <div className="mt-16" data-ai-hint="dashboard interface">
                 <Image 
                    src="https://placehold.co/1200x600.png"
                    width={1200}
                    height={600}
                    alt="Dashboard do Fluxo AI"
                    className="rounded-xl border border-white/10 shadow-2xl shadow-black/50"
                 />
            </div>
          </section>

          {/* Features Section */}
          <section className="py-24 bg-[#111111] border-y border-white/10">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter">Esqueça o caos. Abrace a clareza.</h2>
                    <p className="mt-4 max-w-xl mx-auto text-gray-400">O Fluxo AI não é mais uma ferramenta. É o seu novo centro de comando.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-8 bg-white/5 rounded-lg border border-white/10">
                        <Zap className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h3 className="font-bold text-xl">Automação Inteligente</h3>
                        <p className="text-gray-400 mt-2 text-sm">Crie regras, automatize tarefas repetitivas e deixe que a nossa IA trabalhe por você 24/7.</p>
                    </div>
                     <div className="p-8 bg-white/5 rounded-lg border border-white/10">
                        <Users className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h3 className="font-bold text-xl">Colaboração em Tempo Real</h3>
                        <p className="text-gray-400 mt-2 text-sm">Delegue tarefas, comente em projetos e veja o progresso da sua equipe, tudo em um só lugar.</p>
                    </div>
                     <div className="p-8 bg-white/5 rounded-lg border border-white/10">
                        <Shield className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h3 className="font-bold text-xl">Relatórios Preditivos</h3>
                        <p className="text-gray-400 mt-2 text-sm">Nossa IA analisa seus dados e prevê gargalos antes que eles aconteçam, mantendo seus projetos no prazo.</p>
                    </div>
                </div>
            </div>
          </section>

          {/* Form Section */}
          <section id="form-container" className="py-24 sm:py-32">
            <div className="container mx-auto px-6 max-w-4xl grid md:grid-cols-2 gap-12 items-center">
                <div className="text-left">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Seja o primeiro a saber.</h2>
                    <p className="mt-4 text-gray-400">
                        Estamos a preparar o lançamento e os primeiros utilizadores terão condições especiais e acesso vitalício a recursos exclusivos. Deixe o seu contato para garantir sua vaga.
                    </p>
                    <ul className="mt-6 space-y-3 text-gray-300">
                        <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Acesso prioritário no lançamento.</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Desconto exclusivo de 50% no primeiro ano.</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Acesso ao canal direto com os fundadores.</li>
                    </ul>
                </div>
                 {mode === 'embedded' && <EmbeddedForm />}
            </div>
          </section>

        </main>
        
        {mode === 'floating' && <FloatingForm />}
        
        {/* Footer */}
        <footer className="bg-[#111111] border-t border-white/10">
          <div className="container mx-auto px-6 py-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Fluxo AI. Todos os direitos reservados.</p>
             <p className="mt-2">Esta é uma página de demonstração para testar a incorporação de formulários.</p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default function TestPage() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <TestPageContent />
        </Suspense>
    );
}
