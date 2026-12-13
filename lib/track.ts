// Sends one event to whichever ad/analytics tags are installed (GA4, Google Ads, Meta Pixel).
// Tags load only when their IDs are set (see components/Analytics.tsx), so this is a no-op without them.

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID; // AW-XXXXXXXXX
const ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL; // conversion label for form leads
const ADS_WA_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL; // optional label for WhatsApp clicks

export type LeadInfo = { interest?: string; industry?: string; lang?: string; page?: string };

export function trackLead(info: LeadInfo) {
  window.gtag?.("event", "generate_lead", { ...info, currency: "AED", value: 1 });
  if (ADS_ID && ADS_LEAD_LABEL) window.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}` });
  window.fbq?.("track", "Lead", { content_category: info.interest, content_name: info.page });
}

export function trackContact(method: "whatsapp" | "email" | "phone", page: string) {
  window.gtag?.("event", "contact", { method, page });
  if (method === "whatsapp" && ADS_ID && ADS_WA_LABEL) {
    window.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_WA_LABEL}` });
  }
  window.fbq?.("track", "Contact", { content_name: method });
}

// First-touch attribution, kept for the browser session and sent with the form.
const KEY = "wk_attr";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"];

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    const data: Record<string, string> = { landing: location.pathname };
    for (const p of PARAMS) {
      const v = q.get(p);
      if (v) data[p] = v.slice(0, 200);
    }
    if (document.referrer && !document.referrer.startsWith(location.origin)) data.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage blocked */
  }
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
