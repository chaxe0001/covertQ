
'use client';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface TelegramSetupProps {
  onSave: (config: { bot_token: string; chat_id: string; bot_username: string }) => void;
}

export default function TelegramSetup({ onSave }: TelegramSetupProps) {
  const [step, setStep] = useState(1);
  const [botToken, setBotToken] = useState('');
  const [botUsername, setBotUsername] = useState('');
  const [chatId, setChatId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingChatId, setIsCheckingChatId] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 2 && !chatId) {
      setIsCheckingChatId(true);
      interval = setInterval(() => {
        checkForChatId();
      }, 5000); // Verifica a cada 5 segundos
    }
    return () => {
      clearInterval(interval);
      setIsCheckingChatId(false);
    };
  }, [step, chatId]);

  const handleValidateBot = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/integrations/telegram/validate-bot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bot_token: botToken })
      });
      const result = await response.json();
      if (result.success) {
        setBotUsername(result.username);
        setStep(2);
        toast({ title: "Bot validado!", description: `Bot @${result.username} encontrado.`});
      } else {
        toast({ title: "Erro", description: result.error, variant: 'destructive'});
      }
    } catch (error) {
      toast({ title: "Erro de rede", description: "Não foi possível validar o bot.", variant: 'destructive'});
    }
    setIsLoading(false);
  };

  const checkForChatId = async () => {
    try {
      const response = await fetch('/api/integrations/telegram/get-chat-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bot_token: botToken })
      });
      const result = await response.json();
      if (result.chat_id) {
        setChatId(result.chat_id);
        setStep(3);
        toast({ title: "Chat conectado!", description: "Agora você pode testar e salvar."});
      }
    } catch (error) {
      console.error('Erro ao verificar chat ID');
    }
  };

  const handleTestMessage = async () => {
    setIsLoading(true);
    setTestResult(null);
    try {
      const response = await fetch('/api/integrations/telegram/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bot_token: botToken, chat_id: chatId })
      });
      const result = await response.json();
      if (result.success) {
        setTestResult('✅ Mensagem enviada! Verifique seu Telegram.');
      } else {
        setTestResult(`❌ Erro: ${result.error}`);
      }
    } catch (error) {
      setTestResult('❌ Erro ao enviar mensagem');
    }
    setIsLoading(false);
  };

  const handleSave = () => {
    onSave({ bot_token: botToken, chat_id: chatId, bot_username: botUsername });
  };

  return (
    <div className="py-4">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'bg-primary border-primary text-primary-foreground' : 'bg-muted'}`}>1</div>
            <span className="text-sm font-medium">Criar Bot</span>
            </div>
            <div className="flex-1 h-0.5 bg-border mx-2">
                <div className={`h-full bg-primary`} style={{width: step > 1 ? '100%' : '0%', transition: 'width 0.5s'}}></div>
            </div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'bg-primary border-primary text-primary-foreground' : 'bg-muted'}`}>2</div>
            <span className="text-sm font-medium">Conectar</span>
            </div>
            <div className="flex-1 h-0.5 bg-border mx-2">
                <div className={`h-full bg-primary`} style={{width: step > 2 ? '100%' : '0%', transition: 'width 0.5s'}}></div>
            </div>
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'bg-primary border-primary text-primary-foreground' : 'bg-muted'}`}>3</div>
            <span className="text-sm font-medium">Pronto!</span>
            </div>
        </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-3">📝 Passo 1: Crie seu bot no Telegram</h4>
            <ol className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><span>1.</span><span>Abra o Telegram e busque por <code className="bg-background px-1 py-0.5 rounded font-mono text-foreground">@BotFather</code></span></li>
                <li className="flex items-start gap-2"><span>2.</span><span>Envie o comando <code className="bg-background px-1 py-0.5 rounded font-mono text-foreground">/newbot</code></span></li>
                <li className="flex items-start gap-2"><span>3.</span><span>Escolha um nome (ex: "Alertas ConvertIQ")</span></li>
                <li className="flex items-start gap-2"><span>4.</span><span>Escolha um username (ex: "MeuConvertIQBot")</span></li>
                <li className="flex items-start gap-2"><span>5.</span><span>Copie o <strong>token</strong> que o BotFather te enviar.</span></li>
            </ol>
            <Button variant="link" asChild className="p-0 h-auto mt-3"><a href="https://t.me/BotFather" target="_blank">Abrir BotFather no Telegram →</a></Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bot-token">Token do Bot</Label>
            <Input id="bot-token" type="text" placeholder="1234567890:ABCdefGhIJKlmNoPQRsTUVwxyZ" value={botToken} onChange={(e) => setBotToken(e.target.value)} />
          </div>
          <Button onClick={handleValidateBot} disabled={!botToken || isLoading} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? 'Validando...' : 'Continuar →'}
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="p-4 bg-green-500/10 rounded-lg text-green-400">
            <h4 className="font-semibold mb-2">✅ Bot validado com sucesso!</h4>
            <p className="text-sm">Agora, inicie uma conversa com seu bot <strong className="text-foreground">@{botUsername}</strong>.</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-3">📱 Passo 2: Inicie o chat</h4>
            <ol className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2"><span>1.</span><span>Clique no botão abaixo para abrir seu bot.</span></li>
                <li className="flex items-start gap-2"><span>2.</span><span>No Telegram, clique em <strong>"Iniciar"</strong> ou envie <code className="bg-background px-1 py-0.5 rounded font-mono text-foreground">/start</code>.</span></li>
                <li className="flex items-start gap-2"><span>3.</span><span>Volte para esta janela. Nós detectaremos a conexão automaticamente.</span></li>
            </ol>
          </div>
          <Button asChild className="w-full"><a href={`https://t.me/${botUsername}`} target="_blank">Abrir Bot no Telegram</a></Button>
          {isCheckingChatId && (
            <div className="p-4 bg-yellow-500/10 rounded-lg text-yellow-400 text-sm flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Aguardando você iniciar o chat com o bot...
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="p-4 bg-green-500/10 rounded-lg text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h4 className="font-semibold text-lg mb-2">Tudo pronto!</h4>
            <p className="text-sm text-muted-foreground">Seu bot <strong className="text-foreground">@{botUsername}</strong> está conectado. Envie uma mensagem de teste.</p>
          </div>
          {testResult && (
            <div className={`p-3 rounded-lg text-sm ${testResult.includes('✅') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{testResult}</div>
          )}
          <Button onClick={handleTestMessage} disabled={isLoading} variant="outline" className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? 'Enviando...' : 'Enviar Mensagem de Teste'}
          </Button>
          <Button onClick={handleSave} disabled={isLoading} className="w-full">
            {isLoading ? 'Salvando...' : 'Salvar Integração'}
          </Button>
        </div>
      )}
    </div>
  );
}
