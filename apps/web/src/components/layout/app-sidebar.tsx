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
      <AppNavigation className="p-4" />
    </aside>
  );
}
