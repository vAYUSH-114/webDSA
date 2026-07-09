import express from 'express'
import { createFolder, deleteFolder, getFolder, renameFolder } from '../controllers/folder.controller.js'
import { authMiddleware } from "../middleware/authenticate.js"

const folderRouter = express.Router()

folderRouter.post('/', authMiddleware, createFolder)
folderRouter.get("/:workspaceId", authMiddleware, getFolder)
folderRouter.delete("/:id", authMiddleware, deleteFolder)
folderRouter.patch("/:id", authMiddleware, renameFolder)

export default folderRouter