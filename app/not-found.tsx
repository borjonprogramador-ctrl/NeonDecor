import Link from "next/link";
import { waLink } from "./lib/site";

// Página para links que no existen (error 404). Server Component, sin
// interacción, porque Next la incluye en todas las rutas.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-5 text-center text-white">
      <div className="flex items-center gap-2 text-4xl font-extrabold leading-none">
        <span className="text-cyan-400">N</span>
        <span className="h-9 w-px bg-slate-700" />
        <span className="text-amber-400">D</span>
      </div>

      <p className="mt-8 text-7xl font-extrabold tracking-tight text-cyan-400 drop-shadow-[0_0_24px_rgba(34,211,238,0.45)] sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Esta página se quedó sin luz</h1>
      <p className="mt-3 max-w-md text-slate-400">
        El link que abriste no existe o cambió de lugar. Regresa al inicio o escríbenos y con gusto
        te ayudamos.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl border-2 border-cyan-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-cyan-500/10"
        >
          Ir al inicio
        </Link>
        <a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-teal-300"
        >
          Escribir por WhatsApp
        </a>
      </div>
    </main>
  );
}
