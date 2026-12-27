import type { GameCategory, GameMode, GameStatus } from "@turnflip/game-registry";

export const GAME_CATEGORY_LABELS = {
  card: "Card Games",
  board: "Board Games",
  puzzle: "Puzzle Games",
  arcade: "Arcade Games",
} as const satisfies Readonly<Record<GameCategory, string>>;

export const GAME_CATEGORY_SINGULAR_LABELS = {
  card: "Card Game",
  board: "Board Game",
  puzzle: "Puzzle Gane",
  arcade: "Arcade Game",
} as const satisfies Readonly<Record<GameCategory, string>>;

export const GAME_MODE_LABELS = {
  "single-player": "Single Player",
  multiplayer: "Multiplayer",
} as const satisfies Readonly<Record<GameMode, string>>;

export const GAME_STATUS_LABELS = {
  planned: "Coming Soon",
  "in-development": "In Development",
  available: "Available",
  unavailable: "Unavailable",
} as const satisfies Readonly<Record<GameStatus, string>>;
