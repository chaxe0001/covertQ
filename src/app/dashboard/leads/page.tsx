
'use client';

import { FileDown, Search, Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LeadsPage() {
    const leads = [
        { name: 'Ana Paula', email: 'ana@email.com', ip: '189.10.23.1', origin: 'simula.funil.com', sentAt: '27/07/2025 11:13' },
        { name: 'Lucas Bento', email: 'lucas@gmail.com', ip: '179.55.43.9', origin: '/blog/ebook', sentAt: '27/07/2025 10:59' },
        { name: 'Camila L.', email: 'camila@dominio.com', ip: '200.201.2.5', origin: '/quiz?utm=facebook', sentAt: '26/07/2025 21:40' },
    ];

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 -mx-8 px-8 py-4 mb-8 border-b border-border/20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">Leads: Formulário Principal</h1>
                        <p className="text-muted-foreground">3 de 103 capturas exibidas.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline">
                            <Calendar className="mr-2" />
                            Intervalo de Datas
                        </Button>
                        <Button variant="default">
                            <FileDown className="mr-2" />
                            Exportar CSV
                        </Button>
                    </div>
                </div>
                 <div className="mt-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Filtrar por nome, email, origem..." className="pl-10"/>
                    </div>
                </div>
            </header>

            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nome</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>IP</TableHead>
                                <TableHead>Origem</TableHead>
                                <TableHead>Enviado em</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {leads.map((lead) => (
                                <TableRow key={lead.email} className="cursor-pointer hover:bg-muted/40">
                                    <TableCell className="font-medium">{lead.name}</TableCell>
                                    <TableCell>{lead.email}</TableCell>
                                    <TableCell className="font-mono text-xs">{lead.ip}</TableCell>
                                    <TableCell>{lead.origin}</TableCell>
                                    <TableCell>{lead.sentAt}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
