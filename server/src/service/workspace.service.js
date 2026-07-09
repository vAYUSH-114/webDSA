import { db } from "../db.js";
import { workspaces } from "../schema/workspace.js";
import { eq } from "drizzle-orm";
import { buildTree } from "./getStructure.js";
import { folders } from "../schema/folder.js";
import { files } from "../schema/file.js";

export async function createWorkspace(userId) {
    const [workspace] = await db
        .insert(workspaces)
        .values({
            userId,
            name: "My Workspace",
        })
        .returning();

    return workspace;
}

export async function getWorkspace(userId) {
    const [workspace] = await db.select().from(workspaces).where(eq(workspaces.userId, userId));

    return workspace;
}

export async function getWorkspaceTree(userId) {

    const [workspace] = await db
        .select()
        .from(workspaces)
        .where(eq(workspaces.userId, userId));

    if (!workspace) {
        return null;
    }

    const allFolders = await db
        .select()
        .from(folders)
        .where(eq(folders.workspaceId, workspace.id));

    const allFiles = await db
        .select()
        .from(files)
        .where(eq(files.workspaceId, workspace.id));

    return buildTree(workspace, allFolders, allFiles);
}


