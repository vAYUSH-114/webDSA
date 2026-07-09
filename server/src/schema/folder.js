import {
    pgTable,
    serial,
    integer,
    text,
    timestamp,
    foreignKey,
} from "drizzle-orm/pg-core";

import { workspaces } from "./workspace.js";

export const folders = pgTable(
    "folders",
    {
        id: serial("id").primaryKey(),

        workspaceId: integer("workspace_id")
            .references(() => workspaces.id, {
                onDelete: "cascade",
            })
            .notNull(),

        parentFolderId: integer("parent_folder_id"),

        name: text("name").notNull(),

        createdAt: timestamp("created_at")
            .defaultNow()
            .notNull(),
    },
    (table) => [
        foreignKey({
            columns: [table.parentFolderId],
            foreignColumns: [table.id],
            name: "folders_parent_folder_fk",
        }).onDelete("cascade"),
    ]
);