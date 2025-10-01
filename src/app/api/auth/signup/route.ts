
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

export async function POST(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const body = await request.json();
  const { email, password, full_name, business_type } = body;
  
  if (!email || !password || !full_name) {
    return NextResponse.json(
      { error: 'Email, senha e nome são obrigatórios' },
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

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: full_name,
        business_type: business_type,
      },
      // A URL para a qual o usuário será redirecionado após a confirmação do e-mail
      emailRedirectTo: `${requestUrl.origin}/dashboard`,
    },
  });

  if (error) {
    console.error('Erro no signup (Supabase):', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao criar usuário.' },
      { status: error.status || 500 }
    );
  }
  
  // Se o signup requer confirmação, o usuário não estará na sessão imediatamente.
  // O Supabase cuida do envio do e-mail de confirmação.
  if (data.user) {
    // Adicionalmente, podemos inserir na tabela 'users' se for necessário
    const { error: insertError } = await supabase
      .from('users')
      .insert([{ 
        id: data.user.id, 
        full_name,
        email,
        business_type
      }]);
      
      if(insertError) {
        console.error('Erro ao inserir na tabela users:', insertError);
        // Não bloqueamos o signup, mas registamos o erro
      }
  }

  return NextResponse.json(
    { message: 'Usuário criado com sucesso. Verifique seu e-mail para confirmação.', user: data.user },
    { status: 201 }
  );
}
