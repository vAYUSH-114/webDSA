import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { files } from "../schema/file.js";

export async function createFileService(data) {
    const [file] = await db
        .insert(files)
        .values({ ...data, content: "" })
        .returning();

    return file;
}

export async function renameFileService(id, name) {
    const [updateFile] = await db.update(files).set({ name }).where(eq(files.id, id))
        .returning();

    return updateFile;
}
export async function deleteFileService(id) {

    const [file] = await db
        .delete(files)
        .where(eq(files.id, id))
        .returning();

    return file;

}

export async function getFileService(id) {

    const [file] = await db
        .select()
        .from(files)
        .where(eq(files.id, id));

    return file;

}

// when we write something in the existing file we need to save them 
export async function saveFileService(id, content) {

    const [file] = await db
        .update(files)
        .set({
            content,
            updatedAt: new Date(),
        })
        .where(eq(files.id, id))
        .returning();

    return file;

}
