
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useIsMobile } from '@/hooks/use-mobile';

export default function FormularioPage() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Função Indisponível</CardTitle>
            <CardDescription>A criação de novos formulários não está disponível em dispositivos móveis. Por favor, acesse em um desktop.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar ao Dashboard
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8">
      <header className="flex items-center justify-between pb-4 border-b border-border/20">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div className="flex-1">
                <h1 className="text-xl sm:text-2xl font-bold font-headline">Criar Novo Formulário</h1>
                <p className="text-sm sm:text-base text-muted-foreground">Dê um nome e comece a configurar.</p>
            </div>
        </div>
      </header>

      <div className="mt-6">
        <Card className="max-w-2xl mx-auto border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Detalhes do Formulário</CardTitle>
                <CardDescription>O nome é usado para identificar seu formulário no painel.</CardDescription>
            </CardHeader>
            <CardContent>
                <form>
                    <div className="space-y-2">
                        <Label htmlFor="form-name">Nome do Formulário</Label>
                        <Input id="form-name" placeholder="Ex: Contato Principal" />
                    </div>
                </form>
            </CardContent>
            <CardFooter>
                 <Button asChild className="w-full sm:w-auto">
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
