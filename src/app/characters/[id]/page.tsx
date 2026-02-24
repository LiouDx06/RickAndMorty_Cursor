import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCharacterById,
  getCharacterList,
  type CharacterDetail,
} from "@/lib/rick-and-morty";

type CharacterPageProps = {
  params: {
    id: string;
  };
};

export const revalidate = 60 * 60 * 24;

export async function generateStaticParams() {
  const characters = await getCharacterList();

  return characters.map((character) => ({
    id: String(character.id),
  }));
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  let character: CharacterDetail;

  try {
    character = await getCharacterById(params.id);
  } catch (error) {
    if (error instanceof Error && error.message === "CHARACTER_NOT_FOUND") {
      notFound();
    }

    throw error;
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
        <nav className="mb-6 text-sm text-slate-300">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/70 px-4 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400/70 hover:bg-slate-950"
          >
            <span aria-hidden>←</span>
            Volver al listado
          </Link>
        </nav>

        <section className="grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-950/90 via-slate-900/90 to-slate-950/90 p-6 shadow-xl">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
              ID #{character.id}
            </div>
            <div className="relative mb-4 h-48 w-48 sm:h-56 sm:w-56">
              <div className="absolute inset-6 rounded-[2rem] bg-emerald-500/20 blur-3xl" />
              <Image
                src={character.image}
                alt={character.name}
                fill
                priority
                sizes="(min-width: 768px) 224px, 192px"
                className="relative rounded-[1.5rem] object-cover object-center shadow-[0_18px_35px_rgba(0,0,0,0.7)]"
              />
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {character.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 font-medium text-slate-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {character.species}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium ${
                  character.status.toLowerCase() === "alive"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : character.status.toLowerCase() === "dead"
                      ? "bg-rose-500/20 text-rose-300"
                      : "bg-slate-800/80 text-slate-200"
                }`}
              >
                {character.status}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 font-medium text-slate-200">
                {character.gender}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Información general
              </h2>
              <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3">
                  <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    Origen
                  </dt>
                  <dd className="mt-1 text-slate-100">{character.origin}</dd>
                </div>
                <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3">
                  <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    Ubicación actual
                  </dt>
                  <dd className="mt-1 text-slate-100">{character.location}</dd>
                </div>
              </dl>
            </section>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Apariciones en episodios
              </h2>
              <div className="mt-3 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-lg font-semibold text-emerald-300">
                  {character.episodeCount}
                </div>
                <p className="text-sm text-slate-300">
                  Este personaje aparece en{" "}
                  <span className="font-semibold text-emerald-300">
                    {character.episodeCount}
                  </span>{" "}
                  episodio
                  {character.episodeCount === 1 ? "" : "s"} de la serie Rick
                  and Morty.
                </p>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

