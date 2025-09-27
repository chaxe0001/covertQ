// src/lib/tracking.ts

class ConvertIQTracker {
  apiKey: string;
  sessionId: string;
  startTime: number;
  events: any[];
  visitorData: any;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.sessionId = this.getVisitorId('convertiq_session_id', 'session');
    this.visitorData = {
        score: 0,
        time_on_page: 0,
        scroll_depth: 0,
        exit_intent_detected: false,
    };
    this.startTime = Date.now();
    this.events = [];
    console.log(`[ConvertIQ] Tracking started. Session ID: ${this.sessionId}`);
    this.initTracking();
  }

  private getVisitorId(key: string, prefix: string): string {
    let id = localStorage.getItem(key);
    if (!id) {
      id = `${prefix}-${Math.random().toString(36).substring(2, 15)}`;
      localStorage.setItem(key, id);
    }
    return id;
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
        let sib: Element | null = el;
        let nth = 1;
        while ((sib = sib.previousElementSibling)) {
          if (sib.nodeName.toLowerCase() == selector) nth++;
        }
        if (nth != 1) selector += ":nth-of-type("+nth+")";
      }
      path.unshift(selector);
      if (el.parentElement) {
        el = el.parentElement;
      } else {
        break;
      }
    }
    return path.join(" > ");
  }

  private initTracking() {
    this.collectSessionData();
    this.trackClicks();
    this.trackScroll();
    this.trackFormInteractions();
    
    // Simula atualização de dados do visitante
    setInterval(() => {
        this.visitorData.time_on_page = (Date.now() - this.startTime) / 1000;
        this.visitorData.score = this.calculateScore();
    }, 1000);


    // Envio periódico de dados (simulado)
    setInterval(() => this.sendBatch(), 5000);
  }

  private calculateScore(): number {
    let score = 0;
    score += this.visitorData.time_on_page * 0.5;
    score += this.visitorData.scroll_depth * 0.2;
    const clickEvents = this.events.filter(e => e.type === 'click').length;
    score += clickEvents * 2;
    return Math.min(100, Math.round(score));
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

  public addEvent(event: any) {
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
    document.addEventListener('scroll', () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      
      if (scrollPercent > this.visitorData.scroll_depth) {
        this.visitorData.scroll_depth = scrollPercent;
        if (scrollPercent % 10 === 0) { // Envia a cada 10%
             const scrollData = {
                type: 'scroll_depth',
                depth: this.visitorData.scroll_depth,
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
