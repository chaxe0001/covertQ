
import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { pixel_id, access_token, test_event_code } = body;

    if (!pixel_id || !access_token) {
        return NextResponse.json({ success: false, error: 'Pixel ID e Access Token são obrigatórios.' }, { status: 400 });
    }

    // 1. Testa a conexão com a Marketing API para validar as credenciais
    const testResponse = await fetch(
      `https://graph.facebook.com/v19.0/${pixel_id}?access_token=${access_token}`,
      { method: 'GET' }
    );

    const testData = await testResponse.json();

    if (testData.error) {
      console.error('Facebook API Error (Connection Test):', testData.error);
      return NextResponse.json({ 
        success: false, 
        error: `Falha ao validar Pixel ID: ${testData.error.message}` 
      }, { status: 400 });
    }

    // 2. Envia um evento de teste para a API de Conversões
    const eventTime = Math.floor(Date.now() / 1000);
    const testEventPayload = {
      data: [{
        event_name: 'TestEvent',
        event_time: eventTime,
        action_source: 'system_generated',
        user_data: {
          em: [crypto.createHash('sha256').update(`test-${eventTime}@convertiq.com`).digest('hex')]
        },
        custom_data: {
          content_name: 'ConvertIQ Test Event'
        }
      }],
      ...(test_event_code && { test_event_code }) // Adiciona o código de teste se ele existir
    };

    const testEventResponse = await fetch(
      `https://graph.facebook.com/v19.0/${pixel_id}/events?access_token=${access_token}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testEventPayload)
      }
    );

    const eventData = await testEventResponse.json();

    if (eventData.error) {
      console.error('Facebook API Error (Test Event):', eventData.error);
      return NextResponse.json({ 
        success: false, 
        error: `Falha ao enviar evento de teste: ${eventData.error.message}`
      }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Pixel conectado e evento de teste enviado com sucesso.',
      pixel_name: testData.name
    });

  } catch (error: any) {
    console.error('Internal Server Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Erro interno do servidor. Verifique os logs.' 
    }, { status: 500 });
  }
}
