
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function IntegrationsPage() {
  return (
    <div className="p-4 sm:p-8">
      <header className="pb-4 border-b border-border/20">
        <h1 className="text-2xl font-bold font-headline">Integrações</h1>
        <p className="text-muted-foreground">Conecte o ScriptLead com outras ferramentas.</p>
      </header>
      <div className="mt-6">
        <Card className="max-w-2xl border-border/20 bg-card/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Nossas Integrações</CardTitle>
            <CardDescription>Em breve você poderá conectar suas ferramentas favoritas aqui.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Página em construção.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    