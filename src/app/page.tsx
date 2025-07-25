
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
        <header className="fixed top-0 left-0 right-0 z-10 p-4 sm:p-6 flex justify-end items-center">
            <div className="animate-fade-in-down opacity-0 [animation-delay:0.2s]">
                <ThemeToggle />
            </div>
        </header>
        <main className="flex flex-1 flex-col items-center justify-center p-4 text-center z-0">
            <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards]">
                <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-primary/90 to-primary">
                    Quero Ser
                </h1>
                <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                    Sua jornada de autodescoberta e transformação começa aqui.
                </p>
                <div className="mt-8 flex justify-center">
                    <Link href="/plans">
                        <Button size="lg" className="glow-effect">
                            Ver Planos
                            <ArrowRight className="ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </main>
      <DynamicBackground />
    </div>
  );
}
