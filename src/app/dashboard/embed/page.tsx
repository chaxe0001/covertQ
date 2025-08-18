
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft, Copy, SlidersHorizontal, Palette, Text, TestTube2, Files, BarChart, HardDrive, CheckCircle, MessageSquare, Loader2, MousePointer, Bot, X } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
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
  const [formType, setFormType] = useState<'embedded' | 'floating'>('embedded');
  const [isFloatingFormVisible, setIsFloatingFormVisible] = useState(false);

  const embedCode = formType === 'floating'
    ? '<script src="https://leadplug.app/FORM-ID.js" data-mode="floating" defer></script>'
    : '<script src="https://leadplug.app/FORM-ID.js" defer></script>';

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    toast({
      title: "Copiado!",
      description: "O script foi copiado para a área de transferência.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  const FormTypeCard = ({ type, title, description, isSelected, onSelect }) => (
      <Card 
        className={cn(
          "cursor-pointer border-border/20 bg-card/30 backdrop-blur-sm transition-all", 
          isSelected ? "border-primary ring-2 ring-primary" : "hover:border-border"
        )}
        onClick={() => onSelect(type)}
      >
          <CardHeader>
              <CardTitle className="flex items-center gap-2">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
          </CardHeader>
      </Card>
  );

  return (
    <>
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
              <CardTitle>1. Escolha o modo de exibição</CardTitle>
              <CardDescription>Selecione como o formulário deve aparecer no seu site.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormTypeCard 
                    type="embedded"
                    title="📄 Incorporado"
                    description="O formulário aparece diretamente no conteúdo da sua página."
                    isSelected={formType === 'embedded'}
                    onSelect={setFormType}
                />
                <FormTypeCard 
                    type="floating"
                    title="💬 Flutuante"
                    description="Um botão aparece no canto da tela e abre o formulário."
                    isSelected={formType === 'floating'}
                    onSelect={setFormType}
                />
            </CardContent>
          </Card>
           <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>2. Pré-visualização do Formulário</CardTitle>
              <CardDescription>Veja como seu formulário se parece. Clique no botão flutuante para testar.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="mt-4 p-4 border rounded-md min-h-[450px] flex items-center justify-center bg-muted/20 relative overflow-hidden">
                   {formType === 'embedded' && (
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
                   )}
                   {formType === 'floating' && (
                      <div className="w-full h-full absolute top-0 left-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%239C9C9C%22%20fill-opacity%3D%220.1%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%200h40v40H0V0zm20%2020H0v20h20V20zm0-20h20v20H20V0z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]">
                         <div className="absolute inset-0 flex items-center justify-center">
                            <p className="text-sm text-center text-muted-foreground mb-16">Seu site aqui...</p>
                         </div>
                      
                        <Button 
                          className="absolute bottom-6 right-6 h-14 w-14 rounded-full shadow-lg glow-effect z-10" 
                          onClick={() => setIsFloatingFormVisible(v => !v)}
                        >
                            {isFloatingFormVisible ? <X className="h-7 w-7" /> : <MessageSquare className="h-7 w-7" />}
                        </Button>

                        <div className={cn(
                            "absolute bottom-24 right-6 w-[calc(100%-3rem)] max-w-sm transition-all duration-300 ease-in-out z-0",
                            isFloatingFormVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                        )}>
                            <Card className="w-full shadow-2xl">
                                <CardHeader className="text-center">
                                    <CardTitle>Fale Conosco</CardTitle>
                                    <CardDescription>Envie sua mensagem abaixo.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="modal-name">Nome</Label>
                                        <Input id="modal-name" placeholder="Seu nome" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="modal-email">Email</Label>
                                        <Input id="modal-email" type="email" placeholder="seu@email.com" />
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full">Enviar</Button>
                                </CardFooter>
                            </Card>
                        </div>
                      </div>
                   )}
                </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
            <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>3. Código de Incorporação</CardTitle>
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
                       <a href={`/test-page?mode=${formType}`} target="_blank" rel="noopener noreferrer"><TestTube2 className="mr-2" /> Testar em página simulada</a>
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
    </>
  );
}
