'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Monitor, Smartphone, Tablet, GitBranch, Filter, Sparkles, MoveVertical, MousePointerClick, PackageOpen } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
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

const HeatmapOverlay = ({ type, data }: { type: 'click' | 'scroll', data: any[] }) => {
    if (type === 'scroll') {
        return (
            <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to bottom, rgba(255,0,0,0.7) 0%, rgba(255,255,0,0.7) 25%, rgba(0,255,0,0.4) 50%, rgba(0,255,0,0) 100%)' }} data-ai-hint="scroll heatmap overlay"></div>
        );
    }

    const getHeatColor = (intensity: number) => {
        if (intensity > 80) return 'rgba(255, 0, 0, 0.5)';
        if (intensity > 50) return 'rgba(255, 165, 0, 0.5)';
        if (intensity > 20) return 'rgba(255, 255, 0, 0.5)';
        return 'rgba(0, 100, 255, 0.5)';
    };

    return (
        <div className="absolute inset-0 z-10 pointer-events-none" data-ai-hint="click heatmap overlay">
            {data && data.map((point, index) => (
                <div
                    key={index}
                    className="absolute rounded-full"
                    style={{
                        left: `${point.x}px`,
                        top: `${point.y}px`,
                        width: '40px',
                        height: '40px',
                        transform: 'translate(-50%, -50%)',
                        background: `radial-gradient(circle, ${getHeatColor(point.intensity)} 10%, transparent 70%)`,
                    }}
                />
            ))}
        </div>
    );
};

const EmptyState = () => (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] bg-muted/20 rounded-lg border-2 border-dashed border-border/30">
        <PackageOpen className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold">Nenhum dado de Heatmap</h2>
        <p className="text-muted-foreground mt-2">Selecione uma página e aplique filtros para começar a visualizar os dados.</p>
    </div>
);


export default function HeatmapsPage() {
    const [heatmapType, setHeatmapType] = useState<'click' | 'scroll'>('click');
    
    const [filterOptions, setFilterOptions] = useState<{ pages: string[], sources: string[] }>({ pages: [], sources: [] });
    const [filters, setFilters] = useState({
        page_url: '',
        utm_source: 'all',
        device: 'desktop',
        date_range: 'last_7_days',
        score_range: 'all',
    });
    
    const [heatmapData, setHeatmapData] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    useEffect(() => {
        const fetchFilterOptions = async () => {
            try {
                const response = await fetch('/api/heatmaps/filter-options');
                if (response.ok) {
                    const data = await response.json();
                    setFilterOptions(data);
                    if (data.pages && data.pages.length > 0) {
                        handleFilterChange('page_url', data.pages[0]);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch filter options", error);
            }
        };
        fetchFilterOptions();
    }, []);
    
    useEffect(() => {
        const fetchHeatmapData = async () => {
            if (!filters.page_url) return;
            
            setIsLoading(true);
            setHeatmapData(null);
            
            const queryParams = new URLSearchParams();
            queryParams.append('page_url', filters.page_url);
            if (filters.utm_source !== 'all') queryParams.append('utm_source', filters.utm_source);
            if (filters.device) queryParams.append('device_type', filters.device);
            if (filters.date_range) queryParams.append('date_range', filters.date_range);
            if (filters.score_range !== 'all') queryParams.append('score_range', filters.score_range);

            try {
                const response = await fetch(`/api/heatmaps/data?${queryParams.toString()}`);
                 if (response.ok) {
                    const data = await response.json();
                    setHeatmapData(data);
                } else {
                    setHeatmapData(null);
                }
            } catch (error) {
                console.error("Failed to fetch heatmap data", error);
                setHeatmapData(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchHeatmapData();
    }, [filters]);

    const handleFilterChange = (key: keyof typeof filters, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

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
                     <Select value={filters.page_url} onValueChange={(v) => handleFilterChange('page_url', v)}>
                        <SelectTrigger className="w-auto min-w-48 md:min-w-64">
                            <SelectValue placeholder="Selecione uma página..." />
                        </SelectTrigger>
                        <SelectContent>
                            {filterOptions.pages.map(page => (
                                <SelectItem key={page} value={page}>{page}</SelectItem>
                            ))}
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
                                    <Select value={filters.utm_source} onValueChange={(v) => handleFilterChange('utm_source', v)}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Todas as origens</SelectItem>
                                            {filterOptions.sources.map(source => (
                                                <SelectItem key={source} value={source}>{source}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>

                                <HeatmapFilter label="Período">
                                    <Select value={filters.date_range} onValueChange={(v) => handleFilterChange('date_range', v)}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="today">Hoje</SelectItem>
                                            <SelectItem value="yesterday">Ontem</SelectItem>
                                            <SelectItem value="last_7_days">Últimos 7 dias</SelectItem>
                                            <SelectItem value="last_30_days">Últimos 30 dias</SelectItem>
                                            <SelectItem value="last_90_days">Últimos 90 dias</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>

                                <HeatmapFilter label="Score do Lead">
                                     <Select value={filters.score_range} onValueChange={(v) => handleFilterChange('score_range', v)}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Qualquer score</SelectItem>
                                            <SelectItem value="hot">🔥 Quente (80+)</SelectItem>
                                            <SelectItem value="warm">🟡 Morno (50-79)</SelectItem>
                                            <SelectItem value="cold">❄️ Frio (0-49)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </HeatmapFilter>
                             </div>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <div className="flex items-center gap-1 p-1 bg-muted rounded-md">
                        <Button variant={filters.device === 'desktop' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => handleFilterChange('device', 'desktop')}><Monitor className="h-4 w-4" /></Button>
                        <Button variant={filters.device === 'tablet' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => handleFilterChange('device', 'tablet')}><Tablet className="h-4 w-4"/></Button>
                        <Button variant={filters.device === 'mobile' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => handleFilterChange('device', 'mobile')}><Smartphone className="h-4 w-4"/></Button>
                    </div>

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
                            {isLoading ? (
                                <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-20">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                                </div>
                            ) : heatmapData && heatmapData.heatmap_data ? (
                                <Card className="shadow-lg relative overflow-hidden">
                                    <img src={heatmapData.screenshot_url} alt="Screenshot da página" className="w-full h-auto" />
                                    <HeatmapOverlay type={heatmapType} data={heatmapData.heatmap_data} />
                                </Card>
                            ) : (
                               <EmptyState />
                            )}
                        </div>
                    </div>
                </main>
                 <aside className="hidden md:flex flex-col gap-6 p-6 border-l border-border/20 bg-card overflow-y-auto">
                    <HeatmapSuggestions />
                </aside>
            </div>
        </div>
    );
}
