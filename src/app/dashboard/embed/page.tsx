
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft, Copy, Eye, SlidersHorizontal, Palette, Text, TestTube2, Files, BarChart, HardDrive, CheckCircle } from 'lucide-react';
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

export default function EmbedPage() {
  const { toast } = useToast();
  const embedCode = '<script src="https://leadplug.app/embed/FORM-ID.js" defer></script>';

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
                <TabsContent value="embedded" className="mt-4 p-4 border rounded-md min-h-[200px] flex items-center justify-center text-center">
                  <p className="text-muted-foreground">Seu formulário aparecerá aqui, dentro do layout do seu site.</p>
                </TabsContent>
                <TabsContent value="floating" className="mt-4 p-4 border rounded-md min-h-[200px] flex items-center justify-center text-center">
                  <p className="text-muted-foreground">Um botão flutuante aparecerá no canto da tela.</p>
                </TabsContent>
                <TabsContent value="invisible" className="mt-4 p-4 border rounded-md min-h-[200px] flex items-center justify-center text-center">
                   <p className="text-muted-foreground">O formulário é invisível e captura dados automaticamente.</p>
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
             <p className="text-center text-sm text-muted-foreground">
                Cole o script no seu site, landing page ou blog. Os leads já vão começar a chegar no seu painel.
            </p>
        </div>
      </div>
    </div>
  );
}
