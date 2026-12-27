import type { GameStatus } from "@turnflip/game-registry";

import { GAME_STATUS_LABELS } from "@/config/game-presentation";
import { cn } from "@/lib/utils";

type GameStatusBadgeProps = Readonly<{
  status: GameStatus;
  className?: string;
}>;

const STATUS_STYLES = {
  planned: {
    container: "text-muted-foreground",
    indicator: "bg-muted-foreground",
  },
  "in-development": {
    container: "text-amber-700 dark:text-ambe-400",
    indicator: "bg-amber-500",
  },
  available: {
    container: "text-primary",
    indicator: "bg-primary",
  },
  unavailable: {
    container: "text-destructive",
    indicator: "bg-destructive",
  },
} as const satisfies Readonly<
  Record<
    GameStatus,
    {
      container: string;
      indicator: string;
    }
  >
>;

export function GameStatusBadge({ status, className }: GameStatusBadgeProps) {
  const styles = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium",
        styles.container,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", styles.indicator)} />
      {GAME_STATUS_LABELS[status]}
    </span>
  );
}
