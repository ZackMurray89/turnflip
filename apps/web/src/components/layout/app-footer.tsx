import { SITE_CONFIG } from "@/config/site";

import { Gamepad2 } from "lucide-react";

export function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6">
        <p className="text-xs text-muted-foreground">
          &copy; {currentYear} {SITE_CONFIG.name}. All Rights Reserved.
        </p>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Gamepad2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Always Free To Play!</span>
        </div>
      </div>
    </footer>
  );
}
