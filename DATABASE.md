# KAIZEN — Database Schema (PostgreSQL)

All tables use **UUID primary keys** (except lookup tables where convenient), **metric canonical units** (`kg`, `cm`, `ml`, `km`, `kcal`, `g`), and **strict Row Level Security (RLS)** keyed on `user_id = auth.uid()`.

---

## Entity Overview

```mermaid
erDiagram
    PROFILES ||--o{ CYCLES : owns
    CYCLES ||--o{ MILESTONES : tracks
    PROFILES ||--o{ DAILY_TARGETS : sets
    PROFILES ||--o{ HABITS : defines
    HABITS ||--o{ HABIT_LOGS : records

    PROFILES ||--o{ EXERCISES : customizes
    PROFILES ||--o{ WORKOUT_TEMPLATES : builds
    WORKOUT_TEMPLATES ||--o{ WORKOUT_TEMPLATE_EXERCISES : includes
    PROFILES ||--o{ WORKOUT_SESSIONS : logs
    WORKOUT_SESSIONS ||--o{ WORKOUT_SETS : contains
    EXERCISES ||--o{ WORKOUT_SETS : references

    PROFILES ||--o{ FOODS : saves
    PROFILES ||--o{ MEAL_LOGS : logs
    PROFILES ||--o{ HYDRATION_LOGS : drinks

    PROFILES ||--o{ WEIGHT_LOGS : weighs
    PROFILES ||--o{ BODY_MEASUREMENTS : measures
    PROFILES ||--o{ PROGRESS_PHOTOS : uploads

    PROFILES ||--o{ RECOVERY_LOGS : tracks
    PROFILES ||--o{ STEP_LOGS : walks
    PROFILES ||--o{ ACTIVITY_SESSIONS : performs
```

---

## Table Definitions

### 1. Core & Goals

- **`profiles`**
  - `id` (uuid, PK → `auth.users.id`)
  - `display_name` (text)
  - `timezone` (text, default `'Asia/Kolkata'`)
  - `unit_weight` (`'kg' | 'lb'`, default `'kg'`)
  - `unit_length` (`'cm' | 'in'`, default `'cm'`)
  - `created_at` (timestamptz)

- **`cycles`** *(16-week transformation cycles)*
  - `id` (uuid, PK)
  - `user_id` (uuid, FK, indexed)
  - `name` (text — e.g. `"KAIZEN Cycle 1"`)
  - `start_date` (date)
  - `end_date` (date — default `start_date + 111 days`)
  - `start_weight_kg` (numeric(5,2))
  - `target_weight_kg` (numeric(5,2))
  - `focus` (text — `'cut' | 'bulk' | 'recomp' | 'strength' | 'endurance'`)
  - `is_active` (boolean)
  - `created_at` (timestamptz)

- **`daily_targets`** *(versioned by effective date so historical adherence stays accurate)*
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `effective_from` (date)
  - `calories` (int)
  - `protein_g` (int)
  - `carbs_g` (int)
  - `fat_g` (int)
  - `water_ml` (int, default `3000`)
  - `steps` (int, default `10000`)
  - `sleep_hours` (numeric(3,1), default `7.5`)
  - `workouts_per_week` (int, default `4`)
  - `active_minutes_per_week` (int, default `150`)

- **`milestones`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `cycle_id` (uuid, FK → `cycles.id`, nullable)
  - `title` (text)
  - `category` (`'weight' | 'strength' | 'body' | 'activity' | 'habit'`)
  - `target_value` (numeric(8,2), nullable)
  - `current_value` (numeric(8,2), nullable)
  - `unit` (text, nullable)
  - `target_date` (date, nullable)
  - `completed_at` (timestamptz, nullable)

- **`habits`** & **`habit_logs`**
  - `habits`: `id`, `user_id`, `title`, `sort_order`, `is_active`, `created_at`
  - `habit_logs`: `id`, `user_id`, `habit_id`, `log_date` (date), `completed` (boolean) — unique `(habit_id, log_date)`

---

### 2. Training Module

- **`exercises`**
  - `id` (uuid, PK)
  - `user_id` (uuid, nullable — `NULL` for global seeded library)
  - `name` (text)
  - `primary_muscle` (text — `chest`, `back`, `shoulders`, `quads`, `hamstrings`, `glutes`, `biceps`, `triceps`, `core`, `calves`, `full_body`)
  - `secondary_muscles` (text[])
  - `equipment` (text — `barbell`, `dumbbell`, `machine`, `cable`, `bodyweight`, `kettlebell`)
  - `is_compound` (boolean)
  - `created_at` (timestamptz)

- **`workout_templates`** & **`workout_template_exercises`**
  - `workout_templates`: `id`, `user_id`, `name`, `description`, `sort_order`, `is_archived`
  - `workout_template_exercises`: `id`, `template_id`, `exercise_id`, `sort_order`, `target_sets`, `target_rep_min`, `target_rep_max`, `rest_seconds`

- **`workout_sessions`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK, indexed)
  - `template_id` (uuid, FK, nullable)
  - `title` (text)
  - `log_date` (date, indexed)
  - `started_at` (timestamptz)
  - `ended_at` (timestamptz, nullable)
  - `duration_minutes` (int, nullable)
  - `total_volume_kg` (numeric(10,2), default `0`)
  - `notes` (text, nullable)

- **`workout_sets`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `session_id` (uuid, FK → `workout_sessions.id` ON DELETE CASCADE)
  - `exercise_id` (uuid, FK → `exercises.id`)
  - `set_number` (int)
  - `set_type` (`'warmup' | 'working' | 'drop' | 'failure'`, default `'working'`)
  - `weight_kg` (numeric(6,2))
  - `reps` (int)
  - `rpe` (numeric(3,1), nullable)
  - `estimated_1rm_kg` (numeric(6,2)) *(stored on write via Epley formula)*
  - `is_pr` (boolean, default `false`)
  - `created_at` (timestamptz)

---

### 3. Nutrition Module

- **`foods`** *(personal reusable food & meal library)*
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `name` (text)
  - `brand` (text, nullable)
  - `serving_label` (text — e.g. `"1 scoop (30g)"`, `"2 rotis"`, `"100g cooked"`)
  - `calories` (numeric(6,1))
  - `protein_g` (numeric(5,1))
  - `carbs_g` (numeric(5,1))
  - `fat_g` (numeric(5,1))
  - `is_favorite` (boolean, default `false`)

- **`meal_logs`** *(snapshot macros on write so editing a food never alters history)*
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date, indexed)
  - `meal_type` (`'breakfast' | 'lunch' | 'dinner' | 'snack'`)
  - `food_id` (uuid, FK, nullable — null for quick-add)
  - `name` (text)
  - `servings` (numeric(5,2), default `1`)
  - `calories` (numeric(6,1))
  - `protein_g` (numeric(5,1))
  - `carbs_g` (numeric(5,1))
  - `fat_g` (numeric(5,1))
  - `created_at` (timestamptz)

- **`hydration_logs`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date, indexed)
  - `amount_ml` (int)
  - `created_at` (timestamptz)

---

### 4. Body Module

- **`weight_logs`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date) — unique `(user_id, log_date)`
  - `weight_kg` (numeric(5,2))
  - `is_fasted` (boolean, default `true`)
  - `notes` (text, nullable)

- **`body_measurements`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date, indexed)
  - `neck_cm`, `shoulders_cm`, `chest_cm`, `waist_cm`, `navel_cm`, `hips_cm` (numeric(5,2), nullable)
  - `left_arm_cm`, `right_arm_cm`, `left_thigh_cm`, `right_thigh_cm`, `calf_cm` (numeric(5,2), nullable)
  - `body_fat_pct` (numeric(4,1), nullable)
  - `notes` (text, nullable)

- **`progress_photos`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date, indexed)
  - `angle` (`'front' | 'side' | 'back' | 'other'`)
  - `storage_path` (text — e.g. `{user_id}/{YYYY-MM-DD}/{angle}-{uuid}.webp`)
  - `file_size_bytes` (int)
  - `notes` (text, nullable)
  - `created_at` (timestamptz)

---

### 5. Recovery & Activity Modules

- **`recovery_logs`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date) — unique `(user_id, log_date)`
  - `sleep_hours` (numeric(3,1), nullable)
  - `sleep_quality` (smallint 1–5, nullable)
  - `fatigue` (smallint 1–5, nullable — 5 = very fatigued)
  - `soreness` (smallint 1–5, nullable)
  - `stress` (smallint 1–5, nullable)
  - `is_rest_day` (boolean, default `false`)
  - `readiness_score` (smallint 0–100, nullable)
  - `notes` (text, nullable)

- **`step_logs`**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date) — unique `(user_id, log_date)`
  - `steps` (int)
  - `updated_at` (timestamptz)

- **`activity_sessions`** *(cardio + badminton)*
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `log_date` (date, indexed)
  - `activity_type` (`'badminton' | 'running' | 'walking' | 'cycling' | 'hiit' | 'incline_walk' | 'swimming' | 'other'`)
  - `duration_minutes` (int)
  - `intensity` (smallint 1–5)
  - `distance_km` (numeric(6,2), nullable)
  - `avg_hr` (int, nullable)
  - `est_calories` (int, nullable)
  - `metadata` (jsonb, nullable — e.g. badminton `{ "format": "singles", "games_played": 3, "games_won": 2, "opponent": "Rahul" }`)
  - `notes` (text, nullable)
  - `created_at` (timestamptz)

---

## Key Computed Formulas

- **Estimated 1RM (Epley):**
  - If `reps = 1`: `weight_kg`
  - Else: `weight_kg * (1 + reps / 30)`
- **7-Day Rolling Weight Average:**
  - `AVG(weight_kg) OVER (ORDER BY log_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`
- **Daily Readiness Score (0–100):**
  - Sleep duration (35 pts) + sleep quality (25 pts) + inverse fatigue (20 pts) + inverse soreness (10 pts) + inverse stress (10 pts)
- **Consistency Score (%):**
  - `(completed habit checks / total scheduled habit checks) × 100`

---

## Key Indexes

- Composite `(user_id, log_date DESC)` on all daily/session log tables
- `(user_id, exercise_id, created_at DESC)` on `workout_sets` for instant previous-session & PR lookup
- `(user_id, is_active)` on `cycles`

## Row Level Security (RLS) Policy Pattern

```sql
ALTER TABLE <table_name> ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own rows"
ON <table_name>
FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

For `exercises`, allow `SELECT` when `user_id IS NULL OR auth.uid() = user_id`, and allow `INSERT/UPDATE/DELETE` only when `auth.uid() = user_id`.
