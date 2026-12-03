import Script from "next/script";
import { GOOGLE_ADS_ID } from "../lib/site";

// Carga la etiqueta de Google Ads (gtag.js) solo si hay un ID configurado.
export default function GoogleAds() {
  if (!GOOGLE_ADS_ID) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
    </>
  );
}
