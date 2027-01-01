import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Recovery" };

export default function RecoveryPage() {
  return (
    <ModulePreview
      icon="recovery"
      title="Recovery"
      subtitle="Sleep duration and quality, fatigue, soreness, stress, rest days and daily readiness."
      phase="Phase 7"
      metrics={[
        { label: "Readiness", value: "— / 100", hint: "Transparent weighted formula" },
        { label: "Sleep", value: "— hrs", hint: "Target 7.5+ hours/night" },
        { label: "Fatigue", value: "— / 5", hint: "Informs training intensity" },
        { label: "Rest Days", value: "0", hint: "Logged this week" },
      ]}
      deliverables={[
        "Sleep duration and sleep quality (1-5) check-in",
        "Fatigue, muscle soreness, and stress ratings (1-5)",
        "Deterministic Daily Readiness Score (0-100) with zero black-box API costs",
        "Rest-day toggle and mobility / stretching notes",
        "Feeds directly into Analytics correlations against workout performance",
      ]}
      schemaTables={["recovery_logs"]}
    />
  );
}
