
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { generateDashboard, type DashboardOutput } from '@/ai/flows/dashboard-flow';
import { DynamicBackground } from '@/components/dynamic-background';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowLeft, Target, Clock, BookOpen, Star, BrainCircuit, Bot, Palette, Music, Clapperboard, Quote, Waves } from 'lucide-react';

const iconMap: {[key: string]: React.ElementType} = {
    Vídeo: Clapperboard,
    Leitura: BookOpen,
    Prática: BrainCircuit,
    Técnica: BrainCircuit,
    Observação: Target,
    Meditação: BrainCircuit,
};

function DashboardContent() {
    const searchParams = useSearchParams();
    const desire = searchParams.get('desejo');
    const [dashboardData, setDashboardData] = useState<DashboardOutput | null>(null);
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
                <p className="mt-4 text-lg animate-pulse">Construindo seu universo...</p>
            </div>
        );
    }

    const { worldName, mentor, dailyMissions, routineSimulator, knowledgeTrail, weeklyChallenge, mentorQuote, visualAmbience } = dashboardData;

    return (
        <div className="relative min-h-screen w-full p-4 sm:p-6 lg:p-8">
            <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href="/" passHref>
                        <Button variant="ghost" size="icon"><ArrowLeft /></Button>
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold font-headline">{worldName}</h1>
                </div>
                 <Badge variant="outline" className="hidden sm:flex">Modo: {desire}</Badge>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
                {/* Coluna Principal */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="bg-background/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Target className="text-primary"/>Missões do Dia</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {dailyMissions.map((mission, index) => (
                                    <li key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                                        <span>{mission}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BookOpen className="text-primary"/>Trilha de Conhecimento</CardTitle>
                            <CardDescription>Conteúdos para acelerar sua evolução.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {knowledgeTrail.map((item, index) => {
                                const Icon = iconMap[item.type] || BookOpen;
                                return (
                                    <div key={index} className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors">
                                        <Icon className="h-5 w-5 text-primary mt-1" />
                                        <div>
                                            <h4 className="font-semibold">{item.type}</h4>
                                            <p className="text-sm text-muted-foreground">{item.title}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                     <Card className="bg-primary/10 border-primary/20 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-primary"><Star className="text-primary"/>Desafio Especial da Semana</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <h3 className="text-lg font-semibold">{weeklyChallenge.title}</h3>
                            <p className="text-muted-foreground mt-2">{weeklyChallenge.description}</p>
                            <Button className="mt-4 glow-effect">Aceitar Desafio</Button>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Coluna Lateral */}
                <div className="space-y-6">
                    <Card className="bg-background/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Bot className="text-primary"/>Mentor IA</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <h3 className="text-lg font-bold">{mentor.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{mentor.description}</p>
                            <div className="mt-4 p-3 border-l-2 border-primary bg-secondary/20 rounded-r-lg">
                                <Quote className="h-4 w-4 text-primary/50 mb-1" />
                                <p className="italic text-sm">{mentorQuote}</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/30 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Clock className="text-primary"/>Simulador de Rotina</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-sm">
                                {routineSimulator.map((item, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <span className="font-bold w-12 text-primary/80">{item.time}</span>
                                        <p className="text-muted-foreground">{item.activity}</p>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="bg-background/30 backdrop-blur-sm">
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2">Ambiente</CardTitle>
                        </CardHeader>
                         <CardContent className="space-y-4">
                            <div className="flex items-start gap-3">
                               <Palette className="h-5 w-5 text-primary mt-1" />
                                <div>
                                    <h4 className="font-bold">Paleta Visual</h4>
                                    <p className="text-sm text-muted-foreground">{visualAmbience.palette}</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-3">
                               <Waves className="h-5 w-5 text-primary mt-1" />
                                <div>
                                    <h4 className="font-bold">Estilo Gráfico</h4>
                                    <p className="text-sm text-muted-foreground">{visualAmbience.style}</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-3">
                               <Music className="h-5 w-5 text-primary mt-1" />
                                <div>
                                    <h4 className="font-bold">Sons</h4>
                                    <p className="text-sm text-muted-foreground">{visualAmbience.sounds}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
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
                <p className="mt-4 text-lg">Carregando painel...</p>
            </div>
        }>
            <DashboardContent />
        </Suspense>
    )
}
