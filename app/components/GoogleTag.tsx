import Script from "next/script";
import { GA4_ID, GOOGLE_ADS_ID } from "../lib/site";

// Carga la etiqueta de Google (gtag.js) una sola vez y la configura para
// Google Analytics 4 y/o Google Ads, según cuáles IDs estén configurados.
// Si no hay ninguno, no se carga nada.
export default function GoogleTag() {
  const ids = [GA4_ID, GOOGLE_ADS_ID].filter(Boolean);
  if (ids.length === 0) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${ids.map((id) => `gtag('config', '${id}');`).join("\n")}`}
      </Script>
    </>
  );
}
