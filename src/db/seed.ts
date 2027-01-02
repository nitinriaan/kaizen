import "dotenv/config";
import { getDb } from "./index";
import { exercises } from "./schema";

type SeedExercise = {
  name: string;
  primaryMuscle: string;
  secondaryMuscles: string[];
  equipment: string;
  isCompound: boolean;
};

const CORE_EXERCISES: SeedExercise[] = [
  // Chest
  { name: "Barbell Bench Press", primaryMuscle: "chest", secondaryMuscles: ["triceps", "shoulders"], equipment: "barbell", isCompound: true },
  { name: "Incline Barbell Bench Press", primaryMuscle: "chest", secondaryMuscles: ["shoulders", "triceps"], equipment: "barbell", isCompound: true },
  { name: "Dumbbell Bench Press", primaryMuscle: "chest", secondaryMuscles: ["triceps", "shoulders"], equipment: "dumbbell", isCompound: true },
  { name: "Incline Dumbbell Press", primaryMuscle: "chest", secondaryMuscles: ["shoulders", "triceps"], equipment: "dumbbell", isCompound: true },
  { name: "Cable Chest Fly", primaryMuscle: "chest", secondaryMuscles: [], equipment: "cable", isCompound: false },
  { name: "Dumbbell Fly", primaryMuscle: "chest", secondaryMuscles: [], equipment: "dumbbell", isCompound: false },
  { name: "Chest Press Machine", primaryMuscle: "chest", secondaryMuscles: ["triceps"], equipment: "machine", isCompound: true },
  { name: "Push-Up", primaryMuscle: "chest", secondaryMuscles: ["triceps", "shoulders", "core"], equipment: "bodyweight", isCompound: true },
  { name: "Dip (Chest Lean)", primaryMuscle: "chest", secondaryMuscles: ["triceps", "shoulders"], equipment: "bodyweight", isCompound: true },

  // Back
  { name: "Conventional Deadlift", primaryMuscle: "back", secondaryMuscles: ["hamstrings", "glutes", "core"], equipment: "barbell", isCompound: true },
  { name: "Barbell Bent-Over Row", primaryMuscle: "back", secondaryMuscles: ["biceps", "core"], equipment: "barbell", isCompound: true },
  { name: "Pull-Up", primaryMuscle: "back", secondaryMuscles: ["biceps"], equipment: "bodyweight", isCompound: true },
  { name: "Chin-Up", primaryMuscle: "back", secondaryMuscles: ["biceps"], equipment: "bodyweight", isCompound: true },
  { name: "Lat Pulldown", primaryMuscle: "back", secondaryMuscles: ["biceps"], equipment: "cable", isCompound: true },
  { name: "Seated Cable Row", primaryMuscle: "back", secondaryMuscles: ["biceps"], equipment: "cable", isCompound: true },
  { name: "Single-Arm Dumbbell Row", primaryMuscle: "back", secondaryMuscles: ["biceps"], equipment: "dumbbell", isCompound: true },
  { name: "Chest-Supported Machine Row", primaryMuscle: "back", secondaryMuscles: ["biceps"], equipment: "machine", isCompound: true },
  { name: "Straight-Arm Pulldown", primaryMuscle: "back", secondaryMuscles: [], equipment: "cable", isCompound: false },

  // Shoulders
  { name: "Overhead Barbell Press", primaryMuscle: "shoulders", secondaryMuscles: ["triceps", "core"], equipment: "barbell", isCompound: true },
  { name: "Seated Dumbbell Shoulder Press", primaryMuscle: "shoulders", secondaryMuscles: ["triceps"], equipment: "dumbbell", isCompound: true },
  { name: "Dumbbell Lateral Raise", primaryMuscle: "shoulders", secondaryMuscles: [], equipment: "dumbbell", isCompound: false },
  { name: "Cable Lateral Raise", primaryMuscle: "shoulders", secondaryMuscles: [], equipment: "cable", isCompound: false },
  { name: "Face Pull", primaryMuscle: "shoulders", secondaryMuscles: ["back"], equipment: "cable", isCompound: false },
  { name: "Reverse Pec Deck", primaryMuscle: "shoulders", secondaryMuscles: ["back"], equipment: "machine", isCompound: false },

  // Legs — Quads, Hamstrings, Glutes, Calves
  { name: "Barbell Back Squat", primaryMuscle: "quads", secondaryMuscles: ["glutes", "core"], equipment: "barbell", isCompound: true },
  { name: "Front Squat", primaryMuscle: "quads", secondaryMuscles: ["glutes", "core"], equipment: "barbell", isCompound: true },
  { name: "Leg Press", primaryMuscle: "quads", secondaryMuscles: ["glutes"], equipment: "machine", isCompound: true },
  { name: "Hack Squat", primaryMuscle: "quads", secondaryMuscles: ["glutes"], equipment: "machine", isCompound: true },
  { name: "Bulgarian Split Squat", primaryMuscle: "quads", secondaryMuscles: ["glutes", "hamstrings"], equipment: "dumbbell", isCompound: true },
  { name: "Walking Lunge", primaryMuscle: "quads", secondaryMuscles: ["glutes"], equipment: "dumbbell", isCompound: true },
  { name: "Leg Extension", primaryMuscle: "quads", secondaryMuscles: [], equipment: "machine", isCompound: false },
  { name: "Romanian Deadlift", primaryMuscle: "hamstrings", secondaryMuscles: ["glutes", "back"], equipment: "barbell", isCompound: true },
  { name: "Dumbbell Romanian Deadlift", primaryMuscle: "hamstrings", secondaryMuscles: ["glutes"], equipment: "dumbbell", isCompound: true },
  { name: "Lying Leg Curl", primaryMuscle: "hamstrings", secondaryMuscles: [], equipment: "machine", isCompound: false },
  { name: "Seated Leg Curl", primaryMuscle: "hamstrings", secondaryMuscles: [], equipment: "machine", isCompound: false },
  { name: "Barbell Hip Thrust", primaryMuscle: "glutes", secondaryMuscles: ["hamstrings"], equipment: "barbell", isCompound: true },
  { name: "Standing Calf Raise", primaryMuscle: "calves", secondaryMuscles: [], equipment: "machine", isCompound: false },
  { name: "Seated Calf Raise", primaryMuscle: "calves", secondaryMuscles: [], equipment: "machine", isCompound: false },

  // Arms — Biceps & Triceps
  { name: "Barbell Curl", primaryMuscle: "biceps", secondaryMuscles: [], equipment: "barbell", isCompound: false },
  { name: "Dumbbell Curl", primaryMuscle: "biceps", secondaryMuscles: [], equipment: "dumbbell", isCompound: false },
  { name: "Incline Dumbbell Curl", primaryMuscle: "biceps", secondaryMuscles: [], equipment: "dumbbell", isCompound: false },
  { name: "Hammer Curl", primaryMuscle: "biceps", secondaryMuscles: [], equipment: "dumbbell", isCompound: false },
  { name: "Cable Curl", primaryMuscle: "biceps", secondaryMuscles: [], equipment: "cable", isCompound: false },
  { name: "Cable Tricep Pushdown", primaryMuscle: "triceps", secondaryMuscles: [], equipment: "cable", isCompound: false },
  { name: "Overhead Cable Tricep Extension", primaryMuscle: "triceps", secondaryMuscles: [], equipment: "cable", isCompound: false },
  { name: "Skull Crusher", primaryMuscle: "triceps", secondaryMuscles: [], equipment: "barbell", isCompound: false },
  { name: "Close-Grip Bench Press", primaryMuscle: "triceps", secondaryMuscles: ["chest"], equipment: "barbell", isCompound: true },

  // Core & Athletic
  { name: "Hanging Leg Raise", primaryMuscle: "core", secondaryMuscles: [], equipment: "bodyweight", isCompound: false },
  { name: "Cable Crunch", primaryMuscle: "core", secondaryMuscles: [], equipment: "cable", isCompound: false },
  { name: "Plank", primaryMuscle: "core", secondaryMuscles: [], equipment: "bodyweight", isCompound: false },
  { name: "Ab Wheel Rollout", primaryMuscle: "core", secondaryMuscles: [], equipment: "bodyweight", isCompound: false },
  { name: "Farmer's Carry", primaryMuscle: "full_body", secondaryMuscles: ["core", "shoulders"], equipment: "dumbbell", isCompound: true },
  { name: "Kettlebell Swing", primaryMuscle: "full_body", secondaryMuscles: ["hamstrings", "glutes", "core"], equipment: "kettlebell", isCompound: true },
];

async function main() {
  const db = getDb();
  if (!db) {
    console.error("DATABASE_URL is not configured. Copy .env.example to .env.local and try again.");
    process.exit(1);
  }

  await db
    .insert(exercises)
    .values(CORE_EXERCISES.map((ex) => ({ ...ex, userId: null })))
    .onConflictDoNothing();

  console.log(`Seeded ${CORE_EXERCISES.length} core exercises (existing rows skipped).`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
