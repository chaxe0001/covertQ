
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { generateDashboard, type DashboardOutput } from '@/ai/flows/dashboard-flow';
import { DynamicBackground } from '@/components/dynamic-background';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ArrowLeft, Heart, Zap, Wind, BrainCircuit, Sparkles, Palette, Music, Clapperboard } from 'lucide-react';

function DashboardContent() {
    const searchParams = useSearchParams();
    const desire = searchParams.get('desejo');
    const [dashboardData, setDashboardData] = useState<DashboardOutput | null>(null);
    const [ritualCompleted, setRitualCompleted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (desire) {
            generateDashboard({ desire })
                .then(setDashboardData)
                .catch((err) => {
                    console.error(err);
                    setError('Houve um erro ao carregar seu mundo. Tente novamente.');
                });
        }
    }, [desire]);

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
                <p className="text-destructive text-lg">{error}</p>
                <Link href="/" passHref>
                    <Button className="mt-4">Voltar ao Início</Button>
                </Link>
            </div>
        );
    }

    if (!dashboardData) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg animate-pulse">Desvendando seu universo...</p>
            </div>
        );
    }

    const { impactMessage, mainAction, dailyRitual, mentor, ambience } = dashboardData;

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in-up">
             <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-20">
                <Link href="/" passHref>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-background/20 backdrop-blur-sm">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <div className="text-right p-2 rounded-lg bg-background/20 backdrop-blur-sm">
                    <p className="text-sm text-muted-foreground">Você quer ser</p>
                    <p className="font-bold text-primary capitalize">{desire}</p>
                </div>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl w-full z-10 mt-24 lg:mt-0">
                
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <Card className="w-full bg-background/30 backdrop-blur-sm border-primary/20 shadow-xl shadow-primary/5 text-center">
                        <CardHeader>
                            <CardTitle className="text-primary flex items-center justify-center gap-2">
                               <Zap />
                               Missão Única do Dia
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl md:text-3xl font-medium">{mainAction}</p>
                            <Button size="lg" className="mt-8 glow-effect">
                                Começar meu dia como {desire}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="bg-background/20 backdrop-blur-sm border-border/20 text-center">
                         <CardHeader>
                            <CardTitle className="flex items-center justify-center gap-2 text-lg font-headline">
                                <Wind/>
                                Ritual de Entrada
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-6 max-w-md mx-auto">{dailyRitual}</p>
                            <Button onClick={() => setRitualCompleted(true)} disabled={ritualCompleted} className="glow-effect">
                               {ritualCompleted ? <><Heart className="mr-2"/> Ritual Realizado</> : '✔️ Marcar como feito'} 
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex flex-col gap-6">
                    <Card className="bg-background/20 backdrop-blur-sm border-border/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base font-headline"><BrainCircuit/>Mentor IA: {mentor.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground mb-4">{mentor.style}</p>
                            <p className="italic text-foreground/80">"{mentor.quote}"</p>
                        </CardContent>
                    </Card>

                     <Card className="bg-background/20 backdrop-blur-sm border-border/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base font-headline"><Sparkles/>Ambiente</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Palette className="h-5 w-5 text-primary" />
                                <p className="text-sm text-muted-foreground">{ambience.palette}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Music className="h-5 w-5 text-primary" />
                                <p className="text-sm text-muted-foreground">{ambience.sound}</p>
                            </div>
                             <div className="flex items-center gap-3">
                                <Clapperboard className="h-5 w-5 text-primary" />
                                <p className="text-sm text-muted-foreground">{ambience.style}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>

            <div className="fixed inset-0 z-0 text-center flex items-center justify-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-foreground/5 leading-tight tracking-tighter w-full max-w-4xl p-4">
                  {impactMessage}
                </h1>
            </div>
            
            <DynamicBackground />
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center min-h-screen">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg">Carregando seu santuário...</p>
            </div>
        }>
            <DashboardContent />
        </Suspense>
    )
}
