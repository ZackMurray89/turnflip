import { GAME_CATALOG, GAMES } from "./catalog";
import type {
  GameCategory,
  GameDefinition,
  GameFilters,
  GameId,
  GameMode,
  GameStatus,
} from "./types";

export function getGames(): readonly GameDefinition[] {
  return GAMES;
}

export function isGameId(value: string): value is GameId {
  return Object.hasOwn(GAME_CATALOG, value);
}

export function getGameById(id: string): GameDefinition | undefined {
  if (!isGameId(id)) {
    return undefined;
  }

  return GAME_CATALOG[id];
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function getSearchableText(game: GameDefinition): string {
  return normalizeSearchText(
    [
      game.id,
      game.name,
      game.shortDescription,
      game.description,
      game.category,
      ...game.modes,
      ...game.tags,
    ].join(" "),
  );
}

export function filterGames(filters: GameFilters = {}): readonly GameDefinition[] {
  const normalizedQuery = normalizeSearchText(filters.query ?? "");

  const searchTerms = normalizedQuery.length > 0 ? normalizedQuery.split(" ") : [];

  return GAMES.filter((game) => {
    if (filters.category !== undefined && game.category !== filters.category) {
      return false;
    }

    if (filters.mode !== undefined && !game.modes.includes(filters.mode)) {
      return false;
    }

    if (filters.status !== undefined && game.status !== filters.status) {
      return false;
    }

    if (filters.featured !== undefined && game.featured !== filters.featured) {
      return false;
    }

    if (searchTerms.length > 0) {
      const searchableText = getSearchableText(game);

      if (!searchTerms.every((term) => searchableText.includes(term))) {
        return false;
      }
    }

    return true;
  });
}

export function getFeaturedGames(): readonly GameDefinition[] {
  return filterGames({ featured: true });
}

export function getGamesByCategory(category: GameCategory): readonly GameDefinition[] {
  return filterGames({ category });
}

export function getGamesByMode(mode: GameMode): readonly GameDefinition[] {
  return filterGames({ mode });
}

export function getGamesByStatus(status: GameStatus): readonly GameDefinition[] {
  return filterGames({ status });
}

export function searchGames(query: string): readonly GameDefinition[] {
  return filterGames({ query });
}
