import { OAuth2Client } from 'google-auth-library';
import jwt from "jsonwebtoken";
import { db } from "../db.js";
import { users } from "../schema/schema.js";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import crypto from "crypto";

import { createWorkspace } from "../service/workspace.service.js";
import { createFolderService } from "../service/folder.service.js";
import { createFileService } from "../service/file.service.js";
import { initializeWorkspace } from '../service/workspaceInitializer.service.js';

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5678/google/callback'
);

export const redirectToGoogle = (req, res) => {
    const authorizeUrl = client.generateAuthUrl({
        access_type: 'offline',
        scope: [
            'https://www.googleapis.com/auth/userinfo.profile',
            'https://www.googleapis.com/auth/userinfo.email',
        ],
        prompt: 'consent'
    });

    res.redirect(authorizeUrl);
};

// Handle OAuth2 redirection callback from Google
export const googleCallback = async (req, res) => {
    const { code } = req.query;

    if (!code) {
        return res.status(400).json({ error: 'Auth code not provided' });
    }

    try {
        // Exchange the authorization code for tokens
        const { tokens } = await client.getToken(code);
        client.setCredentials(tokens);

        // Verify and decode the ID token
        const ticket = await client.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();

        const { email, name } = payload;

        // Check if the user already exists in DB
        let userList = await db.select().from(users).where(eq(users.email, email));
        let user = userList[0];

        // If user does not exist, register them
        // if (!user) {
        //     const randomPassword = crypto.randomBytes(16).toString('hex');
        //     const passwordHash = await bcrypt.hash(randomPassword, 10);

        //     const insertedUsers = await db.insert(users).values({
        //         name,
        //         email,
        //         passwordHash,
        //     }).returning();
        //     user = insertedUsers[0];
        // }

        //
        if (!user) {
            const randomPassword = crypto.randomBytes(16).toString("hex");
            const passwordHash = await bcrypt.hash(randomPassword, 10);

            const inseretdUsers = await db.transaction(async (tx) => {
                const insertedUsers = await tx
                    .insert(users)
                    .values({
                        name,
                        email,
                        passwordHash,
                    }).returning();
                user = insertedUsers[0];
                await initializeWorkspace(tx, user.id); // if create files fails everything rollback autometiclay. NO ORPHAN.
            })


        }
        //

        // Generate JWT token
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

        // Save token as a secure cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000,
        });

        // Redirect back to frontend React application
        return res.redirect(process.env.CLIENT_URL || "http://localhost:3000");

    } catch (error) {
        console.error('Google Auth Error:', error);
        return res.status(500).json({ error: 'Authentication failed' });
    }
};