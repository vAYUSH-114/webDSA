import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 5000;
import cors from "cors";
import cookieParser from "cookie-parser";
import { securityMiddleware } from "./arcjet.js";
import { authMiddleware } from "./src/middleware/authenticate.js";
import { userRoute } from "./src/routes/user.js";
import { redirectToGoogle, googleCallback } from "./src/googleAuth/googleAuth.js";
import folderRouter from "./src/routes/folder.route.js";
import { workspaceRouter } from "./src/routes/workspace.routes.js"
import { filesRouter } from "./src/routes/files.routes.js";
import runRouter from "./src/routes/run.routes.js";
import { aiReviewerRouter } from './src/routes/ai.routes.js'
import { commentRoutes } from "./src/routes/comment.route.js";
import { profileUpdateRouter } from "./src/routes/profile.update.routes.js";

const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:5173",
    ...(process.env.CLIENT_URL
        ? process.env.CLIENT_URL.split(",").map((origin) => origin.trim().replace(/\/+$/, ""))
        : []),
];

app.set("trust proxy", 1);
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use(cookieParser());
app.use(express.json());
app.use(securityMiddleware());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/auth/google", redirectToGoogle);
app.get("/google/callback", googleCallback);
app.get("/auth/me", authMiddleware, (req, res) => {
    res.status(200).json({ user: req.user });
});

app.use("/api/user", userRoute);
app.use("/folder", folderRouter);
app.use("/workspace", workspaceRouter);
app.use("/file", filesRouter);
app.use("/run", runRouter);
app.use("/ai", aiReviewerRouter);
app.use("/comments", commentRoutes);
app.use("/edit", profileUpdateRouter);

app.listen(port, () => {
    console.log(`running on port ${port}`);
});