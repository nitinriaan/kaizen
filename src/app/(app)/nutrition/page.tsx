import type { Metadata } from "next";
import { ModulePreview } from "@/components/layout/module-preview";

export const metadata: Metadata = { title: "Nutrition" };

export default function NutritionPage() {
  return (
    <ModulePreview
      icon="nutrition"
      title="Nutrition"
      subtitle="Daily calories, protein/carbs/fat macros, reusable home-cooked foods and hydration."
      phase="Phase 5"
      metrics={[
        { label: "Calories", value: "0 kcal", hint: "Remaining vs daily target" },
        { label: "Protein", value: "0 g", hint: "Primary transformation anchor" },
        { label: "Carbs / Fat", value: "0 / 0 g", hint: "Balanced energy tracking" },
        { label: "Water", value: "0.0 L", hint: "+250ml / +500ml quick logs" },
      ]}
      deliverables={[
        "Date switcher with Breakfast, Lunch, Dinner, and Snacks meal buckets",
        "Saved and custom foods library tuned for repeating home-cooked meals",
        "Meal combo presets and one-tap Copy Yesterday / Copy Meal shortcuts",
        "Quick-add calories and macros mode for dining out",
        "Daily hydration tracker and macro target adherence indicators",
      ]}
      schemaTables={["foods", "meal_logs", "hydration_logs", "daily_targets"]}
    />
  );
}
