
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, BrainCircuit, ChevronDown, Facebook, Filter, GitBranch, Globe, Lightbulb, MousePointerClick, MoveVertical, Smartphone, Tablet, Monitor, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

const HeatmapFilter = ({ label, children }: { label: string, children: React.ReactNode }) => (
    <div className="flex flex-col gap-2">
        <Label className="text-xs text-muted-foreground">{label}</Label>
        {children}
    </div>
);

const HeatmapSuggestions = () => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="text-primary" />
                Sugestões da IA
            </CardTitle>
            <CardDescription>Otimizações baseadas nos dados de comportamento.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-semibold text-sm">Mover depoimentos para cima</p>
                <p className="text-xs text-muted-foreground">Aumentaria a atenção na seção em <span className="font-bold text-green-400">+31%</span>.</p>
            </div>
             <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-semibold text-sm">Destacar garantia após o vídeo</p>
                <p className="text-xs text-muted-foreground">Aumentaria a confiança do usuário em <span className="font-bold text-green-400">+18%</span>.</p>
            </div>
             <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-semibold text-sm">Testar cor do botão: Verde vs. Laranja</p>
                <p className="text-xs text-muted-foreground">Potencial de aumento de <span className="font-bold text-green-400">2.1%</span> na conversão final.</p>
                <Button size="sm" variant="outline" className="mt-2 text-xs h-7">Criar Teste A/B</Button>
            </div>
        </CardContent>
    </Card>
);

const HeatmapComparison = () => (
    <Card>
        <CardHeader>
            <CardTitle className="text-lg">Comparação por Fonte</CardTitle>
            <CardDescription>Entenda como o comportamento varia entre Facebook e Google Ads.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h3 className="font-semibold flex items-center gap-2"><Facebook className="h-4 w-4 text-blue-500" /> Facebook Ads</h3>
                <ul className="mt-2 text-sm text-muted-foreground list-disc list-inside space-y-1">
                    <li>Foco em vídeo: <span className="text-foreground font-medium">+234% cliques no player</span></li>
                    <li>Scroll médio: <span className="text-foreground font-medium">45% da página</span></li>
                    <li>Ponto de abandono: <span className="text-foreground font-medium">Minuto 2:15 da VSL</span></li>
                    <li className="text-red-400">Taxa de Conversão: <span className="text-foreground font-bold">1.8%</span></li>
                </ul>
            </div>
             <div>
                <h3 className="font-semibold flex items-center gap-2"><Globe className="h-4 w-4 text-green-500" /> Google Ads</h3>
                <ul className="mt-2 text-sm text-muted-foreground list-disc list-inside space-y-1">
                    <li>Foco em texto: <span className="text-foreground font-medium">+156% de leitura</span></li>
                    <li>Scroll médio: <span className="text-foreground font-medium">73% da página</span></li>
                    <li>Áreas de interesse: <span className="text-foreground font-medium">FAQ e Garantia</span></li>
                    <li className="text-green-400">Taxa de Conversão: <span className="text-foreground font-bold">3.2%</span></li>
                </ul>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg text-center">
                 <p className="font-semibold text-sm text-primary">Insight Chave</p>
                 <p className="text-xs text-primary/80">Crie uma VSL específica para cada fonte para maximizar a conversão.</p>
            </div>
        </CardContent>
    </Card>
);

const HeatmapOverlay = ({ type }) => {
    if (type === 'scroll') {
        return (
            <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to bottom, rgba(255,0,0,0.7) 0%, rgba(255,255,0,0.7) 25%, rgba(0,255,0,0.4) 50%, rgba(0,255,0,0) 100%)' }} data-ai-hint="scroll heatmap overlay"></div>
        )
    }
    // Click heatmap
    return (
        <div className="absolute inset-0 z-10" data-ai-hint="click heatmap overlay">
            {/* Hotspot on video */}
            <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-red-500/50 backdrop-blur-sm border-2 border-red-400 animate-pulse"></div>
            {/* Hotspot on CTA button */}
            <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-48 h-12 rounded-full bg-red-500/60 backdrop-blur-sm border-2 border-red-300"></div>
            <div className="absolute bottom-[10.5%] left-[51%] -translate-x-1/2 w-24 h-8 rounded-full bg-yellow-400/80"></div>
             {/* Coldspot on testimonials */}
            <div className="absolute bottom-[35%] left-1/2 -translate-x-1/2 w-64 h-24 rounded-lg bg-blue-500/20 border border-blue-400"></div>
        </div>
    )
}

export default function HeatmapsPage() {
    const [heatmapType, setHeatmapType] = useState<'click' | 'scroll'>('click');
    const [activePage, setActivePage] = useState('https://seusite.com/vsl-produto-x');
    const [source, setSource] = useState('all');
    const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
    const [period, setPeriod] = useState('7d');
    const [leadScore, setLeadScore] = useState('all');

    return (
        <div className="h-screen flex flex-col overflow-hidden">
            <header className="flex items-center justify-between p-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-20 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <h1 className="text-lg sm:text-xl font-bold font-headline">Heatmaps</h1>
                        <p className="text-sm text-muted-foreground hidden sm:block">Visualize o comportamento do usuário em suas páginas.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                     <Select value={activePage} onValueChange={setActivePage}>
                        <SelectTrigger className="w-auto min-w-64 hidden md:flex">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="https://seusite.com/vsl-produto-x">https://seusite.com/vsl-produto-x</SelectItem>
                            <SelectItem value="https://seusite.com/pagina-de-vendas">https://seusite.com/pagina-de-vendas</SelectItem>
                            <SelectItem value="https://seusite.com/checkout">https://seusite.com/checkout</SelectItem>
                        </SelectContent>
                    </Select>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                             <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filtros</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-72" align="end">
                            <DropdownMenuLabel>Filtros Avançados</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <div className="p-2 space-y-4">
                                <HeatmapFilter label="Origem">
                                    <Select value={source} onValueChange={setSource}>
                                        <SelectTrigger><SelectValue placeholder="Todas as origens" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Todas as origens</SelectItem>
                                            <SelectItem value="facebook">Facebook</SelectItem>
                                            <SelectItem value="google">Google</SelectItem>
                                            <SelectItem value="instagram">Instagram</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>
                                 <HeatmapFilter label="Dispositivo">
                                    <div className="flex gap-1 p-1 bg-muted rounded-md">
                                        <Button variant={device === 'desktop' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8 flex-1" onClick={() => setDevice('desktop')}><Monitor className="h-4 w-4" /></Button>
                                        <Button variant={device === 'tablet' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8 flex-1" onClick={() => setDevice('tablet')}><Tablet className="h-4 w-4"/></Button>
                                        <Button variant={device === 'mobile' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8 flex-1" onClick={() => setDevice('mobile')}><Smartphone className="h-4 w-4"/></Button>
                                    </div>
                                </HeatmapFilter>
                                <HeatmapFilter label="Período">
                                     <Select value={period} onValueChange={setPeriod}>
                                        <SelectTrigger><SelectValue placeholder="Últimos 7 dias" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="7d">Últimos 7 dias</SelectItem>
                                            <SelectItem value="30d">Últimos 30 dias</SelectItem>
                                            <SelectItem value="90d">Últimos 90 dias</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>
                                <HeatmapFilter label="Score do Lead">
                                     <Select value={leadScore} onValueChange={setLeadScore}>
                                        <SelectTrigger><SelectValue placeholder="Qualquer score" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Qualquer score</SelectItem>
                                            <SelectItem value="hot">Hot (80+)</SelectItem>
                                            <SelectItem value="warm">Warm (50-79)</SelectItem>
                                            <SelectItem value="cold">Cold (0-49)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Link href="/dashboard/ab-tests">
                        <Button variant="default"><GitBranch className="mr-2 h-4 w-4" /> Criar Teste A/B</Button>
                    </Link>
                </div>
            </header>
            <div className="flex-1 grid md:grid-cols-[1fr_350px] min-h-0">
                <main className="flex-1 flex flex-col min-h-0 bg-muted/30 relative">
                     <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-background/50 backdrop-blur-sm p-1 rounded-lg border border-border/20 flex gap-1">
                        <Button variant={heatmapType === 'click' ? 'secondary' : 'ghost'} size="sm" onClick={() => setHeatmapType('click')}>
                            <MousePointerClick className="mr-2 h-4 w-4"/> Cliques
                        </Button>
                        <Button variant={heatmapType === 'scroll' ? 'secondary' : 'ghost'} size="sm" onClick={() => setHeatmapType('scroll')}>
                            <MoveVertical className="mr-2 h-4 w-4"/> Scroll
                        </Button>
                    </div>
                    <div className="flex-1 w-full overflow-auto p-8 flex justify-center">
                        <div className="w-full max-w-4xl">
                             <Card className="shadow-lg relative overflow-hidden">
                                <CardContent className="p-4 space-y-6 bg-background">
                                    {/* Mockup de site */}
                                    <header className="flex justify-between items-center">
                                        <p className="font-bold text-lg">Logo</p>
                                        <div className="flex gap-4 text-sm"><span>Produto</span><span>Preços</span><span>Login</span></div>
                                    </header>
                                    <div className="text-center py-12">
                                        <h1 className="text-4xl font-bold font-headline">Transforme sua vida em 30 dias</h1>
                                        <p className="text-muted-foreground mt-2">O curso definitivo para você dominar uma nova habilidade.</p>
                                        <div className="mt-8 aspect-video bg-muted rounded-xl flex items-center justify-center">
                                            <p className="text-muted-foreground">[Vídeo de Vendas]</p>
                                        </div>
                                    </div>
                                    <div className="py-8">
                                         <h2 className="text-2xl font-bold text-center mb-6">O que nossos alunos dizem</h2>
                                         <div className="grid grid-cols-2 gap-4">
                                            <Card className="bg-muted/50"><CardContent className="p-4"><p>"Mudou minha carreira!"</p></CardContent></Card>
                                            <Card className="bg-muted/50"><CardContent className="p-4"><p>"Resultados em 1 semana."</p></CardContent></Card>
                                         </div>
                                    </div>
                                    <div className="text-center py-8">
                                        <Button size="lg" className="h-12 text-lg">Quero Comprar Agora</Button>
                                    </div>
                                </CardContent>
                                <HeatmapOverlay type={heatmapType} />
                            </Card>
                        </div>
                    </div>
                </main>
                 <aside className="hidden md:flex flex-col gap-6 p-6 border-l border-border/20 bg-card overflow-y-auto">
                    <HeatmapSuggestions />
                    <HeatmapComparison />
                </aside>
            </div>
        </div>
    );
}
