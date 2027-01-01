import type { Metadata } from "next";
import { Suspense } from "react";
import { ModulePreview } from "@/components/layout/module-preview";
import { AuthStatusCard } from "@/components/settings/auth-status-card";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <ModulePreview
        icon="settings"
        title="Settings"
        subtitle="Profile, units, timezone, free-tier health guardrails, backups and data exports."
        phase="Phase 2 Ready"
        metrics={[
          { label: "Weight Unit", value: "kg", hint: "Metric stored canonically" },
          { label: "Length Unit", value: "cm", hint: "Optional in toggle in UI" },
          { label: "Hosting Cost", value: "$0 / mo", hint: "Vercel Hobby + Supabase Free" },
          { label: "DB Schema", value: "20 tables", hint: "Drizzle migration + RLS SQL ready" },
        ]}
        deliverables={[
          "Drizzle ORM schema (20 tables) and initial SQL migration generated in src/db/migrations/",
          "Row Level Security (RLS) policies, signup trigger and private progress-photos bucket in src/db/rls.sql",
          "Supabase Auth login, signup, magic link, callback, sign-out and Next.js 16 proxy.ts guard",
          "Lightweight /api/health endpoint plus GitHub Actions keep-alive cron every 3 days",
          "Phase 10 additions: profile preferences, JSON/CSV exports and storage usage meter",
        ]}
        schemaTables={["profiles", "daily_targets"]}
      />

      <Suspense
        fallback={
          <Card>
            <CardContent className="p-5 text-xs text-ink-muted">
              Checking infrastructure &amp; auth status...
            </CardContent>
          </Card>
        }
      >
        <AuthStatusCard />
      </Suspense>
    </div>
  );
}
