
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { generateDashboard, type DashboardOutput } from '@/ai/flows/dashboard-flow';
import { DynamicBackground } from '@/components/dynamic-background';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, ArrowLeft, Heart, Zap, Wind, BrainCircuit, Quote, Sparkles } from 'lucide-react';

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

    const { impactMessage, mainAction, dailyRitual, mentorQuote, ambience } = dashboardData;

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in-up">
             <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between">
                <Link href="/" passHref>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-background/20 backdrop-blur-sm">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Você quer ser</p>
                    <p className="font-bold text-primary capitalize">{desire}</p>
                </div>
            </header>

            <main className="flex flex-col items-center justify-center text-center max-w-3xl w-full z-10">
                
                <h1 className="text-2xl md:text-3xl font-medium text-foreground/90 leading-tight">
                  {impactMessage}
                </h1>
                
                <Card className="w-full my-8 bg-background/30 backdrop-blur-sm border-primary/20 shadow-xl shadow-primary/5">
                    <CardHeader>
                        <CardTitle className="text-primary flex items-center justify-center gap-2">
                           <Zap />
                           Hoje, você vai...
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg md:text-xl font-medium">{mainAction}</p>
                    </CardContent>
                </Card>

                <div className="w-full space-y-6">
                    <Card className="bg-background/20 backdrop-blur-sm border-border/20">
                         <CardHeader>
                            <CardTitle className="flex items-center justify-center gap-2 text-lg font-headline">
                                <Wind/>
                                Ritual do Dia
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-muted-foreground mb-6">{dailyRitual}</p>
                            <Button size="lg" onClick={() => setRitualCompleted(true)} disabled={ritualCompleted} className="glow-effect">
                               {ritualCompleted ? <><Heart className="mr-2"/> Ritual Realizado</> : '✔️ Realizar o Ritual'} 
                            </Button>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        <Card className="bg-background/20 backdrop-blur-sm border-border/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base font-headline"><BrainCircuit/>Frase do Mentor</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="italic text-muted-foreground">"{mentorQuote}"</p>
                            </CardContent>
                        </Card>
                         <Card className="bg-background/20 backdrop-blur-sm border-border/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base font-headline"><Sparkles/>Ambiente</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{ambience}</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>

            </main>
            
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
