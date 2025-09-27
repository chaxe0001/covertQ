
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BrainCircuit, Users, MousePointerClick, ShoppingCart, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const FunnelStep = ({ icon: Icon, title, value, loss, isLast = false }) => (
    <div className="relative">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-muted rounded-full">
                <Icon className="h-6 w-6 text-primary"/>
            </div>
            <div>
                <p className="font-bold text-xl">{value.toLocaleString('pt-BR')}</p>
                <p className="text-sm text-muted-foreground">{title}</p>
            </div>
        </div>
        {!isLast && (
            <div className="ml-7 mt-2 flex items-center gap-2 text-xs text-red-400">
                <div className="w-px h-8 bg-border ml-2"></div>
                <span>{loss}</span>
            </div>
        )}
    </div>
);

const SourcePerformance = ({ source, visitors, investment, sales, conversion, roi, cpa, score, icon }) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">{icon} {source}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
            <p><strong>Visitantes:</strong> {visitors.toLocaleString('pt-BR')} ({(visitors/47834*100).toFixed(0)}%)</p>
            <p><strong>Investimento:</strong> R$ {investment.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            <p><strong>Vendas:</strong> {sales.toLocaleString('pt-BR')}</p>
            <p><strong>Conversão:</strong> <Badge className={conversion > 10 ? 'bg-green-500/20 text-green-400' : ''}>{conversion}%</Badge></p>
            <p><strong>CPA:</strong> R$ {cpa.toFixed(2)}</p>
            <p><strong>Score Médio:</strong> <Badge variant="outline">{score}</Badge></p>
            <p className="text-lg font-bold text-primary mt-2">ROI: {roi}x</p>
        </CardContent>
    </Card>
);

export default function AnalyticsPage() {
  return (
    <div className="p-4 sm:p-8">
      <header className="pb-4 border-b border-border/20">
        <h1 className="text-2xl font-bold font-headline">Analytics Avançado</h1>
        <p className="text-muted-foreground">Mergulhe nos números e descubra os maiores pontos de alavancagem.</p>
      </header>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Funil de Conversão</CardTitle>
                    <CardDescription>Performance geral nos últimos 30 dias.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <FunnelStep icon={Users} title="Visitantes Únicos" value={47834} loss="23% bounce imediato" />
                    <FunnelStep icon={MousePointerClick} title="Engajaram com Conteúdo" value={36832} loss="67% assistem <2min VSL" />
                    <FunnelStep icon={TrendingUp} title="Assistiram VSL Completa" value={12104} loss="43% não clicam no CTA" />
                    <FunnelStep icon={ShoppingCart} title="Iniciaram Checkout" value={6899} loss="28% abandonam" />
                    <FunnelStep icon={CheckCircle} title="Finalizaram Compra" value={4967} isLast />
                    <div className="pt-4 text-center">
                        <p className="text-sm text-muted-foreground">CONVERSÃO FINAL</p>
                        <p className="text-3xl font-bold text-primary">10.4%</p>
                         <p className="text-lg font-semibold">RECEITA: R$ 1.240.450</p>
                    </div>
                </CardContent>
            </Card>
        </div>
         <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit /> Inteligência Artificial</CardTitle>
                    <CardDescription>Top oportunidades e padrões comportamentais identificados pela IA.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <h3 className="font-semibold">Oportunidades de Otimização</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg text-primary border border-primary/20">
                            <p className="font-bold text-sm flex items-center gap-2"><AlertTriangle /> Mobile converte 34% menos</p>
                            <p className="text-xs mt-1">Sugestão: Simplificar checkout mobile (+R$ 89k/mês)</p>
                        </div>
                         <div className="p-3 bg-muted/50 rounded-lg">
                            <p className="font-bold text-sm">Conversões piores após 22h</p>
                            <p className="text-xs mt-1 text-muted-foreground">Sugestão: Pausar ads noturnos (+12% ROI)</p>
                        </div>
                    </div>
                     <h3 className="font-semibold pt-4">Padrões Comportamentais</h3>
                     <ul className="text-sm list-disc list-inside text-muted-foreground space-y-1">
                        <li>Compradores assistem em média <span className="font-bold text-foreground">73% da VSL</span>.</li>
                        <li><span className="font-bold text-foreground">67% dos clientes</span> voltam à página pelo menos uma vez antes de comprar.</li>
                        <li>Visitantes que interagem com o FAQ convertem <span className="font-bold text-foreground">31% a mais</span>.</li>
                     </ul>
                </CardContent>
            </Card>
            <div>
                <h2 className="text-xl font-bold font-headline mb-4">Performance por Origem</h2>
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <SourcePerformance source="Facebook Ads" visitors={18234} investment={8940} sales={1647} conversion={9.0} roi={46} cpa={5.43} score={67} icon={<div className="h-6 w-6 rounded-full bg-[#3b5998]" />} />
                    <SourcePerformance source="Google Ads" visitors={12456} investment={15670} sales={1891} conversion={15.2} roi={30} cpa={8.29} score={84} icon={<div className="h-6 w-6 rounded-full bg-[#4285F4]" />} />
                    <SourcePerformance source="Instagram" visitors={8934} investment={0} sales={623} conversion={7.0} roi={'∞'} cpa={0} score={52} icon={<div className="h-6 w-6 rounded-full bg-[#E1306C]" />} />
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}

    
