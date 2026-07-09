import {
    pgTable,
    serial,
    integer,
    text,
    timestamp,
    boolean,
} from "drizzle-orm/pg-core";

import { folders } from "./folder.js";
import { workspaces } from "./workspace.js";

export const files = pgTable("files", {
    id: serial("id").primaryKey(),

    workspaceId: integer("workspace_id")
        .references(() => workspaces.id, {
            onDelete: "cascade",
        })
        .notNull(),

    folderId: integer("folder_id")
        .references(() => folders.id, {
            onDelete: "cascade",
        }),

    // File name without extension
    name: text("name").notNull(),

    // cpp, py, java, txt, md ...
    extension: text("extension")
        .default("cpp")
        .notNull(),

    // Monaco language
    language: text("language")
        .default("cpp")
        .notNull(),

    // File contents
    content: text("content")
        .default("")
        .notNull(),

    // for a perticular directry restoring the last opend session
    isOpen: boolean("is_open")
        .default(false)
        .notNull(),

    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),

    updatedAt: timestamp("updated_at")
        .defaultNow()
        .notNull(),
});