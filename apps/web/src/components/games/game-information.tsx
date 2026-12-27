import type { GameDefinition } from "@turnflip/game-registry";

import { SectionHeading } from "../shared/section-heading";
import {
  GAME_CATEGORY_SINGULAR_LABELS,
  GAME_MODE_LABELS,
  GAME_STATUS_LABELS,
} from "@/config/game-presentation";

type GameInformationProps = Readonly<{
  game: GameDefinition;
}>;

export function GameInformation({ game }: GameInformationProps) {
  const information = [
    {
      label: "Category",
      value: GAME_CATEGORY_SINGULAR_LABELS[game.category],
    },
    {
      label: "Game Modes",
      value: game.modes.map((mode) => GAME_MODE_LABELS[mode]).join(", "),
    },
    {
      label: "Availability",
      value: GAME_STATUS_LABELS[game.status],
    },
    {
      label: "Price",
      value: "Free To Play",
    },
  ];

  return (
    <div className="space-y-8">
      <section aria-labelledby="about-game-heading" className="space y-4">
        <SectionHeading id="about-game-heading" title="About The Game" />
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
          {game.description}
        </p>
      </section>
      <section aria-labelledby="game-information-heading" className="space-y-4">
        <SectionHeading
          id="game-information-heading"
          title="Game Information"
          description="Game modes describe intended capabilities. Check availability for current release status."
        />
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {information.map(({ label, value }) => (
            <div key={label} className="space-y-1.5 rounded-lg border bg-card p-4">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      {game.tags.length > 0 && (
        <section aria-labelledby="game-tags-heading" className="space-y-4">
          <SectionHeading id="game-tags-heading" title="Tags" />
          <ul role="list" className="flex flex-wrap gap-2">
            {game.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border bg-muted px-3 py-1 text-sm text-shadow-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
