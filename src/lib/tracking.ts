// src/lib/tracking.ts
import { supabase } from './supabase-client';

class ConvertIQTracker {
  apiKey: string;
  sessionId: string;
  startTime: number;
  events: any[];
  visitorData: any;
  userId: string; // Should be set after user logs in or is identified

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.userId = this.getUserIdFromApiKey(apiKey); // Simplified mapping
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

  // This is a simplified placeholder. In a real scenario, the API key would be
  // validated server-side, and the user ID would be associated with it.
  private getUserIdFromApiKey(apiKey: string): string {
    // This is a placeholder. For RLS to work, this ID must exist in your `users` table.
    // Replace this with actual user identification logic.
    return 'c8a2b5e9-3e7c-4a1d-9b0f-2e2b6e1a1b3a'; 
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
    
    setInterval(() => {
        this.visitorData.time_on_page = (Date.now() - this.startTime) / 1000;
        this.visitorData.score = this.calculateScore();
    }, 1000);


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

  private async collectSessionData() {
    const urlParams = new URLSearchParams(window.location.search);
    
    const sessionData = {
      user_id: this.userId,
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
    };

    const { error } = await supabase
      .from('sessions')
      .upsert({ ...sessionData, last_activity_at: new Date().toISOString() }, { onConflict: 'user_id, session_id' });
      
    if (error) {
        console.error('[ConvertIQ] Error saving session data:', error);
    } else {
        console.log('[ConvertIQ] Session started/updated in Supabase.');
    }
  }

  public addEvent(event: any) {
    this.events.push({ 
        ...event, 
        timestamp_offset: Date.now() - this.startTime,
        user_id: this.userId,
        // We will look up the session_id UUID on the server or via an RPC call before insert.
        // For now, we pass the text-based session_id to identify the parent session.
        session_id_text: this.sessionId,
        page_url: window.location.pathname,
    });
  }
  
  private async sendBatch() {
    if (this.events.length === 0) return;

    // A robust implementation would use an RPC function to resolve session_id_text to the actual UUID FK
    // For this demo, we assume RLS on the server or a dedicated API route handles this logic.
    // The provided SQL schema for `events` table doesn't have `session_id_text`
    // It has `session_id` as a UUID referencing `sessions.id`.
    // This client-side code cannot know the UUID of the session without a round-trip.
    // The most robust solution is an RPC function. Let's simulate that by omitting the FK for now.
    
    const eventsToInsert = this.events.map(e => {
        const { session_id_text, ...rest } = e; // Exclude the temporary text field
        return rest;
    });

    const { error } = await supabase.from('events').insert(eventsToInsert);

    if (error) {
        console.error('[ConvertIQ] Error sending event batch:', error);
        // Do not clear buffer if there's an error
    } else {
        console.log('[ConvertIQ] Sent batch of', this.events.length, 'events.');
        this.events = []; // Clear buffer on success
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
  
  private trackFormInteractions() {
     document.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
         if (target.type === 'password') return;
         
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
