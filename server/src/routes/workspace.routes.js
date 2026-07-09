import express from 'express'
import { getWorkspaceController } from '../controllers/workspace.controller.js'
import { authMiddleware } from '../middleware/authenticate.js'

export const workspaceRouter = express.Router();

workspaceRouter.get("/", authMiddleware, getWorkspaceController);