
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function FormularioPage() {
  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center justify-between pb-4 border-b border-border/20 p-8">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div>
                <h1 className="text-2xl font-bold font-headline">Criar Novo Formulário</h1>
                <p className="text-muted-foreground">Dê um nome e comece a configurar seu novo formulário.</p>
            </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto mt-6 px-8">
        <Card className="max-w-2xl mx-auto border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Detalhes do Formulário</CardTitle>
                <CardDescription>O nome é usado para identificar seu formulário no painel.</CardDescription>
            </CardHeader>
            <CardContent>
                <form>
                    <div className="space-y-2">
                        <Label htmlFor="form-name">Nome do Formulário</Label>
                        <Input id="form-name" placeholder="Ex: Formulário de Contato Principal" />
                    </div>
                </form>
            </CardContent>
            <CardFooter>
                 <Button asChild>
                    <Link href="/dashboard/editor">
                        <Save className="mr-2 h-4 w-4" />
                        Salvar e ir para o editor
                    </Link>
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
