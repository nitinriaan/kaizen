"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal, X } from "lucide-react";
import { MOBILE_PRIMARY_NAV, MOBILE_SECONDARY_NAV } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { NavIcon } from "./nav-icon";

export function MobileNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = React.useState<string | null>(null);
  const moreOpen = openPath === pathname;
  const setMoreOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpenPath((curr) => {
        const isCurrentlyOpen = curr === pathname;
        const resolved = typeof next === "function" ? next(isCurrentlyOpen) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const secondaryActive = MOBILE_SECONDARY_NAV.some((item) => isActive(item.href));

  React.useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moreOpen]);

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-black/70 backdrop-blur-xs md:hidden"
          onClick={() => setMoreOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="More modules"
        >
          <div
            className="w-full rounded-t-2xl border-t border-border-subtle bg-surface px-4 pt-3 pb-safe"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-strong" />
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-semibold tracking-[0.12em] text-ink-secondary uppercase">
                More Modules
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary hover:bg-elevated hover:text-ink"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-1 pb-4">
              {MOBILE_SECONDARY_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-xl border px-3.5 py-2.5 transition-colors",
                      active
                        ? "border-border-strong bg-elevated text-ink"
                        : "border-transparent bg-canvas/50 text-ink-secondary hover:bg-elevated hover:text-ink"
                    )}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <NavIcon
                        icon={item.id}
                        className={cn("h-4 w-4", active ? "text-accent" : "text-ink-muted")}
                      />
                      {item.label}
                    </span>
                    <span className="text-[11px] text-ink-muted">{item.phase}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-canvas/95 backdrop-blur-md pb-safe md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center px-1">
          {MOBILE_PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[10px] font-medium transition-colors",
                  active ? "text-ink" : "text-ink-muted hover:text-ink-secondary"
                )}
              >
                <NavIcon
                  icon={item.id}
                  className={cn("h-5 w-5", active ? "text-accent" : "text-ink-muted")}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-label="Open more modules menu"
            className={cn(
              "flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[10px] font-medium transition-colors",
              moreOpen || secondaryActive
                ? "text-ink"
                : "text-ink-muted hover:text-ink-secondary"
            )}
          >
            <MoreHorizontal
              className={cn(
                "h-5 w-5",
                moreOpen || secondaryActive ? "text-accent" : "text-ink-muted"
              )}
            />
            <span>More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
