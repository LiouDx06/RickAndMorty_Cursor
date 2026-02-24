"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { CharacterListItem } from "@/lib/rick-and-morty";

type CharacterSearchProps = {
  initialCharacters: CharacterListItem[];
};

export function CharacterSearch({ initialCharacters }: CharacterSearchProps) {
  const [query, setQuery] = useState("");

  const filteredCharacters = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return initialCharacters;

    return initialCharacters.filter((character) => {
      const idMatches = character.id.toString().includes(normalized);
      const nameMatches = character.name.toLowerCase().includes(normalized);
      const speciesMatches = character.species.toLowerCase().includes(normalized);
      return idMatches || nameMatches || speciesMatches;
    });
  }, [initialCharacters, query]);

  return (
    <section className="space-y-6">
      <div className="relative max-w-xl">
        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
          <span className="text-sm text-slate-400">🔍</span>
        </div>
        <input
          type="search"
          autoComplete="off"
          placeholder="Busca por nombre, especie o ID (ej. Rick, Morty, 1)..."
          className="h-12 w-full rounded-full border border-emerald-500/50 bg-slate-950/80 pl-10 pr-4 text-sm text-slate-100 outline-none ring-0 transition focus:border-emerald-400/80 focus:bg-slate-950 focus:ring-2 focus:ring-emerald-500/40 placeholder:text-slate-500"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
          <span>
            Mostrando{" "}
            <span className="font-semibold text-emerald-300">
              {filteredCharacters.length}
            </span>{" "}
            de{" "}
            <span className="font-semibold text-slate-200">
              {initialCharacters.length}
            </span>{" "}
            personajes
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filteredCharacters.map((character) => (
          <Link
            key={character.id}
            href={`/characters/${character.id}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/70 hover:bg-slate-950 hover:shadow-[0_18px_35px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>ID #{character.id}</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] uppercase tracking-wide text-emerald-300">
                Ver detalles
              </span>
            </div>

            <div className="relative mt-2 flex flex-1 items-center justify-center">
              <div className="pointer-events-none absolute inset-4 rounded-full bg-emerald-500/10 blur-2xl transition group-hover:bg-emerald-400/25" />
              <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 112px, 96px"
                  priority={character.id <= 12}
                  className="rounded-xl object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-1">
              <p className="truncate text-sm font-semibold text-slate-50">
                {character.name}
              </p>
              <p className="text-[11px] text-slate-400">
                <span className="capitalize">{character.species}</span>
                {character.status && (
                  <>
                    {" "}
                    ·{" "}
                    <span
                      className={
                        character.status.toLowerCase() === "alive"
                          ? "text-emerald-300"
                          : character.status.toLowerCase() === "dead"
                            ? "text-rose-300"
                            : "text-slate-400"
                      }
                    >
                      {character.status}
                    </span>
                  </>
                )}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

