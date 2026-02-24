"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function CharacterDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error("Rick and Morty character detail error boundary:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <div className="w-full max-w-md rounded-2xl border border-emerald-500/40 bg-slate-900/80 p-6 shadow-lg">
        <h1 className="text-lg font-semibold text-emerald-300">
          No se pudo cargar el personaje
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Ha ocurrido un error al cargar los detalles de este personaje de Rick
          and Morty. Puedes reintentar o volver al listado principal.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-700/80 bg-transparent px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Volver al listado
          </a>
        </div>
      </div>
    </main>
  );
}

