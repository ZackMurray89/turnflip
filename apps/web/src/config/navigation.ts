import type { LucideIcon } from "lucide-react";

import {
  GAME_CATEGORIES,
  GAME_MODES,
  getGamesByCategory,
  getGamesByMode,
} from "@turnflip/game-registry";
import { GAME_CATEGORY_PRESENTATION, GAME_MODE_PRESENTATION } from "./game-discovery";
import { GAME_CATEGORY_LABELS, GAME_MODE_LABELS } from "./game-presentation";
import { createGameCatalogHref } from "@/lib/game-filters";

import { Gamepad2, House } from "lucide-react";

export type NavigationItem = Readonly<{
  label: string;
  href: `/${string}`;
  icon: LucideIcon;
  exact?: boolean;
}>;

export type NavigationGroup = Readonly<{
  label: string;
  items: readonly NavigationItem[];
}>;

export const platformNavigation = [
  {
    label: "Discover",
    items: [
      {
        label: "Home",
        href: "/",
        icon: House,
        exact: true,
      },
      {
        label: "All Games",
        href: "/games",
        icon: Gamepad2,
      },
    ],
  },
  {
    label: "Categories",
    items: GAME_CATEGORIES.filter((category) => getGamesByCategory(category).length > 0).map(
      (category) => ({
        label: GAME_CATEGORY_LABELS[category],
        href: createGameCatalogHref({ category }),
        icon: GAME_CATEGORY_PRESENTATION[category].icon,
        exact: true,
      }),
    ),
  },
  {
    label: "Play Style",
    items: GAME_MODES.filter((mode) => getGamesByMode(mode).length > 0).map((mode) => ({
      label: GAME_MODE_LABELS[mode],
      href: createGameCatalogHref({ mode }),
      icon: GAME_MODE_PRESENTATION[mode].icon,
      exact: true,
    })),
  },
] as const satisfies readonly NavigationGroup[];
