import type { MetadataRoute } from "next";

import { getGames } from "@turnflip/game-registry";
import { getSiteUrl } from "@/config/site";
import { getGameDetailsHref } from "@/lib/game-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  if (!siteUrl) return [];

  const paths = ["/", "/games", ...getGames().map((game) => getGameDetailsHref(game.id))];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
