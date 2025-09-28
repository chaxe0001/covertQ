
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { phone_number, phone_number_id, access_token } = body;
    
    if (!phone_number || !phone_number_id || !access_token) {
        return NextResponse.json({ success: false, error: 'Todos os campos são obrigatórios para o teste.' }, { status: 400 });
    }

    const payload = {
      messaging_product: 'whatsapp',
      to: phone_number,
      type: 'template',
      template: {
        name: 'hello_world',
        language: {
          code: 'en_US'
        }
      }
    };
    
    const response = await fetch(
      `https://graph.facebook.com/v19.0/${phone_number_id}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }
    );

    const data = await response.json();

    if (data.error) {
      console.error('WhatsApp API Error:', data.error);
      return NextResponse.json({ 
        success: false, 
        error: data.error.message || 'Erro desconhecido da API do WhatsApp.'
      }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      message_id: data.messages[0].id 
    });

  } catch (error: any) {
    console.error('Internal Server Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Erro interno do servidor. Verifique os logs.' 
    }, { status: 500 });
  }
}
