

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

export default function HeatmapsPage() {
    const [heatmapType, setHeatmapType] = useState<'click' | 'scroll'>('click');

    const heatmapImageUrl = heatmapType === 'click'
        ? "https://picsum.photos/seed/heatmap-click/1200/1800"
        : "https://picsum.photos/seed/heatmap-scroll/1200/1800";
    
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
                     <Select defaultValue="https://seusite.com/vsl-produto-x">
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
                                    <Select>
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
                                        <Button variant="ghost" size="icon" className="h-8 w-8 flex-1 data-[active=true]:bg-background"><Monitor className="h-4 w-4" data-active={true}/></Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 flex-1"><Tablet className="h-4 w-4"/></Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 flex-1"><Smartphone className="h-4 w-4"/></Button>
                                    </div>
                                </HeatmapFilter>
                                <HeatmapFilter label="Período">
                                     <Select>
                                        <SelectTrigger><SelectValue placeholder="Últimos 7 dias" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="7d">Últimos 7 dias</SelectItem>
                                            <SelectItem value="30d">Últimos 30 dias</SelectItem>
                                            <SelectItem value="90d">Últimos 90 dias</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>
                                <HeatmapFilter label="Score do Lead">
                                     <Select>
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
                        <div className="w-full max-w-6xl">
                             <Card className="shadow-lg">
                                <CardContent className="p-0">
                                   <Image 
                                        src={heatmapImageUrl} 
                                        alt={`Heatmap de ${heatmapType}`}
                                        width={1200} 
                                        height={1800} 
                                        className="w-full h-auto"
                                        data-ai-hint="heatmap clicks scroll"
                                    />
                                </CardContent>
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



    