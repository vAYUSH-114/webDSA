import express from 'express'
import { runCodeCn } from '../controllers/run.controller.js';
import { authMiddleware } from '../middleware/authenticate.js';
const runRouter = express.Router()

runRouter.post("/", authMiddleware, runCodeCn);

export default runRouter;