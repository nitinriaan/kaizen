import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Body" };

export default function BodyPage() {
  return (
    <ModulePreview
      icon="body"
      title="Body"
      subtitle="Daily weigh-ins with 7-day rolling average, tape measurements and private progress photos."
      phase="Phase 6"
      metrics={[
        { label: "Current Weight", value: "— kg", hint: "Fast-entry daily weigh-in" },
        { label: "7-Day Average", value: "— kg", hint: "Filters daily water noise" },
        { label: "Weekly Rate", value: "— kg/wk", hint: "Rolling transformation pace" },
        { label: "Progress Photos", value: "0", hint: "Private WebP (~150 KB each)" },
      ]}
      deliverables={[
        "Daily weigh-in log with kg/lb display toggle, fasted flag and notes",
        "Automatic 7-day rolling average and weekly rate of change calculation",
        "Periodic tape measurements (waist, chest, shoulders, arms, thighs, calves)",
        "Client-side WebP compression (max 1200px) to stay well inside 1 GB free storage",
        "Private Supabase Storage bucket with signed URLs and side-by-side comparison view",
      ]}
      schemaTables={["weight_logs", "body_measurements", "progress_photos"]}
    />
  );
}
