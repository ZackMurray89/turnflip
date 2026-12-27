import { getFeaturedGames } from "@turnflip/game-registry";

import { GameGrid } from "../games/game-grid";
import { SectionHeading } from "../shared/section-heading";

export function HomeFeaturedGames() {
  const games = getFeaturedGames();

  if (games.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="featured-games-heading" className="space-y-5">
      <SectionHeading
        id="featured-games-heading"
        title="Featured Games"
        description="Discover some of our most anticipated titles."
      />
      <GameGrid games={games} />
    </section>
  );
}
