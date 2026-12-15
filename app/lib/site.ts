// -------------------------------------------------------------------------
// Datos del negocio en un solo lugar. Los usan la página, el footer, el
// aviso de privacidad, el JSON-LD para Google y el sitemap.
// Si cambia el teléfono, el horario o una red social, se edita SOLO aquí.
// -------------------------------------------------------------------------

// Dominio oficial. Se puede sobreescribir con NEXT_PUBLIC_SITE_URL.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.neonbajaensenada.com";

export const BUSINESS_NAME = "Neon Decor";

export const CONTACT = {
  telefono: "646 150 1420",
  tel: "+526461501420", // formato para enlaces tel:
  whatsapp: "526461501420", // formato para wa.me, sin '+' ni espacios
  email: "neonbajaensenada@gmail.com",
  horario: "Lun - Vie · 9:00 am a 6:00 pm",
  ciudad: "Ensenada",
  estado: "Baja California",
  ubicacion: "Ensenada, Baja California",
  cobertura: "Ensenada y alrededores", // TODO: confirmar zonas de instalación
};

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/neon_decor._",
  facebook: "https://www.facebook.com/share/1EtWEiZdQK/",
  tiktok: "https://www.tiktok.com/@eduardo.de.los.le", // cuenta oficial del negocio
};

// Ficha del negocio en Google Maps (Google Business Profile).
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=376594156352397292";

// Google Ads (medición de conversiones). No son secretos (van en el HTML).
// Se pueden sobreescribir en Vercel → Settings → Environment Variables:
//   NEXT_PUBLIC_GOOGLE_ADS_ID      = "AW-123456789"  (ID de conversión)
//   NEXT_PUBLIC_GOOGLE_ADS_LABEL   = "AbCdEfGh..."   (etiqueta de la conversión "Contacto")
const DEFAULT_GOOGLE_ADS_ID = "AW-18610064799";
const rawAdsId = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || DEFAULT_GOOGLE_ADS_ID).trim();
// Etiqueta de la conversión "Solicitar cotización (1)" (clic a WhatsApp o llamada).
const DEFAULT_GOOGLE_ADS_LABEL = "vyZmCKvJqs0dEJ-b_KlF";
const rawAdsLabel = (process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL || DEFAULT_GOOGLE_ADS_LABEL).trim();
// Solo se aceptan valores con el formato de Google; cualquier otra cosa se ignora.
export const GOOGLE_ADS_ID = /^AW-\d+$/.test(rawAdsId) ? rawAdsId : "";
export const GOOGLE_ADS_LABEL = /^[\w-]+$/.test(rawAdsLabel) ? rawAdsLabel : "";

// Google Analytics 4: ID de medición del flujo web "MI SITIO WEB NEON DECOR".
// No es secreto (se ve en el código de la página). Se puede sobreescribir con
// NEXT_PUBLIC_GA4_ID en Vercel; si esa variable no existe, se usa este.
const DEFAULT_GA4_ID = "G-PGM1BGLMZH";
const rawGa4Id = (process.env.NEXT_PUBLIC_GA4_ID || DEFAULT_GA4_ID).trim();
export const GA4_ID = /^G-[A-Z0-9]+$/.test(rawGa4Id) ? rawGa4Id : "";

// Google Search Console: valor de content="..." de la etiqueta HTML de
// verificación (propiedad https://www.neonbajaensenada.com). No es secreto.
// Se puede sobreescribir con NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION en Vercel.
const DEFAULT_SITE_VERIFICATION = "V6QGG94T1s5tS8rkXuFIoTcty59_L8xWYdhZWd49V1E";
const rawSiteVerification = (
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || DEFAULT_SITE_VERIFICATION
).trim();
export const GOOGLE_SITE_VERIFICATION = /^[\w-]+$/.test(rawSiteVerification) ? rawSiteVerification : "";

// Link de WhatsApp con mensaje precargado.
export function waLink(message = "Hola, vi su página y quiero cotizar un letrero.") {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function waProductMessage(product: string) {
  return `Hola, me interesa: ${product}. Quiero cotizar.`;
}
