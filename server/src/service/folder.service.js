import { eq } from 'drizzle-orm'
import { db } from '../db.js'

import { folders } from '../schema/folder.js'


export async function createFolderService(data) {
    const [folder] = await db.insert(folders).values(data).returning()
    return folder
}

export async function getFolderService(workspaceId) {
    return await db.select()
        .from(folders)
        .where(eq(folders.workspaceId, workspaceId));
}

export async function getFolderByIdService(folderId) {
    const [folder] = await db.select()
        .from(folders)
        .where(eq(folders.id, folderId));
    return folder;
}

export async function renameFolderService(folderId, name) {
    const [folder] = await db
        .update(folders)
        .set({ name }).where(eq(folders.id, folderId))
        .returning();

    return folder;
}

export async function deleteFolderService(folderId) {
    await db.delete(folders).where(eq(folders.id, folderId));
}