import {
    pgTable,
    serial,
    integer,
    text,
    timestamp,
} from "drizzle-orm/pg-core";

import { sheet } from "./sheet.js";
import { users } from "./schema.js";

export const comments = pgTable("comments", {

    id: serial("id").primaryKey(),

    sheetId: integer("sheet_id")
        .notNull()
        .references(() => sheet.id, {
            onDelete: "cascade",
        }),

    userId: integer("user_id")
        .notNull()
        .references(() => users.id, {
            onDelete: "cascade",
        }),

    // NULL = top level comment
    // value = reply to another comment
    parentCommentId: integer("parent_comment_id")
        .references(() => comments.id, {
            onDelete: "cascade",
        }),

    comment: text("comment").notNull(),

    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),

    updatedAt: timestamp("updated_at")
        .defaultNow()
        .notNull(),

});