import Link from "next/link";

import { getGames } from "@turnflip/game-registry";

import { GameGrid } from "../games/game-grid";
import { SectionHeading } from "../shared/section-heading";

import { ArrowRight } from "lucide-react";

const HOME_CATALOG_LIMIT = 8;

export function HomeGameCatalog() {
  const games = getGames().slice(0, HOME_CATALOG_LIMIT);

  return (
    <section aria-labelledby="game-catalog-heading" className="space-y-5">
      <SectionHeading
        id="game-catalog-heading"
        title="Explore Games"
        description="Discover more of the TurnFlip game catalog."
        action={
          <Link
            href="/games"
            className="inline-flex min-h-11 items-center gap-2 round-md px-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            View All Games
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />
      <GameGrid games={games} />
    </section>
  );
}
