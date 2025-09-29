

'use client';

import { Search, ChevronDown, PlayCircle, Smartphone, Monitor, User, Info, Calendar, Clock, ShoppingCart, AlertTriangle, Star, Filter, PackageOpen } from 'lucide-react';
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import Link from 'next/link';

const sessionsData: any[] = [];

const SessionPlayer = ({ session, open, onOpenChange }: { session: any, open: boolean, onOpenChange: (open: boolean) => void }) => {
    if (!session) return null;

    function getVisitorDisplayName(session: any) {
      if (session.user.name) {
        return session.user.name;
      }
      
      const city = session.user.location?.split(',')[0] || 'BR';
      const uniqueId = session.id.toString().slice(-4);
      
      return `Visitante ${city}-${uniqueId}`;
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
                <DialogHeader className="p-4 border-b">
                    <DialogTitle>Sessão de {getVisitorDisplayName(session)} - Score {session.score}</DialogTitle>
                    <DialogDescription>Replay da navegação do usuário e momentos chave.</DialogDescription>
                </DialogHeader>
                <div className="flex-1 grid md:grid-cols-[1fr_300px] min-h-0">
                    <div className="bg-muted/30 flex items-center justify-center">
                       <div className="w-full h-full bg-black rounded-lg m-4 shadow-inner flex items-center justify-center">
                         <p className="text-2xl font-bold text-muted-foreground animate-pulse">REPLAY DA TELA</p>
                       </div>
                    </div>
                    <div className="border-l overflow-y-auto p-4 space-y-4">
                        <h3 className="font-bold">Linha do Tempo de Eventos</h3>
                        {session.timeline.map((event: any) => (
                            <div key={event.time} className="flex items-start gap-3 text-xs">
                                <span className="font-mono text-muted-foreground">{event.time}</span>
                                <div className={cn("flex-1", event.critical && "text-primary font-semibold")}>{event.text}</div>
                            </div>
                        ))}
                         <div className="p-3 bg-destructive/10 rounded-lg text-destructive border border-destructive/20">
                            <p className="font-bold text-sm flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> Momento Crítico</p>
                            <p className="text-xs mt-1">Hesitação de 47s no campo "Telefone".</p>
                            <p className="font-semibold text-xs mt-2">Ação: Tornar o campo opcional ou explicar o uso.</p>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

const EmptyState = () => (
    <div className="text-center py-24 px-4 rounded-lg border-2 border-dashed border-border/30 bg-muted/20">
        <div className="flex justify-center mb-4">
            <PackageOpen className="h-16 w-16 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold">Nenhuma sessão gravada ainda</h2>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">Assim que os visitantes começarem a navegar no seu site, as gravações das sessões aparecerão aqui.</p>
        <p className="text-sm text-muted-foreground mt-2">Certifique-se de que seu script de tracking está instalado.</p>
        <Button asChild className="mt-6">
          <Link href="/dashboard/settings">
            Verificar Instalação
          </Link>
        </Button>
    </div>
);


export default function SessionsPage() {
    const [selectedSession, setSelectedSession] = React.useState(null);
    const [isPlayerOpen, setIsPlayerOpen] = React.useState(false);
    const hasSessions = sessionsData.length > 0;

    const [filters, setFilters] = React.useState({
      behavior: {
        bought: false,
        abandoned: false,
        vsl: false,
        form: false,
        exit: false,
      },
      score: {
        hot: false,
        warm: false,
        cold: false,
      }
    });

    const handleFilterChange = (category: 'behavior' | 'score', key: string) => {
        setFilters(prev => ({
            ...prev,
            [category]: {
                ...(prev as any)[category],
                [key]: !(prev as any)[category][key]
            }
        }));
    };


    const handlePlay = (session: any) => {
        setSelectedSession(session);
        setIsPlayerOpen(true);
    };
    
    function getVisitorDisplayName(session: any) {
      if (session.user.name) {
        return session.user.name;
      }
      
      const city = session.user.location?.split(',')[0] || 'BR';
      const uniqueId = session.id.toString().slice(-4);
      
      return `Visitante ${city}-${uniqueId}`;
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'comprou': return <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-500/30">Comprou ✅</Badge>;
            case 'abandonou': return <Badge variant="destructive">Abandonou ❌</Badge>;
            case 'saiu': return <Badge variant="secondary">Saiu Rápido 💨</Badge>;
            default: return <Badge variant="outline">{status}</Badge>;
        }
    };
    
    const getScoreBadge = (score: number) => {
        if (score > 80) return <Badge className="bg-primary/20 text-primary border-primary/30"><Star className="h-3 w-3 mr-1" /> Quente</Badge>
        if (score > 50) return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Morno</Badge>
        return <Badge variant="secondary">Frio</Badge>
    }

    return (
        <div className="p-4 sm:p-8">
            <header className="flex items-center justify-between pb-4 border-b border-border/20">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Sessões Gravadas</h1>
                    <p className="text-muted-foreground">Filtre e assista às gravações das sessões dos seus visitantes.</p>
                </div>
            </header>

            <div className="py-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar por usuário, origem, local..." className="pl-10"/>
                </div>
                <div className="flex items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                             <Button variant="outline" className="w-full sm:w-auto"><Filter className="mr-2 h-4 w-4" /> Comportamento</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-64" align="end">
                            <DropdownMenuCheckboxItem checked={filters.behavior.bought} onCheckedChange={() => handleFilterChange('behavior', 'bought')}>Compraram</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={filters.behavior.abandoned} onCheckedChange={() => handleFilterChange('behavior', 'abandoned')}>Abandonaram carrinho</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={filters.behavior.vsl} onCheckedChange={() => handleFilterChange('behavior', 'vsl')}>Assistiram VSL completa</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={filters.behavior.form} onCheckedChange={() => handleFilterChange('behavior', 'form')}>Preencheram formulário</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={filters.behavior.exit} onCheckedChange={() => handleFilterChange('behavior', 'exit')}>Saíram com exit intent</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                             <Button variant="outline" className="w-full sm:w-auto"><Star className="mr-2 h-4 w-4" /> Score</Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent className="w-64" align="end">
                            <DropdownMenuCheckboxItem checked={filters.score.hot} onCheckedChange={() => handleFilterChange('score', 'hot')}>Quente (80+)</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={filters.score.warm} onCheckedChange={() => handleFilterChange('score', 'warm')}>Morno (50-79)</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={filters.score.cold} onCheckedChange={() => handleFilterChange('score', 'cold')}>Frio (0-49)</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            <div className="space-y-4">
                 {hasSessions ? (
                    <>
                        <h3 className="text-lg font-semibold">Sessões Relevantes (0 encontradas)</h3>
                        {sessionsData.map(session => (
                            <Card key={session.id} className="border-border/20 bg-card/30 backdrop-blur-sm">
                                <CardContent className="p-4 grid grid-cols-[auto_1fr_auto] items-center gap-4">
                                    <div className="flex items-center gap-4">
                                        {session.deviceType === 'mobile' 
                                            ? <Smartphone className="h-6 w-6 text-muted-foreground"/> 
                                            : <Monitor className="h-6 w-6 text-muted-foreground"/>}
                                        <div>
                                            <p className="font-bold">{getVisitorDisplayName(session)}</p>
                                            <p className="text-sm text-muted-foreground">{session.user.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                        <div><Badge variant="outline">{session.source}</Badge></div>
                                        <div>{getScoreBadge(session.score)}</div>
                                        <div>{getStatusBadge(session.status)}</div>
                                        <div className="flex items-center gap-1"><Clock className="h-4 w-4" /> {session.duration}</div>
                                    </div>
                                    <Button size="lg" onClick={() => handlePlay(session)}>
                                        <PlayCircle className="mr-2 h-5 w-5" /> Assistir
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </>
                 ) : (
                    <EmptyState />
                 )}
            </div>
            
            <SessionPlayer session={selectedSession} open={isPlayerOpen} onOpenChange={setIsPlayerOpen} />
        </div>
    );
}



