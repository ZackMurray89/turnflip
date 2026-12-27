import type { GameId } from "@turnflip/game-registry";

type GameArtwork = Readonly<{
  thumbnail: string;
}>;

export const GAME_ARTWORK = {
  solitaire: {
    thumbnail: "/games/solitaire/thumbnail.svg",
  },
  chess: {
    thumbnail: "/games/chess/thumbnail.svg",
  },
  checkers: {
    thumbnail: "/games/checkers/thumbnail.svg",
  },
  blackjack: {
    thumbnail: "/games/blackjack/thumbnail.svg",
  },
  "texas-holdem": {
    thumbnail: "/games/texas-holdem/thumbnail.svg",
  },
} as const satisfies Readonly<Record<GameId, GameArtwork>>;
