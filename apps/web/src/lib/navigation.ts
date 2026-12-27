import { createGameCatalogHref, parseGameFilters } from "./game-filters";

function normalizeCatalogHref(searchParams: URLSearchParams): string {
  const params = Object.fromEntries(
    Array.from(new Set(searchParams.keys())).map((key) => [key, searchParams.getAll(key)]),
  );

  return createGameCatalogHref(parseGameFilters(params));
}

export function isNavigationItemActive(
  pathname: string,
  href: string,
  exact = false,
  search = "",
): boolean {
  const [targetPath = "/", targetSearch = ""] = href.split("?");

  if (pathname === "/games" && targetPath === "/games") {
    const currentHref = normalizeCatalogHref(new URLSearchParams(search));

    const targetHref = normalizeCatalogHref(new URLSearchParams(targetSearch));

    if (targetSearch) {
      return currentHref === targetHref;
    }

    const currentParams = new URLSearchParams(currentHref.split("?")[1] ?? "");

    const isCategoryCollection = currentParams.size === 1 && currentParams.has("category");
    const isModeCollection = currentParams.size === 1 && currentParams.has("mode");

    return !isCategoryCollection && !isModeCollection;
  }

  if (targetSearch) return false;

  if (exact || targetPath === "/") {
    return pathname === targetPath;
  }

  return pathname === targetPath || pathname.startsWith(`${targetPath}`);
}
