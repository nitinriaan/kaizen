import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Training" };

export default function TrainingPage() {
  return (
    <ModulePreview
      icon="training"
      title="Training"
      subtitle="Workouts, templates, sets, reps, load, RPE, rest timer and automatic PR detection."
      phase="Phase 4"
      metrics={[
        { label: "Sessions This Week", value: "0 / 4", hint: "Configurable weekly target" },
        { label: "Total Volume", value: "0 kg", hint: "Sum of working weight x reps" },
        { label: "PRs This Cycle", value: "0", hint: "Weight, rep & e1RM records" },
        { label: "Avg Duration", value: "— min", hint: "Tracked from live timer" },
      ]}
      deliverables={[
        "Pre-seeded library of 60-80 compound & isolation lifts plus custom exercises",
        "Reusable workout templates (Push, Pull, Legs, Upper, Lower, Full Body)",
        "Fast live gym logger with set types (warmup, working, drop, failure) and RPE",
        "Inline previous-session reference numbers and built-in rest timer (30s-180s)",
        "Automatic Epley estimated 1RM calculation and PR badge detection",
      ]}
      schemaTables={["exercises", "workout_templates", "workout_template_exercises", "workout_sessions", "workout_sets"]}
    />
  );
}
