import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { Brand } from "@/components/shared/brand";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 h-16 w-full shrink-0 border-b border-border bg-background">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-3">
          <MobileNavigation />

          <Brand />
        </div>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
