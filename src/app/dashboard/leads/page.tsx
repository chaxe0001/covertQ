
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
  '👤 Informações Pessoais': [
    { id: 'name', label: 'Nome completo' },
    { id: 'email', label: 'Email' },
    { id: 'phone', label: 'Telefone' },
    { id: 'cpfCnpj', label: 'CPF / CNPJ' },
    { id: 'job', label: 'Cargo / profissão' },
  ],
  '📝 Campos de Texto': [
    { id: 'message', label: 'Mensagem longa' },
    { id: 'shortText', label: 'Texto curto personalizado' },
    { id: 'number', label: 'Número' },
  ],
  '📂 Uploads e Mídia': [
    { id: 'file', label: 'Upload de arquivos' },
    { id: 'image', label: 'Imagem' },
    { id: 'audio', label: 'Gravação de áudio' },
    { id: 'video', label: 'Gravação de vídeo' },
    { id: 'link', label: 'Link (URL externa)' },
  ],
  '🎛️ Escolhas e Interações': [
    { id: 'radio', label: 'Radio (escolha única)' },
    { id: 'checkbox', label: 'Checkbox (múltipla escolha)' },
    { id: 'select', label: 'Select dropdown' },
    { id: 'rating', label: 'Avaliação' },
    { id: 'slider', label: 'Slider' },
  ],
  '📅 Campos de Tempo': [
    { id: 'date', label: 'Data' },
    { id: 'time', label: 'Hora' },
    { id: 'datetime', label: 'Data e hora combinadas' },
    { id: 'duration', label: 'Duração' },
  ],
  '✍️ Interação Visual': [
    { id: 'signature', label: 'Assinatura' },
    { id: 'color', label: 'Cor' },
  ],
  '🌍 Captura Automática': [
    { id: 'referrer', label: 'Referrer' },
    { id: 'originPage', label: 'Página de origem' },
    { id: 'browserOs', label: 'Navegador e SO' },
    { id: 'userAgent', label: 'User Agent' },
    { id: 'timeOnPage', label: 'Tempo na página' },
    { id: 'sessionId', label: 'ID de sessão' },
    { id: 'visitorType', label: 'Visitante novo ou recorrente' },
  ],
  '🔒 Campos de Controle Internos': [
    { id: 'hiddenField', label: 'Campo oculto' },
    { id: 'honeypot', label: 'Campo anti-spam' },
    { id: 'campaignKey', label: 'Chave de campanha' },
    { id: 'formId', label: 'ID do formulário' },
  ],
};


const leadsData = [
    { 
        name: 'Ana Paula', 
        email: 'ana@email.com', 
        originPage: 'simula.funil.com', 
        sentAt: '27/07/2025 11:13',
        phone: '11 98765-4321',
        job: 'Designer de Produto',
        message: 'Gostaria de saber mais sobre os planos e integrações disponíveis. A plataforma parece incrível!',
        visitorType: 'Recorrente',
        browserOs: 'Chrome no macOS',
        timeOnPage: '2m 34s',
        formId: 'Form-Principal',
    },
    { 
        name: 'Lucas Bento', 
        email: 'lucas@gmail.com', 
        originPage: '/blog/ebook', 
        sentAt: '27/07/2025 10:59',
        phone: '21 99999-8888',
        job: 'Desenvolvedor Full-Stack',
        message: 'Olá, estou interessado em usar a API de vocês. Onde posso encontrar a documentação?',
        visitorType: 'Novo',
        browserOs: 'Firefox no Windows',
        timeOnPage: '5m 12s',
        formId: 'Form-Contato-Blog',
    },
    { 
        name: 'Camila L.', 
        email: 'camila@dominio.com', 
        originPage: '/quiz?utm=facebook', 
        sentAt: '26/07/2025 21:40',
        phone: '31 91234-5678',
        job: 'Gerente de Marketing',
        message: 'Adorei o quiz! Gostaria de uma demonstração para entender como posso aplicar isso na minha empresa.',
        visitorType: 'Novo',
        browserOs: 'Safari no iOS',
        timeOnPage: '1m 45s',
        formId: 'Quiz-Funil-01',
    },
];


const InsightDetail = ({ lead }) => {
    const details = [
        { label: "Nome", value: lead.name },
        { label: "Email", value: lead.email },
        { label: "Telefone", value: lead.phone },
        { label: "Cargo", value: lead.job },
        { label: "Página de Origem", value: lead.originPage },
        { label: "Data de Envio", value: lead.sentAt },
        { label: "Tipo de Visitante", value: lead.visitorType, badge: true },
        { label: "Sistema e Navegador", value: lead.browserOs },
        { label: "Tempo na Página", value: lead.timeOnPage },
        { label: "ID do Formulário", value: lead.formId },
    ].filter(item => item.value);

    return (
        <div className="bg-muted/30 p-0 md:p-4">
            <Card>
                <CardHeader>
                    <CardTitle>Insights Detalhados</CardTitle>
                    <CardDescription>Todas as informações capturadas para este lead.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 text-sm">
                        {details.map(item => (
                            <div key={item.label}>
                                <p className="font-semibold text-muted-foreground">{item.label}</p>
                                {item.badge ? (
                                    <Badge variant="outline" className="mt-1">{item.value}</Badge>
                                ) : (
                                    <p className="text-foreground">{item.value}</p>
                                )}
                            </div>
                        ))}
                         {lead.message && (
                            <div className="md:col-span-2 lg:col-span-3">
                                <p className="font-semibold text-muted-foreground">Mensagem</p>
                                <p className="text-foreground bg-muted/50 p-3 rounded-md mt-1 whitespace-pre-wrap">{lead.message}</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};


export default function LeadsPage() {
    const isMobile = useIsMobile();
    const [selectedLead, setSelectedLead] = React.useState(null);
    const [columnVisibility, setColumnVisibility] = React.useState(
      Object.values(allColumns).flat().reduce((acc, col) => ({ 
        ...acc, 
        [col.id]: ['name', 'email', 'originPage'].includes(col.id) 
      }), { sentAt: true })
    );

    const leads = leadsData;
    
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
                    <div className="flex items-center gap-2">
                        <Button variant="outline" className="w-full">
                            <Calendar className="mr-2 h-4 w-4" />
                            Intervalo de Datas
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="shrink-0">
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
                </div>
                <div className="space-y-4">
                    {leads.map(lead => (
                        <React.Fragment key={lead.email}>
                            <Card 
                                className="border-border/20 bg-card/30 backdrop-blur-sm cursor-pointer"
                                onClick={() => setSelectedLead(selectedLead?.email === lead.email ? null : lead)}
                            >
                                <CardHeader className="p-4">
                                    <CardTitle className="text-lg">{lead.name}</CardTitle>
                                    <CardDescription>{lead.email}</CardDescription>
                                </CardHeader>
                                <CardContent className="p-4 pt-0 text-sm space-y-2">
                                    <div>
                                        <strong>Origem:</strong> <Badge variant="outline">{lead.originPage}</Badge>
                                    </div>
                                    <div>
                                        <strong>Enviado em:</strong> {lead.sentAt}
                                    </div>
                                </CardContent>
                            </Card>
                            {selectedLead?.email === lead.email && (
                                <InsightDetail lead={selectedLead} />
                            )}
                        </React.Fragment>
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
                                    <React.Fragment key={lead.email}>
                                        <TableRow 
                                            className="cursor-pointer hover:bg-muted/40"
                                            onClick={() => setSelectedLead(selectedLead?.email === lead.email ? null : lead)}
                                        >
                                            {visibleColumns.map((column) => (
                                                <TableCell key={column.id} className="font-medium">
                                                    {lead[column.id] || '–'}
                                                </TableCell>
                                            ))}
                                             <TableCell>{lead.sentAt}</TableCell>
                                        </TableRow>
                                        {selectedLead?.email === lead.email && (
                                            <TableRow className="bg-muted/20 hover:bg-muted/20">
                                                <TableCell colSpan={visibleColumns.length + 1} className="p-0">
                                                   <InsightDetail lead={selectedLead} />
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </React.Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    
