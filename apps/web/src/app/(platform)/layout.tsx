import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";

type PlatformLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function PlatformLayout({ children }: PlatformLayoutProps) {
  return <AppShell>{children}</AppShell>;
}
