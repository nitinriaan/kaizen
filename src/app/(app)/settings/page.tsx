import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <ModulePreview
      icon="settings"
      title="Settings"
      subtitle="Profile, units, timezone, free-tier health guardrails, backups and data exports."
      phase="Phase 2 & 10"
      metrics={[
        { label: "Weight Unit", value: "kg", hint: "Metric stored canonically" },
        { label: "Length Unit", value: "cm", hint: "Optional in toggle in UI" },
        { label: "Hosting Cost", value: "$0 / mo", hint: "Vercel Hobby + Supabase Free" },
        { label: "Card Required", value: "None", hint: "Zero surprise-bill stack" },
      ]}
      deliverables={[
        "Display name, local timezone, and metric/imperial unit preferences",
        "Authenticated account management powered by Supabase Auth with RLS",
        "Supabase 7-day inactivity keep-alive status via GitHub Actions cron",
        "One-click Export All Data (JSON) and per-module CSV downloads",
        "Clean photo storage usage tracker staying well inside the 1 GB free bucket",
      ]}
      schemaTables={["profiles", "daily_targets"]}
    />
  );
}
