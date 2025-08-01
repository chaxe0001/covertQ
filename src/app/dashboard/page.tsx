
'use client';

import { FileText, Settings, Users, PlusCircle, Code } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
    const forms = [
        { name: 'Formulário Principal', status: 'Ativo', captures: 45, createdAt: '26/07/2025' },
        { name: 'LP WhatsApp', status: 'Inativo', captures: 12, createdAt: '21/07/2025' },
        { name: 'Blog Download', status: 'Ativo', captures: 103, createdAt: '18/07/2025' },
    ];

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
                                                <Link href="/dashboard/embed">
                                                    <Code className="mr-2 h-4 w-4" />
                                                    Script
                                                </Link>
                                            </Button>
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href="/dashboard/leads">Ver Leads</Link>
                                            </Button>
                                            <Button variant="ghost" size="sm">Editar</Button>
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
