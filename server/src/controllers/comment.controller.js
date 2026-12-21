import { db } from "../db.js";
import { sheet } from "../schema/sheet.js";
import { eq } from "drizzle-orm";
import {
    getCommentsService,
    postCommentService,
    editCommentService,
    deleteCommentService,
    replyCommentService,
} from "../service/comment.service.js";


// Helper function to find or create sheet dynamically based on id/slug
async function resolveSheetId(sheetIdentifier) {
    let numericId = Number(sheetIdentifier);
    if (!isNaN(numericId)) {
        return numericId;
    }

    // It's a string slug (e.g. "arrays")
    const slug = String(sheetIdentifier);
    let [dbSheet] = await db.select().from(sheet).where(eq(sheet.slug, slug));

    if (!dbSheet) {
        const title = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        [dbSheet] = await db.insert(sheet).values({
            title,
            slug,
            description: `Problem sheet for ${title}`
        }).returning();
    }

    return dbSheet.id;
}

export async function getComments(req, res) {
    try {
        const { sheetId } = req.params;
        const resolvedId = await resolveSheetId(sheetId);
        const commentsList = await getCommentsService(resolvedId);

        return res.status(200).json({
            success: true,
            comments: commentsList,
            sheetId: resolvedId,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch comments.",
        });
    }
}


export async function postComment(req, res) {
    try {
        const { sheetId, comment } = req.body;
        const resolvedId = await resolveSheetId(sheetId);
        const userId = req.user.id;

        const newComment = await postCommentService(
            { comment },
            resolvedId,
            userId
        );

        return res.status(201).json({
            success: true,
            message: "Comment posted successfully.",
            comment: newComment,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to post comment.",
        });
    }
}

export async function postReply(req, res) {
    try {
        const { sheetId, parentCommentId, comment } = req.body;
        const resolvedId = await resolveSheetId(sheetId);
        const userId = req.user.id;

        const reply = await replyCommentService(
            Number(parentCommentId),
            resolvedId,
            userId,
            comment
        );

        return res.status(201).json({
            success: true,
            message: "Reply posted successfully.",
            comment: reply,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to post reply.",
        });
    }
}

export async function updateComment(req, res) {
    try {
        const { id } = req.params;
        const { comment } = req.body;
        const userId = req.user.id;

        const updatedComment = await editCommentService(
            Number(id),
            userId,
            { comment }
        );

        if (!updatedComment) {
            return res.status(404).json({
                success: false,
                message: "Comment not found or unauthorized.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Comment updated successfully.",
            comment: updatedComment,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to update comment.",
        });
    }
}

export async function deleteComment(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const deleted = await deleteCommentService(
            Number(id),
            userId
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Comment not found or unauthorized.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully.",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete comment.",
        });
    }
}