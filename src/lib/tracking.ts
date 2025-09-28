// src/lib/tracking.ts
import { supabase } from './supabase-client';
import { SupabaseClient } from '@supabase/supabase-js';

class ConvertIQTracker {
  apiKey: string;
  sessionId: string;
  visitorId: string;
  startTime: number;
  events: any[];
  visitorData: any;
  supabase: SupabaseClient;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.supabase = supabase;
    this.visitorId = this.getVisitorId('convertiq_visitor_id', 'visitor');
    this.sessionId = this.getVisitorId('convertiq_session_id', 'session');
    
    this.visitorData = {
        score: 0,
        time_on_page: 0,
        scroll_depth: 0,
        exit_intent_detected: false,
        name: null,
        email: null,
    };
    this.startTime = Date.now();
    this.events = [];
    console.log(`[ConvertIQ] Tracking started. Visitor ID: ${this.visitorId}, Session ID: ${this.sessionId}`);
    this.initTracking();
  }

  private getVisitorId(key: string, prefix: string): string {
    let id = localStorage.getItem(key);
    if (!id) {
      id = `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem(key, id);
    }
    return id;
  }
  
  private getElementSelector(el: HTMLElement): string {
    if (!(el instanceof Element)) return '';
    let path = [];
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
          if (sib.nodeName.toLowerCase() === selector) nth++;
        }
        if (nth !== 1) selector += `:nth-of-type(${nth})`;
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

  private async initTracking() {
    await this.collectSessionData();
    this.trackClicks();
    this.trackScroll();
    this.trackFormInteractions();
    
    setInterval(() => {
        this.visitorData.time_on_page = (Date.now() - this.startTime) / 1000;
        this.visitorData.score = this.calculateScore();
        this.updateSession();
    }, 5000); // Update score and time every 5s

    setInterval(() => this.sendBatch(), 10000); // Send events every 10s
  }

  private calculateScore(): number {
    let score = 0;
    score += this.visitorData.time_on_page * 0.5;
    score += this.visitorData.scroll_depth * 0.2;
    const clickEvents = this.events.filter(e => e.type === 'click').length;
    score += clickEvents * 2;
    if (this.visitorData.name || this.visitorData.email) score += 15;
    return Math.min(100, Math.round(score));
  }

  private async collectSessionData() {
    const urlParams = new URLSearchParams(window.location.search);
    
    const sessionData = {
      api_key: this.apiKey, // Pass API key for server-side user lookup
      session_id: this.sessionId,
      entry_page: window.location.href,
      referrer: document.referrer,
      device_type: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
      user_agent: navigator.userAgent,
      screen_resolution: `${screen.width}x${screen.height}`,
      viewport_size: `${window.innerWidth}x${window.innerHeight}`,
      utm_source: urlParams.get('utm_source'),
      utm_medium: urlParams.get('utm_medium'),
      utm_campaign: urlParams.get('utm_campaign'),
      utm_term: urlParams.get('utm_term'),
      utm_content: urlParams.get('utm_content'),
      visitor_name: this.visitorData.name,
      visitor_email: this.visitorData.email,
    };

    const { error } = await this.supabase
      .from('sessions')
      .upsert({ ...sessionData, last_activity_at: new Date().toISOString() }, { onConflict: 'session_id, api_key' });
      
    if (error) {
        console.error('[ConvertIQ] Error saving session data:', error);
    } else {
        console.log('[ConvertIQ] Session started/updated in Supabase.');
    }
  }

  private async updateSession() {
    const { error } = await this.supabase
      .from('sessions')
      .update({ 
        last_activity_at: new Date().toISOString(),
        session_duration: Math.round(this.visitorData.time_on_page),
        visitor_score: this.visitorData.score,
        current_page: window.location.pathname,
       })
      .eq('session_id', this.sessionId);
    
    if (error) {
      console.error('[ConvertIQ] Error updating session:', error);
    }
  }

  public addEvent(event: any) {
    this.events.push({ 
        ...event, 
        timestamp_offset: Date.now() - this.startTime,
        api_key: this.apiKey,
        session_id: this.sessionId,
        page_url: window.location.pathname,
    });
  }
  
  private async sendBatch() {
    if (this.events.length === 0) return;

    const eventsToInsert = this.events.map(e => ({
      api_key: e.api_key,
      session_id: e.session_id,
      event_type: e.event_type,
      event_data: e.event_data,
      page_url: e.page_url,
      element_selector: e.event_data.selector,
      element_text: e.event_data.text,
      x_coordinate: e.event_data.x,
      y_coordinate: e.event_data.y,
      timestamp_offset: e.timestamp_offset
    }));

    const { error } = await this.supabase.from('events').insert(eventsToInsert);

    if (error) {
        console.error('[ConvertIQ] Error sending event batch:', error);
    } else {
        console.log('[ConvertIQ] Sent batch of', this.events.length, 'events.');
        this.events = [];
    }
  }

  private trackClicks() {
    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const clickData = {
            event_type: 'click',
            event_data: {
              x: e.clientX,
              y: e.clientY,
              selector: this.getElementSelector(target),
              text: target.innerText?.substring(0, 50),
            },
        };
        this.addEvent(clickData);
    }, true);
  }
  
  private trackScroll() {
    document.addEventListener('scroll', () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      
      if (scrollPercent > this.visitorData.scroll_depth) {
        this.visitorData.scroll_depth = scrollPercent;
        if (scrollPercent % 10 === 0) {
             const scrollData = {
                event_type: 'scroll',
                event_data: { depth: this.visitorData.scroll_depth },
            };
            this.addEvent(scrollData);
        }
      }
    }, true);
  }
  
  public updateVisitorData(data: { name?: string, email?: string }) {
    if (data.name) this.visitorData.name = data.name;
    if (data.email) this.visitorData.email = data.email;
    
    this.supabase
      .from('sessions')
      .update({ visitor_name: this.visitorData.name, visitor_email: this.visitorData.email })
      .eq('session_id', this.sessionId)
      .then(({ error }) => {
        if (error) console.error('[ConvertIQ] Error updating visitor name/email:', error);
        else console.log('[ConvertIQ] Visitor data updated.');
      });
  }

  private trackFormInteractions() {
     document.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
         if (target.type === 'password') return;

         const namePatterns = ['name', 'nome'];
         const emailPatterns = ['email', 'e-mail'];
         const fieldName = (target.name || target.id || '').toLowerCase();

         if (namePatterns.some(p => fieldName.includes(p)) && target.value.length > 2) {
           this.updateVisitorData({ name: target.value });
         }
         if (emailPatterns.some(p => fieldName.includes(p)) && /(.+)@(.+){2,}\.(.+){2,}/.test(target.value)) {
           this.updateVisitorData({ email: target.value });
         }
         
         const inputData = {
             event_type: 'form_input',
             event_data: { 
               field_name: target.name || target.id, 
               value_length: target.value.length,
               selector: this.getElementSelector(target),
              }
         };
         this.addEvent(inputData);
      }
    }, true);
    
    document.addEventListener('submit', (e) => {
        const target = e.target as HTMLElement;
        if(target.tagName === 'FORM') {
            const submitData = {
                event_type: 'form_submit',
                event_data: {
                  selector: this.getElementSelector(target),
                },
            };
            this.addEvent(submitData);
        }
    }, true);
  }
}

export default ConvertIQTracker;
