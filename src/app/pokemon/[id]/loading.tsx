export default function LoadingPokemonDetail() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
        <div className="mb-6 h-8 w-40 rounded-full bg-slate-800/80" />

        <section className="grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6">
            <div className="mb-3 h-3 w-20 rounded-full bg-slate-800/80" />
            <div className="mb-4 h-48 w-48 rounded-full bg-slate-800/80 sm:h-56 sm:w-56" />
            <div className="mb-3 h-6 w-36 rounded-full bg-slate-800/80" />
            <div className="mt-2 flex gap-2">
              <div className="h-6 w-16 rounded-full bg-slate-800/80" />
              <div className="h-6 w-16 rounded-full bg-slate-800/80" />
            </div>
            <div className="mt-5 flex gap-6 text-xs text-slate-500">
              <div className="h-10 w-16 rounded-xl bg-slate-800/80" />
              <div className="h-10 w-16 rounded-xl bg-slate-800/80" />
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <div className="h-4 w-32 rounded-full bg-slate-800/80" />
              <div className="mt-3 space-y-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index}>
                    <div className="mb-1 flex items-center justify-between">
                      <div className="h-3 w-20 rounded-full bg-slate-800/80" />
                      <div className="h-3 w-8 rounded-full bg-slate-800/80" />
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800/80" />
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="h-4 w-28 rounded-full bg-slate-800/80" />
              <div className="mt-3 flex flex-wrap gap-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-6 w-20 rounded-full bg-slate-800/80"
                  />
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

