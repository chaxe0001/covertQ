// src/lib/tracking.ts

class ConvertIQTracker {
  private apiKey: string;
  private sessionId: string;
  private startTime: number;
  private events: any[];

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.sessionId = this.generateUUID();
    this.startTime = Date.now();
    this.events = [];
    console.log(`[ConvertIQ] Tracking started. Session ID: ${this.sessionId}`);
    this.initTracking();
  }

  private generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0,
        v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
  
  private getElementSelector(el: HTMLElement): string {
    if (!(el instanceof Element)) return '';
    const path = [];
    while (el.nodeType === Node.ELEMENT_NODE) {
      let selector = el.nodeName.toLowerCase();
      if (el.id) {
        selector += '#' + el.id;
        path.unshift(selector);
        break;
      } else {
        let sib = el, nth = 1;
        while ((sib = sib.previousElementSibling)) {
          if (sib.nodeName.toLowerCase() == selector) nth++;
        }
        if (nth != 1) selector += ":nth-of-type("+nth+")";
      }
      path.unshift(selector);
      el = el.parentNode as HTMLElement;
    }
    return path.join(" > ");
  }


  private initTracking() {
    // 1. Dados básicos da sessão
    this.collectSessionData();
    
    // 2. Event listeners
    this.trackClicks();
    this.trackScroll();
    this.trackFormInteractions();

    // 3. Envio periódico de dados (simulado)
    setInterval(() => this.sendBatch(), 5000);
  }

  private collectSessionData() {
    const sessionData = {
      session_id: this.sessionId,
      url: window.location.href,
      referrer: document.referrer,
      device: /Mobi|Android/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
      browser: navigator.userAgent,
      screen_resolution: `${screen.width}x${screen.height}`,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      timestamp: Date.now(),
    };
    this.addEvent({ type: 'session_start', data: sessionData });
  }

  private addEvent(event: any) {
    this.events.push({ ...event, timestamp: Date.now() - this.startTime });
  }
  
  private sendBatch() {
    if (this.events.length === 0) return;
    console.log('[ConvertIQ] Sending batch of', this.events.length, 'events:', this.events);
    // Em uma aplicação real, aqui seria o fetch para a API
    // fetch('/api/track', { method: 'POST', body: JSON.stringify(this.events) });
    this.events = []; // Limpa o buffer
  }

  private trackClicks() {
    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const clickData = {
            type: 'click',
            x: e.clientX,
            y: e.clientY,
            target: this.getElementSelector(target),
        };
        this.addEvent(clickData);
        console.log('[ConvertIQ] Click tracked:', clickData);
    }, true);
  }
  
  private trackScroll() {
    let maxScroll = 0;
    document.addEventListener('scroll', () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      );
      
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        if (maxScroll % 10 === 0) { // Envia a cada 10%
             const scrollData = {
                type: 'scroll_depth',
                depth: maxScroll,
            };
            this.addEvent(scrollData);
            console.log('[ConvertIQ] Scroll depth tracked:', scrollData);
        }
      }
    }, true);
  }
  
  private trackFormInteractions() {
     document.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
         if (target.type === 'password') return;
         
         const inputData = {
             type: 'form_input',
             target: this.getElementSelector(target),
             value: target.value.length > 0 ? `(filled ${target.value.length} chars)` : '(empty)' // Não gravar valores por privacidade
         };
         this.addEvent(inputData);
         console.log('[ConvertIQ] Form input tracked:', inputData);
      }
    }, true);
    
    document.addEventListener('submit', (e) => {
        const target = e.target as HTMLElement;
        if(target.tagName === 'FORM') {
            const submitData = {
                type: 'form_submit',
                target: this.getElementSelector(target),
            };
            this.addEvent(submitData);
            console.log('[ConvertIQ] Form submit tracked:', submitData);
        }
    }, true);
  }
}

export default ConvertIQTracker;
