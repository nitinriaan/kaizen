import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <ModulePreview
      icon="analytics"
      title="Analytics"
      subtitle="Weekly and monthly transformation trends, muscle volume, strength curves and adherence."
      phase="Phase 9"
      metrics={[
        { label: "Time Windows", value: "5 views", hint: "7D / 30D / 90D / 16W / All" },
        { label: "Chart Suite", value: "7 charts", hint: "Recharts dark-mode visuals" },
        { label: "Weekly Review", value: "Auto", hint: "Week-over-week deltas" },
        { label: "Empty States", value: "Ready", hint: "Graceful sparse-data UI" },
      ]}
      deliverables={[
        "Weight trend chart with raw daily points, 7-day rolling avg and goal line",
        "Multi-line body measurements chart (waist vs chest vs arms/thighs)",
        "Per-exercise strength progression plotting estimated 1RM and top working weight",
        "Weekly training volume bar chart grouped by muscle group",
        "Calorie/protein adherence, sleep vs workout correlation, and weekly KAIZEN review card",
      ]}
      schemaTables={["weight_logs", "workout_sets", "meal_logs", "recovery_logs", "activity_sessions"]}
    />
  );
}
