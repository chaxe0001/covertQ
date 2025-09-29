'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Monitor, Smartphone, Tablet, GitBranch, Filter, Sparkles, MoveVertical, MousePointerClick } from 'lucide-react';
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

const HeatmapOverlay = ({ type, data }) => {
    if (type === 'scroll') {
        return (
            <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to bottom, rgba(255,0,0,0.7) 0%, rgba(255,255,0,0.7) 25%, rgba(0,255,0,0.4) 50%, rgba(0,255,0,0) 100%)' }} data-ai-hint="scroll heatmap overlay"></div>
        );
    }

    const getHeatColor = (intensity) => {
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


export default function HeatmapsPage() {
    const [heatmapType, setHeatmapType] = useState<'click' | 'scroll'>('click');
    const [activePage, setActivePage] = useState('https://seusite.com/vsl-produto-x');
    const [filters, setFilters] = useState({
        source: 'all',
        device: 'desktop',
        period: '7d',
        leadScore: 'all',
    });
    const [heatmapData, setHeatmapData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    
    // Simula carregamento de dados quando filtros mudam
    useEffect(() => {
        setIsLoading(true);
        console.log("Fetching data for filters:", filters, "and page:", activePage);
        // Simulação de chamada de API
        setTimeout(() => {
            const mockData = Array.from({ length: 15 }).map(() => ({
                x: Math.random() * 800,
                y: Math.random() * 600,
                intensity: Math.random() * 100,
            }));
            setHeatmapData(mockData);
            setIsLoading(false);
        }, 1000);
    }, [filters, activePage]);

    const handleFilterChange = (key, value) => {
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
                    
                    {/* Filtros Dropdown */}
                    <div className="flex items-center gap-2">
                        <HeatmapFilter label="Origem">
                            <Select value={filters.source} onValueChange={(v) => handleFilterChange('source', v)}>
                                <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Todas</SelectItem>
                                    <SelectItem value="facebook">Facebook</SelectItem>
                                    <SelectItem value="google">Google</SelectItem>
                                </SelectContent>
                            </Select>
                        </HeatmapFilter>

                        <HeatmapFilter label="Dispositivo">
                            <div className="flex gap-1 p-1 bg-muted rounded-md">
                                <Button variant={filters.device === 'desktop' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => handleFilterChange('device', 'desktop')}><Monitor className="h-4 w-4" /></Button>
                                <Button variant={filters.device === 'tablet' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => handleFilterChange('device', 'tablet')}><Tablet className="h-4 w-4"/></Button>
                                <Button variant={filters.device === 'mobile' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => handleFilterChange('device', 'mobile')}><Smartphone className="h-4 w-4"/></Button>
                            </div>
                        </HeatmapFilter>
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
                                <HeatmapOverlay type={heatmapType} data={isLoading ? [] : heatmapData} />
                                {isLoading && (
                                     <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-20">
                                         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                                     </div>
                                )}
                            </Card>
                        </div>
                    </div>
                </main>
                 <aside className="hidden md:flex flex-col gap-6 p-6 border-l border-border/20 bg-card overflow-y-auto">
                    <HeatmapSuggestions />
                    {/* Componente de comparação removido para simplicidade, pode ser adicionado depois */}
                </aside>
            </div>
        </div>
    );
}
