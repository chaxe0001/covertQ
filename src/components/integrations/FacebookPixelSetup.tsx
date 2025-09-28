
'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface FacebookPixelSetupProps {
  onSave: (config: FacebookPixelConfig) => void;
}

interface FacebookPixelConfig {
  pixel_id: string;
  access_token: string;
  test_event_code?: string;
}

export default function FacebookPixelSetup({ onSave }: FacebookPixelSetupProps) {
  const [config, setConfig] = useState<FacebookPixelConfig>({
    pixel_id: '',
    access_token: '',
    test_event_code: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const { toast } = useToast();

  const handleTest = async () => {
    setIsLoading(true);
    setTestResult(null);
    try {
      const response = await fetch('/api/integrations/facebook-pixel/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        setTestResult('✅ Conexão testada com sucesso!');
        toast({ title: "Sucesso", description: "Evento de teste enviado ao Facebook." });
      } else {
        setTestResult(`❌ Erro: ${result.error || 'Falha ao testar a conexão.'}`);
      }
    } catch (error) {
      setTestResult('❌ Erro de rede ao tentar conectar.');
    }
    setIsLoading(false);
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/integrations/facebook-pixel/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        onSave(config);
      } else {
        toast({ title: "Erro", description: `Falha ao salvar: ${result.error}`, variant: 'destructive' });
      }
    } catch (error) {
      console.error('Erro ao salvar:', error);
      toast({ title: "Erro", description: "Ocorreu um erro de rede ao salvar a integração.", variant: 'destructive' });
    }
    setIsLoading(false);
  };

  return (
    <div className="py-4">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="pixel-id">Pixel ID</Label>
          <Input
            id="pixel-id"
            type="text"
            placeholder="123456789012345"
            value={config.pixel_id}
            onChange={(e) => setConfig({...config, pixel_id: e.target.value})}
          />
          <p className="text-sm text-muted-foreground">
            Encontre no Gerenciador de Eventos do Facebook.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="access-token">Token de Acesso da API de Conversões</Label>
          <Input
            id="access-token"
            type="password"
            placeholder="EAAxxxxxxx..."
            value={config.access_token}
            onChange={(e) => setConfig({...config, access_token: e.target.value})}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="test-code">Código de Teste (Opcional)</Label>
          <Input
            id="test-code"
            type="text"
            placeholder="TEST12345"
            value={config.test_event_code}
            onChange={(e) => setConfig({...config, test_event_code: e.target.value})}
          />
           <p className="text-sm text-muted-foreground">
            Use para validar eventos no Gerenciador de Eventos sem afetar os dados.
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
            disabled={isLoading || !config.pixel_id || !config.access_token}
            variant="outline"
          >
            {isLoading ? 'Testando...' : 'Testar Conexão'}
          </Button>
          
          <Button
            onClick={handleSave}
            disabled={isLoading || !config.pixel_id || !config.access_token}
          >
            {isLoading ? 'Salvando...' : 'Salvar Integração'}
          </Button>
        </div>
      </div>

      <div className="mt-6 p-4 bg-muted/50 rounded-lg text-sm">
        <h4 className="font-medium mb-2">Como obter as credenciais:</h4>
        <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
          <li>Acesse o <a href="https://business.facebook.com/events_manager" target="_blank" rel="noopener noreferrer" className="text-primary underline">Gerenciador de Eventos</a>.</li>
          <li>Em "Fontes de dados", selecione seu pixel e copie o "ID da fonte de dados".</li>
          <li>Vá na aba "Configurações" e em "API de Conversões", clique em "Gerar um token de acesso".</li>
          <li>Copie e cole o ID e o Token nos campos acima.</li>
        </ol>
      </div>
    </div>
  );
}
