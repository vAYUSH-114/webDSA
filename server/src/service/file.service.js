import { eq, and } from "drizzle-orm";
import { db } from "../db.js";
import { files } from "../schema/file.js";

export async function createFileService(data) {
    const [file] = await db
        .insert(files)
        .values({ ...data, content: "" })
        .returning();

    return file;
}

export async function renameFileService(id, name, workspaceId) {
    const [updateFile] = await db
        .update(files)
        .set({ name })
        .where(and(eq(files.id, id), eq(files.workspaceId, workspaceId)))
        .returning();

    return updateFile;
}

export async function deleteFileService(id, workspaceId) {
    const [file] = await db
        .delete(files)
        .where(and(eq(files.id, id), eq(files.workspaceId, workspaceId)))
        .returning();

    return file;
}

export async function getFileService(id, workspaceId) {
    const [file] = await db
        .select()
        .from(files)
        .where(and(eq(files.id, id), eq(files.workspaceId, workspaceId)));

    return file;
}

// when we write something in the existing file we need to save them 
export async function saveFileService(id, content, workspaceId) {
    const [file] = await db
        .update(files)
        .set({
            content,
            updatedAt: new Date(),
        })
        .where(and(eq(files.id, id), eq(files.workspaceId, workspaceId)))
        .returning();

    return file;
}
