import { GAME_IDS } from "./types";
import type { GameCatalog, GameDefinition } from "./types";

export const GAME_CATALOG = {
  solitaire: {
    id: "solitaire",
    name: "Klondike Solitaire",
    shortDescription: "A timeless card game of patience, strategy, and careful planning.",
    description:
      "Build four foundations from ace to king while organizing cards across the tableau. Challenge yourself with Draw One and Draw Three modes, improve your strategy, and work toward completing the deck.",
    category: "card",
    modes: ["single-player"],
    status: "in-development",
    featured: true,
    tags: ["classic", "strategy", "patience", "klondike"],
  },
  chess: {
    id: "chess",
    name: "Chess",
    shortDescription: "Outthink your opponent in the world's classic game of strategy.",
    description:
      "Command sixteen pieces across a sixty-four-square board, develop your position, and outmaneuver your opponent. Protect your king while working toward checkmate in one of history's most enduring strategy games.",
    category: "board",
    modes: ["single-player", "multiplayer"],
    status: "planned",
    featured: true,
    tags: ["classic", "strategy", "competitive", "tactics"],
  },
  checkers: {
    id: "checkers",
    name: "Checkers",
    shortDescription: "Capture opposing pieces and master the board in this classic strategy game.",
    description:
      "Move your pieces diagonally, capture opposing pieces, and promote your checkers to kings. Plan your moves carefully and control the board to defeat your opponent.",
    category: "board",
    modes: ["single-player", "multiplayer"],
    status: "planned",
    featured: true,
    tags: ["classic", "strategy", "competitive", "draughts"],
  },
  blackjack: {
    id: "blackjack",
    name: "Blackjack",
    shortDescription:
      "Test your decision-making as you try to beat the dealer without going over twenty-one.",
    description:
      "Make strategic decisions as you build a hand closer to twenty-one than the dealer without exceeding it. Practice your decision-making in a free-to-play card game without real-money wagering.",
    category: "card",
    modes: ["single-player", "multiplayer"],
    status: "planned",
    featured: false,
    tags: ["classic", "strategy", "probability", "twenty-one"],
  },
  "texas-holdem": {
    id: "texas-holdem",
    name: "Texas Hold'em",
    shortDescription: "Master poker strategy, read your opponents, and build the strongest hand.",
    description:
      "Combine your private cards with community cards to build the strongest five-card poker hand. Challenge other players through strategy, probability, and calculated decisions without real-money wagering.",
    category: "card",
    modes: ["multiplayer"],
    status: "planned",
    featured: false,
    tags: ["poker", "strategy", "competitive", "probability"],
  },
} as const satisfies GameCatalog;

export const GAMES: readonly GameDefinition[] = Object.freeze(
  GAME_IDS.map((id) => GAME_CATALOG[id]),
);
