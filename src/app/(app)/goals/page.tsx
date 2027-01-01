import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Goals" };

export default function GoalsPage() {
  return (
    <ModulePreview
      icon="goals"
      title="Goals"
      subtitle="16-week transformation cycle setup, milestones, daily habits, streaks and consistency."
      phase="Phase 3"
      metrics={[
        { label: "Current Cycle", value: "WK 01 / 16", hint: "112-day transformation arc" },
        { label: "Consistency", value: "— %", hint: "Days hit / days elapsed" },
        { label: "Active Streak", value: "0 days", hint: "Daily non-negotiable habits" },
        { label: "Milestones", value: "0 / 0", hint: "Weight, strength & body goals" },
      ]}
      deliverables={[
        "Create and edit your 16-week cycle (start date, target weight, focus mode)",
        "Configure versioned daily targets (calories, macros, water, steps, sleep, workouts)",
        "Milestone tracker for Week 4/8/12/16 checkpoints and key strength PRs",
        "Daily non-negotiable habits checklist with live streak calculation",
        "112-day visual transformation heatmap across the entire cycle",
      ]}
      schemaTables={["cycles", "daily_targets", "milestones", "habits", "habit_logs"]}
    />
  );
}
