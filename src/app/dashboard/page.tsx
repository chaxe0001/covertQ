
'use client';

import { FileText, Settings, Users, PlusCircle, Code, MoreVertical } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useIsMobile } from '@/hooks/use-mobile';

export default function DashboardPage() {
    const isMobile = useIsMobile();
    const forms = [
        { name: 'Formulário Principal', status: 'Ativo', captures: 45, createdAt: '26/07/2025' },
        { name: 'LP WhatsApp', status: 'Inativo', captures: 12, createdAt: '21/07/2025' },
        { name: 'Blog Download', status: 'Ativo', captures: 103, createdAt: '18/07/2025' },
    ];

    if (isMobile) {
        return (
             <div className="p-4 sm:p-8">
                <header className="flex items-center justify-between pb-4 border-b border-border/20">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">Formulários</h1>
                        <p className="text-sm text-muted-foreground">Gerencie seus formulários.</p>
                    </div>
                     <Button asChild size="sm">
                        <Link href="/dashboard/formulario">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Novo
                        </Link>
                    </Button>
                </header>
                <div className="mt-6 space-y-4">
                    {forms.map(form => (
                        <Card key={form.name} className="border-border/20 bg-card/30 backdrop-blur-sm">
                            <CardContent className="p-4 flex flex-col gap-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold">{form.name}</p>
                                        <Badge variant={form.status === 'Ativo' ? 'default' : 'secondary'} className={`mt-1 text-xs ${form.status === 'Ativo' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}`}>
                                            {form.status}
                                        </Badge>
                                    </div>
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild><Link href="/dashboard/leads">Ver Leads</Link></DropdownMenuItem>
                                            <DropdownMenuItem asChild><Link href="/dashboard/editor">Editar</Link></DropdownMenuItem>
                                            <DropdownMenuItem asChild><Link href="/dashboard/embed">Script</Link></DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                                <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>Capturas: <span className="font-medium text-foreground">{form.captures}</span></span>
                                    <span>Criado em: <span className="font-medium text-foreground">{form.createdAt}</span></span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="p-8">
            <header className="flex items-center justify-between pb-4 border-b border-border/20">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Meus Formulários</h1>
                    <p className="text-muted-foreground">Gerencie e visualize todos os seus formulários.</p>
                </div>
                 <Button asChild>
                    <Link href="/dashboard/formulario">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Novo Formulário
                    </Link>
                </Button>
            </header>

            <div className="mt-6">
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nome</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Capturas</TableHead>
                                    <TableHead>Criado em</TableHead>
                                    <TableHead className="text-right">Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {forms.map((form) => (
                                    <TableRow key={form.name}>
                                        <TableCell className="font-medium">{form.name}</TableCell>
                                        <TableCell>
                                            <Badge variant={form.status === 'Ativo' ? 'default' : 'secondary'} className={form.status === 'Ativo' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                                                {form.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{form.captures}</TableCell>
                                        <TableCell>{form.createdAt}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href="/dashboard/leads">Ver Leads</Link>
                                            </Button>
                                             <Button variant="outline" size="sm" asChild>
                                                <Link href="/dashboard/editor">Editar</Link>
                                            </Button>
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href="/dashboard/embed">
                                                    <Code className="mr-2 h-4 w-4" />
                                                    Script
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    