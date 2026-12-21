import express from 'express';
import { createUser, login, getMe, logout } from '../service/user.js';
import { sendOtpControl, verifyOtpControl } from '../controllers/otp.controller.js';
import { db } from '../db.js';
import { users } from '../schema/schema.js';
import { eq } from 'drizzle-orm';
import { sendOtp } from '../service/otpAuth.service.js';
export const userRoute = express.Router();

userRoute.post('/register', createUser);
userRoute.post('/register/otp', sendOtpControl);
userRoute.post('/register/otp/verify', verifyOtpControl);
userRoute.post('/login', login);
userRoute.get('/me', getMe);
userRoute.post('/logout', logout);
import { otpVerification } from '../schema/otpVerification.js';

userRoute.post('/exist', async (req, res) => {
    try {
        const rawEmail = req.body?.email;
        if (!rawEmail || typeof rawEmail !== "string" || !rawEmail.trim()) {
            return res.status(400).json({ error: "Email is required" });
        }
        const email = rawEmail.trim().toLowerCase();

        // Enforce per-email cooldown check (60 seconds) before sending OTP
        const [lastOtp] = await db.select().from(otpVerification).where(eq(otpVerification.email, email));
        if (lastOtp) {
            const timeSinceLast = Date.now() - new Date(lastOtp.createdAt).getTime();
            if (timeSinceLast < 60 * 1000) {
                return res.status(429).json({ error: "Too many requests. Please wait before requesting another OTP." });
            }
        }

        const exist = await db.select().from(users).where(eq(users.email, email));
        if (exist.length > 0) {
            // Predictably return successful response to prevent account enumeration
            return res.status(200).json({ success: true, message: "OTP sent successfully! Redirecting..." });
        }

        await sendOtp(email);
        return res.status(200).json({ success: true, message: "OTP sent successfully! Redirecting..." });
    } catch (error) {
        console.error("exist route error:", error);
        return res.status(500).json({ error: error.message || "Failed to process request" });
    }
});


