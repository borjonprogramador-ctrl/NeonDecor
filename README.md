# Neon Decor · neonbajaensenada.com

Página de Neon Decor (letreros y anuncios luminosos en Ensenada, B.C.).
Hecha con Next.js y publicada en Vercel: **cada cambio que llega a la rama
`main` se publica solo** en https://www.neonbajaensenada.com.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Teléfono, WhatsApp, correo, horario, redes, Google Maps | `app/lib/site.ts` |
| Categorías de productos (nombre, subtítulo, prefijo de archivo) | `app/lib/products.ts` |
| Fotos y videos de la galería | `public/products/` |
| Clientes que aparecen en la franja, pasos, requisitos, testimonios | `app/components/Sections.tsx` |
| Aviso de privacidad | `app/aviso-de-privacidad/page.tsx` |

### Agregar fotos o videos a la galería

Se suben a `public/products/` con el prefijo de su categoría y el siguiente
número. La página los detecta sola, no hay que tocar código:

| Categoría | Prefijo | Ejemplo |
|---|---|---|
| Caja de Luz | `CajaLuz` | `CajaLuz11.jpg` |
| Letras 3D en Aluminio | `3Daluminio` | `3Daluminio18.jpg` |
| Letras 3D en Acrílico | `3Dacrilico` | `3Dacrilico5.mp4` |
| Letras en Acrílico | `Acrilico` | `Acrilico6.jpg` |
| Letras 2D en PVC | `2dPVC` | `2dPVC8.jpg` |
| Letrero en Neón Led | `neonled` | `neonled8.jpg` |
| Cajas Circulares | `circulares` | `circulares8.jpg` |
| Espejo Instagramable | `insta` | `insta6.jpg` |

- Fotos: `.jpg`, `.jpeg`, `.png` o `.webp`, de 810×1080 (vertical) o
  1080×810 (horizontal), sin datos de ubicación.
- Videos: `.mp4` (H.264), cortos, sin audio y de menos de 1 MB. Ejemplo:
  `ffmpeg -i video.mov -an -r 30 -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart CajaLuz11.mp4`
- El orden en la galería es el del número.

## Google (medición y anuncios)

Los IDs están en `app/lib/site.ts`. No son secretos (van en el código de la
página). Si algún día cambian, se pueden sobreescribir en Vercel → Settings →
Environment Variables sin tocar el código.

| Servicio | Valor | Variable para sobreescribir |
|---|---|---|
| Google Analytics 4 (flujo "MI SITIO WEB NEON DECOR") | `G-PGM1BGLMZH` | `NEXT_PUBLIC_GA4_ID` |
| Google Search Console (etiqueta HTML) | `V6QGG94T1s5t…` | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |
| Google Ads, ID de conversión | `AW-18610064799` | `NEXT_PUBLIC_GOOGLE_ADS_ID` |
| Google Ads, etiqueta de la conversión "Solicitar cotización (1)" | `vyZmCKvJqs0dEJ-b_KlF` | `NEXT_PUBLIC_GOOGLE_ADS_LABEL` |

- Se carga una sola etiqueta `gtag.js` para GA4 y Google Ads
  (`app/components/GoogleTag.tsx`).
- Cada clic a WhatsApp, llamar, mapa, cotizar o galería se manda como evento
  a Vercel Analytics y a GA4. Los clics a **WhatsApp y llamar** además cuentan
  como conversión en Google Ads (`app/lib/ads.ts`, `app/HomeClient.tsx`).
- **No** se usa Google Tag Manager (el contenedor `GTM-53B93XV5` existe en la
  cuenta, pero no está instalado). No instalarlo junto con lo anterior o las
  visitas se contarían doble.
- **No quitar** la etiqueta de Search Console: si se quita, se pierde la
  verificación.

## Desarrollo

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
```
