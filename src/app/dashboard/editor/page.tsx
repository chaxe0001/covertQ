
'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Eye,
  PlusCircle,
  GripVertical,
  ChevronDown,
  User,
  Mail,
  Phone,
  CaseSensitive,
  MessageSquare,
  ListOrdered,
  Paperclip,
  ImageIcon,
  Mic,
  VideoIcon,
  Link as LinkIcon,
  CircleDot,
  CheckSquare,
  Star,
  Signature,
  Calendar,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from '@/lib/utils';

const fieldGroups = [
    {
        name: 'Campos de Contato',
        icon: User,
        fields: [
            { name: 'Nome', icon: User },
            { name: 'Email', icon: Mail },
            { name: 'Telefone', icon: Phone },
        ]
    },
    {
        name: 'Campos de Texto',
        icon: CaseSensitive,
        fields: [
            { name: 'Texto Curto', icon: CaseSensitive },
            { name: 'Texto Longo', icon: MessageSquare },
            { name: 'Número', icon: ListOrdered },
        ]
    },
    {
        name: 'Campos de Escolha',
        icon: CheckSquare,
        fields: [
            { name: 'Escolha Única', icon: CircleDot },
            { name: 'Múltipla Escolha', icon: CheckSquare },
            { name: 'Dropdown', icon: ChevronDown },
        ]
    },
    {
        name: 'Campos de Mídia',
        icon: ImageIcon,
        fields: [
            { name: 'Upload de Arquivo', icon: Paperclip },
            { name: 'Upload de Imagem', icon: ImageIcon },
            { name: 'Gravação de Vídeo', icon: VideoIcon },
        ]
    },
    {
        name: 'Outros Campos',
        icon: PlusCircle,
        fields: [
            { name: 'Data', icon: Calendar },
            { name: 'Avaliação', icon: Star },
            { name: 'Assinatura', icon: Signature },
            { name: 'Link', icon: LinkIcon },
        ]
    }
];


export default function EditorPage() {
  const [isPreview, setIsPreview] = useState(false);

  return (
    <div className={cn("flex h-screen bg-background", isPreview && "p-8 items-center justify-center bg-muted/20")}>
      {/* Sidebar com os campos */}
      <aside className={cn("w-80 border-r border-border/20 flex-col bg-card", isPreview ? "hidden" : "flex")}>
        <header className="p-4 border-b border-border/20">
          <h2 className="text-lg font-semibold">Campos Disponíveis</h2>
          <p className="text-sm text-muted-foreground">Arraste para adicionar ao seu formulário</p>
        </header>
        <div className="flex-1 overflow-y-auto">
           <Accordion type="multiple" defaultValue={['Campos de Contato', 'Campos de Texto', 'Campos de Escolha', 'Campos de Mídia']} className="w-full">
                {fieldGroups.map(group => (
                    <AccordionItem value={group.name} key={group.name} className="border-b-0 px-2">
                        <AccordionTrigger className="px-2 py-3 text-sm font-medium hover:no-underline text-muted-foreground">
                           <div className="flex items-center gap-2">
                             {group.name}
                           </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-3">
                           <div className="space-y-2">
                             {group.fields.map(field => (
                                <div key={field.name} className="flex items-center gap-3 p-3 rounded-md bg-muted/50 cursor-grab active:cursor-grabbing border border-transparent hover:border-primary/50 transition-colors">
                                    <GripVertical className="h-5 w-5 text-muted-foreground" />
                                    <field.icon className="h-5 w-5 text-muted-foreground" />
                                    <span className="text-sm font-medium">{field.name}</span>
                                </div>
                             ))}
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </aside>

      {/* Main Content - Editor/Preview */}
      <main className={cn("flex-1 flex-col", isPreview ? "hidden" : "flex")}>
        <header className="flex items-center justify-between p-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0">
          <div className="flex items-center gap-4">
             <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div>
              <h1 className="text-xl font-bold font-headline">Editor: Formulário Principal</h1>
              <p className="text-sm text-muted-foreground">Adicione e configure os campos abaixo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsPreview(true)}>
                <Eye className="mr-2 h-4 w-4" /> Visualizar Formulário
            </Button>
            <Button variant="default" size="sm"><Save className="mr-2 h-4 w-4" /> Salvar Alterações</Button>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto bg-muted/20 flex items-center justify-center">
             <Card className="max-w-xl w-full bg-card/80 backdrop-blur-sm border-border/30">
                <CardHeader>
                    <CardTitle>Contato</CardTitle>
                    <CardDescription>Preencha os campos abaixo para entrar em contato.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome Completo</Label>
                        <Input id="name" placeholder="Digite seu nome completo" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="seu.email@exemplo.com" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full">Enviar Mensagem</Button>
                </CardFooter>
            </Card>
        </div>
      </main>

       {/* Preview-only mode */}
       {isPreview && (
        <div className="w-full h-full flex flex-col items-center justify-center relative">
             <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsPreview(false)}
                className="absolute top-4 right-4"
              >
                <X className="mr-2 h-4 w-4" /> Voltar ao Editor
            </Button>
            <Card className="max-w-xl w-full bg-card/80 backdrop-blur-sm border-border/30">
                <CardHeader>
                    <CardTitle>Contato</CardTitle>
                    <CardDescription>Preencha os campos abaixo para entrar em contato.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name-preview">Nome Completo</Label>
                        <Input id="name-preview" placeholder="Digite seu nome completo" />
                    </div>
                        <div className="space-y-2">
                        <Label htmlFor="email-preview">Email</Label>
                        <Input id="email-preview" type="email" placeholder="seu.email@exemplo.com" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full">Enviar Mensagem</Button>
                </CardFooter>
            </Card>
        </div>
      )}
    </div>
  );
}
