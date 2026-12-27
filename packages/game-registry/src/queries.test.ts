import { describe, expect, it } from "vitest";

import {
  filterGames,
  GAME_CATALOG,
  GAME_CATEGORIES,
  GAME_IDS,
  GAME_MODES,
  GAME_STATUSES,
  GAMES,
  getFeaturedGames,
  getGameById,
  getGames,
  getGamesByCategory,
  getGamesByMode,
  getGamesByStatus,
  isGameId,
  searchGames,
} from "./index";

describe("getGames", () => {
  it("returns the complete game collection", () => {
    expect(getGames()).toEqual(GAMES);
  });

  it("preserves the registered game order", () => {
    expect(getGames().map((game) => game.id)).toEqual([...GAME_IDS]);
  });
});

describe("isGameId", () => {
  it.each(GAME_IDS)("accepts the registered identifier %s", (id) => {
    expect(isGameId(id)).toBe(true);
  });

  it.each([
    "",
    "unknown-game",
    "SOLITAIRE",
    " solitaire ",
    "constructor",
    "toString",
    "hasOwnProperty",
    "__proto__",
  ])("rejects the invalid identifier %j", (id) => {
    expect(isGameId(id)).toBe(false);
  });
});

describe("getGameById", () => {
  it.each(GAME_IDS)("returns the definition for %s", (id) => {
    expect(getGameById(id)).toBe(GAME_CATALOG[id]);
  });

  it.each(["", "unknown-game", "SOLITAIRE", "constructor", "__proto__"])(
    "returns undefined for %j",
    (id) => {
      expect(getGameById(id)).toBeUndefined();
    },
  );
});

describe("getFeaturedGames", () => {
  it("returns exactly the featured games", () => {
    const expected = GAMES.filter((game) => game.featured);

    expect(getFeaturedGames()).toEqual(expected);
  });
});

describe("getGamesByCategory", () => {
  it.each(GAME_CATEGORIES)("returns exactly the games in category %s", (category) => {
    const expected = GAMES.filter((game) => game.category === category);

    expect(getGamesByCategory(category)).toEqual(expected);
  });
});

describe("getGamesByMode", () => {
  it.each(GAME_MODES)("returns exactly the games supporting %s", (mode) => {
    const expected = GAMES.filter((game) => game.modes.includes(mode));

    expect(getGamesByMode(mode)).toEqual(expected);
  });
});

describe("getGamesByStatus", () => {
  it.each(GAME_STATUSES)("returns exactly the games with status %s", (status) => {
    const expected = GAMES.filter((game) => game.status === status);

    expect(getGamesByStatus(status)).toEqual(expected);
  });
});

describe("searchGames", () => {
  it("matches a game by its name", () => {
    expect(searchGames("chess")).toContain(GAME_CATALOG.chess);
  });

  it("matches a game by its identifier", () => {
    expect(searchGames("texas-holdem")).toContain(GAME_CATALOG["texas-holdem"]);
  });

  it("matches partial game names", () => {
    expect(searchGames("solit")).toContain(GAME_CATALOG.solitaire);
  });

  it("matches discovery tags", () => {
    expect(searchGames("draughts")).toContain(GAME_CATALOG.checkers);
  });

  it("matches game descriptions", () => {
    expect(searchGames("checkmate")).toContain(GAME_CATALOG.chess);
  });

  it("matches game categories", () => {
    expect(searchGames("card")).toContain(GAME_CATALOG.solitaire);
  });

  it("matches game modes", () => {
    expect(searchGames("single player")).toContain(GAME_CATALOG.solitaire);
  });

  it("ignores letter casing", () => {
    expect(searchGames("CHESS")).toEqual(searchGames("chess"));
  });

  it("ignores surrounding whitespace", () => {
    expect(searchGames("  chess  ")).toEqual(searchGames("chess"));
  });

  it("normalizes accented characters", () => {
    expect(searchGames("chéss")).toEqual(searchGames("chess"));
  });

  it.each(["Texas Hold'em", "Texas Hold’em", "TEXAS HOLDEM", "texas-holdem"])(
    "normalizes punctuation and casing in %j",
    (query) => {
      expect(searchGames(query)).toContain(GAME_CATALOG["texas-holdem"]);
    },
  );

  it("requires every search term to match", () => {
    expect(searchGames("chess checkmate")).toContain(GAME_CATALOG.chess);

    expect(searchGames("chess nonexistent-term")).toEqual([]);
  });

  it("supports search terms in different orders", () => {
    expect(searchGames("chess checkmate")).toEqual(searchGames("checkmate chess"));
  });

  it.each(["", "   ", "!!!"])("returns all games for an empty normalized query %j", (query) => {
    expect(searchGames(query)).toEqual(GAMES);
  });

  it("returns an empty collection when no games match", () => {
    expect(searchGames("nonexistent-game-xyz")).toEqual([]);
  });
});

describe("filterGames", () => {
  it("returns all games when no filters are provided", () => {
    expect(filterGames()).toEqual(GAMES);
  });

  it("returns all games when an empty filter object is provided", () => {
    expect(filterGames({})).toEqual(GAMES);
  });

  it("filters by category", () => {
    expect(filterGames({ category: "board" })).toEqual(getGamesByCategory("board"));
  });

  it("filters by game mode", () => {
    expect(filterGames({ mode: "multiplayer" })).toEqual(getGamesByMode("multiplayer"));
  });

  it("filters by availability status", () => {
    expect(filterGames({ status: "planned" })).toEqual(getGamesByStatus("planned"));
  });

  it("filters featured games", () => {
    expect(filterGames({ featured: true })).toEqual(getFeaturedGames());
  });

  it("filters nonfeatured games", () => {
    const expected = GAMES.filter((game) => !game.featured);

    expect(filterGames({ featured: false })).toEqual(expected);
  });

  it("filters by search query", () => {
    expect(filterGames({ query: "poker" })).toEqual(searchGames("poker"));
  });

  it("combines multiple filters using AND logic", () => {
    const results = filterGames({
      category: "board",
      mode: "multiplayer",
      featured: true,
      status: "planned",
      query: "chess",
    });

    expect(results).toEqual([GAME_CATALOG.chess]);
  });

  it("preserves other filters when the search query is empty", () => {
    expect(
      filterGames({
        query: "   ",
        category: "board",
      }),
    ).toEqual(getGamesByCategory("board"));
  });

  it("returns an empty collection when filters cannot be satisfied", () => {
    expect(
      filterGames({
        category: "board",
        query: "klondike",
      }),
    ).toEqual([]);
  });

  it("preserves the original catalog order", () => {
    const expected = GAMES.filter((game) => game.category === "card");

    expect(filterGames({ category: "card" })).toEqual(expected);
  });

  it("does not mutate the original game collection", () => {
    const originalIds = GAMES.map((game) => game.id);

    filterGames({
      category: "board",
      featured: true,
    });

    expect(GAMES.map((game) => game.id)).toEqual(originalIds);
  });
});
