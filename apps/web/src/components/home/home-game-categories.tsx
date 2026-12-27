import { GameCategoryGrid } from "../games/game-category-grid";
import { SectionHeading } from "../shared/section-heading";

export function HomeGameCategories() {
  return (
    <section aria-labelledby="game-categories-heading" className="space-y-5">
      <SectionHeading
        id="game-categories-heading"
        title="Browse By Category"
        description="Find the kinds of games you enjoy most."
      />
      <GameCategoryGrid />
    </section>
  );
}
