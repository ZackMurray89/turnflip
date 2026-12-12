import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandSize = "sm" | "md" | "lg";

type BrandProps = Readonly<{
  size?: BrandSize;
  className?: string;
}>;

const brandSizes = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
} as const satisfies Record<BrandSize, string>;

export function Brand({ size = "md", className }: BrandProps) {
  return (
    <Link
      href="/"
      aria-label="TurnFlip Home"
      className={cn(
        "inline-flex shrink-0 items-center rounded-sm font-bold tracking-tight",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        brandSizes[size],
        className,
      )}
    >
      <span className="text-foreground">
        Turn<span className="text-primary">Flip</span>
      </span>
    </Link>
  );
}
