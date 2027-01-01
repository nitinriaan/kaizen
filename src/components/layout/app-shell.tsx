import * as React from "react";
import { BrandMark } from "./brand-mark";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <Sidebar />

      <div className="flex min-h-dvh flex-col md:pl-60">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border-subtle bg-canvas/95 px-4 backdrop-blur-md md:hidden">
          <BrandMark compact />
          <span className="tabular-nums rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
            WK 01 / 16
          </span>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 sm:px-6 md:px-8 md:pt-8 md:pb-12">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
