import { Router } from "express";
import { review } from '../controllers/ai.controller.js'

export const aiReviewerRouter = Router();

aiReviewerRouter.post("/review", review);