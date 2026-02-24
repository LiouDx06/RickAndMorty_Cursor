const RICK_AND_MORTY_API_BASE = "https://rickandmortyapi.com/api";

const DEFAULT_CHARACTER_PAGES = 3;

export type CharacterListItem = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
};

export type CharacterDetail = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
  gender: string;
  origin: string;
  location: string;
  episodeCount: number;
};

export function getCharacterImageUrl(id: number): string {
  return `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`;
}

function createFallbackCharacterList(): CharacterListItem[] {
  const total = DEFAULT_CHARACTER_PAGES * 20;

  return Array.from({ length: total }, (_, index) => {
    const id = index + 1;
    return {
      id,
      name: `Personaje ${id}`,
      image: getCharacterImageUrl(id),
      status: "unknown",
      species: "unknown",
    };
  });
}

type CharacterApi = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
  episode: string[];
};

type CharacterListApiResponse = {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: CharacterApi[];
};

export async function getCharacterList(): Promise<CharacterListItem[]> {
  try {
    const pages = Array.from({ length: DEFAULT_CHARACTER_PAGES }, (_, index) => index + 1);

    const responses = await Promise.all(
      pages.map((page) =>
        fetch(`${RICK_AND_MORTY_API_BASE}/character?page=${page}`, {
          next: { revalidate: 60 * 60 * 24 },
        }),
      ),
    );

    const invalid = responses.find((res) => !res.ok);
    if (invalid) {
      throw new Error("Failed to fetch Rick and Morty characters list");
    }

    const payloads = (await Promise.all(
      responses.map((res) => res.json()),
    )) as CharacterListApiResponse[];

    const characters = payloads.flatMap((payload) => payload.results);

    return characters.map((character) => ({
      id: character.id,
      name: character.name,
      image: character.image,
      status: character.status,
      species: character.species,
    }));
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.error(
        "[RickAndMortyAPI] Error al obtener la lista de personajes; usando datos de fallback.",
        error,
      );
      return createFallbackCharacterList();
    }

    throw error;
  }
}

export async function getCharacterById(
  idOrName: string,
): Promise<CharacterDetail> {
  const raw = idOrName ?? "";
  const trimmed = String(raw).trim().toLowerCase();

  if (!trimmed) {
    throw new Error("CHARACTER_NOT_FOUND");
  }

  try {
    const res = await fetch(`${RICK_AND_MORTY_API_BASE}/character/${trimmed}`, {
      next: { revalidate: 60 * 60 * 24 },
    });

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error("CHARACTER_NOT_FOUND");
      }
      throw new Error("Failed to fetch Rick and Morty character detail");
    }

    const data = (await res.json()) as CharacterApi;

    return {
      id: data.id,
      name: data.name,
      image: data.image,
      status: data.status,
      species: data.species,
      gender: data.gender,
      origin: data.origin?.name ?? "Unknown",
      location: data.location?.name ?? "Unknown",
      episodeCount: Array.isArray(data.episode) ? data.episode.length : 0,
    };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.error(
        "[RickAndMortyAPI] Error al obtener el detalle del personaje; usando datos de fallback.",
        error,
      );

      const numericId = Number.parseInt(trimmed, 10) || 0;
      const safeId = numericId > 0 ? numericId : 1;

      return {
        id: safeId,
        name: `Personaje ${safeId}`,
        image: getCharacterImageUrl(safeId),
        status: "unknown",
        species: "unknown",
        gender: "unknown",
        origin: "Unknown",
        location: "Unknown",
        episodeCount: 0,
      };
    }

    throw error;
  }
}

