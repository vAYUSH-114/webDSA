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
userRoute.post('/exist', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ error: "Email is required" });
        }
        const exist = await db.select().from(users).where(eq(users.email, email));
        if (exist.length > 0) {
            return res.status(400).json({ error: "User already exists" });
        }
        await sendOtp(email);
        return res.status(200).json({ success: true, message: "OTP sent successfully! Redirecting..." });
    } catch (error) {
        console.error("exist route error:", error);
        return res.status(500).json({ error: error.message || "Failed to process request" });
    }
});


