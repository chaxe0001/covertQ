

'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, Zap, Users, Shield, ArrowRight, MessageSquare, X, Flame } from 'lucide-react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import ConvertIQTracker from '@/lib/tracking';
import ABTestManager from '@/lib/ab-test-manager';


const DemoForm = () => (
    <Card className="w-full max-w-md shadow-2xl shadow-primary/10 bg-[#121212] border-[#444444] rounded-xl p-4 sm:p-8">
        <CardHeader className="text-center p-0">
            <CardTitle className="text-2xl font-bold text-white">Garanta sua Vaga no Lançamento</CardTitle>
            <CardDescription className="text-[#A0A0A0]">Receba acesso prioritário e 50% de desconto.</CardDescription>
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
             <Button id="ab-test-target-button" className="w-full h-12 text-base mt-4 bg-[#8B5CF6] hover:bg-[#7c4ee3] text-white shadow-lg shadow-primary/20">
               Quero meu Acesso VIP
            </Button>
        </CardContent>
    </Card>
);

const VisitorFeed = () => {
    const [visitors, setVisitors] = useState([]);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setVisitors(prev => [{ id: Date.now(), score: Math.floor(Math.random() * 60) + 40 }, ...prev.slice(0, 4)]);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
         <div className="absolute top-4 right-4 w-64 space-y-2 z-10">
            {visitors.map(v => (
                <div key={v.id} className="bg-background/50 backdrop-blur-sm border border-border/20 rounded-lg p-2 text-xs text-white animate-fade-in-down">
                    <p>Novo visitante! <span className="font-bold text-primary">Score: {v.score}</span></p>
                </div>
            ))}
        </div>
    );
};


function TestPageContent() {
  const [showExitIntent, setShowExitIntent] = useState(false);

  useEffect(() => {
    // Inicializa o tracker do ConvertIQ
    const tracker = new ConvertIQTracker("YOUR_API_KEY");
    
    // Inicializa o A/B Test Manager
    const abTester = new ABTestManager();
    abTester.initializeTests();

    const handleMouseOut = (e) => {
      if (e.clientY <= 0) {
        setShowExitIntent(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseOut);

    return () => {
        document.removeEventListener('mouseleave', handleMouseOut);
    }
  }, []);

  return (
    <>
      <Head>
        <title>Curso Excel Master - Do Básico ao VBA em 30 dias</title>
      </Head>
      <div className="font-sans bg-[#0A0A0A] text-white antialiased">
        {showExitIntent && (
             <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-fade-in-down">
                <div className="bg-background border border-primary/50 p-8 rounded-xl max-w-lg text-center">
                    <h2 className="text-3xl font-bold font-headline">Espera! Não vá ainda...</h2>
                    <p className="text-muted-foreground mt-2">Você está a um passo de dominar o Excel. Deixe-nos dar um empurrão final.</p>
                    <p className="text-4xl font-bold text-primary mt-4">20% DE DESCONTO</p>
                    <p className="mt-1">Apenas para você, válido por 10 minutos.</p>
                    <Button size="lg" className="mt-6 h-12 text-lg" onClick={() => setShowExitIntent(false)}>Eu Quero o Desconto!</Button>
                    <Button variant="link" size="sm" className="block mx-auto mt-2 text-muted-foreground" onClick={() => setShowExitIntent(false)}>Não, obrigado.</Button>
                </div>
            </div>
        )}

        <VisitorFeed />
        
        {/* Hero Section */}
        <main className="overflow-hidden">
          <section className="container mx-auto px-6 py-24 sm:py-32 text-center relative">
            <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#2d2d2d_1px,transparent_1px)] [background-size:32px_32px]"></div>
             <Badge className="mb-4 text-base">De R$497 por apenas 12x de R$29,90</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
             Domine o Excel e Seja Disputado pelas Empresas
            </h1>
            <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-400">
              Do zero absoluto ao VBA. Crie dashboards, automatize tarefas e transforme sua carreira em 30 dias com o método que já formou mais de 5.000 alunos.
            </p>
             <div className="mt-16 relative w-full max-w-4xl mx-auto aspect-video rounded-xl border border-primary/30 shadow-2xl shadow-primary/10">
                <Image 
                    src="https://picsum.photos/seed/excel-vsl/1200/675"
                    fill
                    alt="VSL do Curso Excel Master"
                    className="rounded-xl"
                />
                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                     <Button size="icon" className="h-20 w-20 bg-white/20 backdrop-blur-sm"><PlayIcon className="h-10 w-10 text-white" /></Button>
                 </div>
                 <div className="absolute bottom-4 left-4 p-2 rounded-lg bg-background/50 backdrop-blur-sm border border-border/20 z-10">
                    <p className="text-xs text-white flex items-center gap-2"><Flame className="text-primary h-4 w-4" /> Seu Score de Interesse: 73</p>
                 </div>
            </div>
          </section>

          {/* Form Section */}
          <section id="form-container" className="py-24 sm:py-32 bg-[#111111] border-y border-white/10">
            <div className="container mx-auto px-6 max-w-4xl grid md:grid-cols-2 gap-12 items-center">
                <div className="text-left">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Sua vaga está quase garantida.</h2>
                    <p className="mt-4 text-gray-400">
                       Preencha os dados ao lado para finalizar sua matrícula com o preço promocional e receber acesso imediato a todo o conteúdo do curso.
                    </p>
                    <ul className="mt-6 space-y-3 text-gray-300">
                        <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Acesso vitalício ao curso e atualizações.</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Certificado de conclusão reconhecido.</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Comunidade exclusiva de alunos.</li>
                         <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-primary"/> Garantia incondicional de 7 dias.</li>
                    </ul>
                </div>
                 <DemoForm />
            </div>
          </section>

        </main>
        
        {/* Footer */}
        <footer className="bg-[#0A0A0A]">
          <div className="container mx-auto px-6 py-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Curso Excel Master. Todos os direitos reservados.</p>
             <p className="mt-2">Esta é uma página de demonstração para o ConvertIQ.</p>
          </div>
        </footer>
      </div>
    </>
  );
}

const PlayIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M8 5v14l11-7z" />
  </svg>
);


export default function TestPage() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <TestPageContent />
        </Suspense>
    );
}
