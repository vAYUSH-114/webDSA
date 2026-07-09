import express from "express";

import {
    createFile,
    getFile,
    renameFile,
    saveFile,
    deleteFile,
} from "../controllers/files.controller.js";

import { authMiddleware } from "../middleware/authenticate.js";

export const filesRouter = express.Router();

filesRouter.post("/", authMiddleware, createFile);

filesRouter.get("/:id", authMiddleware, getFile);

filesRouter.patch("/:id/rename", authMiddleware, renameFile);

filesRouter.patch("/:id", authMiddleware, saveFile);

filesRouter.delete("/:id", authMiddleware, deleteFile);

