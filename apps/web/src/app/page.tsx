export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="max-w-2xl space-y-6 text-center">
        <p className="text-sm font-medium tracking-widest text-emerald-400 uppercase">
          A new way to play
        </p>

        <h1 className="text-6xl font-bold tracking-tight sm:text-8xl">
          Turn<span className="text-emerald-400">Flip</span>
        </h1>

        <p className="text-lg leading-relaxed text-zinc-400">
          Your favorite games. New challenges. Real connections. Always free to play.
        </p>

        <div className="inline-flex rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-400">
          Currently in development
        </div>
      </div>
    </main>
  );
}
