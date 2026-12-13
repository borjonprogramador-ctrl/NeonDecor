import { GA4_ID, GOOGLE_ADS_ID, GOOGLE_ADS_LABEL } from "./site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Avisa a Google Ads que alguien hizo contacto (clic a WhatsApp o llamada).
// Si Google Ads no está configurado o el script no cargó, no hace nada.
export function reportContactConversion() {
  if (!GOOGLE_ADS_ID || !GOOGLE_ADS_LABEL) return;
  try {
    window.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LABEL}` });
  } catch {
    // La medición nunca debe romper la página.
  }
}

// Manda un evento a Google Analytics 4 (clic a WhatsApp, llamada, etc.).
// Si GA4 no está configurado o el script no cargó, no hace nada.
export function reportAnalyticsEvent(name: string, props?: Record<string, string>) {
  if (!GA4_ID) return;
  try {
    window.gtag?.("event", name, { ...props, send_to: GA4_ID });
  } catch {
    // La medición nunca debe romper la página.
  }
}
