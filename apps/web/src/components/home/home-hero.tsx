import { ArrowRight, Gamepad2, Infinity as InfinityIcon, UsersRound } from "lucide-react";

import { HomeHeroArtwork } from "./home-hero-artwork";

const HERO_FEATURES = [
  {
    label: "Unlimited Play",
    icon: InfinityIcon,
  },
  {
    label: "Classic Favorites",
    icon: Gamepad2,
  },
  {
    label: "Solo & Social Games",
    icon: UsersRound,
  },
] as const;

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate overflow-hidden rounded-2xl border bg-card"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-primary/10 via-transparent to-transparent"
      />
      <div className="grid items-center gap-8 p-6 sm:p-8 xl:grid-cols-[1.2fr_1fr] xl:p-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rouned-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
            <Gamepad2 aria-hidden="true" className="size-3.5" />
            Always Free To Play
          </div>

          <div className="space-y-4">
            <h1
              id="home-hero-heading"
              className="max-w-xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl xl:text-6xl"
            >
              Your Next Move <span className="text-primary">Starts Here.</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Rediscover the classics. Find new challenges. Dicover a world of games built for solo
              play and shared experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#discover-games"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Explore Games
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>

          <ul role="list" className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {HERO_FEATURES.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden xl:block">
          <HomeHeroArtwork />
        </div>
      </div>
    </section>
  );
}
