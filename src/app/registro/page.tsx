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
import { supabase } from '@/lib/supabase-client';

export default function RegistroPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [businessType, setBusinessType] = useState('');

  /*
  Inserir via código (frontend/backend)

  Se você quiser controlar isso pelo seu app, pode fazer algo como:

  import { createClient } from '@supabase/supabase-js'

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

  async function signUp(email, password, name) {
    // cria usuário no auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      console.error(error)
      return
    }

    const user = data.user

    // insere também na tabela users
    await supabase.from('users').insert([
      {
        id: user.id,        // mesmo id do auth
        email: user.email,
        name: name,
        created_at: new Date(),
      }
    ])
  }
  */
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          business_type: businessType,
        }
      }
    });

    setIsLoading(false);

    if (error) {
      toast({
        title: "Erro ao criar conta",
        description: error.message || "Não foi possível criar a sua conta. Tente novamente.",
        variant: "destructive",
      });
    } else if (data.user) {
      if (data.user.identities?.length === 0) {
        // This case handles when email confirmation is required but user already exists.
        // Supabase returns a user object but no identity.
         toast({
          title: "Confirme o seu e-mail",
          description: "Um e-mail de confirmação foi enviado. Verifique a sua caixa de entrada para continuar.",
        });
        // Clear form or show a success message without redirecting
      } else {
        toast({
          title: "Conta criada com sucesso!",
          description: "Bem-vindo ao ConvertIQ. A redirecionar...",
        });
        router.push('/dashboard');
      }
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
