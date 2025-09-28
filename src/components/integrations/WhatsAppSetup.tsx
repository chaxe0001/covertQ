
'use client';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface WhatsAppConfig {
  phone_number: string;
  phone_number_id: string;
  access_token: string;
}

interface WhatsAppSetupProps {
  onSave: (config: WhatsAppConfig) => void;
}

export default function WhatsAppSetup({ onSave }: WhatsAppSetupProps) {
  const [config, setConfig] = useState<WhatsAppConfig>({
    phone_number: '',
    phone_number_id: '',
    access_token: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');
  const { toast } = useToast();
  
  useEffect(() => {
    // This ensures window is defined
    setWebhookUrl(`${window.location.origin}/api/webhooks/whatsapp`);
  }, []);


  const handleTest = async () => {
    setIsLoading(true);
    setTestResult(null);
    try {
      const response = await fetch('/api/integrations/whatsapp/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        setTestResult('✅ Mensagem de teste enviada com sucesso!');
        toast({ title: "Sucesso", description: "Verifique seu WhatsApp para confirmar." });
      } else {
        setTestResult(`❌ Erro: ${result.error || 'Falha ao enviar mensagem.'}`);
      }
    } catch (error) {
      setTestResult('❌ Erro de rede ao tentar conectar.');
    }
    setIsLoading(false);
  };
  
   const handleSave = async () => {
    setIsLoading(true);
    try {
      // In a real app, you would save this to your backend
      console.log("Saving WhatsApp config:", config);
      await new Promise(res => setTimeout(res, 500)); // Simulate API call
      onSave(config);
    } catch (error) {
      console.error('Erro ao salvar:', error);
      toast({ title: "Erro", description: "Ocorreu um erro ao salvar a integração.", variant: 'destructive' });
    }
    setIsLoading(false);
  };


  return (
    <div className="py-4">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="wa-phone-number-id">ID do número de telefone</Label>
          <Input
            id="wa-phone-number-id"
            type="text"
            placeholder="109876543210987"
            value={config.phone_number_id}
            onChange={(e) => setConfig({...config, phone_number_id: e.target.value})}
          />
          <p className="text-sm text-muted-foreground">
            Encontre em "Visão geral" do seu app no painel da Meta.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="wa-access-token">Token de Acesso</Label>
          <Input
            id="wa-access-token"
            type="password"
            placeholder="EAAxxxxxxxxx..."
            value={config.access_token}
            onChange={(e) => setConfig({...config, access_token: e.target.value})}
          />
           <p className="text-sm text-muted-foreground">
            Token de acesso permanente do seu app da Meta.
          </p>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="wa-phone-number">Seu Nº de WhatsApp para Testes</Label>
          <Input
            id="wa-phone-number"
            type="text"
            placeholder="+5511999999999"
            value={config.phone_number}
            onChange={(e) => setConfig({...config, phone_number: e.target.value})}
          />
           <p className="text-sm text-muted-foreground">
            Número que receberá a mensagem de teste (formato internacional).
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="webhook-url">URL do Webhook</Label>
          <Input
            id="webhook-url"
            type="text"
            value={webhookUrl}
            readOnly
            className="bg-muted"
          />
          <p className="text-sm text-muted-foreground">
            Use esta URL e o seu `WHATSAPP_VERIFY_TOKEN` na configuração do webhook no painel da Meta.
          </p>
        </div>

        {testResult && (
          <div className={`p-3 rounded-lg text-sm ${
            testResult.includes('✅') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
          }`}>
            {testResult}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <Button
            onClick={handleTest}
            disabled={isLoading || !config.phone_number || !config.access_token || !config.phone_number_id}
            variant="outline"
          >
            {isLoading ? 'Testando...' : 'Testar Envio'}
          </Button>
          
          <Button
            onClick={handleSave}
            disabled={isLoading || !config.phone_number_id || !config.access_token}
          >
            {isLoading ? 'Salvando...' : 'Salvar Integração'}
          </Button>
        </div>
      </div>
    </div>
  );
}
