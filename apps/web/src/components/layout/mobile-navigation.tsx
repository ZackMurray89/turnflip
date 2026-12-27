"use client";

import { Menu } from "lucide-react";
import { useEffect, useState, Suspense } from "react";

import { AppNavigation } from "@/components/layout/app-navigation";
import { Brand } from "@/components/shared/brand";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 64rem)");

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation menu">
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-72 gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground"
      >
        <SheetHeader className="border-b border-sidebar-border p-4">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>

          <SheetDescription className="sr-only">
            Navigate through the TurnFlip platform.
          </SheetDescription>

          <Brand size="md" />

          <p className="text-sm text-muted-foreground">Explore TurnFlip</p>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <Suspense fallback={null}>
            <AppNavigation className="p-4" onNavigate={() => setOpen(false)} />
          </Suspense>
        </div>
      </SheetContent>
    </Sheet>
  );
}
