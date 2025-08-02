
'use client';

import { FileDown, Search, Calendar, ChevronDown } from 'lucide-react';
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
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
import { useIsMobile } from '@/hooks/use-mobile';
import { Badge } from '@/components/ui/badge';

const allColumns = {
  'Campos Básicos': [
    { id: 'name', label: 'Nome completo' },
    { id: 'email', label: 'Email' },
    { id: 'phone', label: 'Telefone' },
    { id: 'cpfCnpj', label: 'CPF / CNPJ' },
    { id: 'job', label: 'Cargo / profissão' },
    { id: 'message', label: 'Mensagem longa' },
    { id: 'shortText', label: 'Texto curto' },
    { id: 'number', label: 'Número' },
  ],
  'Campos de Arquivo e Mídia': [
    { id: 'file', label: 'Upload de arquivos' },
    { id: 'image', label: 'Imagem' },
    { id: 'audio', label: 'Gravação de áudio' },
    { id: 'video', label: 'Gravação de vídeo' },
    { id: 'link', label: 'Link (URL externa)' },
  ],
  'Campos de Escolha / Interação': [
    { id: 'radio', label: 'Escolha única' },
    { id: 'checkbox', label: 'Múltipla escolha' },
    { id: 'select', label: 'Select dropdown' },
    { id: 'rating', label: 'Avaliação' },
    { id: 'slider', label: 'Slider' },
  ],
  'Campos de Tempo': [
    { id: 'date', label: 'Data' },
    { id: 'time', label: 'Hora' },
    { id: 'datetime', label: 'Data e hora' },
    { id: 'duration', label: 'Duração' },
  ],
  'Campos Visuais': [
      { id: 'signature', label: 'Assinatura' },
      { id: 'color', label: 'Seletor de cor' },
  ],
  'Campos Automáticos / Invisíveis': [
    { id: 'ip', label: 'IP do visitante' },
    { id: 'location', label: 'Localização geográfica' },
    { id: 'referrer', label: 'Referrer (URL anterior)' },
    { id: 'originPage', label: 'Página de origem' },
    { id: 'browserOs', label: 'Navegador e SO' },
    { id: 'userAgent', label: 'User Agent' },
    { id: 'timeOnPage', label: 'Tempo na página' },
    { id: 'utm', label: 'Parâmetros UTM' },
    { id: 'sessionId', label: 'ID de sessão' },
    { id: 'visitorType', label: 'Visitante novo/recorrente' },
  ],
   'Campos de Controle': [
    { id: 'hiddenField', label: 'Campo oculto' },
    { id: 'honeypot', label: 'Campo anti-spam' },
    { id: 'campaignKey', label: 'Chave de campanha' },
    { id: 'formId', label: 'ID do formulário' },
  ],
};


export default function LeadsPage() {
    const isMobile = useIsMobile();
    const [columnVisibility, setColumnVisibility] = React.useState({
        name: true,
        email: true,
        ip: true,
        originPage: true,
        sentAt: true,
        phone: false,
        cpfCnpj: false,
        job: false,
        message: false,
        shortText: false,
        number: false,
        file: false,
        image: false,
        audio: false,
        video: false,
        link: false,
        radio: false,
        checkbox: false,
        select: false,
        rating: false,
        slider: false,
        date: false,
        time: false,
        datetime: false,
        duration: false,
        signature: false,
        color: false,
        location: false,
        referrer: false,
        browserOs: false,
        userAgent: false,
        timeOnPage: false,
        utm: false,
        sessionId: false,
        visitorType: false,
        hiddenField: false,
        honeypot: false,
        campaignKey: false,
        formId: false,
    });

    const leads = [
        { name: 'Ana Paula', email: 'ana@email.com', ip: '189.10.23.1', originPage: 'simula.funil.com', sentAt: '27/07/2025 11:13' },
        { name: 'Lucas Bento', email: 'lucas@gmail.com', ip: '179.55.43.9', originPage: '/blog/ebook', sentAt: '27/07/2025 10:59' },
        { name: 'Camila L.', email: 'camila@dominio.com', ip: '200.201.2.5', originPage: '/quiz?utm=facebook', sentAt: '26/07/2025 21:40' },
    ];
    
    const visibleColumns = React.useMemo(() => {
        return Object.values(allColumns).flat().filter(col => columnVisibility[col.id]);
    }, [columnVisibility]);

    if (isMobile) {
        return (
             <div className="p-4 sm:p-8">
                <header className="flex items-center justify-between pb-4 border-b border-border/20">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">Leads</h1>
                        <p className="text-sm text-muted-foreground">3 de 103 capturas.</p>
                    </div>
                     <Button variant="outline" size="sm">
                        <FileDown className="mr-2 h-4 w-4" />
                        Exportar
                    </Button>
                </header>
                <div className="py-4 space-y-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Filtrar leads..." className="pl-10"/>
                    </div>
                </div>
                <div className="space-y-4">
                    {leads.map(lead => (
                        <Card key={lead.email} className="border-border/20 bg-card/30 backdrop-blur-sm">
                            <CardHeader className="p-4">
                                <CardTitle className="text-lg">{lead.name}</CardTitle>
                                <CardDescription>{lead.email}</CardDescription>
                            </CardHeader>
                            <CardContent className="p-4 pt-0 text-sm space-y-2">
                                <div>
                                    <strong>Origem:</strong> <Badge variant="outline">{lead.originPage}</Badge>
                                </div>
                                <div>
                                    <strong>IP:</strong> {lead.ip}
                                </div>
                                <div>
                                    <strong>Enviado em:</strong> {lead.sentAt}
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
            </header>
             <div className="py-4 flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Filtrar por nome, email, origem..." className="pl-10"/>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="ml-auto">
                            Colunas <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64 max-h-96 overflow-y-auto">
                        {Object.entries(allColumns).map(([group, columns]) => (
                             <React.Fragment key={group}>
                                <DropdownMenuLabel className="font-bold">{group}</DropdownMenuLabel>
                                {columns.map((column) => (
                                    <DropdownMenuCheckboxItem
                                        key={column.id}
                                        checked={columnVisibility[column.id]}
                                        onCheckedChange={(value) =>
                                            setColumnVisibility(prev => ({...prev, [column.id]: !!value}))
                                        }
                                    >
                                        {column.label}
                                    </DropdownMenuCheckboxItem>
                                ))}
                                <DropdownMenuSeparator />
                            </React.Fragment>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="flex-1 overflow-x-auto pb-8">
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm min-w-full">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    {visibleColumns.map((column) => <TableHead key={column.id}>{column.label}</TableHead>)}
                                    <TableHead>Enviado em</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {leads.map((lead) => (
                                    <TableRow key={lead.email} className="cursor-pointer hover:bg-muted/40">
                                        {visibleColumns.map((column) => (
                                            <TableCell key={column.id} className="font-medium">
                                                {lead[column.id] || '–'}
                                            </TableCell>
                                        ))}
                                         <TableCell>{lead.sentAt}</TableCell>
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
