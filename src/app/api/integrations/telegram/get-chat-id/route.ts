
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { bot_token } = await req.json();

  if (!bot_token) {
    return NextResponse.json({ success: false, error: 'Bot token é obrigatório.' }, { status: 400 });
  }

  try {
    // Busca últimas mensagens recebidas
    const response = await fetch(
      `https://api.telegram.org/bot${bot_token}/getUpdates?limit=1&offset=-1`
    );

    const data = await response.json();

    if (data.ok && data.result.length > 0) {
      const message = data.result[0].message || data.result[0].channel_post;
      const chatId = message?.chat?.id;
      
      if (chatId) {
        return NextResponse.json({ 
          success: true, 
          chat_id: chatId.toString() 
        });
      }
    }

    return NextResponse.json({ success: false, chat_id: null });

  } catch (error) {
    console.error('Telegram API error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Erro ao buscar chat ID' 
    }, { status: 500 });
  }
}
