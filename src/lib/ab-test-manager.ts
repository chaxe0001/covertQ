
// src/lib/ab-test-manager.ts

class ABTestManager {
  private activeTests: any = {};
  private visitorAssignments: any = {};
  private visitorId: string;

  constructor() {
    this.visitorId = this.getVisitorId();
    console.log(`[ConvertIQ-AB] Test manager initialized for visitor: ${this.visitorId}`);
  }

  private getVisitorId(): string {
    let visitorId = localStorage.getItem('convertiq_visitor_id');
    if (!visitorId) {
      visitorId = 'visitor-' + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('convertiq_visitor_id', visitorId);
    }
    return visitorId;
  }
  
  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }
  
  private hashVisitorForTest(visitorId: string, testId: string): number {
    const combined = `${visitorId}:${testId}`;
    const hashed = this.hashString(combined);
    return (hashed % 100); // Returns a value between 0 and 99
  }
  
  async initializeTests() {
    // Simula o carregamento de testes ativos do servidor.
    this.activeTests = {
      'test_button_color': {
        selector: '#ab-test-target-button',
        type: 'button_color',
        traffic_split: [50, 50], // 50% para cada variante
        variants: {
          'control': { color: '#8B5CF6' }, // Roxo (original)
          'variant_b': { color: '#10B981' }  // Verde
        }
      }
    };
    console.log('[ConvertIQ-AB] Active tests loaded:', this.activeTests);
    
    Object.keys(this.activeTests).forEach(testId => {
      this.processTest(testId);
    });
  }

  private processTest(testId: string) {
    const test = this.activeTests[testId];
    if (!document.querySelector(test.selector)) {
        console.warn(`[ConvertIQ-AB] Test target element "${test.selector}" not found for test "${testId}".`);
        return;
    }

    const assignment = this.getVariantAssignment(testId, test);
    
    if (assignment) {
      console.log(`[ConvertIQ-AB] Visitor assigned to variant "${assignment.variant}" for test "${testId}".`);
      this.applyVariant(test, assignment.variant);
      this.trackTestParticipation(testId, assignment.variant);
    }
  }

  private getVariantAssignment(testId: string, test: any) {
    const storageKey = `convertiq_assignment_${testId}`;
    let assignment = JSON.parse(localStorage.getItem(storageKey) || 'null');
    
    if (!assignment) {
      const hash = this.hashVisitorForTest(this.visitorId, testId);
      const variants = Object.keys(test.variants);
      const trafficSplit = test.traffic_split || [50, 50];
      
      let variantIndex = 0;
      let cumulativeWeight = 0;
      
      for (let i = 0; i < trafficSplit.length; i++) {
        cumulativeWeight += trafficSplit[i];
        if (hash < cumulativeWeight) {
          variantIndex = i;
          break;
        }
      }
      
      assignment = {
        variant: variants[variantIndex],
        timestamp: Date.now()
      };
      
      localStorage.setItem(storageKey, JSON.stringify(assignment));
    }
    
    return assignment;
  }

  private applyVariant(test: any, variantKey: string) {
    const variant = test.variants[variantKey];
    
    // Não aplica a variante de controle, assume que ela já está na página
    if(variantKey === 'control') return;

    switch(test.type) {
      case 'button_color':  
        this.applyButtonColorChange(test.selector, variant.color);
        break;
      // Outros tipos de teste (button_text, etc.) podem ser adicionados aqui.
      default:
        console.warn(`[ConvertIQ-AB] Unknown test type: "${test.type}"`);
    }
  }

  private applyButtonColorChange(selector: string, newColor: string) {
    const elements = document.querySelectorAll(selector);
    if(elements.length === 0) {
        console.error(`[ConvertIQ-AB] Could not find element with selector: ${selector} to apply color change.`);
        return;
    }
    elements.forEach((el: HTMLElement) => {
      el.style.backgroundColor = newColor;
      el.setAttribute('data-ab-test-variant', 'modified');
      console.log(`[ConvertIQ-AB] Applied color ${newColor} to element ${selector}`);
    });
  }

  private trackTestParticipation(testId: string, variant: string) {
    console.log(`[ConvertIQ-AB] Tracking participation for Test ID: ${testId}, Variant: ${variant}`);
    // Aqui iria a lógica de envio para o backend.
  }
}

export default ABTestManager;
