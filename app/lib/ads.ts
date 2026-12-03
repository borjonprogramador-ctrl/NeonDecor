import { GOOGLE_ADS_ID, GOOGLE_ADS_LABEL } from "./site";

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
