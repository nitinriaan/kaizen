import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Flame, MoonStar, Scale, Dumbbell, Footprints } from "lucide-react";
import { NavIcon } from "@/components/layout/nav-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MODULE_NAV } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Dashboard",
};

const QUICK_ACTIONS = [
  { label: "Log Workout", href: "/training", icon: Dumbbell },
  { label: "Add Meal", href: "/nutrition", icon: Flame },
  { label: "Weigh In", href: "/body", icon: Scale },
  { label: "Log Sleep", href: "/recovery", icon: MoonStar },
  { label: "Add Activity", href: "/activity", icon: Footprints },
] as const;

const TODAY_SNAPSHOT = [
  {
    label: "Training",
    value: "Not logged",
    detail: "Templates, sets & PR tracking arrive in Phase 4",
    href: "/training",
    progress: 0,
    tone: "accent" as const,
  },
  {
    label: "Calories",
    value: "0 kcal",
    detail: "Daily macros & saved meals arrive in Phase 5",
    href: "/nutrition",
    progress: 0,
    tone: "ink" as const,
  },
  {
    label: "Weight (7D Avg)",
    value: "— kg",
    detail: "Rolling trend & WebP photos arrive in Phase 6",
    href: "/body",
    progress: 0,
    tone: "ink" as const,
  },
  {
    label: "Readiness",
    value: "— / 100",
    detail: "Sleep, fatigue & rest days arrive in Phase 7",
    href: "/recovery",
    progress: 0,
    tone: "success" as const,
  },
  {
    label: "Steps & Badminton",
    value: "0 steps",
    detail: "Cardio & match logs arrive in Phase 7",
    href: "/activity",
    progress: 0,
    tone: "accent" as const,
  },
  {
    label: "Daily Habits",
    value: "0 / 0",
    detail: "16-week streaks & milestones arrive in Phase 3",
    href: "/goals",
    progress: 0,
    tone: "success" as const,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
              1% Better. Every Day.
            </h1>
            <Badge variant="accent">Phase 1 Shell</Badge>
          </div>
          <p className="text-sm text-ink-secondary">
            改善 · Train. Nourish. Recover. Repeat. — Your transformation hub is scaffolded and
            ready for Supabase.
          </p>
        </div>

        <div className="w-full rounded-xl border border-border-subtle bg-surface p-3.5 sm:w-64">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium tracking-wide text-ink-secondary uppercase">
              Cycle 01 Progress
            </span>
            <span className="tabular-nums font-semibold text-ink">Day 1 / 112</span>
          </div>
          <Progress value={1} max={112} tone="accent" className="mt-2.5" />
          <div className="mt-2 flex items-center justify-between text-[11px] text-ink-muted">
            <span>Week 1 of 16</span>
            <span className="tabular-nums">0.9%</span>
          </div>
        </div>
      </header>

      <section aria-label="Quick actions" className="flex flex-wrap gap-2">
        {QUICK_ACTIONS.map(({ label, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-elevated"
          >
            <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </section>

      <section aria-label="Daily snapshot" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TODAY_SNAPSHOT.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="group block focus-visible:outline-none"
          >
            <Card className="h-full transition-colors group-hover:border-border-strong group-hover:bg-[#151515]">
              <CardContent className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium tracking-[0.06em] text-ink-secondary uppercase">
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <p className="tabular-nums mt-2.5 text-2xl font-bold tracking-tight text-ink">
                    {item.value}
                  </p>
                </div>
                <div className="mt-4 space-y-2">
                  <Progress value={item.progress} tone={item.tone} />
                  <p className="text-xs text-ink-muted">{item.detail}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>

      <section aria-label="KAIZEN modules">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>All 8 Modules</CardTitle>
              <CardDescription>
                Routes scaffolded for mobile and desktop. Next step: Phase 2 — Supabase, Auth &
                Vercel.
              </CardDescription>
            </div>
            <Badge variant="success">0% Paid Infra</Badge>
          </CardHeader>
          <CardContent className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {MODULE_NAV.map((mod) => (
              <Link
                key={mod.id}
                href={mod.href}
                className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-canvas/60 p-3.5 transition-colors hover:border-border-strong hover:bg-elevated"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <NavIcon icon={mod.id} className="h-4 w-4 text-accent" />
                    {mod.label}
                  </span>
                  <span className="text-[10px] font-medium text-ink-muted">{mod.phase}</span>
                </div>
                <p className="text-xs leading-relaxed text-ink-secondary">{mod.description}</p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
