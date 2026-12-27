import type { LucideIcon } from "lucide-react";

import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface GameDiscoveryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  gameCount: number;
  href?: string;
  className?: string;
}

export function GameDiscoveryCard({
  title,
  description,
  icon: Icon,
  iconClassName,
  gameCount,
  href,
  className,
}: GameDiscoveryCardProps) {
  const countLabel =
    gameCount === 0
      ? "No Games Yet"
      : `${gameCount} registered ${gameCount === 1 ? "Game" : "Games"}`;

  const content = (
    <>
      <div className="flex items-start justify-baseline gap-3">
        <div
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-lg",
            iconClassName,
          )}
        >
          <Icon aria-hidden="true" className="size-6" />
        </div>

        {href && (
          <ArrowRight
            aria-hidden="true"
            className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
          />
        )}
      </div>

      <div className="flex-1 space-y-1 5">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>

      <p className="text-xs font-medium text-muted-foreground">{countLabel}</p>
    </>
  );

  const cardClassName = cn(
    "flex h-full flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground",
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "group transition-colors hover:border-primary/50 hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          cardClassName,
        )}
      >
        {content}
      </Link>
    );
  }

  return <article className={cardClassName}>{content}</article>;
}
