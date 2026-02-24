import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getPokemonById,
  getPokemonList,
  type PokemonDetail,
} from "@/lib/pokeapi";

type PokemonPageProps = {
  params: {
    id: string;
  };
};

export const revalidate = 60 * 60 * 24;

export async function generateStaticParams() {
  const pokemon = await getPokemonList();

  return pokemon.map((p) => ({
    id: String(p.id),
  }));
}

export default async function PokemonPage({ params }: PokemonPageProps) {
  let pokemon: PokemonDetail;

  try {
    pokemon = await getPokemonById(params.id);
  } catch (error) {
    if (error instanceof Error && error.message === "POKEMON_NOT_FOUND") {
      notFound();
    }

    throw error;
  }

  const maxStat = Math.max(
    100,
    ...pokemon.stats.map((stat) => stat.baseStat ?? 0),
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
        <nav className="mb-6 text-sm text-slate-300">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-500/70 hover:bg-slate-900/95"
          >
            <span aria-hidden>←</span>
            Volver a la Pokédex
          </Link>
        </nav>

        <section className="grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 shadow-xl">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              #{pokemon.id.toString().padStart(3, "0")}
            </div>
            <div className="relative mb-4 h-48 w-48 sm:h-56 sm:w-56">
              <div className="absolute inset-6 rounded-full bg-sky-500/20 blur-3xl" />
              <Image
                src={pokemon.image}
                alt={pokemon.name}
                fill
                priority
                sizes="(min-width: 768px) 224px, 192px"
                className="relative object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.6)]"
              />
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {pokemon.name}
            </h1>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {pokemon.types.map((type) => (
                <span
                  key={type.name}
                  className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-medium capitalize text-slate-100"
                >
                  {type.name}
                </span>
              ))}
            </div>
            <dl className="mt-5 flex gap-6 text-xs text-slate-300">
              <div>
                <dt className="font-semibold text-slate-200">Altura</dt>
                <dd className="mt-0.5 text-sm">
                  {(pokemon.height ?? 0) / 10} m
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-200">Peso</dt>
                <dd className="mt-0.5 text-sm">
                  {(pokemon.weight ?? 0) / 10} kg
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Estadísticas base
              </h2>
              <div className="mt-3 space-y-3">
                {pokemon.stats.map((stat) => {
                  const ratio = stat.baseStat / maxStat;
                  const width = Math.max(10, ratio * 100);

                  return (
                    <div key={stat.name}>
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span className="capitalize">
                          {stat.name.replace("-", " ")}
                        </span>
                        <span className="font-mono text-slate-100">
                          {stat.baseStat}
                        </span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-800/80">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                Habilidades
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {pokemon.abilities.map((ability) => (
                  <li
                    key={ability.name}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs text-slate-100"
                  >
                    <span className="capitalize">
                      {ability.name.replace("-", " ")}
                    </span>
                    {ability.isHidden && (
                      <span className="text-[10px] uppercase tracking-wide text-sky-300">
                        oculta
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

