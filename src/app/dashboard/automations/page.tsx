
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Zap, PlusCircle, Edit, Play, Pause, History, Radio, Sparkles, PackageOpen } from 'lucide-react';
import Link from 'next/link';

// Os dados estáticos foram removidos para simular um ambiente real
const automationsData: any[] = []; 

const AutomationCard = ({ automation }: { automation: any }) => (
    <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="flex justify-between items-center">
                <span>{automation.name}</span>
                <span className={`text-sm font-medium ${automation.status === 'Ativo' ? 'text-green-400' : 'text-yellow-400'}`}>
                    ● {automation.status}
                </span>
            </CardTitle>
            <CardDescription>
                <strong>Gatilho:</strong> {automation.condition} <br/>
                <strong>Ação:</strong> {automation.action}
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-sm text-muted-foreground">
                <p>Disparou: <span className="font-bold text-foreground">{automation.fired} vezes hoje</span></p>
                {automation.result && <p>Resultado: <span className="font-bold text-foreground">{automation.result}</span></p>}
            </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            {automation.status === 'Aguardando' ? (
                 <Button variant="default" size="sm"><Zap className="mr-2 h-4 w-4"/> Configurar</Button>
            ) : (
                <>
                    <Button variant="ghost" size="sm"><History className="mr-2 h-4 w-4"/> Histórico</Button>
                    <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4"/> Editar</Button>
                    {automation.status === 'Ativo' ? (
                        <Button variant="secondary" size="sm"><Pause className="mr-2 h-4 w-4"/> Pausar</Button>
                    ) : (
                        <Button variant="secondary" size="sm"><Play className="mr-2 h-4 w-4"/> Ativar</Button>
                    )}
                </>
            )}
        </CardFooter>
    </Card>
);

const AISuggestionCard = ({ title, description, trigger, action, impact }: { title: string, description: string, trigger: string, action: string, impact: string }) => (
    <Card className="border-primary/30 bg-primary/10">
        <CardHeader>
            <CardTitle className="text-primary text-lg">{title}</CardTitle>
            <CardDescription className="text-primary/80">{description}</CardDescription>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
            <p><strong>Gatilho Sugerido:</strong> {trigger}</p>
            <p><strong>Ação Sugerida:</strong> {action}</p>
            <p><strong>Impacto Estimado:</strong> <span className="font-bold">{impact}</span></p>
        </CardContent>
        <CardFooter>
            <Button variant="default" size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                Criar Automação
            </Button>
        </CardFooter>
    </Card>
)

const EmptyState = () => (
    <div className="text-center py-16 px-4 rounded-lg border-2 border-dashed border-border/30 bg-muted/20">
        <div className="flex justify-center mb-4">
            <PackageOpen className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-semibold">Nenhuma automação criada</h2>
        <p className="text-muted-foreground mt-2">Crie automações para interagir com seus visitantes nos momentos certos.</p>
        <Button asChild className="mt-6">
          <Link href="/dashboard/automations/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Criar Primeira Automação
          </Link>
        </Button>
    </div>
);


export default function AutomationsPage() {
  const hasAutomations = automationsData.length > 0;
  
  return (
    <div className="p-4 sm:p-8">
      <header className="flex items-center justify-between pb-4 border-b border-border/20">
        <div>
          <h1 className="text-2xl font-bold font-headline">Automações</h1>
          <p className="text-muted-foreground">Crie gatilhos para ações automáticas baseadas no comportamento.</p>
        </div>
         <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Automação
          </Button>
      </header>

      {hasAutomations ? (
        <>
            <div className="mt-8">
                <h2 className="text-xl font-bold font-headline mb-4 flex items-center gap-2"><Sparkles className="text-primary"/> Sugestões da IA</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AISuggestionCard 
                        title="Recuperar Abandono no Celular"
                        description="Detectamos que 89% dos abandonos no checkout mobile ocorrem no campo 'Telefone'."
                        trigger='Foco no campo "Telefone" por > 15s (Mobile)'
                        action='Exibir tooltip "Fique tranquilo, não enviamos spam!"'
                        impact="+23% preenchimento do formulário"
                    />
                    <AISuggestionCard 
                        title="Engajar Visitantes Indecisos"
                        description="Visitantes que assistem mais de 70% da VSL mas não clicam no CTA tendem a sair."
                        trigger="VSL > 70% E Tentativa de Saída"
                        action='Popup "Vimos que gostou! Última chance com 15% OFF."'
                        impact="+12% conversões de visitantes engajados"
                    />
                </div>
            </div>

            <div className="mt-10">
                <h2 className="text-xl font-bold font-headline mb-4">Automações Ativas</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {automationsData.map((automation: any) => (
                        <AutomationCard key={automation.id} automation={automation} />
                    ))}
                </div>
            </div>
        </>
      ) : (
        <div className="mt-6">
            <EmptyState />
        </div>
      )}
    </div>
  );
}
