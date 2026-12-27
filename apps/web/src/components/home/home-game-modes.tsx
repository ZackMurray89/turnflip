import { GameModeGrid } from "../games/game-mode-grid";
import { SectionHeading } from "../shared/section-heading";

export function HomeGameModes() {
  return (
    <section aria-labelledby="game-modes-heading" className="space-y-5">
      <SectionHeading
        id="game-modes-heading"
        title="Find Your Play Style"
        description="Discover games designed for solo challenges and shared experiences."
      />
      <GameModeGrid />
    </section>
  );
}
