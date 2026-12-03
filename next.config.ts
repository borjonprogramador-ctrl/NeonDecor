import type { NextConfig } from "next";

// Encabezados de seguridad que se mandan con cada página.
// No se usa una Content-Security-Policy completa para no bloquear
// Google Ads ni Vercel Analytics; solo frame-ancestors (anti-clickjacking).
const securityHeaders = [
  // Siempre por https (2 años).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Nadie puede meter la página dentro de un iframe de otro sitio.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // El navegador no "adivina" el tipo de archivo.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Al salir hacia otro sitio solo se comparte el dominio, no la ruta completa.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // La página no usa cámara, micrófono ni ubicación.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
