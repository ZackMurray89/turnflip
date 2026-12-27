import Link from "next/link";

import { ArrowLeft, Gamepad2 } from "lucide-react";

export default function GameNotFound() {
  return (
    <div className="mx-auto flex min-h-600dvh max-w-2xl flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <div className="flex size-20 items-center justify-center rounded-2xl border- bg-muted">
        <Gamepad2 aria-hidden="true" className="size-10 text-muted-foreground" />
      </div>
      <div className="space-y-3">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Game Not Found</h1>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          The game you&apos;re looking for doesn&apos;t currently exist in the TurnFlip catalog.
          Please feel free to request a game in our contact section. Until then, please browse the
          rest of our catalog to find something new.
        </p>
      </div>
      <Link
        href="/games"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground trransition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Browse All Games
      </Link>
    </div>
  );
}
