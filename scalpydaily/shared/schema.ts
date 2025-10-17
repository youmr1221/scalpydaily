import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Scalp Log Schema
export const scalpLogs = pgTable("scalp_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  itchLevel: integer("itch_level").notNull(),
  flakesSeverity: integer("flakes_severity").notNull(),
  oilinessLevel: integer("oiliness_level").notNull(),
  hairShedding: integer("hair_shedding").notNull(),
  notes: text("notes"),
});

export const insertScalpLogSchema = createInsertSchema(scalpLogs).omit({
  id: true,
});

export type InsertScalpLog = z.infer<typeof insertScalpLogSchema>;
export type ScalpLog = typeof scalpLogs.$inferSelect;

// Wash Log Schema
export const washLogs = pgTable("wash_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  washType: text("wash_type").notNull(), // "none" | "water" | "normal" | "medicated"
  usedConditioner: integer("used_conditioner").notNull(), // 0 or 1 (boolean)
});

export const insertWashLogSchema = createInsertSchema(washLogs).omit({
  id: true,
});

export type InsertWashLog = z.infer<typeof insertWashLogSchema>;
export type WashLog = typeof washLogs.$inferSelect;

// Oiling Log Schema
export const oilingLogs = pgTable("oiling_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: date("date").notNull(),
  oilingLevel: integer("oiling_level").notNull(),
  oilUsed: text("oil_used").notNull(),
});

export const insertOilingLogSchema = createInsertSchema(oilingLogs).omit({
  id: true,
});

export type InsertOilingLog = z.infer<typeof insertOilingLogSchema>;
export type OilingLog = typeof oilingLogs.$inferSelect;

// User preferences for notifications
export const userPreferences = pgTable("user_preferences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  scalpReminderEnabled: integer("scalp_reminder_enabled").notNull().default(1),
  scalpReminderTime: text("scalp_reminder_time").notNull().default("09:00"),
  washReminderEnabled: integer("wash_reminder_enabled").notNull().default(1),
  washReminderTime: text("wash_reminder_time").notNull().default("20:00"),
});

export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({
  id: true,
});

export type InsertUserPreferences = z.infer<typeof insertUserPreferencesSchema>;
export type UserPreferences = typeof userPreferences.$inferSelect;
