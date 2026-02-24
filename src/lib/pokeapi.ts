const POKE_API_BASE = "https://pokeapi.co/api/v2";

const FIRST_GENERATION_LIMIT = 151;

export type PokemonListItem = {
  id: number;
  name: string;
  image: string;
};

export type PokemonStat = {
  name: string;
  baseStat: number;
};

export type PokemonAbility = {
  name: string;
  isHidden: boolean;
};

export type PokemonType = {
  name: string;
};

export type PokemonDetail = {
  id: number;
  name: string;
  height: number;
  weight: number;
  image: string;
  stats: PokemonStat[];
  types: PokemonType[];
  abilities: PokemonAbility[];
};

export function getPokemonImageUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function capitalize(name: string): string {
  if (!name) return name;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function createFallbackPokemonList(): PokemonListItem[] {
  return Array.from({ length: FIRST_GENERATION_LIMIT }, (_, index) => {
    const id = index + 1;

    return {
      id,
      name: `Pokémon ${id}`,
      image: getPokemonImageUrl(id),
    };
  });
}

type PokemonListApiResponse = {
  results: {
    name: string;
    url: string;
  }[];
};

export async function getPokemonList(): Promise<PokemonListItem[]> {
  try {
    const res = await fetch(
      `${POKE_API_BASE}/pokemon?limit=${FIRST_GENERATION_LIMIT}&offset=0`,
      {
        // Datos prácticamente estáticos: cachear y revalidar de forma poco frecuente.
        next: { revalidate: 60 * 60 * 24 },
      },
    );

    if (!res.ok) {
      throw new Error("Failed to fetch Pokémon list");
    }

    const data = (await res.json()) as PokemonListApiResponse;

    return data.results.map((item) => {
      const segments = item.url.split("/").filter(Boolean);
      const id = Number(segments[segments.length - 1]);

      return {
        id,
        name: capitalize(item.name),
        image: getPokemonImageUrl(id),
      };
    });
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      // En desarrollo, cualquier fallo de red/TLS con la PokeAPI usa un fallback
      // estático para no romper la UI.
      // eslint-disable-next-line no-console
      console.error(
        "[PokeAPI] Error al obtener la lista de Pokémon; usando datos de fallback.",
        error,
      );
      return createFallbackPokemonList();
    }

    throw error;
  }
}

type PokemonDetailApiResponse = {
  id: number;
  name: string;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  types: {
    type: { name: string };
  }[];
  abilities: {
    is_hidden: boolean;
    ability: { name: string };
  }[];
};

export async function getPokemonById(
  idOrName: string,
): Promise<PokemonDetail> {
  const trimmed = idOrName.trim().toLowerCase();

  try {
    const res = await fetch(`${POKE_API_BASE}/pokemon/${trimmed}`, {
      next: { revalidate: 60 * 60 * 24 },
    });

    if (!res.ok) {
      if (res.status === 404) {
        // Permitimos a la ruta decidir si quiere hacer notFound()
        throw new Error("POKEMON_NOT_FOUND");
      }
      throw new Error("Failed to fetch Pokémon detail");
    }

    const data = (await res.json()) as PokemonDetailApiResponse;

    return {
      id: data.id,
      name: capitalize(data.name),
      height: data.height,
      weight: data.weight,
      image: getPokemonImageUrl(data.id),
      stats: data.stats.map((stat) => ({
        name: stat.stat.name,
        baseStat: stat.base_stat,
      })),
      types: data.types.map((type) => ({
        name: type.type.name,
      })),
      abilities: data.abilities.map((ability) => ({
        name: ability.ability.name,
        isHidden: ability.is_hidden,
      })),
    };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      // Fallback de desarrollo: devolvemos un Pokémon "sintético" para poder ver la UI
      // incluso cuando el entorno bloquea TLS hacia la PokeAPI.
      // eslint-disable-next-line no-console
      console.error(
        "[PokeAPI] Error al obtener el detalle del Pokémon; usando datos de fallback.",
        error,
      );

      const numericId = Number.parseInt(trimmed, 10) || 0;
      const safeId =
        numericId > 0 && numericId <= FIRST_GENERATION_LIMIT ? numericId : 1;

      return {
        id: safeId,
        name: `Pokémon ${safeId}`,
        height: 0,
        weight: 0,
        image: getPokemonImageUrl(safeId),
        stats: [
          { name: "hp", baseStat: 50 },
          { name: "attack", baseStat: 55 },
          { name: "defense", baseStat: 45 },
          { name: "special-attack", baseStat: 50 },
          { name: "special-defense", baseStat: 50 },
          { name: "speed", baseStat: 50 },
        ],
        types: [{ name: "unknown" }],
        abilities: [{ name: "unknown", isHidden: false }],
      };
    }

    throw error;
  }
}

