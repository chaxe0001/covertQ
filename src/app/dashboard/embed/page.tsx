
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Copy, CheckCircle, Smartphone, Monitor } from 'lucide-react';
import Link from 'next/link';
import { useToast } from "@/hooks/use-toast";

const InstallationGuide = () => (
    <div className="w-full max-w-2xl mx-auto min-h-[200px] bg-muted/50 border border-border/20 rounded-xl shadow-inner mt-6 font-mono text-xs md:text-sm text-gray-400">
        <div className="p-4 bg-black/80 rounded-t-xl">
            <p className="flex items-center gap-2"><Monitor className="h-4 w-4 text-green-400" /> Script detectado em:</p>
            <ul className="mt-2 list-disc list-inside text-green-400">
                <li>https://seusite.com/vsl-produto-x</li>
                <li>https://seusite.com/pagina-de-vendas</li>
            </ul>
        </div>
        <div className="p-4 border-t border-border/20">
             <p className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-yellow-400" /> Aguardando detecção em:</p>
             <ul className="mt-2 list-disc list-inside text-yellow-400">
                <li>https://seusite.com/checkout</li>
            </ul>
        </div>
    </div>
);

export default function SettingsPage() {
    const { toast } = useToast();

    const trackingScript = `<script>
  (function() {
    var s = document.createElement('script');
    s.async = true;
    s.src = "//convertiq.com/track.js";
    s.setAttribute("data-key", "abc12345");
    document.head.appendChild(s);
  })();
</script>`;

    const handleCopy = () => {
        navigator.clipboard.writeText(trackingScript);
        toast({
            title: "Copiado!",
            description: "O script de tracking foi copiado para a área de transferência.",
            action: <CheckCircle className="text-green-500" />,
        });
    };

    return (
        <div className="p-4 sm:p-8">
            <header className="flex items-center justify-between pb-4 border-b border-border/20">
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <h1 className="text-xl sm:text-2xl font-bold font-headline">Configurações</h1>
                        <p className="text-sm sm:text-base text-muted-foreground">Instale seu script e gerencie integrações.</p>
                    </div>
                </div>
            </header>

            <div className="mt-6 max-w-4xl mx-auto space-y-8">
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Seu Código de Instalação</CardTitle>
                        <CardDescription>Cole este script em TODAS as páginas que você quer analisar, antes de fechar a tag `&lt;/head&gt;`.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-muted/50 p-4 rounded-md font-mono text-sm relative break-all">
                            <pre><code>{trackingScript}</code></pre>
                            <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={handleCopy}>
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                        <InstallationGuide />
                    </CardContent>
                </Card>

                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Integrações</CardTitle>
                        <CardDescription>Conecte o ConvertIQ com suas ferramentas favoritas.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Google Analytics</CardTitle>
                                <CardDescription className="text-xs">Status: <span className="text-red-400">Não conectado</span></CardDescription>
                                <Button variant="outline" size="sm" className="mt-2">Conectar Agora</Button>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Facebook Pixel</CardTitle>
                                <CardDescription className="text-xs">Status: <span className="text-green-400">Conectado (ID: ...7890)</span></CardDescription>
                                <Button variant="outline" size="sm" className="mt-2">Reconfigurar</Button>
                            </CardHeader>
                        </Card>
                        <Card>
                             <CardHeader>
                                <CardTitle className="text-base">WhatsApp Business</CardTitle>
                                <CardDescription className="text-xs">Status: <span className="text-green-400">Conectado</span></CardDescription>
                                <Button variant="outline" size="sm" className="mt-2">Alterar Número</Button>
                            </CardHeader>
                        </Card>
                         <Card>
                             <CardHeader>
                                <CardTitle className="text-base">Zapier</CardTitle>
                                <CardDescription className="text-xs">Status: <span className="text-red-400">Não conectado</span></CardDescription>
                                <Button variant="outline" size="sm" className="mt-2">Conectar Agora</Button>
                            </CardHeader>
                        </Card>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    