
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GitBranch, PlusCircle, CheckCircle, PackageOpen } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Os dados estáticos foram removidos. A API seria chamada aqui.
// Ex: const [testData, setTestData] = useState([]);
// useEffect(() => { fetch('/api/ab-tests').then(res => res.json()).then(setTestData); }, []);

const testData = []; // Removido para simular um ambiente real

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

const EmptyState = () => (
    <div className="text-center py-16 px-4 rounded-lg border-2 border-dashed border-border/30 bg-muted/20">
        <div className="flex justify-center mb-4">
            <PackageOpen className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-semibold">Nenhum teste A/B encontrado</h2>
        <p className="text-muted-foreground mt-2">Crie seu primeiro experimento para começar a otimizar suas conversões.</p>
        <Button asChild className="mt-6">
          <Link href="/dashboard/formulario">
            <PlusCircle className="mr-2 h-4 w-4" />
            Criar Primeiro Teste A/B
          </Link>
        </Button>
    </div>
);


export default function ABTestsPage() {

  const runningTests = testData.filter(t => t.status === 'Rodando');
  const completedTests = testData.filter(t => t.status === 'Concluído');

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
      
      {testData.length === 0 ? (
        <div className="mt-6">
            <EmptyState />
        </div>
      ) : (
        <>
            <div className="mt-6">
                <h2 className="text-xl font-bold font-headline mb-4">Experimentos Rodando</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {runningTests.map(test => <TestCard key={test.id} test={test} />)}
                </div>
            </div>
            
            <div className="mt-10">
                <h2 className="text-xl font-bold font-headline mb-4">Experimentos Concluídos</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {completedTests.map(test => <TestCard key={test.id} test={test} />)}
                </div>
            </div>
        </>
      )}

    </div>
  );
}
