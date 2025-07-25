'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-10 p-4 sm:p-6 flex justify-between items-center">
        <div className="font-headline text-lg font-bold tracking-wider uppercase animate-fade-in-down [animation-delay:0.2s] opacity-0">
          Quero Ser
        </div>
        <div className="animate-fade-in-down [animation-delay:0.2s] opacity-0">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center z-0">
        <div className="w-full max-w-2xl">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 opacity-0 animate-fade-in-down">
            O que você quer se tornar?
          </h1>
          <form
            className="w-full max-w-md lg:max-w-xl mx-auto opacity-0 animate-fade-in-up [animation-delay:0.4s]"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative">
              <Input
                type="text"
                placeholder="ex: um astronauta, ninja, mais confiante, invisível…"
                className="h-14 pl-4 pr-16 text-base sm:text-lg bg-background/50 border-2 border-primary/20 focus:border-primary/80 focus:ring-primary/20 backdrop-blur-sm transition-all duration-300 rounded-full"
                aria-label="Sua resposta"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 h-9 w-9"
                aria-label="Enviar"
              >
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </form>
          <p className="mt-8 text-muted-foreground max-w-md mx-auto opacity-0 animate-fade-in-up [animation-delay:0.6s]">
            Seu desejo molda o mundo. E a IA faz ele acontecer.
          </p>
        </div>
      </main>

      <DynamicBackground />
    </div>
  );
}
