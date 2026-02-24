"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { PokemonListItem } from "@/lib/pokeapi";

type PokemonSearchProps = {
  initialPokemon: PokemonListItem[];
};

export function PokemonSearch({ initialPokemon }: PokemonSearchProps) {
  const [query, setQuery] = useState("");

  const filteredPokemon = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return initialPokemon;

    return initialPokemon.filter((pokemon) => {
      const idMatches = pokemon.id.toString().includes(normalized);
      const nameMatches = pokemon.name.toLowerCase().includes(normalized);
      return idMatches || nameMatches;
    });
  }, [initialPokemon, query]);

  return (
    <section className="space-y-6">
      <div className="relative max-w-xl">
        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
          <span className="text-sm text-slate-400">🔍</span>
        </div>
        <input
          type="search"
          autoComplete="off"
          placeholder="Busca por nombre o número (ej. pikachu o 025)..."
          className="h-12 w-full rounded-full border border-slate-800/80 bg-slate-900/80 pl-10 pr-4 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-500/80 focus:bg-slate-900 focus:ring-2 focus:ring-sky-500/40 placeholder:text-slate-500"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
          <span>
            Mostrando{" "}
            <span className="font-semibold text-slate-200">
              {filteredPokemon.length}
            </span>{" "}
            de{" "}
            <span className="font-semibold text-slate-200">
              {initialPokemon.length}
            </span>{" "}
            Pokémon
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filteredPokemon.map((pokemon) => (
          <Link
            key={pokemon.id}
            href={`/pokemon/${pokemon.id}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-sky-500/70 hover:bg-slate-900/95 hover:shadow-lg"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>#{pokemon.id.toString().padStart(3, "0")}</span>
              <span className="rounded-full bg-slate-800/80 px-2 py-0.5 text-[9px] uppercase tracking-wide text-slate-300">
                Ver detalles
              </span>
            </div>

            <div className="relative mt-2 flex flex-1 items-center justify-center">
              <div className="pointer-events-none absolute inset-4 rounded-full bg-sky-500/10 blur-2xl transition group-hover:bg-sky-400/20" />
              <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                <Image
                  src={pokemon.image}
                  alt={pokemon.name}
                  fill
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 112px, 96px"
                  priority={pokemon.id <= 12}
                  className="object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.7)] transition group-hover:scale-105"
                />
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-1">
              <p className="truncate text-sm font-semibold text-slate-50">
                {pokemon.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

