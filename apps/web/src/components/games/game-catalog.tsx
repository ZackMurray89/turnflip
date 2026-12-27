import type { GameDefinition } from "@turnflip/game-registry";

import Link from "next/link";

import { EmptyGameState } from "./game-empty-state";
import { GameGrid } from "./game-grid";

type GameCatalogProps = Readonly<{
  games: readonly GameDefinition[];
  totalCount: number;
  isFiltered?: boolean;
}>;

export function GameCatalog({ games, totalCount, isFiltered = false }: GameCatalogProps) {
  const gameCount = games.length;

  const countLabel = isFiltered
    ? `${gameCount} of ${totalCount} Games`
    : `${gameCount} ${gameCount === 1 ? "Game" : "Games"}`;

  return (
    <section aria-labelledby="game-catalog-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="game-catalog-heading" className="text-xl font-semibold tracking-tight">
          Game Catalog
        </h2>
        <p className="text-sm text-muted-foreground tabular-nums">{countLabel}</p>
      </div>
      <GameGrid
        games={games}
        emptyState={
          isFiltered ? (
            <EmptyGameState
              title="No Matching Games"
              description="Try a different search or adjust your filters to find new games."
              action={
                <Link
                  href="/games"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-input px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  Clear Filters
                </Link>
              }
            />
          ) : (
            <EmptyGameState
              title="No Games Found"
              description="There are currently no games in the catalog."
            />
          )
        }
      />
    </section>
  );
}
