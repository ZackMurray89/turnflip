import type { GameDefinition } from "@turnflip/game-registry";

import Link from "next/link";

import { GAME_CATEGORY_SINGULAR_LABELS } from "@/config/game-presentation";
import { getGameDetailsHref } from "@/lib/game-routes";

import { GameModeList } from "./game-mode-list";
import { GameStatusBadge } from "./game-status-badge";
import { GameThumbnail } from "./game-thumbnail";

import { cn } from "@/lib/utils";

import { ArrowRight } from "lucide-react";

type GameCardTypes = Readonly<{
  game: GameDefinition;
  className?: string;
}>;

export function GameCard({ game, className }: GameCardTypes) {
  return (
    <article className="h-full">
      <Link
        href={getGameDetailsHref(game.id)}
        aria-label={`View ${game.name} Details`}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground transition-colors hover:bg-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          className,
        )}
      >
        <GameThumbnail gameId={game.id} />
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="space-y-1 5">
            <p className="text-xs font-medium text-muted-foreground">
              {GAME_CATEGORY_SINGULAR_LABELS[game.category]}
            </p>
            <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
              {game.name}
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {game.shortDescription}
            </p>
          </div>
          <GameModeList modes={game.modes} />
          <div className="mt-auto flex items-center justify-between gap-2 border-t pt-3">
            <GameStatusBadge status={game.status} />
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
