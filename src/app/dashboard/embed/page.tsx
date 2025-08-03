
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft, Copy, SlidersHorizontal, Palette, Text, TestTube2, Files, BarChart, HardDrive, CheckCircle, MessageSquare, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const HowToInstallAnimation = () => {
    const [pastedScript, setPastedScript] = useState('');
    const scriptText = '<script src="https://leadplug.app/FORM-ID.js" defer></script>';

    const type = (setter, text, index = 0) => {
        if (index < text.length) {
            setter(prev => prev + text[index]);
            setTimeout(() => type(setter, text, index + 1), 40);
        } else {
            setTimeout(() => {
                setter('');
                type(setter, text, 0);
            }, 3000);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => type(setPastedScript, scriptText), 1000);
        return () => clearTimeout(timeout);
    }, []);

    const codeSnippetBefore = `<!DOCTYPE html>
<html>
<head>
  <title>Meu Site Incrível</title>
</head>
<body>
  <h1>Bem-vindo!</h1>
  <p>Conteúdo do meu site...</p>

  <!-- Cole seu script aqui -->
  `;
    const codeSnippetAfter = `
</body>
</html>`;

    return (
        <div className="w-full max-w-2xl mx-auto min-h-[250px] bg-muted/50 border border-border/20 rounded-xl shadow-inner mt-6">
            <div className="p-4 bg-black/80 rounded-t-xl h-full font-mono text-left text-xs md:text-sm text-gray-400 overflow-auto">
                <pre><code>{codeSnippetBefore}</code></pre>
                <pre><code className="text-primary">{pastedScript}<span className="animate-ping inline-block">|</span></code></pre>
                <pre><code>{codeSnippetAfter}</code></pre>
            </div>
        </div>
    );
};


export default function EmbedPage() {
  const { toast } = useToast();
  const embedCode = '<script src="https://leadplug.app/FORM-ID.js" defer></script>';

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    toast({
      title: "Copiado!",
      description: "O script foi copiado para a área de transferência.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  return (
    <div className="p-4 sm:p-8">
      <header className="flex items-center justify-between pb-4 border-b border-border/20">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/dashboard/editor">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-bold font-headline">Seu formulário está pronto!</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Copie o script abaixo para começar a capturar leads.</p>
          </div>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Preview do Formulário</CardTitle>
              <CardDescription>Veja como seu formulário se parece. Use as abas para simular os modos de exibição.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="embedded" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="embedded">📄 Incorporado</TabsTrigger>
                  <TabsTrigger value="floating">⭥ Flutuante</TabsTrigger>
                  <TabsTrigger value="invisible">👁 Invisível</TabsTrigger>
                </TabsList>
                <TabsContent value="embedded" className="mt-4 p-4 border rounded-md min-h-[350px] flex items-center justify-center">
                   <Card className="w-full max-w-sm shadow-lg">
                      <CardHeader className="text-center">
                          <CardTitle>Fale Conosco</CardTitle>
                          <CardDescription>Envie sua mensagem abaixo.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                          <div className="space-y-2">
                              <Label htmlFor="preview-name">Nome</Label>
                              <Input id="preview-name" placeholder="Seu nome" disabled />
                          </div>
                          <div className="space-y-2">
                              <Label htmlFor="preview-email">Email</Label>
                              <Input id="preview-email" type="email" placeholder="seu@email.com" disabled />
                          </div>
                      </CardContent>
                      <CardFooter>
                          <Button className="w-full" disabled>Enviar</Button>
                      </CardFooter>
                  </Card>
                </TabsContent>
                <TabsContent value="floating" className="mt-4 border rounded-md min-h-[350px] flex items-center justify-center relative bg-muted/20 overflow-hidden">
                    <div className="w-full h-full absolute top-0 left-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%239C9C9C%22%20fill-opacity%3D%220.1%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%200h40v40H0V0zm20%2020H0v20h20V20zm0-20h20v20H20V0z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
                    <p className="text-sm text-center text-muted-foreground mb-16">Seu site aqui...</p>
                    <Button className="absolute bottom-6 right-6 h-14 w-14 rounded-full shadow-lg glow-effect">
                        <MessageSquare className="h-7 w-7" />
                    </Button>
                </TabsContent>
                <TabsContent value="invisible" className="mt-4 border rounded-md min-h-[350px] flex flex-col items-center justify-center text-center bg-muted/20">
                    <Loader2 className="h-12 w-12 text-primary animate-spin" />
                   <p className="mt-4 text-muted-foreground font-medium">Captura automática em ação.</p>
                   <p className="text-sm text-muted-foreground">O formulário é invisível e captura dados em segundo plano.</p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
           <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="advanced-options">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" /> Opções Avançadas
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 bg-muted/30 rounded-md space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="btn-color">Cor do botão (flutuante)</Label>
                    <Input id="btn-color" type="color" defaultValue="#00FFFF" className="w-24"/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="btn-text">Texto do botão de abertura</Label>
                    <Input id="btn-text" defaultValue="Fale Conosco"/>
                  </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        
        <div className="space-y-6">
            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Código de Embed</CardTitle>
                    <CardDescription>Cole este código no HTML do seu site, antes de fechar a tag `&lt;/body&gt;`.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted/50 p-4 rounded-md font-mono text-sm relative break-all">
                        <code>{embedCode}</code>
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={handleCopy}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Próximos Passos</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/dashboard"><Files className="mr-2" /> Meus Formulários</Link>
                    </Button>
                    <Button variant="outline" asChild>
                       <Link href="/dashboard/leads"><BarChart className="mr-2" /> Ver Painel de Leads</Link>
                    </Button>
                     <Button variant="secondary" className="sm:col-span-2" asChild>
                       <a href="#" target="_blank" rel="noopener noreferrer"><TestTube2 className="mr-2" /> Testar em página simulada</a>
                    </Button>
                </CardContent>
            </Card>
             <div className="text-center text-sm text-muted-foreground p-4 rounded-lg bg-card/30">
                <p>
                    Cole o script no seu site, landing page ou blog. Os leads já vão começar a chegar no seu painel.
                </p>
                <HowToInstallAnimation />
            </div>
        </div>
      </div>
    </div>
  );
}

    