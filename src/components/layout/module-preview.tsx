import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { NavIcon } from "@/components/layout/nav-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { NavIconKey } from "@/lib/navigation";

export interface PreviewMetric {
  label: string;
  value: string;
  hint: string;
}

interface ModulePreviewProps {
  icon: NavIconKey;
  title: string;
  subtitle: string;
  phase: string;
  metrics: PreviewMetric[];
  deliverables: string[];
  schemaTables: string[];
}

export function ModulePreview({
  icon,
  title,
  subtitle,
  phase,
  metrics,
  deliverables,
  schemaTables,
}: ModulePreviewProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        phase={phase}
        action={
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Dashboard
          </Link>
        }
      />

      <section aria-label="Planned metrics preview" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="p-4">
              <p className="text-[11px] font-medium tracking-wide text-ink-secondary uppercase">
                {metric.label}
              </p>
              <p className="tabular-nums mt-2 text-2xl font-bold tracking-tight text-ink">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{metric.hint}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-elevated">
                <NavIcon icon={icon} className="h-4 w-4 text-accent" />
              </span>
              <div>
                <CardTitle>Module Roadmap — {phase}</CardTitle>
                <CardDescription>Planned capabilities ready to wire to Supabase.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-border-subtle bg-canvas/60 px-3.5 py-2.5 text-sm text-ink-secondary"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                <span>{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Database Tables</CardTitle>
            <CardDescription>Defined in DATABASE.md with per-user RLS.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {schemaTables.map((table) => (
              <Badge key={table} variant="neutral" className="font-mono text-[11px]">
                {table}
              </Badge>
            ))}
            <p className="mt-3 w-full text-xs leading-relaxed text-ink-muted">
              Scaffolded in Phase 1. Database tables, authentication, and server actions connect in
              Phase 2+.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
