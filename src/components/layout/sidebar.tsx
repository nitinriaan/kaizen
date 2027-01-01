"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MODULE_NAV, SETTINGS_NAV } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { BrandMark } from "./brand-mark";
import { NavIcon } from "./nav-icon";

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      aria-label="Primary navigation"
      className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border-subtle bg-canvas md:flex"
    >
      <div className="px-5 pt-6 pb-5">
        <BrandMark />
      </div>

      <div className="px-4 pb-4">
        <div className="rounded-lg border border-border-subtle bg-surface px-3 py-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium tracking-wide text-ink-secondary uppercase">
              Cycle 01
            </span>
            <span className="tabular-nums font-semibold text-ink">WK 01 / 16</span>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-elevated">
            <div className="h-full w-[1%] min-w-1.5 rounded-full bg-accent" />
          </div>
          <p className="mt-1.5 text-[11px] text-ink-muted">1% Better. Every Day.</p>
        </div>
      </div>

      <nav className="scroll-subtle flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {MODULE_NAV.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-elevated text-ink"
                  : "text-ink-secondary hover:bg-surface hover:text-ink"
              )}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
                />
              )}
              <NavIcon
                icon={item.id}
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  active ? "text-accent" : "text-ink-muted group-hover:text-ink-secondary"
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border-subtle p-3">
        <Link
          href={SETTINGS_NAV.href}
          aria-current={isActive(SETTINGS_NAV.href) ? "page" : undefined}
          className={cn(
            "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            isActive(SETTINGS_NAV.href)
              ? "bg-elevated text-ink"
              : "text-ink-secondary hover:bg-surface hover:text-ink"
          )}
        >
          {isActive(SETTINGS_NAV.href) && (
            <span
              aria-hidden="true"
              className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
            />
          )}
          <NavIcon
            icon="settings"
            className={cn(
              "h-4 w-4 shrink-0",
              isActive(SETTINGS_NAV.href)
                ? "text-accent"
                : "text-ink-muted group-hover:text-ink-secondary"
            )}
          />
          <span>{SETTINGS_NAV.label}</span>
        </Link>
        <p className="mt-2 px-3 text-[10px] tracking-[0.14em] text-ink-muted uppercase">
          Train · Nourish · Recover · Repeat
        </p>
      </div>
    </aside>
  );
}
