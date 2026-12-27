import { describe, expect, it } from "vitest";

import { GAME_CATALOG, GAME_CATEGORIES, GAME_IDS, GAME_MODES, GAME_STATUSES, GAMES } from "./index";

describe("game catalog", () => {
  it("contains at least one game", () => {
    expect(GAMES.length).toBeGreaterThan(0);
  });

  it("contains unique game identifiers", () => {
    expect(new Set(GAME_IDS).size).toBe(GAME_IDS.length);
  });

  it("contains exactly one definition for every registered identifier", () => {
    expect(Object.keys(GAME_CATALOG).sort()).toEqual([...GAME_IDS].sort());
  });

  it("contains no duplicate game definitions", () => {
    const ids = GAMES.map((game) => game.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("preserves the registered game order", () => {
    expect(GAMES.map((game) => game.id)).toEqual([...GAME_IDS]);
  });

  it("derives its game collection from the canonical catalog", () => {
    for (const game of GAMES) {
      expect(game).toBe(GAME_CATALOG[game.id]);
    }
  });

  it("prevents runtime modification of the game collection", () => {
    expect(Object.isFrozen(GAMES)).toBe(true);
  });

  describe.each(GAME_IDS)("game definition: %s", (id) => {
    const game = GAME_CATALOG[id];

    it("matches its registered identifier", () => {
      expect(game.id).toBe(id);
    });

    it("uses a valid kebab-case identifier", () => {
      expect(game.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    });

    it("has a nonempty name", () => {
      expect(game.name.trim().length).toBeGreaterThan(0);
    });

    it("has a nonempty short description", () => {
      expect(game.shortDescription.trim().length).toBeGreaterThan(0);
    });

    it("has a nonempty full description", () => {
      expect(game.description.trim().length).toBeGreaterThan(0);
    });

    it("has a valid category", () => {
      expect(GAME_CATEGORIES).toContain(game.category);
    });

    it("supports at least one game mode", () => {
      expect(game.modes.length).toBeGreaterThan(0);
    });

    it("contains only valid game modes", () => {
      for (const mode of game.modes) {
        expect(GAME_MODES).toContain(mode);
      }
    });

    it("contains no duplicate game modes", () => {
      expect(new Set(game.modes).size).toBe(game.modes.length);
    });

    it("has a valid availability status", () => {
      expect(GAME_STATUSES).toContain(game.status);
    });

    it("contains at least one discovery tag", () => {
      expect(game.tags.length).toBeGreaterThan(0);
    });

    it("contains no empty discovery tags", () => {
      for (const tag of game.tags) {
        expect(tag.trim().length).toBeGreaterThan(0);
      }
    });

    it("contains no duplicate discovery tags", () => {
      expect(new Set(game.tags).size).toBe(game.tags.length);
    });
  });
});
