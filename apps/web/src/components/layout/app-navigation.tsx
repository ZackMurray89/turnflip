"use client";

import type { NavigationItem } from "@/config/navigation";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { platformNavigation } from "@/config/navigation";
import { isNavigationItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type AppNavigationProps = Readonly<{
  className?: string;
  onNavigate?: () => void;
}>;

export function AppNavigation({ className, onNavigate }: AppNavigationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const search = searchParams.toString();

  const navigationItems = platformNavigation.flatMap<NavigationItem>((group) => group.items);

  const activeHref =
    navigationItems.find((item) =>
      isNavigationItemActive(pathname, item.href, item.exact ?? false, search),
    )?.href ?? (pathname === "/games" ? "/game" : undefined);

  return (
    <nav aria-label="Main Navigation" className={cn("space-y-6", className)}>
      {platformNavigation.map((group) => {
        if (group.items.length === 0) {
          return null;
        }

        return (
          <div key={group.label} className="space-y-2">
            <p className="px-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {group.label}
            </p>
            <ul role="list" className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeHref === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => onNavigate?.()}
                      aria-current={
                        isActive ? (pathname === item.href ? "page" : "location") : undefined
                      }
                      className={cn(
                        "relative flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-primary"
                          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5 shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 bottom-2 right-0 w-0 5 rounded-full bg-sidebar-primary"
                        ></span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
