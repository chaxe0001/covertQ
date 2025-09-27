// src/lib/automation-engine.ts
import ConvertIQTracker from "./tracking";

const automationTemplates = {
    'hot_lead_whatsapp': {
        id: 1,
        name: 'Hot Lead Alert',
        condition: 'Score > 85 E Tempo > 3min',
        action: 'WhatsApp para (11) 99999-9999',
        status: 'Ativo',
        fired: 47,
        trigger_type: 'hot_lead',
        trigger_conditions: { min_score: 85, min_time: 180 },
        action_type: 'whatsapp_alert',
        action_data: {
            template: '🔥 LEAD QUENTE: {nome} está há {tempo} na VSL com {score}% score',
            phone_number: '+5511999999999'
        },
        rate_limit_minutes: 5,
        lastTriggered: 0,
    },
    'exit_intent_discount': {
        id: 2,
        name: 'Exit Intent Recovery',
        condition: 'Tentativa de sair E Score > 60',
        action: 'Pop-up "Espera! 20% desconto"',
        status: 'Ativo',
        fired: 123,
        result: '23% aceitam oferta',
        trigger_type: 'exit_intent',
        trigger_conditions: { min_score: 60 },
        action_type: 'show_popup',
        action_data: {
            html_template: `
                <div class="p-8 rounded-xl max-w-lg text-center bg-background border border-primary/50 relative">
                     <button class="close-btn absolute top-2 right-2 text-muted-foreground text-2xl font-bold">&times;</button>
                     <h2 class="text-3xl font-bold font-headline text-foreground">Espera! Não vá ainda...</h2>
                     <p class="text-muted-foreground mt-2">Você está a um passo de dominar o Excel. Deixe-nos dar um empurrão final.</p>
                     <p class="text-4xl font-bold text-primary mt-4">20% DE DESCONTO</p>
                     <p class="mt-1 text-foreground">Apenas para você, válido por 10 minutos.</p>
                     <button id="popup-cta" class="mt-6 h-12 text-lg px-6 bg-primary text-primary-foreground rounded-md">Eu Quero o Desconto!</button>
                </div>
            `,
            auto_close_seconds: 30
        },
        rate_limit_minutes: 10,
        lastTriggered: 0,
    },
    'form_abandon_help': {
        id: 3,
        name: 'Formulário Abandonado',
        condition: 'Preencheu email E Não finalizou',
        action: 'Email "Termine seu cadastro"',
        status: 'Aguardando',
        fired: 0,
        result: 'Aguardando integração com email',
        trigger_type: 'form_abandon',
        trigger_conditions: { abandon_timeout: 45 },
        action_type: 'send_email', // Ação de e-mail não será executada no cliente
        rate_limit_minutes: 60,
        lastTriggered: 0,
    },
};


class AutomationEngine {
  private activeAutomations: Map<string, any>;
  private tracker: ConvertIQTracker;

  constructor(tracker: ConvertIQTracker) {
    this.tracker = tracker;
    this.activeAutomations = new Map();
    console.log('[ConvertIQ-Automations] Engine initialized.');
  }

  async loadActiveAutomations() {
    // Simula carregamento de automações ativas do servidor.
    const automations = Object.values(automationTemplates).filter(a => a.status === 'Ativo');

    automations.forEach(automation => {
      this.activeAutomations.set(automation.id.toString(), automation);
    });

    console.log('[ConvertIQ-Automations] Active automations loaded:', this.activeAutomations);
    this.startEngine();
  }

  private startEngine() {
    // O motor verifica os gatilhos a cada segundo
    setInterval(() => {
        this.checkAllTriggers();
    }, 1000);
  }
  
  private checkAllTriggers() {
    this.activeAutomations.forEach((automation, automationId) => {
      if (this.evaluateTriggerConditions(automation, this.tracker.visitorData)) {
        this.executeAutomation(automationId, this.tracker.visitorData);
      }
    });
  }

  private evaluateTriggerConditions(automation: any, visitorData: any): boolean {
    const conditions = automation.trigger_conditions;

    switch(automation.trigger_type) {
      case 'hot_lead':
        return visitorData.score > conditions.min_score && 
               visitorData.time_on_page > conditions.min_time;
      
      case 'exit_intent':
        // A lógica de detecção de exit intent está no tracker.
        // A automação é disparada quando o tracker seta a flag.
        return visitorData.exit_intent_detected && 
               visitorData.score > conditions.min_score;

      case 'form_abandon':
        // Lógica mais complexa, dependeria do tracker identificar o início e abandono.
        // Simulando um gatilho simples por enquanto.
        return false;
      
      case 'video_milestone':
        // Dependeria de eventos do player de vídeo.
        return visitorData.video_progress >= conditions.milestone_percent;
      
      default:
        return false;
    }
  }

  private async executeAutomation(automationId: string, visitorData: any) {
    const automation = this.activeAutomations.get(automationId);
    if (!automation) return;

    if (!this.checkRateLimit(automation)) {
      // console.log(`[ConvertIQ-Automations] Rate limit for ${automationId}. Skipping.`);
      return;
    }

    try {
      console.log(`[ConvertIQ-Automations] Executing action: ${automation.action_type} for automation ${automationId}`);
      switch(automation.action_type) {
        case 'show_popup':
          this.showPopup(automation.action_data, visitorData);
          break;
        
        case 'whatsapp_alert':
        case 'send_email':
        case 'webhook':
          // Estas ações ocorreriam no servidor. Apenas logamos no cliente.
          console.log(`[ConvertIQ-Automations] Server-side action "${automation.action_type}" triggered. Data:`, { actionData: automation.action_data, visitorData });
          this.tracker.addEvent({ type: 'server_automation_triggered', automationId });
          break;
      }

      automation.lastTriggered = Date.now();
      this.tracker.addEvent({ type: 'automation_executed', automationId, success: true });

    } catch (error) {
      console.error(`[ConvertIQ-Automations] Error executing automation ${automationId}:`, error);
      this.tracker.addEvent({ type: 'automation_executed', automationId, success: false, error });
    }
  }

  private showPopup(actionData: any, visitorData: any) {
    if (document.querySelector('.convertiq-popup-wrapper')) {
        // console.log('[ConvertIQ-Automations] Popup already exists. Skipping.');
        return; // Não mostra mais de um popup
    }

    const popupWrapper = document.createElement('div');
    popupWrapper.className = 'convertiq-popup-wrapper';
    
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes popupAppear {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .convertiq-popup-wrapper {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.7);
            z-index: 9998;
            display: flex;
            align-items: center;
            justify-content: center;
            backdrop-filter: blur(5px);
        }
        .convertiq-popup-content {
            animation: popupAppear 0.3s ease-out forwards;
        }
    `;
    document.head.appendChild(style);

    const popupContent = document.createElement('div');
    popupContent.className = 'convertiq-popup-content';
    popupContent.innerHTML = this.formatMessage(actionData.html_template, visitorData);
    popupWrapper.appendChild(popupContent);
    
    popupWrapper.addEventListener('click', (e) => {
        if (e.target === popupWrapper || (e.target as HTMLElement).closest('.close-btn')) {
            this.closePopup(popupWrapper);
        }
        if ((e.target as HTMLElement).closest('#popup-cta')) {
             this.tracker.addEvent({ type: 'popup_interaction', interaction: 'cta_click' });
             console.log('[ConvertIQ-Automations] Popup CTA clicked.');
             this.closePopup(popupWrapper);
        }
    });

    document.body.appendChild(popupWrapper);
    this.tracker.addEvent({ type: 'popup_interaction', interaction: 'shown' });
  }
  
  private closePopup(popupWrapper: HTMLElement) {
    popupWrapper.remove();
    this.tracker.addEvent({ type: 'popup_interaction', interaction: 'closed' });
    console.log('[ConvertIQ-Automations] Popup closed.');
  }

  private formatMessage(template: string, visitorData: any): string {
    return template
      .replace('{score}', visitorData.score)
      .replace('{tempo}', Math.round(visitorData.time_on_page));
  }

  private checkRateLimit(automation: any): boolean {
    const now = Date.now();
    const minInterval = (automation.rate_limit_minutes || 0) * 60 * 1000;
    const lastTriggered = automation.lastTriggered || 0;
    return (now - lastTriggered) >= minInterval;
  }
}

export default AutomationEngine;
