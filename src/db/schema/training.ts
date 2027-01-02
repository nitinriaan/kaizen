import { sql } from "drizzle-orm";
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

export const exercises = pgTable(
  "exercises",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id"), // NULL = global seeded exercise library
    name: text("name").notNull(),
    primaryMuscle: text("primary_muscle").notNull(),
    secondaryMuscles: text("secondary_muscles").array().notNull().default([]),
    equipment: text("equipment").notNull(),
    isCompound: boolean("is_compound").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("exercises_user_muscle_idx").on(table.userId, table.primaryMuscle),
    uniqueIndex("exercises_global_name_idx")
      .on(table.name, table.equipment)
      .where(sql`user_id IS NULL`),
  ]
);

export const workoutTemplates = pgTable(
  "workout_templates",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    sortOrder: integer("sort_order").notNull().default(0),
    isArchived: boolean("is_archived").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("workout_templates_user_idx").on(table.userId, table.isArchived)]
);

export const workoutTemplateExercises = pgTable(
  "workout_template_exercises",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    templateId: uuid("template_id")
      .notNull()
      .references(() => workoutTemplates.id, { onDelete: "cascade" }),
    exerciseId: uuid("exercise_id")
      .notNull()
      .references(() => exercises.id, { onDelete: "cascade" }),
    sortOrder: integer("sort_order").notNull().default(0),
    targetSets: integer("target_sets").notNull().default(3),
    targetRepMin: integer("target_rep_min").notNull().default(8),
    targetRepMax: integer("target_rep_max").notNull().default(12),
    restSeconds: integer("rest_seconds").notNull().default(90),
  },
  (table) => [index("template_exercises_template_idx").on(table.templateId, table.sortOrder)]
);

export const workoutSessions = pgTable(
  "workout_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    templateId: uuid("template_id").references(() => workoutTemplates.id, { onDelete: "set null" }),
    title: text("title").notNull(),
    logDate: date("log_date").notNull(),
    startedAt: timestamp("started_at", { withTimezone: true }).defaultNow().notNull(),
    endedAt: timestamp("ended_at", { withTimezone: true }),
    durationMinutes: integer("duration_minutes"),
    totalVolumeKg: numeric("total_volume_kg", { precision: 10, scale: 2 }).notNull().default("0"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("workout_sessions_user_date_idx").on(table.userId, table.logDate)]
);

export const workoutSets = pgTable(
  "workout_sets",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => workoutSessions.id, { onDelete: "cascade" }),
    exerciseId: uuid("exercise_id")
      .notNull()
      .references(() => exercises.id, { onDelete: "restrict" }),
    setNumber: integer("set_number").notNull(),
    setType: text("set_type").notNull().default("working"), // warmup | working | drop | failure
    weightKg: numeric("weight_kg", { precision: 6, scale: 2 }).notNull(),
    reps: integer("reps").notNull(),
    rpe: numeric("rpe", { precision: 3, scale: 1 }),
    estimated1rmKg: numeric("estimated_1rm_kg", { precision: 6, scale: 2 }).notNull(),
    isPr: boolean("is_pr").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("workout_sets_session_idx").on(table.sessionId, table.setNumber),
    index("workout_sets_user_exercise_created_idx").on(
      table.userId,
      table.exerciseId,
      table.createdAt
    ),
  ]
);
