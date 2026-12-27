import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageHeadingProps = Readonly<{
  title: string;
  description?: string;
  eyebrow?: ReactNode;
  action?: ReactNode;
  className?: string;
}>;

export function PageHeading({ title, description, eyebrow, action, className }: PageHeadingProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-4", className)}>
      <div className="min-w-0 space-y-3">
        {eyebrow && (
          <div className="flex items-center gap-2 text-sm font-medium text-primary">{eyebrow}</div>
        )}
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
