import { House } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavigationItem = Readonly<{
  label: string;
  href: `/${string}`;
  icon: LucideIcon;
  exact?: boolean;
}>;

export type NavigationGroup = Readonly<{
  label: string;
  items: readonly NavigationItem[];
}>;

export const platformNavigation = [
  {
    label: "Discover",
    items: [
      {
        label: "Home",
        href: "/",
        icon: House,
        exact: true,
      },
    ],
  },
] as const satisfies readonly NavigationGroup[];
