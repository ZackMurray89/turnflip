import { Suspense } from "react";

import { AppNavigation } from "./app-navigation";

export function AppSidebar() {
  return (
    <aside
      className="
        sticky top-16 hidden h-[calc(100dvh-4rem)]
        w-64 shrink-0 self-start overflow-y-auto
        border-r border-sidebar-border
        bg-sidebar text-sidebar-foreground lg:block
      "
    >
      <Suspense fallback={<NavigationFallback />}>
        <AppNavigation className="p-4" />
      </Suspense>
    </aside>
  );
}

function NavigationFallback() {
  return (
    <div aria-hidden="true" className="space-y-3 p-4">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="h-11 rounded-lg bg-sidebar-accent/50" />
      ))}
    </div>
  );
}
