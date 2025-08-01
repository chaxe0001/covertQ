
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, Code, Eye, Settings2, Palette, Maximize, PlayCircle, MousePointerClick } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

export default function EmbedPage() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const embedScript = '<script src="https://leadplug.app/embed/FORM-ID.js" defer></script>';

  const handleCopy = () => {
    navigator.clipboard.writeText(embedScript).then(() => {
      setCopied(true);
      toast({
        title: "Copiado!",
        description: "O script foi copiado para sua área de transferência.",
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="p-8">
      <header className="flex items-center justify-between pb-4 border-b border-border/20">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard/editor">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold font-headline">Seu formulário está pronto!</h1>
            <p className="text-muted-foreground">Copie o script abaixo para começar a capturar leads.</p>
          </div>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Preview do Formulário</CardTitle>
              <CardDescription>Veja como seu formulário será exibido no seu site.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="embedded" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="floating">Flutuante</TabsTrigger>
                  <TabsTrigger value="embedded">Incorporado</TabsTrigger>
                  <TabsTrigger value="invisible">Invisível</TabsTrigger>
                </TabsList>
                <TabsContent value="floating">
                    <div className="mt-4 p-8 border border-dashed border-border/50 rounded-lg flex flex-col items-center justify-center h-48 bg-muted/20">
                        <MousePointerClick className="h-8 w-8 text-primary mb-2"/>
                        <p className="text-center text-muted-foreground">Um botão flutuante aparecerá no canto da sua página.</p>
                    </div>
                </TabsContent>
                <TabsContent value="embedded">
                   <div className="mt-4 p-4 border border-border/50 rounded-lg bg-muted/20">
                        <Card className="max-w-md mx-auto">
                            <CardHeader>
                                <CardTitle>Formulário de Contato</CardTitle>
                                <CardDescription>Este é um preview do seu formulário.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nome</Label>
                                    <Input id="name" placeholder="Seu nome" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" placeholder="seu@email.com" />
                                </div>
                                <Button className="w-full">Enviar</Button>
                            </CardContent>
                        </Card>
                   </div>
                </TabsContent>
                <TabsContent value="invisible">
                    <div className="mt-4 p-8 border border-dashed border-border/50 rounded-lg flex flex-col items-center justify-center h-48 bg-muted/20">
                        <Eye className="h-8 w-8 text-primary mb-2"/>
                        <p className="text-center text-muted-foreground">O formulário funcionará de forma invisível, capturando dados sem a interface visual.</p>
                    </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Code className="h-6 w-6 text-primary"/> Código de Instalação</CardTitle>
                    <CardDescription>Cole este script no `<body>` do seu site, landing page ou blog.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted/50 p-4 rounded-md font-mono text-sm relative">
                        {embedScript}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-8 w-8"
                            onClick={handleCopy}
                        >
                            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                    <Button className="w-full mt-4" onClick={handleCopy}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copiar Script
                    </Button>
                </CardContent>
            </Card>

            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="advanced-options">
                    <AccordionTrigger>
                        <div className="flex items-center gap-2 text-base font-semibold">
                            <Settings2 className="h-5 w-5" /> Opções Avançadas
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-4 space-y-4 bg-muted/20 rounded-b-md">
                        <div className="space-y-2">
                            <Label>Cor do botão (flutuante)</Label>
                            <Input type="color" defaultValue="#00FFFF" />
                        </div>
                         <div className="space-y-2">
                            <Label>Customizar texto do botão</Label>
                            <Input type="text" defaultValue="Fale Conosco" />
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
             
            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>E agora?</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row gap-2">
                     <Button variant="outline" asChild className="flex-1">
                        <Link href="/dashboard">
                           📂 Ir para meus formulários
                        </Link>
                    </Button>
                    <Button variant="outline" asChild className="flex-1">
                        <Link href="/dashboard/leads">
                           📊 Ver painel de leads
                        </Link>
                    </Button>
                    <Button variant="secondary" className="flex-1">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Testar envio
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
