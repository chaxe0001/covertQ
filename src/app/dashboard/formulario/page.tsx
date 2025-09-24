
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ArrowLeft, GitBranch } from 'lucide-react';
import Link from 'next/link';

export default function NewTestPage() {
    return (
        <div className="p-4 sm:p-8">
            <header className="flex items-center justify-between pb-4 border-b border-border/20">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/dashboard/ab-tests">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div className="flex-1">
                        <h1 className="text-xl sm:text-2xl font-bold font-headline">Criar Novo Teste A/B</h1>
                        <p className="text-sm sm:text-base text-muted-foreground">Configure seu experimento e comece a otimizar.</p>
                    </div>
                </div>
            </header>

            <div className="mt-6">
                <Card className="max-w-2xl mx-auto border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Configuração do Teste</CardTitle>
                        <CardDescription>Defina o que você quer testar e qual o objetivo.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="test-name">Nome do Teste</Label>
                            <Input id="test-name" placeholder="Ex: Cor do Botão Principal" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="test-element">Elemento a testar</Label>
                            <Input id="test-element" placeholder="Ex: Headline, Cor do botão, Imagem..." />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="variant-a">Variante A (Controle)</Label>
                                <Input id="variant-a" placeholder="Configuração atual" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="variant-b">Variante B (Teste)</Label>
                                <Input id="variant-b" placeholder="Nova configuração" />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="test-goal">Meta do Teste</Label>
                             <Input id="test-goal" placeholder="Ex: Aumentar cliques, Aumentar conversões" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full sm:w-auto">
                            <GitBranch className="mr-2 h-4 w-4" />
                            Iniciar Teste A/B
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}

    