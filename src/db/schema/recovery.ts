import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export interface ActivityMetadata {
  format?: "singles" | "doubles";
  gamesPlayed?: number;
  gamesWon?: number;
  opponent?: string;
  court?: string;
}

export const recoveryLogs = pgTable(
  "recovery_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    sleepHours: numeric("sleep_hours", { precision: 3, scale: 1 }),
    sleepQuality: smallint("sleep_quality"),
    fatigue: smallint("fatigue"),
    soreness: smallint("soreness"),
    stress: smallint("stress"),
    isRestDay: boolean("is_rest_day").notNull().default(false),
    readinessScore: smallint("readiness_score"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("recovery_logs_user_date_idx").on(table.userId, table.logDate)]
);

export const stepLogs = pgTable(
  "step_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    steps: integer("steps").notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("step_logs_user_date_idx").on(table.userId, table.logDate)]
);

export const activitySessions = pgTable(
  "activity_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    activityType: text("activity_type").notNull(), // badminton | running | walking | cycling | hiit | incline_walk | swimming | other
    durationMinutes: integer("duration_minutes").notNull(),
    intensity: smallint("intensity").notNull().default(3),
    distanceKm: numeric("distance_km", { precision: 6, scale: 2 }),
    avgHr: integer("avg_hr"),
    estCalories: integer("est_calories"),
    metadata: jsonb("metadata").$type<ActivityMetadata>(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("activity_sessions_user_date_idx").on(table.userId, table.logDate)]
);
