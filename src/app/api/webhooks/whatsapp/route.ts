
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

// Lida com a verificação do Webhook (GET)
export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  // Verifica se o modo e o token estão presentes e corretos
  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    console.log('Webhook do WhatsApp verificado com sucesso!');
    return new NextResponse(challenge, { status: 200 });
  } else {
    console.error('Falha na verificação do Webhook do WhatsApp. Token inválido.');
    return new NextResponse('Forbidden', { status: 403 });
  }
}

// Lida com os eventos recebidos do Webhook (POST)
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody);

    // 1. Verificar a assinatura da requisição para segurança
    const signature = req.headers.get('x-hub-signature-256') as string;
    if (!process.env.WHATSAPP_APP_SECRET) {
      console.error('WHATSAPP_APP_SECRET não está definido.');
      return new NextResponse('Internal Server Error', { status: 500 });
    }

    const expectedSignature = 'sha256=' + crypto
      .createHmac('sha256', process.env.WHATSAPP_APP_SECRET)
      .update(rawBody)
      .digest('hex');

    if (signature !== expectedSignature) {
      console.warn('Assinatura do Webhook do WhatsApp inválida.');
      return new NextResponse('Unauthorized', { status: 403 });
    }

    // 2. Processar a mensagem
    console.log('Webhook do WhatsApp recebido:', JSON.stringify(body, null, 2));

    if (body.entry?.[0]?.changes?.[0]?.value?.messages) {
      const messages = body.entry[0].changes[0].value.messages;
      for (const message of messages) {
        // Aqui é onde você processaria a mensagem recebida.
        // Ex: Se o usuário responder "info", você pode enviar detalhes.
        // Se responder "parar", pode desativar as notificações.
        await processWhatsAppMessage(message);
      }
    }

    return new NextResponse('OK', { status: 200 });

  } catch (error: any) {
    console.error('Erro ao processar Webhook do WhatsApp:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

async function processWhatsAppMessage(message: any) {
  // Lógica de negócio para processar uma mensagem do WhatsApp
  const from = message.from; // Número do remetente
  const msgBody = message.text?.body; // Conteúdo da mensagem de texto

  console.log(`Mensagem de ${from}: "${msgBody}"`);

  // Exemplo de lógica:
  // if (msgBody.toLowerCase() === 'parar') {
  //   // Desativar notificações para este número no banco de dados.
  // }
}
