import type { LucideIcon } from "lucide-react";

import type { GameStatus } from "@turnflip/game-registry";

import { CalendarClock, CircleAlert, CircleCheck, Hammer } from "lucide-react";

import { cn } from "@/lib/utils";

type AvailabilityPresentation = Readonly<{
  title: string;
  description: string;
  icon: LucideIcon;
  className: string;
}>;

const AVAILABILITY_PRESENTATION = {
  planned: {
    title: "Coming Soon",
    description: "This game is part of the TurnFlip roadmap and planned for future release.",
    icon: CalendarClock,
    className: "text-muted-foreground",
  },
  "in-development": {
    title: "Currently In Development",
    description:
      "We're currently working hard on adding this game to the TurnFlip catalog and it will be playable soon.",
    icon: Hammer,
    className: "text-amber-700 dark:text-amber-400",
  },
  available: {
    title: "Available",
    description: "This game is currently available in the TurnFlip catalog.",
    icon: CircleCheck,
    className: "text-primary",
  },
  unavailable: {
    title: "Currently Unavailable",
    description: "This game is currently not available in the TurnFlip catalog.",
    icon: CircleAlert,
    className: "text-destructive",
  },
} as const satisfies Readonly<Record<GameStatus, AvailabilityPresentation>>;

type GameAvailabilityProps = Readonly<{
  status: GameStatus;
  className?: string;
}>;

export function GameAvailability({ status, className }: GameAvailabilityProps) {
  const presentation = AVAILABILITY_PRESENTATION[status];
  const Icon = presentation.icon;

  return (
    <div className={cn("flex items-start gap-3 rounded-lg border bg-muted/50 p-4", className)}>
      <Icon aria-hidden="true" className={cn("mt-0.5 size-5 shrink-0", presentation.className)} />
      <div className="space-y-1">
        <p className="font-semibold">{presentation.title}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{presentation.description}</p>
      </div>
    </div>
  );
}
