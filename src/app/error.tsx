"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function RootError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log interno para debugging en cliente
    // eslint-disable-next-line no-console
    console.error("Root error boundary (Rick and Morty app):", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-50">
      <div className="w-full max-w-md rounded-2xl border border-red-600/40 bg-slate-900/80 p-6 shadow-lg">
        <h1 className="text-lg font-semibold text-red-400">
          Algo salió mal en la dimensión C-137
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Ha ocurrido un error al cargar los personajes de Rick and Morty.
          Puedes intentar de nuevo o refrescar la página.
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
          >
            Reintentar
          </button>
        </div>
      </div>
    </main>
  );
}

