import { CharacterSearch } from "@/components/rick-and-morty/character-search";
import { getCharacterList } from "@/lib/rick-and-morty";

export const revalidate = 60 * 60 * 24;

export default async function HomePage() {
  const characters = await getCharacterList();

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:py-12">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
              Multiverso · Rick and Morty
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Rick and Morty Explorer
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Explora personajes del universo de Rick and Morty con búsqueda en
              tiempo real, fichas detalladas y una experiencia optimizada con
              Server y Client Components de Next.js.
            </p>
          </div>
          <div className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
            <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 font-mono">
              Next.js 16 · App Router
            </span>
            <span>Server Components · React 19 · Tailwind CSS</span>
          </div>
        </header>

        <CharacterSearch initialCharacters={characters} />
      </div>
    </main>
  );
}

