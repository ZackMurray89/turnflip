import type { GameId } from "@turnflip/game-registry";
import Image from "next/image";

import { GAME_ARTWORK } from "@/config/game-artwork";
import { cn } from "@/lib/utils";

type GameThumbnailProps = Readonly<{
  gameId: GameId;
  className?: string;
}>;

export function GameThumbnail({ gameId, className }: GameThumbnailProps) {
  const artwork = GAME_ARTWORK[gameId];

  return (
    <div className={cn("relative aspect-video w-full overflow-hidden bg-muted", className)}>
      <Image src={artwork.thumbnail} alt="" fill unoptimized className="object-cover" />
    </div>
  );
}
