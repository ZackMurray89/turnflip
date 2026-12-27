import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { getGameById, getGames } from "@turnflip/game-registry";
import { SITE_CONFIG } from "@/config/site";
import { getGameDetailsHref } from "@/lib/game-routes";

import { GameDetailHero } from "@/components/games/game-detail-hero";
import { GameInformation } from "@/components/games/game-information";
import { RelatedGames } from "@/components/games/related-games";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

type GamePageProps = Readonly<{
  params: Promise<{
    gameId: string;
  }>;
}>;

export function generateStaticParams() {
  return getGames().map((game) => ({
    gameId: game.id,
  }));
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { gameId } = await params;
  const game = getGameById(gameId);

  if (!game) {
    return {
      title: "Game Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const href = getGameDetailsHref(game.id);
  const title = `${game.name} | ${SITE_CONFIG.name}`;

  return {
    title: game.name,
    description: game.description,
    alternates: {
      canonical: href,
    },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      title,
      description: game.description,
      url: href,
    },
    twitter: {
      card: "summary",
      title,
      description: game.description,
    },
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { gameId } = await params;
  const game = getGameById(gameId);

  if (!game) return notFound();

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:space-y-10 sm:px-6 sm:py-8">
      <Breadcrumbs
        items={[
          {
            label: "Home",
            href: "/",
          },
          {
            label: "All Games",
            href: "/games",
          },
          {
            label: game.name,
          },
        ]}
      />
      <GameDetailHero game={game} />
      <GameInformation game={game} />
      <RelatedGames game={game} />
    </div>
  );
}
