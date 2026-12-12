import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import { DesignSystemPreview } from "@/components/shared/design-system-preview";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-10 px-6 py-10">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">
            Turn<span className="text-primary">Flip</span>
          </h1>

          <p className="text-sm text-muted-foreground">Design system preview</p>
        </div>

        <ThemeSwitcher />
      </header>

      <Separator />

      <section className="space-y-4">
        <Badge variant="secondary">In development</Badge>

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Your next move starts here.
        </h2>

        <p className="max-w-2xl text-lg text-muted-foreground">
          Your favorite games. New challenges. Real connections. Always free to play.
        </p>
      </section>

      <DesignSystemPreview />
    </main>
  );
}
