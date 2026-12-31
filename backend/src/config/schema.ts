import { sql } from "drizzle-orm";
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

export const project = pgTable("project", {
  project_id: integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  title: varchar({ length: 100 }).notNull(),
  logo: varchar({ length: 255 }).notNull(),
  cover: text().notNull(),
  description: varchar({ length: 255 }).notNull(),
  images: text("images")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),

  status: status().default("inActive").notNull(),
  categories: text("categories")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),

  preview: text("preview")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  githubUrl: text(),
  webUrl: text(),
});

export const galleryType = pgEnum("galleryType", ["image", "video"]);

export const galerry = pgTable("galerry", {
  galerry_id: integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  type: galleryType().notNull(),
  gallery_url: text().notNull(),
  publicId: text().notNull(),
  title: varchar({ length: 100 }).notNull(),
  description: varchar({ length: 255 }).notNull(),
});

export const galerryCaraousel = pgTable("galerryCaraousel", {
  caraousel_id: integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  image_url: text().notNull(),
  publicId: text().notNull(),
  title: varchar({ length: 100 }).notNull(),
});
