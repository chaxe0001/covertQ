
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, CheckCircle, Smartphone, Monitor, AlertTriangle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Badge } from '@/components/ui/badge';

const InstallationGuide = () => {
    // Simulação da lógica de `validateInstallation`
    const installationData = {
        isInstalled: true,
        script_version: '2.1.0',
        pages_detected: ['/vsl-produto-x', '/pagina-de-vendas'],
        pages_missing: ['/checkout']
    };

    const issues = [];
    if (!installationData.isInstalled) {
        issues.push({
            type: 'critical',
            message: 'Script de tracking não detectado em nenhuma página.'
        });
    }
     if (installationData.pages_missing.length > 0) {
        issues.push({
            type: 'warning',
            message: `Script não detectado em páginas importantes: ${installationData.pages_missing.join(', ')}`
        });
    }


    return (
        <div className="w-full max-w-2xl mx-auto min-h-[200px] bg-muted/50 border border-border/20 rounded-xl shadow-inner mt-6 font-mono text-xs md:text-sm text-muted-foreground">
            <div className="p-4 bg-black/80 rounded-t-xl">
                <p className="flex items-center gap-2"><Monitor className="h-4 w-4 text-green-400" /> Script detectado em:</p>
                <ul className="mt-2 list-disc list-inside text-green-400">
                    {installationData.pages_detected.map(page => <li key={page}>https://seusite.com{page}</li>)}
                </ul>
            </div>
            <div className="p-4 border-t border-border/20">
                {issues.length > 0 ? (
                    issues.map((issue, index) => (
                         <div key={index} className="flex items-center gap-2 text-yellow-400">
                            <AlertTriangle className="h-4 w-4" />
                            <div>
                               <p className="font-bold">{issue.message}</p>
                               <p className="text-xs">Para garantir 100% de cobertura, instale o script no &lt;head&gt; de todas as páginas.</p>
                           </div>
                        </div>
                    ))
                ) : (
                    <div className="flex items-center gap-2 text-green-400">
                        <CheckCircle className="h-4 w-4" />
                        <p>Instalação completa e validada em todas as páginas chave!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default function SettingsPage() {
    const { toast } = useToast();

    // Simulação da lógica de `generateInstallationScript`
    const apiKey = "ciq_user_xxxxxxxx";
    const trackingScript = `<!-- ConvertIQ Behavioral Analytics -->
<script>
(function() {
    var script = document.createElement('script');
    script.src = 'https://cdn.convertiq.com/track.js';
    script.setAttribute('data-convertiq-key', '${apiKey}');
    script.setAttribute('data-version', '2.1.0');
    script.async = true;
    
    script.onload = function() {
        if (typeof ConvertIQ !== 'undefined') {
            ConvertIQ.init({
                apiKey: '${apiKey}',
                trackClicks: true,
                trackScroll: true,
                trackForms: true,
                trackVideos: true,
                heatmapEnabled: true,
                sessionRecordingEnabled: true,
                realTimeAlerts: true,
                gdprCompliant: true
            });
            console.log('ConvertIQ initialized successfully');
        }
    };
    
    script.onerror = function() {
        console.error('Failed to load ConvertIQ script');
    };
    
    var firstScript = document.getElementsByTagName('script')[0];
    firstScript.parentNode.insertBefore(script, firstScript);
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
                <div className="flex-1">
                    <h1 className="text-xl sm:text-2xl font-bold font-headline">Configurações</h1>
                    <p className="text-sm sm:text-base text-muted-foreground">Instale seu script e gerencie integrações.</p>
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
                            <pre><code>{trackingScript.trim()}</code></pre>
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
