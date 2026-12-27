import { GAME_CATEGORIES, GAME_MODES, GAME_STATUSES } from "@turnflip/game-registry";
import type { GameFilters } from "@turnflip/game-registry";

export type GameSearchParams = Readonly<Record<string, string | string[] | undefined>>;

export const MAX_GAME_SEARCH_LENGTH = 100;

function getFirstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parseEnumParam<T extends string>(
  value: string | undefined,
  allowedValues: readonly T[],
): T | undefined {
  return allowedValues.find((allowedValue) => allowedValue === value);
}

export function parseGameFilters(searchParams: GameSearchParams): GameFilters {
  const query = getFirstParam(searchParams.query)?.trim().slice(0, MAX_GAME_SEARCH_LENGTH);
  const category = parseEnumParam(getFirstParam(searchParams.category), GAME_CATEGORIES);
  const mode = parseEnumParam(getFirstParam(searchParams.mode), GAME_MODES);
  const status = parseEnumParam(getFirstParam(searchParams.status), GAME_STATUSES);

  return {
    ...(query ? { query } : {}),
    ...(category !== undefined ? { category } : {}),
    ...(mode !== undefined ? { mode } : {}),
    ...(status !== undefined ? { status } : {}),
  };
}

export function hasActiveGameFilters(filters: GameFilters): boolean {
  return (
    Boolean(filters.query?.trim()) ||
    filters.category !== undefined ||
    filters.mode !== undefined ||
    filters.status !== undefined ||
    filters.featured !== undefined
  );
}

export function createGameCatalogHref(filters: GameFilters = {}): `/games` | `/games?${string}` {
  const params = new URLSearchParams();

  const query = filters.query?.trim().slice(0, MAX_GAME_SEARCH_LENGTH);

  if (query) {
    params.set("query", query);
  }

  if (filters.category !== undefined) {
    params.set("category", filters.category);
  }

  if (filters.mode !== undefined) {
    params.set("mode", filters.mode);
  }

  if (filters.status !== undefined) {
    params.set("status", filters.status);
  }

  const search = params.toString();

  return search ? `/games?${search}` : "/games";
}
