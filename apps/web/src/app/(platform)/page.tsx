import type { Metadata } from "next";

import { SITE_CONFIG } from "@/config/site";

import { HomeFeaturedGames } from "@/components/home/home-featured-games";
import { HomeGameCatalog } from "@/components/home/home-game-catalog";
import { HomeGameCategories } from "@/components/home/home-game-categories";
import { HomeGameModes } from "@/components/home/home-game-modes";
import { HomeHero } from "@/components/home/home-hero";

const title = `${SITE_CONFIG.name} | Social Platform For Classic Games`;
const description =
  "Discover TurnFlip, a free gaming platform in development featuring classic card games, board games, and upcoming solo and multiplayer experiences.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    title,
    description,
    url: "/",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-8">
      <HomeHero />

      <div id="discover-games" className="scroll-mt-24 space-y-10 sm:space-y-12">
        <HomeFeaturedGames />
        <HomeGameCategories />
        <HomeGameModes />
        <HomeGameCatalog />
      </div>
    </div>
  );
}
