
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { full_name: name, email, password, business_type } = body;

    console.log('Tentando criar usuário:', { name, email });

    // Validação
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      );
    }
    
    const cookieStore = cookies();
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            get(name: string) {
              return cookieStore.get(name)?.value
            },
            set(name: string, value: string, options: any) {
              cookieStore.set({ name, value, ...options })
            },
            remove(name: string, options: any) {
              cookieStore.set({ name, value: '', ...options })
            },
          },
        }
      );

    // Verificar se email já existe no Auth
    // Nota: O próprio Supabase signUp já faz essa verificação, 
    // mas uma checagem explícita pode fornecer mensagens de erro mais claras.
    // Para simplificar e confiar no Supabase, vamos direto para o signUp.

    // Hash da senha - IMPORTANTE: O Supabase Auth faz o hash automaticamente.
    // Não precisamos fazer o hash manual ao usar `supabase.auth.signUp`.
    // O hash manual seria necessário se estivéssemos inserindo em uma tabela `users` com campo de senha.

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          business_type: business_type,
        },
        // A URL para a qual o usuário será redirecionado após a confirmação do e-mail
        emailRedirectTo: `${new URL(request.url).origin}/dashboard`,
      },
    });

    if (authError) {
      console.error('Erro no signup (Supabase Auth):', authError);
       // O Supabase já retorna um erro 400 se o usuário existir
      return NextResponse.json(
        { error: authError.message || 'Erro ao criar usuário.' },
        { status: authError.status || 500 }
      );
    }
    
    // Se o signup requer confirmação, o usuário não estará na sessão imediatamente.
    // O Supabase cuida do envio do e-mail de confirmação.
    if (authData.user) {
        // Adicionalmente, podemos inserir na tabela 'users' se for necessário
        // Esta tabela seria para dados públicos ou metadata, não para autenticação.
        const { error: insertError } = await supabase
          .from('users')
          .insert([{ 
            id: authData.user.id, 
            full_name: name,
            email,
            business_type,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }]);
          
          if(insertError) {
            console.error('Erro ao inserir na tabela users:', insertError);
            // Não bloqueamos o signup, mas registamos o erro.
            // Em produção, talvez queira lidar com isso de forma mais robusta.
          }
    }

    console.log('Usuário criado com sucesso:', authData.user);

    return NextResponse.json(
      { 
        message: 'Conta criada com sucesso. Verifique seu e-mail para confirmação.',
        user: { 
          id: authData.user?.id, 
          email: authData.user?.email, 
          name: authData.user?.user_metadata.full_name
        }
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('Erro inesperado no endpoint de signup:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor', details: error.message },
      { status: 500 }
    );
  }
}
