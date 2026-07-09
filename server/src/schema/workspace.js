import {
    pgTable,
    serial,
    integer,
    text,
    timestamp,
} from "drizzle-orm/pg-core";

import { users } from "./schema.js";

export const workspaces = pgTable("workspaces", {
    id: serial("id").primaryKey(),

    userId: integer("user_id")
        .references(() => users.id, {
            onDelete: "cascade",
        })
        .notNull()
        .unique(),

    name: text("name").notNull(),

    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),
});