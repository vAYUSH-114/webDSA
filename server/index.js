import express from "express";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
const port = process.env.PORT || 5678;
import cors from "cors";
import cookieParser from "cookie-parser";
import { securityMiddleware } from "./arcjet.js";
import { userRoute } from "./src/routes/user.js";
import { redirectToGoogle, googleCallback } from "./src/googleAuth/googleAuth.js";

app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:5173"],
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(securityMiddleware());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/auth/google", redirectToGoogle);
app.get("/google/callback", googleCallback);

app.use("/api/user", userRoute);

app.listen(port, () => {
    console.log(`running on port ${port}`);
});