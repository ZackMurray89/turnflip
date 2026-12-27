import type { GameId } from "@turnflip/game-registry";

export function getGameDetailsHref(gameId: GameId): `/games/${GameId}` {
  return `/games/${gameId}`;
}
