
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DynamicBackground } from '@/components/dynamic-background';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [goal, setGoal] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal.trim()) {
      // Navigate to a new page or handle the goal
      // For now, let's just log it to the console
      console.log('User wants to become:', goal);
      // Example navigation:
      // router.push(`/journey?goal=${encodeURIComponent(goal)}`);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
        <header className="fixed top-0 left-0 right-0 z-10 p-4 sm:p-6 flex justify-between items-center">
            <Link href="/plans" passHref>
              <Button variant="ghost">Planos</Button>
            </Link>
            <div className="animate-fade-in-down opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
                <ThemeToggle />
            </div>
        </header>
        <main className="flex flex-1 flex-col items-center justify-center p-4 text-center z-0">
            <div className="animate-fade-in-up opacity-0 [animation-fill-mode:forwards] w-full max-w-xl">
                <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight">
                    O que você quer se tornar?
                </h1>
                
                <form onSubmit={handleSubmit} className="mt-8 w-full">
                    <div className="relative">
                        <Input
                            type="text"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            placeholder="ex: um astronauta, ninja, mais confiante, invisível..."
                            className="h-14 w-full rounded-full bg-background/50 pl-6 pr-16 text-lg"
                        />
                        <Button type="submit" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full glow-effect">
                            <ArrowRight className="h-5 w-5" />
                        </Button>
                    </div>
                </form>

                <p className="mt-4 text-sm text-muted-foreground">
                  Seu desejo molda o mundo. E a IA faz ele acontecer.
                </p>
            </div>
        </main>
      <DynamicBackground />
    </div>
  );
}
