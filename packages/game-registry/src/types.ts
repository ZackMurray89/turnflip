export const GAME_IDS = ["solitaire", "chess", "checkers", "blackjack", "texas-holdem"] as const;

export type GameId = (typeof GAME_IDS)[number];

export const GAME_CATEGORIES = ["card", "board", "puzzle", "arcade"] as const;

export type GameCategory = (typeof GAME_CATEGORIES)[number];

export const GAME_MODES = ["single-player", "multiplayer"] as const;

export type GameMode = (typeof GAME_MODES)[number];

export const GAME_STATUSES = ["planned", "in-development", "available", "unavailable"] as const;

export type GameStatus = (typeof GAME_STATUSES)[number];

export type GameDefinition = Readonly<{
  id: GameId;
  name: string;
  shortDescription: string;
  description: string;
  category: GameCategory;
  modes: readonly GameMode[];
  status: GameStatus;
  featured: boolean;
  tags: readonly string[];
}>;

export type GameCatalog = Readonly<{
  [Id in GameId]: GameDefinition & {
    readonly id: Id;
  };
}>;

export type GameFilters = Readonly<{
  query?: string;
  category?: GameCategory;
  mode?: GameMode;
  status?: GameStatus;
  featured?: boolean;
}>;
