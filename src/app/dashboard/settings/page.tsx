
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="p-4 sm:p-8">
      <header className="pb-4 border-b border-border/20">
        <h1 className="text-2xl font-bold font-headline">Configurações</h1>
        <p className="text-muted-foreground">Gerencie as configurações da sua conta.</p>
      </header>
      <div className="mt-6">
        <Card className="max-w-2xl border-border/20 bg-card/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Configurações Gerais</CardTitle>
            <CardDescription>Em breve você poderá gerenciar suas preferências aqui.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Página em construção.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    