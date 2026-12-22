import express from "express";
import { userUpdate } from "../controllers/profileUpdate.controller.js";
import { authMiddleware } from "../middleware/authenticate.js";

export const profileUpdateRouter = express.Router();

profileUpdateRouter.patch("/", authMiddleware, userUpdate);
