import { DesignSystemPreview } from "@/components/shared/design-system-preview";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      <section className="space-y-4">
        <p className="text-sm font-medium text-muted-foreground">Design system preview</p>

        <Badge variant="secondary">In development</Badge>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Your next move starts here.
        </h1>

        <p className="max-w-2xl text-lg text-muted-foreground">
          Your favorite games. New challenges. Real connections. Always free to play.
        </p>
      </section>

      <Separator />

      <DesignSystemPreview />
    </div>
  );
}
