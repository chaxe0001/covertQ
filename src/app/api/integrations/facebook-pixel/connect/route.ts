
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
    const { pixel_id, access_token, test_event_code } = body;

    if (!pixel_id || !access_token) {
        return NextResponse.json({ success: false, error: 'Pixel ID e Access Token são obrigatórios.' }, { status: 400 });
    }

    // Criptografa o access token antes de salvar
    const encryptedToken = encrypt(access_token);

    // Salva ou atualiza a integração no Supabase
    const { error: upsertError } = await supabase
      .from('integrations')
      .upsert({
        user_id: user.id,
        integration_type: 'facebook_pixel',
        config: {
          pixel_id,
          test_event_code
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

    return NextResponse.json({ success: true, message: 'Integração com Facebook Pixel salva com sucesso.' });

  } catch (error: any) {
    console.error('Internal Server Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Erro ao salvar a integração.' 
    }, { status: 500 });
  }
}
