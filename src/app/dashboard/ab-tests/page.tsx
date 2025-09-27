
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GitBranch, PlusCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const testData = [
    {
        id: 1,
        name: 'Cor do Botão Principal',
        status: 'Rodando',
        confidence: 94,
        impact: '+89% conversões',
        winner: 'Verde',
        variants: [
            { name: '🔴 Vermelho', visitors: 1247, conversions: 23, rate: 1.8 },
            { name: '🟢 Verde', visitors: 1189, conversions: 41, rate: 3.4 },
        ]
    },
    {
        id: 2,
        name: 'Posição da Garantia',
        status: 'Rodando',
        confidence: 67,
        impact: 'Calculando...',
        winner: null,
        variants: [
            { name: '⬆️ Após vídeo', visitors: 456, conversions: 12, rate: 2.6 },
            { name: '⬇️ Antes do preço', visitors: 434, conversions: 15, rate: 3.5 },
        ]
    },
    {
        id: 3,
        name: 'Headline da VSL',
        status: 'Concluído',
        confidence: 99,
        impact: '+23% cliques',
        winner: 'Focada em Dor',
        variants: [
            { name: 'Curta', visitors: 2012, conversions: 103, rate: 5.1 },
            { name: 'Focada em Dor', visitors: 1988, conversions: 127, rate: 6.4 },
        ]
    }
];

const TestCard = ({ test }) => {
    const winnerVariant = test.variants.reduce((prev, current) => (prev.rate > current.rate) ? prev : current);

    return (
        <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{test.name}</CardTitle>
                        <CardDescription>Status: <span className={test.status === 'Rodando' ? 'text-yellow-400' : 'text-green-400'}>{test.status}</span></CardDescription>
                    </div>
                    <div className="text-right">
                         <p className="text-sm text-muted-foreground">Confiança</p>
                         <p className="font-bold text-lg">{test.confidence}%</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                    {test.variants.map(v => (
                        <div key={v.name} className="p-3 bg-muted/50 rounded-lg">
                            <p className="font-semibold">{v.name}</p>
                            <p className="text-xl font-bold">{v.rate}%</p>
                            <p className="text-xs text-muted-foreground">{v.conversions} conversões</p>
                        </div>
                    ))}
                </div>
                 <div className="p-3 bg-primary/10 rounded-lg text-primary text-center">
                     <p className="font-bold text-sm">Impacto Estimado</p>
                     <p className="text-lg font-bold">{test.impact}</p>
                     {test.winner && <p className="text-xs">Vencedor: {test.winner}</p>}
                 </div>
            </CardContent>
        </Card>
    )
}

export default function ABTestsPage() {
  return (
    <div className="p-4 sm:p-8">
      <header className="flex items-center justify-between pb-4 border-b border-border/20">
        <div>
          <h1 className="text-2xl font-bold font-headline">Testes A/B</h1>
          <p className="text-muted-foreground">Gerencie seus experimentos de otimização.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/formulario">
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Teste A/B
          </Link>
        </Button>
      </header>

      <div className="mt-6">
        <h2 className="text-xl font-bold font-headline mb-4">Experimentos Rodando</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {testData.filter(t => t.status === 'Rodando').map(test => <TestCard key={test.id} test={test} />)}
        </div>
      </div>
      
       <div className="mt-10">
        <h2 className="text-xl font-bold font-headline mb-4">Experimentos Concluídos</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {testData.filter(t => t.status === 'Concluído').map(test => <TestCard key={test.id} test={test} />)}
        </div>
      </div>
    </div>
  );
}

    
