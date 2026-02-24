export default function LoadingRoot() {
  const skeletons = Array.from({ length: 12 });

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="h-3 w-40 rounded-full bg-slate-800/70" />
            <div className="h-8 w-56 rounded-full bg-slate-800/70" />
            <div className="h-4 w-72 max-w-full rounded-full bg-slate-800/70" />
          </div>
          <div className="h-8 w-40 rounded-full bg-slate-800/70" />
        </div>

        <div className="mb-6 h-12 w-full max-w-xl rounded-full bg-slate-800/70" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skeletons.map((_, index) => (
            <div
              key={index}
              className="h-full rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3"
            >
              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <div className="h-3 w-12 rounded-full bg-slate-800/80" />
                <div className="h-4 w-14 rounded-full bg-slate-800/80" />
              </div>
              <div className="mt-3 aspect-square rounded-xl bg-slate-800/80" />
              <div className="mt-3 h-4 w-20 rounded-full bg-slate-800/80" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

