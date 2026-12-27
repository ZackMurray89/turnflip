import { getGamesByCategory } from "@turnflip/game-registry";
import type { GameDefinition } from "@turnflip/game-registry";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/shared/section-heading";
import { createGameCatalogHref } from "@/lib/game-filters";

import { GameGrid } from "./game-grid";

const RELATED_GAMES_LIMIT = 4;

type RelatedGamesProps = Readonly<{
  game: GameDefinition;
}>;

export function RelatedGames({ game }: RelatedGamesProps) {
  const relatedGames = getGamesByCategory(game.category)
    .filter((relatedGame) => relatedGame.id !== game.id)
    .slice(0, RELATED_GAMES_LIMIT);

  if (relatedGames.length === 0) return null;

  return (
    <section aria-labelledby="related-games-heading" className="space-y-5">
      <SectionHeading
        id="related-games-heading"
        title="Related Game"
        description="Discover other games in the same category."
        action={
          <Link
            href={createGameCatalogHref({ category: game.category })}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            View Category
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />
      <GameGrid games={relatedGames} />
    </section>
  );
}
