import { z } from "zod";

/** Canonical calendar date stored in user's local timezone (YYYY-MM-DD). */
export const logDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format");

export const weightUnitSchema = z.enum(["kg", "lb"]);
export const lengthUnitSchema = z.enum(["cm", "in"]);

export const ratingSchema = z.number().int().min(1).max(5);

export const positiveMetricSchema = z.number().finite().positive();
export const nonNegativeMetricSchema = z.number().finite().min(0);

export type WeightUnit = z.infer<typeof weightUnitSchema>;
export type LengthUnit = z.infer<typeof lengthUnitSchema>;
