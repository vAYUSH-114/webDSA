import { and, eq } from "drizzle-orm";
import { db } from "../db.js";
import { comments } from "../schema/comment.js";
import { users } from "../schema/schema.js";

export async function getCommentsService(sheetId) {
    const data = await db
        .select({
            id: comments.id,
            sheetId: comments.sheetId,
            userId: comments.userId,
            userName: users.name,
            parentCommentId: comments.parentCommentId,
            comment: comments.comment,
            createdAt: comments.createdAt,
            updatedAt: comments.updatedAt,
        })
        .from(comments)
        .leftJoin(users, eq(comments.userId, users.id))
        .where(eq(comments.sheetId, sheetId));

    return data;
}


export async function postCommentService(commentData, sheetId, userId) {

    const [comment] = await db
        .insert(comments)
        .values({
            ...commentData,
            sheetId,
            userId,
        })
        .returning();

    return comment;
}


export async function deleteCommentService(commentId, userId) {

    const [comment] = await db
        .delete(comments)
        .where(
            and(
                eq(comments.id, commentId),
                eq(comments.userId, userId)
            )
        )
        .returning();

    return comment;
}

export async function editCommentService(commentId, userId, commentData) {

    const [comment] = await db
        .update(comments)
        .set({
            ...commentData,
        })
        .where(
            and(
                eq(comments.id, commentId),
                eq(comments.userId, userId)
            )
        )
        .returning();

    return comment;
}

export async function replyCommentService(parentCommentId, sheetId, userId, comment) {

    const [reply] = await db
        .insert(comments)
        .values({
            parentCommentId,
            sheetId,
            userId,
            comment,
        })
        .returning();

    return reply;
}