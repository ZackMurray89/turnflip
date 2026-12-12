"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { platformNavigation } from "@/config/navigation";
import type { NavigationGroup } from "@/config/navigation";
import { isNavigationItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type AppNavigationProps = Readonly<{
  className?: string;
  onNavigate?: () => void;
}>;

export function AppNavigation({ className, onNavigate }: AppNavigationProps) {
  const pathname = usePathname();
  const groups: readonly NavigationGroup[] = platformNavigation;

  return (
    <nav aria-label="Main Navigation" className={cn("space-y-6", className)}>
      {groups.map((group) => (
        <div key={group.label} className="space-y-2">
          <p className="px-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {group.label}
          </p>

          <ul className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = isNavigationItemActive(pathname, item.href, item.exact);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => onNavigate?.()}
                    aria-current={
                      pathname === item.href ? "page" : isActive ? "location" : undefined
                    }
                    className={cn(
                      "relative flex items-center gap-3 rounded-md px-3 py-2.5",
                      "text-sm font-medium transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>

                    {isActive && (
                      <span
                        className="absolute top-2 right-0 bottom-2 w-0.5 rounded-full bg-sidebar-primary"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
