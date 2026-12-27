import { Gamepad2 } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EmptyGameStateProps = Readonly<{
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}>;

export function EmptyGameState({
  title = "No games found",
  description = "There are no games to display right now.",
  action,
  className,
}: EmptyGameStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-64 flex-col items-center justify-center gap-4 rounded-xl border border-dashed bg-card/50 px-6 py-12 text-center",
        className,
      )}
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Gamepad2 aria-hidden="true" className="size-7 text-muted-foreground" />
      </div>

      <div className="max-w-sm space-y-2">
        <p className="text-lg font-semibold tracking-tight">{title}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>

      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
