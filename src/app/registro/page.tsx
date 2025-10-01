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
// Exemplo de como usar o Supabase no lado do cliente, que estamos substituindo pela API route.
// import { supabase } from '@/lib/supabase-client';

export default function RegistroPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [businessType, setBusinessType] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
                full_name: fullName,
                business_type: businessType,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Não foi possível criar a sua conta.');
        }
        
        toast({
            title: "Conta criada com sucesso!",
            description: "Verifique o seu e-mail para confirmar a conta antes de fazer login.",
        });
        // Redireciona para a página de login, onde o usuário pode entrar após a confirmação.
        router.push('/login');

    } catch (error: any) {
        toast({
            title: "Erro ao criar conta",
            description: error.message || "Tente novamente.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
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
            <CardTitle className="text-2xl font-bold font-headline">Crie a sua conta</CardTitle>
            <CardDescription>Comece o seu teste grátis de 7 dias.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 text-left" onSubmit={handleRegister}>
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" type="text" placeholder="O seu nome completo" required disabled={isLoading} value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="seu@email.com" required disabled={isLoading} value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input id="password" type="password" required disabled={isLoading} value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business-type">Que tipo de negócio você tem?</Label>
                <Select disabled={isLoading} onValueChange={setBusinessType} value={businessType}>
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
                {isLoading ? 'A criar conta...' : (
                    <>
                        <UserPlus className="mr-2 h-4 w-4"/>
                        Criar conta
                    </>
                )}
              </Button>
            </form>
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