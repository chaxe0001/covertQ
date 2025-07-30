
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
  Monitor,
  Smartphone,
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

const FormCard = () => (
    <Card className="max-w-xl w-full bg-card/80 backdrop-blur-sm border-border/30 mx-auto">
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
);

const WebsitePreview = ({ children }) => (
  <div className="w-full h-full bg-slate-100 dark:bg-gray-900/30 overflow-y-auto rounded-lg border border-border/30 shadow-2xl">
      <header className="flex justify-between items-center py-3 px-6 border-b border-border/30 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
        <div className="text-sm font-mono bg-muted/50 px-4 py-1 rounded-md">meusiteincrivel.com</div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span>Home</span>
          <span>Sobre</span>
          <span className="text-primary font-bold">Contato</span>
        </div>
      </header>
      <main className="p-8 sm:p-16">
        <div className="mt-12">
            {children}
        </div>
      </main>
  </div>
);


export default function EditorPage() {
  const [isPreview, setIsPreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'pc' | 'mobile'>('pc');

  if (isPreview) {
      return (
        <div className="w-screen h-screen grid grid-rows-[auto_1fr] bg-muted/50 overflow-hidden">
             <header className="w-full p-4 flex items-center justify-between z-10 bg-background/20 backdrop-blur-sm border-b border-border/30">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 bg-background p-1 rounded-lg border border-border/30">
                        <Button 
                            variant={previewDevice === 'pc' ? 'secondary' : 'ghost'} 
                            size="icon" 
                            onClick={() => setPreviewDevice('pc')}
                            className="h-9 w-9"
                        >
                            <Monitor className="h-5 w-5" />
                        </Button>
                        <Button 
                            variant={previewDevice === 'mobile' ? 'secondary' : 'ghost'} 
                            size="icon" 
                            onClick={() => setPreviewDevice('mobile')}
                            className="h-9 w-9"
                        >
                            <Smartphone className="h-5 w-5" />
                        </Button>
                    </div>
                    
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setIsPreview(false)}
                        className="bg-background/80 backdrop-blur-sm"
                    >
                        <X className="mr-2 h-4 w-4" /> Voltar ao Editor
                    </Button>
                </div>
            </header>
            
            <div className="relative overflow-y-auto p-4">
              <div className="flex items-center justify-center min-h-full">
                 <div className={cn(
                    "relative transition-all duration-300 ease-in-out",
                    previewDevice === 'pc' 
                        ? 'w-full max-w-7xl' 
                        : 'w-[390px] h-[844px] border-[14px] border-black rounded-[50px] shadow-2xl bg-black flex-shrink-0'
                 )}>
                    {previewDevice === 'mobile' && (
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-black rounded-b-2xl z-20">
                          <div className="w-16 h-2 bg-gray-800 rounded-full mx-auto mt-2"></div>
                        </div>
                    )}
                     <div className={cn(
                       "bg-background", 
                       previewDevice === 'mobile' ? 'w-full h-full rounded-[36px] overflow-hidden' : 'w-full h-full'
                     )}>
                        <WebsitePreview>
                            <FormCard />
                        </WebsitePreview>
                     </div>
                 </div>
              </div>
            </div>
        </div>
      )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar com os campos */}
      <aside className="w-80 border-r border-border/20 flex flex-col bg-card">
        <header className="p-4 border-b border-border/20">
          <h2 className="text-lg font-semibold">Campos Disponíveis</h2>
          <p className="text-sm text-muted-foreground">Arraste para adicionar ao seu formulário</p>
        </header>
        <div className="flex-1 overflow-y-auto">
           <Accordion type="multiple" defaultValue={['Campos de Contato', 'Campos de Texto']} className="w-full">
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
      <main className="flex-1 flex flex-col">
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
             <FormCard />
        </div>
      </main>
    </div>
  );
}
