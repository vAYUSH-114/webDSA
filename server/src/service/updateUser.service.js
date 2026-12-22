import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { users } from "../schema/schema.js";

function createHttpError(statusCode, message) {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
}

export async function editProfile(userId, updatedData = {}) {
    if (!updatedData || typeof updatedData !== "object") {
        throw createHttpError(400, "Invalid update payload.");
    }

    const [existingUser] = await db
        .select()
        .from(users)
        .where(eq(users.id, userId));

    if (!existingUser) {
        throw createHttpError(404, "User not found.");
    }

    if (
        updatedData.email !== undefined &&
        String(updatedData.email).trim().toLowerCase() !== existingUser.email
    ) {
        throw createHttpError(400, "Email address cannot be changed.");
    }

    const fieldsToUpdate = {};

    if (updatedData.name !== undefined) {
        if (typeof updatedData.name !== "string" || !updatedData.name.trim()) {
            throw createHttpError(400, "Name cannot be empty.");
        }
        const trimmedName = updatedData.name.trim();
        if (trimmedName.length > 100) {
            throw createHttpError(400, "Name must be 100 characters or fewer.");
        }
        fieldsToUpdate.name = trimmedName;
    }

    if (updatedData.newPassword !== undefined && updatedData.newPassword !== "") {
        if (typeof updatedData.newPassword !== "string" || updatedData.newPassword.length < 6) {
            throw createHttpError(400, "New password must be at least 6 characters.");
        }
        if (!updatedData.currentPassword || typeof updatedData.currentPassword !== "string") {
            throw createHttpError(400, "Current password is required to change your password.");
        }
        const isCurrentValid = await bcrypt.compare(
            updatedData.currentPassword,
            existingUser.passwordHash
        );
        if (!isCurrentValid) {
            throw createHttpError(400, "Current password is incorrect.");
        }
        fieldsToUpdate.passwordHash = await bcrypt.hash(updatedData.newPassword, 10);
    }

    if (Object.keys(fieldsToUpdate).length === 0) {
        return {
            id: existingUser.id,
            name: existingUser.name,
            email: existingUser.email,
            createdAt: existingUser.createdAt,
        };
    }

    const [updatedUser] = await db
        .update(users)
        .set(fieldsToUpdate)
        .where(eq(users.id, userId))
        .returning({
            id: users.id,
            name: users.name,
            email: users.email,
            createdAt: users.createdAt,
        });

    return updatedUser;
}
