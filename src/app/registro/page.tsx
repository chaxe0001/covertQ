
'use client';

import Link from 'next/link';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { DynamicBackground } from '@/components/dynamic-background';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/componentsui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';

export default function RegistroPage() {
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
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
            <CardDescription>Comece seu teste grátis de 7 dias. Não pedimos cartão.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 text-left" onSubmit={handleRegister}>
               <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" type="text" placeholder="Seu nome completo" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="seu@email.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input id="password" type="password" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business-type">Que tipo de negócio você tem?</Label>
                <Select>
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
              <Button type="submit" className="w-full h-11 mt-4 glow-effect">
                <UserPlus className="mr-2 h-4 w-4"/>
                Começar teste grátis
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

    