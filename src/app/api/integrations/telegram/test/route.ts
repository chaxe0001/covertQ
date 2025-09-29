
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { bot_token, chat_id } = await req.json();

  if (!bot_token || !chat_id) {
    return NextResponse.json({ success: false, error: 'Bot token e chat ID são obrigatórios.' }, { status: 400 });
  }

  try {
    const message = `
🚀 *ConvertIQ Conectado!*

Tudo pronto! Você receberá alertas como:

🔥 *Lead Quente*
Quando um visitante atingir score 85+

💰 *Nova Conversão*
Quando alguém finalizar uma compra

💔 *Abandono de Carrinho*
Quando um lead abandonar o checkout

Seus dados estão seguros e você pode desconectar a qualquer momento.
    `;

    const response = await fetch(
      `https://api.telegram.org/bot${bot_token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chat_id,
          text: message,
          parse_mode: 'Markdown'
        })
      }
    );

    const data = await response.json();

    if (!data.ok) {
      return NextResponse.json({ 
        success: false, 
        error: data.description 
      }, { status: 400 });
    }

    return NextResponse.json({ success: true, message_id: data.result.message_id });

  } catch (error) {
    console.error('Telegram API error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Erro ao enviar mensagem' 
    }, { status: 500 });
  }
}
