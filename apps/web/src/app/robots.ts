import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  const allowIndexing =
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_SEARCH_INDEXING === "true" &&
    siteUrl?.protocol === "https:";

  if (!allowIndexing || !siteUrl) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
