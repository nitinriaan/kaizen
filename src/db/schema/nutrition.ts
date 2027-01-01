import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const foods = pgTable(
  "foods",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    name: text("name").notNull(),
    brand: text("brand"),
    servingLabel: text("serving_label").notNull(),
    calories: numeric("calories", { precision: 6, scale: 1 }).notNull(),
    proteinG: numeric("protein_g", { precision: 5, scale: 1 }).notNull(),
    carbsG: numeric("carbs_g", { precision: 5, scale: 1 }).notNull(),
    fatG: numeric("fat_g", { precision: 5, scale: 1 }).notNull(),
    isFavorite: boolean("is_favorite").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("foods_user_fav_idx").on(table.userId, table.isFavorite)]
);

export const mealLogs = pgTable(
  "meal_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    mealType: text("meal_type").notNull(), // breakfast | lunch | dinner | snack
    foodId: uuid("food_id").references(() => foods.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    servings: numeric("servings", { precision: 5, scale: 2 }).notNull().default("1"),
    calories: numeric("calories", { precision: 6, scale: 1 }).notNull(),
    proteinG: numeric("protein_g", { precision: 5, scale: 1 }).notNull(),
    carbsG: numeric("carbs_g", { precision: 5, scale: 1 }).notNull(),
    fatG: numeric("fat_g", { precision: 5, scale: 1 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("meal_logs_user_date_idx").on(table.userId, table.logDate)]
);

export const hydrationLogs = pgTable(
  "hydration_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull(),
    logDate: date("log_date").notNull(),
    amountMl: integer("amount_ml").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("hydration_logs_user_date_idx").on(table.userId, table.logDate)]
);
