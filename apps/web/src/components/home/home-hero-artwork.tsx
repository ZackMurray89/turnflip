import Image from "next/image";

import { GAME_ARTWORK } from "@/config/game-artwork";

export function HomeHeroArtwork() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-4/3 w-full max-w-md select-none">
      <div className="absolute inset-10% rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute inset-12% rounded-full border bg-primary/10" />
      <div className="absolute inset-15% rounded-full border bg-primary" />
      <div className="absolute top-[20%] left-[3%] aspect-video w-[48%] -rotate-12 overflow-hidden rounded-xl border border-border shadow-xl">
        <Image
          src={GAME_ARTWORK.chess.thumbnail}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
      </div>
      <div className="absolute top-[36%] left-[3%] aspect-video w-[48%] -rotate-12 overflow-hidden rounded-xl border border-border shadow-xl">
        <Image
          src={GAME_ARTWORK.checkers.thumbnail}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
      </div>
      <div className="absolute top[20%] left-[20%] aspect-video w-[60%] -rotate-12 overflow-hidden rounded-xl border border-primary/30 shadow-2xl">
        <Image
          src={GAME_ARTWORK.solitaire.thumbnail}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
      </div>
      <div className="absolute top-[12%] right-[15%] size-2 rounded-full bg-primary/40" />
      <div className="absolute bottom-[15%] left-[12%] size-1.5 rounded-full bg-primary/30" />
    </div>
  );
}
