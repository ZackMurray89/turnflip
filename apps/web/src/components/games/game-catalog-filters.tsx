import type { GameFilters } from "@turnflip/game-registry";

import Link from "next/link";

import { GAME_CATEGORIES, GAME_MODES, GAME_STATUSES } from "@turnflip/game-registry";
import {
  GAME_CATEGORY_LABELS,
  GAME_MODE_LABELS,
  GAME_STATUS_LABELS,
} from "@/config/game-presentation";
import { hasActiveGameFilters, MAX_GAME_SEARCH_LENGTH } from "@/lib/game-filters";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

import { Search, SlidersHorizontal } from "lucide-react";

type GameCatalogFiltersProps = Readonly<{
  filters: GameFilters;
}>;

const SELECT_CLASS_NAME =
  "h-10 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs transition-colors focus-vidible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function GameCatalorFilters({ filters }: GameCatalogFiltersProps) {
  const hasFilters = hasActiveGameFilters(filters);

  return (
    <section
      aria-labelledby="catalog-filters-heading"
      className="rounded-xl border bg-card p-4 sm:p-5"
    >
      <form action="/games" method="get" className="space-y-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal aria-hidden="true" className="size-4 text-primary" />
          <h2 id="catalog-filters-heading" className="text-base font-semibold">
            Find Games
          </h2>
        </div>
        <div className="space-y-2">
          <Label htmlFor="game-search">Search Games</Label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="game-search"
              name="query"
              type="search"
              defaultValue={filters.query ?? ""}
              maxLength={MAX_GAME_SEARCH_LENGTH}
              placeholder="Search by name or keyword..."
              className="h-11 pl-9"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="min-w-0 space-y-2">
            <Label htmlFor="game-category">Search</Label>
            <select
              name="category"
              id="game-category"
              defaultValue={filters.category ?? ""}
              className={SELECT_CLASS_NAME}
            >
              <option value="">All Categories</option>

              {GAME_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {GAME_CATEGORY_LABELS[category]}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 space-y-2">
            <Label htmlFor="game-mode">Game Mode</Label>
            <select
              id="game-mode"
              name="mode"
              defaultValue={filters.mode ?? ""}
              className={SELECT_CLASS_NAME}
            >
              <option value="">All Modes</option>

              {GAME_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {GAME_MODE_LABELS[mode]}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 space-y-2">
            <Label htmlFor="game-status">Availability</Label>
            <select
              id="game-status"
              name="status"
              defaultValue={filters.status ?? ""}
              className={SELECT_CLASS_NAME}
            >
              <option value="">All Statuses</option>

              {GAME_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {GAME_STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" className="min-h-11">
            <Search aria-hidden="true" className="size-4" />
            Apply Filters
          </Button>
          {hasFilters && (
            <Link
              href="/games"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium"
            >
              Clear Filters
            </Link>
          )}
        </div>
      </form>
    </section>
  );
}
