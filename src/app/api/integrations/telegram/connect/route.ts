
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerSupabaseClient } from '@/lib/supabase-client';
import { encrypt } from '@/lib/encryption';

export async function POST(req: Request) {
  const cookieStore = cookies();
  const supabase = createServerSupabaseClient(cookieStore);

  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ success: false, error: 'Não autorizado.' }, { status: 401 });
    }

    const body = await req.json();
    const { bot_token, chat_id, bot_username } = body;

    if (!bot_token || !chat_id || !bot_username) {
        return NextResponse.json({ success: false, error: 'Token do bot, Chat ID e username do bot são obrigatórios.' }, { status: 400 });
    }

    const encryptedToken = encrypt(bot_token);

    const { error: upsertError } = await supabase
      .from('integrations')
      .upsert({
        user_id: user.id,
        integration_type: 'telegram',
        config: {
          chat_id,
          bot_username
        },
        encrypted_credentials: encryptedToken,
        status: 'active'
      }, {
        onConflict: 'user_id, integration_type'
      });

    if (upsertError) {
      console.error('Supabase upsert error:', upsertError);
      throw upsertError;
    }

    return NextResponse.json({ success: true, message: 'Integração com Telegram salva com sucesso.' });

  } catch (error: any) {
    console.error('Internal Server Error:', error);
    return NextResponse.json({
      success: false,
      error: 'Erro ao salvar a integração.'
    }, { status: 500 });
  }
}
