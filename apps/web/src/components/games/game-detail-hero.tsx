import type { GameDefinition } from "@turnflip/game-registry";

import { GAME_CATEGORY_SINGULAR_LABELS } from "@/config/game-presentation";

import { GameAvailability } from "./game-availability";
import { GameModeList } from "./game-mode-list";
import { GameStatusBadge } from "./game-status-badge";
import { GameThumbnail } from "./game-thumbnail";

type GameDetailHeroProps = Readonly<{
  game: GameDefinition;
}>;

export function GameDetailHero({ game }: GameDetailHeroProps) {
  return (
    <section
      aria-labelledby="game-title"
      className="overflow-hidden rounded-2xl border bg-card text-card-foreground"
    >
      <div className="grid lg:grid-cols-2 lg:items-center">
        <GameThumbnail gameId={game.id} className="lg:h-full lg:min-h-80" />
        <div className="flex flex-col gap-5 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted-foreground">
              {GAME_CATEGORY_SINGULAR_LABELS[game.category]}
            </p>
            <GameStatusBadge status={game.status} />
          </div>
          <div className="space-y-3">
            <h1 id="game-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
              {game.name}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              {game.shortDescription}
            </p>
          </div>
          <GameModeList modes={game.modes} />
          <GameAvailability status={game.status} />
        </div>
      </div>
    </section>
  );
}
