
'use client';

import Link from 'next/link';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const GoogleIcon = (props) => (
    <svg viewBox="0 0 48 48" {...props}>
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.519-3.444-11.01-8.169l-6.571 4.819C9.656 39.663 16.318 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C44.434 36.336 48 30.659 48 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
);

export default function RegistroPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Em uma implementação real, aqui você chamaria a API de autenticação do Supabase
    // await supabase.auth.signUp(...)
    
    // Simulação de registro
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Conta criada com sucesso!",
      description: "Bem-vindo ao ConvertIQ. Redirecionando...",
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
            <CardTitle className="text-2xl font-bold font-headline">Crie sua conta</CardTitle>
            <CardDescription>Comece seu teste grátis de 7 dias.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 text-left" onSubmit={handleRegister}>
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" type="text" placeholder="Seu nome completo" required disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="seu@email.com" required disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input id="password" type="password" required disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business-type">Que tipo de negócio você tem?</Label>
                <Select disabled={isLoading}>
                    <SelectTrigger id="business-type">
                        <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="infoprodutor">Infoprodutor</SelectItem>
                        <SelectItem value="agencia">Agência</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full h-11 mt-2 glow-effect" disabled={isLoading}>
                {isLoading ? 'Criando conta...' : (
                    <>
                        <UserPlus className="mr-2 h-4 w-4"/>
                        Criar conta
                    </>
                )}
              </Button>
            </form>
            <div className="relative my-6">
              <Separator />
              <div className="absolute inset-0 flex items-center">
                <span className="bg-card px-2 text-xs text-muted-foreground mx-auto">OU</span>
              </div>
            </div>
            <Button variant="outline" className="w-full h-11" disabled={isLoading}>
              <GoogleIcon className="mr-2 h-5 w-5" />
              Continuar com Google
            </Button>
             <div className="mt-6 text-center text-sm">
              <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                Já tem uma conta? Faça login
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      <DynamicBackground />
    </div>
  );
}
