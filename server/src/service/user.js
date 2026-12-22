import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../db.js";
import { users } from "../schema/schema.js";
import { eq } from "drizzle-orm";
import { initializeWorkspace } from "./workspaceInitializer.service.js";
// import { sendOtp } from "./otpAuth.service.js";
export const createUser = async (req, res) => {
    try {

        const { name, email: rawEmail, password } = req.body;
        if (!name || typeof name !== "string" || !name.trim() || !rawEmail || typeof rawEmail !== "string" || !rawEmail.trim() || !password) {
            return res.status(400).json({
                error: "Name, email, and password are required",
            });
        }
        const email = rawEmail.trim().toLowerCase();
        const exist = await db
            .select()
            .from(users)
            .where(eq(users.email, email));

        if (exist.length > 0) {
            return res.status(400).json({
                error: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let newUser;

        await db.transaction(async (tx) => {

            newUser = await tx
                .insert(users)
                .values({
                    name: name.trim(),
                    email,
                    passwordHash: hashedPassword,
                })
                .returning();

            const user = newUser[0];

            await initializeWorkspace(tx, user.id);

        });

        const token = jwt.sign(
            {
                id: newUser[0].id,
                email: newUser[0].email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 60 * 60 * 1000,
        });

        const { passwordHash, ...userWithoutPassword } = newUser[0];

        return res.status(201).json({
            message: "User created successfully",
            token,
            user: userWithoutPassword,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Failed to create user",
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email: rawEmail, password } = req.body;
        if (!rawEmail || typeof rawEmail !== "string" || !rawEmail.trim() || !password) {
            return res.status(400).json({
                error: "Email and password are required",
            });
        }
        const email = rawEmail.trim().toLowerCase();

        const exist = await db.select().from(users).where(eq(users.email, email));

        if (exist.length === 0) {
            return res.status(400).json({
                error: "User not found",
            });
        }

        const user = exist[0];
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
            return res.status(400).json({
                error: "Invalid password",
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
            }
        );


        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 60 * 60 * 1000,
        });
        const { passwordHash, ...userWithoutPassword } = user;
        return res.status(200).json({
            message: "Login successful",
            token,
            user: userWithoutPassword,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Failed to login",
        });
    }
};

export const getMe = async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const bearerToken =
            authHeader && authHeader.startsWith("Bearer ")
                ? authHeader.slice(7).trim()
                : null;
        const token = bearerToken || req.cookies?.token;
        if (!token) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const exist = await db.select().from(users).where(eq(users.id, decoded.id));

        if (exist.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }

        const { passwordHash, ...userWithoutPassword } = exist[0];
        return res.status(200).json({ user: userWithoutPassword });
    } catch (error) {
        console.error("getMe error:", error);
        return res.status(401).json({ error: "Unauthorized" });
    }
};

export const logout = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });
    return res.status(200).json({ message: "Logged out successfully" });
};