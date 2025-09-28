
'use client';

import Link from 'next/link';
import { ArrowLeft, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Em uma implementação real, aqui você chamaria a API de autenticação do Supabase
    // await supabase.auth.signInWithPassword(...)
    
    // Simulação de login
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Login bem-sucedido!",
      description: "Redirecionando para o dashboard...",
    });
    
    router.push('/dashboard');
    setIsLoading(false);
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-10 p-4 sm:p-6 flex justify-between items-center">
        <div className="flex items-center gap-4 animate-fade-in-down">
          <Link href="/" passHref>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
        </div>
        <div className="animate-fade-in-down opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center z-0">
        <Card className="w-full max-w-sm border-border/20 bg-background/30 backdrop-blur-sm rounded-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold font-headline">Acesse sua conta</CardTitle>
            <CardDescription>Bem-vindo de volta ao ConvertIQ.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 text-left" onSubmit={handleLogin}>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="seu@email.com" required defaultValue="demo@convertiq.com" disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Senha</Label>
                    <Link href="#" className="text-xs text-muted-foreground hover:text-primary">Esqueceu a senha?</Link>
                </div>
                <Input id="password" type="password" required defaultValue="password" disabled={isLoading} />
              </div>
              <Button type="submit" className="w-full h-11 mt-4 glow-effect" disabled={isLoading}>
                {isLoading ? 'Entrando...' : (
                  <>
                    <LogIn className="mr-2 h-4 w-4"/>
                    Entrar
                  </>
                )}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm">
              <Link href="/registro" className="text-muted-foreground hover:text-primary transition-colors">
                Não tem uma conta? Crie agora
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      <DynamicBackground />
    </div>
  );
}
