import express from "express";
import { getComments, postComment, postReply, updateComment, deleteComment } from "../controllers/comment.controller.js";

import { authMiddleware } from "../middleware/authenticate.js";
export const commentRoutes = express.Router();


commentRoutes.get("/:sheetId", authMiddleware, getComments);
commentRoutes.post("/", authMiddleware, postComment);
commentRoutes.post("/reply", authMiddleware, postReply);
commentRoutes.put("/:id", authMiddleware, updateComment);
commentRoutes.delete("/:id", authMiddleware, deleteComment);
