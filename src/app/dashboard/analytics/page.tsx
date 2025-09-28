
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BrainCircuit, Users, MousePointerClick, ShoppingCart, CheckCircle, TrendingUp, AlertTriangle, PackageOpen, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

// Os dados estáticos foram removidos. A API seria chamada aqui.

const EmptyState = () => (
    <div className="text-center py-24 px-4 rounded-lg border-2 border-dashed border-border/30 bg-muted/20">
        <div className="flex justify-center mb-4">
            <PackageOpen className="h-16 w-16 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold">Sem dados para análise ainda</h2>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">Assim que o ConvertIQ começar a coletar dados do seu site, esta área será preenchida com insights e análises automáticas.</p>
        <p className="text-sm text-muted-foreground mt-2">Verifique se o seu script de tracking está instalado corretamente.</p>
        <Button asChild className="mt-6">
          <Link href="/dashboard/settings">
            Verificar Instalação
          </Link>
        </Button>
    </div>
);


export default function AnalyticsPage() {
  const hasData = false; // Mudar para true quando os dados forem carregados

  return (
    <div className="p-4 sm:p-8">
      <header className="pb-4 border-b border-border/20">
        <h1 className="text-2xl font-bold font-headline">Analytics Avançado</h1>
        <p className="text-muted-foreground">Mergulhe nos números e descubra os maiores pontos de alavancagem.</p>
      </header>

      <div className="mt-6">
        {!hasData && <EmptyState />}
        {hasData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* O conteúdo original da página com dados viria aqui */}
          </div>
        )}
      </div>

    </div>
  );
}
