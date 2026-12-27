import type { GameDefinition } from "@turnflip/game-registry";
import type { ReactNode } from "react";

import { GameCard } from "./game-card";
import { EmptyGameState } from "./game-empty-state";

import { cn } from "@/lib/utils";

type GameGridProps = Readonly<{
  games: readonly GameDefinition[];
  emptyState?: ReactNode;
  className?: string;
}>;

export function GameGrid({ games, emptyState, className }: GameGridProps) {
  if (games.length === 0) {
    return <div className={className}>{emptyState ?? <EmptyGameState />}</div>;
  }

  return (
    <ul
      role="list"
      className={cn("grid grid-cols-[repeat(auto-fill,minmax(100%,16rem),1fr)] gap-4", className)}
    >
      {games.map((game) => (
        <li key={game.id} className="min-w-0">
          <GameCard game={game} />
        </li>
      ))}
    </ul>
  );
}
