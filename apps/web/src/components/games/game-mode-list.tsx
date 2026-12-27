import type { GameMode } from "@turnflip/game-registry";
import { UserRound, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { GAME_MODE_LABELS } from "@/config/game-presentation";
import { cn } from "@/lib/utils";

type GameModeListProps = Readonly<{
  modes: readonly GameMode[];
  className?: string;
}>;

const GAME_MODE_ICONS = {
  "single-player": UserRound,
  multiplayer: UsersRound,
} satisfies Readonly<Record<GameMode, LucideIcon>>;

export function GameModeList({ modes, className }: GameModeListProps) {
  return (
    <ul
      aria-label="Game Modes"
      className={cn("flex flex-wrap items-center gap-x-3 gap-y-1", className)}
    >
      {modes.map((mode) => {
        const Icon = GAME_MODE_ICONS[mode];
        return (
          <li key={mode} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Icon aria-hidden="true" className="size-3.5 shrink-0" />
            {GAME_MODE_LABELS[mode]}
          </li>
        );
      })}
    </ul>
  );
}
