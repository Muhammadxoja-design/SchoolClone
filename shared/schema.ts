import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  className: varchar("class_name", { length: 10 }).notNull(),
  gender: varchar("gender", { length: 10 }).notNull(),
  birthDate: text("birth_date"),
  phone: text("phone"),
  address: text("address"),
  studentId: text("student_id").unique(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const classes = pgTable("classes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 10 }).notNull().unique(),
  teacherName: text("teacher_name").notNull(),
  studentCount: integer("student_count").default(0),
  maleCount: integer("male_count").default(0),
  femaleCount: integer("female_count").default(0),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const teachers = pgTable("teachers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  className: varchar("class_name", { length: 10 }),
  experience: integer("experience").default(0),
  phone: text("phone"),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
  createdAt: true,
});

export const insertClassSchema = createInsertSchema(classes).omit({
  id: true,
  createdAt: true,
});

export const insertTeacherSchema = createInsertSchema(teachers).omit({
  id: true,
  createdAt: true,
});

export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Student = typeof students.$inferSelect;
export type InsertClass = z.infer<typeof insertClassSchema>;
export type Class = typeof classes.$inferSelect;
export type InsertTeacher = z.infer<typeof insertTeacherSchema>;
export type Teacher = typeof teachers.$inferSelect;
