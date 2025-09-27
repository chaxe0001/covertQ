// src/lib/automation-engine.ts
import ConvertIQTracker from "./tracking";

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
    const automations = [
        {
            id: 'auto_exit_intent_popup',
            trigger_type: 'exit_intent',
            trigger_conditions: { min_score: 60 },
            action_type: 'show_popup',
            action_data: {
                html_template: `
                    <div class="p-8 rounded-xl max-w-lg text-center bg-background border border-primary/50 relative">
                         <button class="close-btn absolute top-2 right-2 text-muted-foreground">&times;</button>
                         <h2 class="text-3xl font-bold font-headline text-foreground">Espera! Não vá ainda...</h2>
                         <p class="text-muted-foreground mt-2">Você está a um passo de dominar o Excel. Deixe-nos dar um empurrão final.</p>
                         <p class="text-4xl font-bold text-primary mt-4">20% DE DESCONTO</p>
                         <p class="mt-1 text-foreground">Apenas para você, válido por 10 minutos.</p>
                         <button id="popup-cta" class="mt-6 h-12 text-lg px-6 bg-primary text-primary-foreground rounded-md">Eu Quero o Desconto!</button>
                    </div>
                `
            },
            rate_limit_minutes: 10,
            lastTriggered: 0
        }
    ];

    automations.forEach(automation => {
      this.activeAutomations.set(automation.id, automation);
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
        return visitorData.exit_intent_detected && 
               visitorData.score > conditions.min_score;

      // Adicionar mais tipos de gatilho aqui
      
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
      console.log(`[ConvertIQ-Automations] Executing action: ${automation.action_type}`);
      switch(automation.action_type) {
        case 'show_popup':
          this.showPopup(automation.action_data, visitorData);
          break;
        
        // Adicionar mais tipos de ação aqui
      }

      automation.lastTriggered = Date.now();
      this.tracker.addEvent({ type: 'automation_executed', automationId, success: true });

    } catch (error) {
      console.error(`[ConvertIQ-Automations] Error executing automation ${automationId}:`, error);
      this.tracker.addEvent({ type: 'automation_executed', automationId, success: false, error });
    }
  }

  private showPopup(actionData: any, visitorData: any) {
    if (document.querySelector('.convertiq-popup')) {
        // console.log('[ConvertIQ-Automations] Popup already exists. Skipping.');
        return; // Não mostra mais de um popup
    }

    const popupWrapper = document.createElement('div');
    popupWrapper.className = 'convertiq-popup-wrapper';
    
    // Animação e estilo via CSS para melhor performance
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes popupAppear {
            from { opacity: 0; transform: translate(-50%, -45%); }
            to { opacity: 1; transform: translate(-50%, -50%); }
        }
        .convertiq-popup-wrapper {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.7);
            z-index: 9998;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .convertiq-popup {
            animation: popupAppear 0.3s ease-out forwards;
        }
    `;
    document.head.appendChild(style);

    popupWrapper.innerHTML = this.formatMessage(actionData.html_template, visitorData);
    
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
    return (now - automation.lastTriggered) >= minInterval;
  }
}

export default AutomationEngine;
