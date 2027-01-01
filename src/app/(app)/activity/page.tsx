import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Activity" };

export default function ActivityPage() {
  return (
    <ModulePreview
      icon="activity"
      title="Activity"
      subtitle="Daily steps, cardio sessions and dedicated badminton match tracking."
      phase="Phase 7"
      metrics={[
        { label: "Today's Steps", value: "0", hint: "Default target: 10,000" },
        { label: "Active Minutes", value: "0 min", hint: "Cardio + badminton this week" },
        { label: "Badminton", value: "0 sessions", hint: "Singles / doubles & intensity" },
        { label: "Est. Burn", value: "0 kcal", hint: "Optional session estimate" },
      ]}
      deliverables={[
        "Fast daily steps log with progress against your cycle target",
        "Cardio logger (running, walking, cycling, incline walk, HIIT, swimming)",
        "Dedicated badminton session tracker (singles/doubles, duration, intensity, games won/played)",
        "Weekly active minutes breakdown comparing cardio vs badminton",
        "Optional distance, average heart rate, opponent, and court notes",
      ]}
      schemaTables={["step_logs", "activity_sessions"]}
    />
  );
}
