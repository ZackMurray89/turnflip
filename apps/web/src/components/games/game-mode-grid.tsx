import { GAME_MODES, getGamesByMode } from "@turnflip/game-registry";

import { GAME_MODE_PRESENTATION } from "@/config/game-discovery";
import { GAME_MODE_LABELS } from "@/config/game-presentation";
import { createGameCatalogHref } from "@/lib/game-filters";

import { GameDiscoveryCard } from "./game-discovery-card";

import { cn } from "@/lib/utils";

type GameModeGridProps = Readonly<{
  className?: string;
}>;

export function GameModeGrid({ className }: GameModeGridProps) {
  const modes = GAME_MODES.map((mode) => ({
    mode,
    gameCount: getGamesByMode(mode).length,
  }));

  return (
    <ul
      role="list"
      aria-label="Game Modes"
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", className)}
    >
      {modes.map(({ mode, gameCount }) => {
        const presentation = GAME_MODE_PRESENTATION[mode];

        return (
          <li key={mode} className="min-w-0">
            <GameDiscoveryCard
              title={GAME_MODE_LABELS[mode]}
              description={presentation.description}
              icon={presentation.icon}
              iconClassName={presentation.iconClassName}
              gameCount={gameCount}
              href={createGameCatalogHref({ mode })}
            />
          </li>
        );
      })}
    </ul>
  );
}
