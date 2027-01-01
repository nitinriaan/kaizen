import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(), // References auth.users.id via SQL trigger/FK
  displayName: text("display_name").notNull().default(""),
  timezone: text("timezone").notNull().default("Asia/Kolkata"),
  unitWeight: text("unit_weight").notNull().default("kg"),
  unitLength: text("unit_length").notNull().default("cm"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const cycles = pgTable(
  "cycles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    name: text("name").notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date").notNull(),
    startWeightKg: numeric("start_weight_kg", { precision: 5, scale: 2 }),
    targetWeightKg: numeric("target_weight_kg", { precision: 5, scale: 2 }),
    focus: text("focus").notNull().default("recomp"), // cut | bulk | recomp | strength | endurance
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("cycles_user_active_idx").on(table.userId, table.isActive),
    index("cycles_user_start_idx").on(table.userId, table.startDate),
  ]
);

export const dailyTargets = pgTable(
  "daily_targets",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    effectiveFrom: date("effective_from").notNull(),
    calories: integer("calories").notNull().default(2200),
    proteinG: integer("protein_g").notNull().default(140),
    carbsG: integer("carbs_g").notNull().default(240),
    fatG: integer("fat_g").notNull().default(65),
    waterMl: integer("water_ml").notNull().default(3000),
    steps: integer("steps").notNull().default(10000),
    sleepHours: numeric("sleep_hours", { precision: 3, scale: 1 }).notNull().default("7.5"),
    workoutsPerWeek: integer("workouts_per_week").notNull().default(4),
    activeMinutesPerWeek: integer("active_minutes_per_week").notNull().default(150),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("daily_targets_user_effective_idx").on(table.userId, table.effectiveFrom),
  ]
);

export const milestones = pgTable(
  "milestones",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    cycleId: uuid("cycle_id").references(() => cycles.id, { onDelete: "set null" }),
    title: text("title").notNull(),
    category: text("category").notNull().default("weight"), // weight | strength | body | activity | habit
    targetValue: numeric("target_value", { precision: 8, scale: 2 }),
    currentValue: numeric("current_value", { precision: 8, scale: 2 }),
    unit: text("unit"),
    targetDate: date("target_date"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("milestones_user_cycle_idx").on(table.userId, table.cycleId)]
);

export const habits = pgTable(
  "habits",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    title: text("title").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("habits_user_active_idx").on(table.userId, table.isActive)]
);

export const habitLogs = pgTable(
  "habit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    habitId: uuid("habit_id")
      .notNull()
      .references(() => habits.id, { onDelete: "cascade" }),
    logDate: date("log_date").notNull(),
    completed: boolean("completed").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("habit_logs_habit_date_idx").on(table.habitId, table.logDate),
    index("habit_logs_user_date_idx").on(table.userId, table.logDate),
  ]
);
