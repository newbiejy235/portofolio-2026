import {
  integer,
  pgTable,
  varchar,
  PgEnum,
  pgEnum,
  text,
} from "drizzle-orm/pg-core";

export const status = pgEnum("status", ["active", "inActive"]);

export const mpThree = pgTable("mp_three", {
  mp_id: integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  status: status().default("inActive").notNull(),
  title: varchar({ length: 255 }).notNull(),
  record: text().notNull(),
  publicId: text().notNull(),
});

export const badges = pgTable("badges", {
  badges_id: integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  status: status().default("active").notNull(),
  logo: text().notNull(),
  description: text().notNull(),
  color: text().notNull(),
});

export const aboutMe = pgTable("about", {
  about_id: integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  title: varchar({ length: 100 }),
  description: varchar({ length: 255 }).notNull(),
  img_url: text().notNull(),
  publicId: text().notNull(),
  status: status().default("inActive").notNull(),
});
