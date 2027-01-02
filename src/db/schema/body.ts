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

export const weightLogs = pgTable(
  "weight_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    weightKg: numeric("weight_kg", { precision: 5, scale: 2 }).notNull(),
    isFasted: boolean("is_fasted").notNull().default(true),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("weight_logs_user_date_idx").on(table.userId, table.logDate),
  ]
);

export const bodyMeasurements = pgTable(
  "body_measurements",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    neckCm: numeric("neck_cm", { precision: 5, scale: 2 }),
    shouldersCm: numeric("shoulders_cm", { precision: 5, scale: 2 }),
    chestCm: numeric("chest_cm", { precision: 5, scale: 2 }),
    waistCm: numeric("waist_cm", { precision: 5, scale: 2 }),
    navelCm: numeric("navel_cm", { precision: 5, scale: 2 }),
    hipsCm: numeric("hips_cm", { precision: 5, scale: 2 }),
    leftArmCm: numeric("left_arm_cm", { precision: 5, scale: 2 }),
    rightArmCm: numeric("right_arm_cm", { precision: 5, scale: 2 }),
    leftThighCm: numeric("left_thigh_cm", { precision: 5, scale: 2 }),
    rightThighCm: numeric("right_thigh_cm", { precision: 5, scale: 2 }),
    calfCm: numeric("calf_cm", { precision: 5, scale: 2 }),
    bodyFatPct: numeric("body_fat_pct", { precision: 4, scale: 1 }),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("body_measurements_user_date_idx").on(table.userId, table.logDate)]
);

export const progressPhotos = pgTable(
  "progress_photos",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    angle: text("angle").notNull(), // front | side | back | other
    storagePath: text("storage_path").notNull(),
    fileSizeBytes: integer("file_size_bytes").notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("progress_photos_user_date_idx").on(table.userId, table.logDate)]
);
