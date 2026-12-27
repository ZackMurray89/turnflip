import { GAME_CATEGORIES, getGamesByCategory } from "@turnflip/game-registry";

import { GAME_CATEGORY_PRESENTATION } from "@/config/game-discovery";
import { GAME_CATEGORY_LABELS } from "@/config/game-presentation";
import { createGameCatalogHref } from "@/lib/game-filters";

import { GameDiscoveryCard } from "./game-discovery-card";

import { cn } from "@/lib/utils";

type GameCategoryGridProps = Readonly<{
  className?: string;
  showEmptyCategories?: boolean;
}>;

export function GameCategoryGrid({
  className,
  showEmptyCategories = false,
}: GameCategoryGridProps) {
  const categories = GAME_CATEGORIES.map((category) => ({
    category,
    gameCount: getGamesByCategory(category).length,
  })).filter(({ gameCount }) => showEmptyCategories || gameCount > 0);

  if (categories.length === 0) {
    return null;
  }

  return (
    <ul
      role="list"
      aria-label="Game Categories"
      className={cn(
        "grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-4",
        className,
      )}
    >
      {categories.map(({ category, gameCount }) => {
        const presentation = GAME_CATEGORY_PRESENTATION[category];

        return (
          <li key={category} className="min-w-0">
            <GameDiscoveryCard
              title={GAME_CATEGORY_LABELS[category]}
              description={presentation.description}
              icon={presentation.icon}
              iconClassName={presentation.iconClassName}
              gameCount={gameCount}
              href={createGameCatalogHref({ category })}
            />
          </li>
        );
      })}
    </ul>
  );
}
