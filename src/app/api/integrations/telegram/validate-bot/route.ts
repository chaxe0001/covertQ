
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  if (req.method !== 'POST') {
    return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const { bot_token } = await req.json();

  if (!bot_token) {
    return NextResponse.json({ success: false, error: 'Token do bot é obrigatório.' }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${bot_token}/getMe`
    );

    const data = await response.json();

    if (!data.ok) {
      return NextResponse.json({ 
        success: false, 
        error: 'Token inválido ou bot não encontrado.' 
      }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      username: data.result.username,
      bot_name: data.result.first_name
    });

  } catch (error) {
    console.error('Telegram API error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Erro de rede ao validar o bot.' 
    }, { status: 500 });
  }
}
