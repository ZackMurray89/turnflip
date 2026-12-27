export const SITE_CONFIG = {
  name: "TurnFlip",
  description:
    "Discover classic games, explore new challenges, and connect with friends. Always free to play.",
  tagline: "Your next move starts here.",
  locale: "en_US",
  language: "en",
  themeColors: {
    light: "#fafafa",
    dark: "#09090b",
  },
} as const;

export function getSiteUrl(): URL | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!value) return undefined;

  const url = new URL(value);

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`NEXT_PUBLIC_SITE_URL Must use "https" or "http" protocol.`);
  }

  return new URL(url.origin);
}
