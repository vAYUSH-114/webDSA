import { OAuth2Client } from 'google-auth-library';
import jwt from "jsonwebtoken";
import { db } from "../db.js";
import { users } from "../schema/schema.js";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import crypto from "crypto";

import { getWorkspace } from "../service/workspace.service.js";
import { initializeWorkspace } from '../service/workspaceInitializer.service.js';

function getOAuthClient() {
    return new OAuth2Client(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/google/callback'
    );
}

export const redirectToGoogle = (req, res) => {
    const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
        return res.redirect(`${clientUrl}/login?error=${encodeURIComponent("Google OAuth is not configured on the server")}`);
    }

    const client = getOAuthClient();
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
    const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
    const { code, error: oauthError } = req.query;

    if (oauthError) {
        console.error('Google OAuth callback error param:', oauthError);
        return res.redirect(`${clientUrl}/login?error=${encodeURIComponent("Google sign-in was cancelled or denied")}`);
    }

    if (!code) {
        return res.redirect(`${clientUrl}/login?error=${encodeURIComponent("Google authorization code was not provided")}`);
    }

    try {
        const client = getOAuthClient();

        // Exchange the authorization code for tokens
        const { tokens } = await client.getToken(code);

        // Verify and decode the ID token
        const ticket = await client.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();

        const email = payload?.email?.trim().toLowerCase();
        const name = payload?.name?.trim() || email?.split("@")[0] || "User";

        if (!email) {
            return res.redirect(`${clientUrl}/login?error=${encodeURIComponent("Google account email not available")}`);
        }

        // Check if the user already exists in DB
        const userList = await db.select().from(users).where(eq(users.email, email));
        let user = userList[0];

        if (!user) {
            const randomPassword = crypto.randomBytes(16).toString("hex");
            const passwordHash = await bcrypt.hash(randomPassword, 10);

            await db.transaction(async (tx) => {
                const insertedUsers = await tx
                    .insert(users)
                    .values({
                        name,
                        email,
                        passwordHash,
                    }).returning();
                user = insertedUsers[0];
                await initializeWorkspace(tx, user.id);
            });
        } else {
            const existingWorkspace = await getWorkspace(user.id);
            if (!existingWorkspace) {
                await db.transaction(async (tx) => {
                    await initializeWorkspace(tx, user.id);
                });
            }
        }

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
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 60 * 60 * 1000,
        });

        // Redirect back to frontend React application.
        // Pass token via URL hash fragment so browsers that block cross-site cookies
        // (Safari ITP, Brave, Firefox, Chrome Incognito) still keep the session.
        // Fragments are never sent to servers or logged in HTTP access logs.
        return res.redirect(`${clientUrl}/#token=${encodeURIComponent(token)}`);

    } catch (error) {
        console.error('Google Auth Error:', error);
        return res.redirect(`${clientUrl}/login?error=${encodeURIComponent("Google authentication failed. Please try again.")}`);
    }
};
