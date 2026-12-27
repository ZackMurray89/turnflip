import { Gamepad2, Grid3x3, Puzzle, Spade, UserRound, UsersRound } from "lucide-react";

import type { GameCategory, GameMode } from "@turnflip/game-registry";
import type { LucideIcon } from "lucide-react";

type GameDiscoveryPresentation = Readonly<{
  icon: LucideIcon;
  description: string;
  iconClassName: string;
}>;

export const GAME_CATEGORY_PRESENTATION = {
  card: {
    icon: Spade,
    description: "Classic card games and strategic challenges.",
    iconClassName: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },
  board: {
    icon: Grid3x3,
    description: "Timeless board games that reward strategy.",
    iconClassName: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  },
  puzzle: {
    icon: Puzzle,
    description: "Challenge your mind and solve something new.",
    iconClassName: "bg-purple-500/10 text-purple-700 dark:text-purple-4000",
  },
  arcade: {
    icon: Gamepad2,
    description: "Fast-paced games and high-score challenges",
    iconClassName: "bg-orange-500 text-orange-700 dark:text-orange-400",
  },
} as const satisfies Readonly<Record<GameCategory, GameDiscoveryPresentation>>;

export const GAME_MODE_PRESENTATION = {
  "single-player": {
    icon: UserRound,
    description: "Challenge yourself and play at your own pace.",
    iconClassName: "",
  },
  multiplayer: {
    icon: UsersRound,
    description: "Connect with friends and challenge new players.",
    iconClassName: "",
  },
} as const satisfies Readonly<Record<GameMode, GameDiscoveryPresentation>>;
