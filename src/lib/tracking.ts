// Tracking helpers — funciona com GTM, Meta Pixel, GA4, TikTok Pixel.
// Os scripts dos pixels devem ser colados em __root.tsx quando o usuário fornecer os IDs.
// Enquanto isso, os eventos ficam empilhados em window.dataLayer e podem ser
// inspecionados via DevTools (console: window.dataLayer).

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
  }
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

const STORAGE_KEY = "mlsv_utms";

export function captureUtms() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) found[k] = v;
    }
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    }
  } catch {
    /* ignore */
  }
}

export function getUtms(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...getUtms(), ...params };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // Meta Pixel — só dispara se fbq existir
  try {
    if (window.fbq) {
      if (event === "lead") window.fbq("track", "Lead", params);
      else if (event === "click_whatsapp") window.fbq("track", "Contact", params);
      else window.fbq("trackCustom", event, params);
    }
  } catch {
    /* ignore */
  }

  // TikTok Pixel
  try {
    if (window.ttq) {
      if (event === "lead") window.ttq.track("CompleteRegistration", params);
      else if (event === "click_whatsapp") window.ttq.track("Contact", params);
    }
  } catch {
    /* ignore */
  }
}
