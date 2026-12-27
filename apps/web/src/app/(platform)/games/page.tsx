import type { Metadata } from "next";

import type { GameSearchParams } from "@/lib/game-filters";

import { filterGames, getGames } from "@turnflip/game-registry";
import { SITE_CONFIG } from "@/config/site";

import { Gamepad2 } from "lucide-react";

import { GameCatalog } from "@/components/games/game-catalog";
import { GameCatalorFilters } from "@/components/games/game-catalog-filters";
import { PageHeading } from "@/components/shared/page-heading";
import { createGameCatalogHref, hasActiveGameFilters, parseGameFilters } from "@/lib/game-filters";

const title = "All Games";
const description =
  "Explore the complete TurnFlip catalog. Featuring classic card games, board games, and upcoming solo and multiplayer experiences.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    title: `${title} | ${SITE_CONFIG.name}`,
    description,
    url: "/games",
  },
  twitter: {
    card: "summary",
    title: `${title} | ${SITE_CONFIG.name}`,
    description,
  },
};

type GamesPageProps = Readonly<{
  searchParams: Promise<GameSearchParams>;
}>;

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const params = await searchParams;
  const filters = parseGameFilters(params);

  const games = filterGames(filters);
  const totalCount = getGames().length;
  const isFiltered = hasActiveGameFilters(filters);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeading
        title="All Games"
        description="Explore the TurnFlip game catalog in its' entirety. You'll find everything fom timeless classics to exciting new challenges. Single and multiplayer ganmes are available. TurnFlip is always free-to-play."
        eyebrow={
          <>
            <Gamepad2 aria-hidden="true" className="size-4" />
            Game Library
          </>
        }
      />

      <GameCatalorFilters key={createGameCatalogHref(filters)} filters={filters} />

      <GameCatalog games={games} totalCount={totalCount} isFiltered={isFiltered} />
    </div>
  );
}
