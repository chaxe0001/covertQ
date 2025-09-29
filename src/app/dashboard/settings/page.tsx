
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, CheckCircle, AlertTriangle, MessageSquare, Bot } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import FacebookPixelSetup from '@/components/integrations/FacebookPixelSetup';
import TelegramSetup from '@/components/integrations/TelegramSetup';

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 2 11 13" />
        <path d="m22 2-7 20-4-9-9-4 20-7z" />
    </svg>
);


export default function SettingsPage() {
    const { toast } = useToast();
    const [integrations, setIntegrations] = useState({
        facebook: { connected: false, id: null },
        telegram: { connected: false, id: null },
    });
    const [openModal, setOpenModal] = useState<'facebook' | 'telegram' | null>(null);

    const apiKey = process.env.NEXT_PUBLIC_CONVERTIQ_API_KEY || "SUA_CHAVE_DE_API_AQUI";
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

    const handleSaveIntegration = (type: 'facebook' | 'telegram', data: any) => {
        setIntegrations(prev => ({
            ...prev,
            [type]: { connected: true, id: data.pixel_id || data.bot_username }
        }));
        setOpenModal(null);
        toast({
            title: "Integração Salva!",
            description: `A integração com ${type === 'facebook' ? 'Facebook Pixel' : 'Telegram'} foi salva com sucesso.`,
        });
    };
    
    const installationData = {
        isInstalled: false,
        pages_detected: [],
        pages_missing: ['/vsl-produto-x', '/checkout']
    };

    const issues = [];
    if (!installationData.isInstalled) {
        issues.push({
            type: 'critical',
            message: 'Script de tracking ainda não detectado em nenhuma página.'
        });
    } else if (installationData.pages_missing.length > 0) {
        issues.push({
            type: 'warning',
            message: `Script não detectado em páginas importantes: ${installationData.pages_missing.join(', ')}`
        });
    }

    return (
        <div className="p-4 sm:p-8">
            <header className="flex items-center justify-between pb-4 border-b border-border/20">
                <div className="flex-1">
                    <h1 className="text-xl sm:text-2xl font-bold font-headline">Configurações e Integrações</h1>
                    <p className="text-sm sm:text-base text-muted-foreground">Instale seu script e conecte suas ferramentas.</p>
                </div>
            </header>

            <div className="mt-6 max-w-4xl mx-auto space-y-8">
                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Seu Código de Instalação</CardTitle>
                        <CardDescription>Cole este script em TODAS as páginas que você quer analisar, antes de fechar a tag <code>&lt;/head&gt;</code>.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-muted/50 p-4 rounded-md font-mono text-sm relative break-all">
                            <pre><code>{trackingScript.trim()}</code></pre>
                            <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={handleCopy}>
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                        
                        <div className="w-full max-w-2xl mx-auto min-h-[150px] bg-muted/50 border border-border/20 rounded-xl shadow-inner mt-6 font-mono text-xs md:text-sm text-muted-foreground">
                            {installationData.isInstalled && (
                                <div className="p-4 bg-black/80 rounded-t-xl">
                                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-400" /> Script detectado em:</p>
                                    <ul className="mt-2 list-disc list-inside text-green-400">
                                        {installationData.pages_detected.map(page => <li key={page}>https://seusite.com{page}</li>)}
                                    </ul>
                                </div>
                            )}
                            <div className="p-4 border-t border-border/20">
                                {issues.length > 0 ? (
                                    issues.map((issue, index) => (
                                         <div key={index} className={cn("flex items-start gap-3", issue.type === 'critical' ? 'text-red-400' : 'text-yellow-400')}>
                                            <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                                            <div>
                                               <p className="font-bold">{issue.message}</p>
                                               <p className="text-xs mt-1">
                                                  Para garantir 100% de cobertura, instale o script no <code>&lt;head&gt;</code> de todas as páginas do seu site e visite-as para validar.
                                               </p>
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
                    </CardContent>
                </Card>

                <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Integrações</CardTitle>
                        <CardDescription>Conecte o ConvertIQ com suas ferramentas favoritas para automatizar seu marketing.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Dialog open={openModal === 'facebook'} onOpenChange={(isOpen) => !isOpen && setOpenModal(null)}>
                            <Card className="flex flex-col">
                                <CardHeader className="flex-1">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <FacebookIcon className="h-5 w-5 text-[#1877F2]" />
                                        Facebook Pixel
                                    </CardTitle>
                                    {integrations.facebook.connected ? (
                                        <CardDescription className="text-xs mt-1">Status: <span className="text-green-400">Conectado (ID: {integrations.facebook.id})</span></CardDescription>
                                    ) : (
                                        <CardDescription className="text-xs mt-1">Envie eventos server-side para o Facebook.</CardDescription>
                                    )}
                                </CardHeader>
                                <CardContent>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" size="sm" className="w-full" onClick={() => setOpenModal('facebook')}>
                                            {integrations.facebook.connected ? 'Configurar' : 'Conectar'}
                                        </Button>
                                    </DialogTrigger>
                                </CardContent>
                            </Card>
                             <DialogContent className="sm:max-w-[625px]">
                                <FacebookPixelSetup onSave={(config) => handleSaveIntegration('facebook', config)} />
                            </DialogContent>
                        </Dialog>

                         <Dialog open={openModal === 'telegram'} onOpenChange={(isOpen) => !isOpen && setOpenModal(null)}>
                            <Card className="flex flex-col">
                                <CardHeader className="flex-1">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <TelegramIcon className="h-5 w-5 text-[#0088cc]" />
                                        Telegram
                                    </CardTitle>
                                    {integrations.telegram.connected ? (
                                        <CardDescription className="text-xs mt-1">Status: <span className="text-green-400">Conectado (@{integrations.telegram.id})</span></CardDescription>
                                    ) : (
                                        <CardDescription className="text-xs mt-1">Receba alertas de leads e vendas em tempo real.</CardDescription>
                                    )}
                                </CardHeader>
                                <CardContent>
                                     <DialogTrigger asChild>
                                        <Button variant="outline" size="sm" className="w-full" onClick={() => setOpenModal('telegram')}>
                                            {integrations.telegram.connected ? 'Configurar' : 'Conectar'}
                                        </Button>
                                    </DialogTrigger>
                                </CardContent>
                            </Card>
                             <DialogContent className="sm:max-w-[625px]">
                                <TelegramSetup onSave={(config) => handleSaveIntegration('telegram', config)} />
                            </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
