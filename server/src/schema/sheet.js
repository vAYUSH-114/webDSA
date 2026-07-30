import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const sheet = pgTable("sheet", {
    id: serial("id").primaryKey(),

    title: text("title").notNull(),          // Arrays
    slug: text("slug").unique().notNull(),   // arrays

    description: text("description"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});