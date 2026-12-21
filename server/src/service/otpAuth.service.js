import crypto from "crypto"
import { eq } from "drizzle-orm"

import { db } from "../db.js"
import { otpVerification } from "../schema/otpVerification.js"
import { transporter } from "../utils/transporter.js"



export async function sendOtp(rawEmail) {
    if (!rawEmail || typeof rawEmail !== "string" || !rawEmail.trim()) {
        throw new Error("Email is required");
    }
    const email = rawEmail.trim().toLowerCase();
    const otp = crypto.randomInt(100000, 1000000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    const hashOtp = crypto.createHash("sha256").update(otp).digest("hex");

    await db.delete(otpVerification).where(eq(otpVerification.email, email));

    await db.insert(otpVerification).values({
        email,
        otp: hashOtp,
        expiresAt
    })

    await transporter.sendMail({
        from: process.env.EMAIL || process.env.EMAIL_USER,
        to: email,
        subject: "Your Verification Code",
        html: `
            <h2>Online IDE Login</h2>

            <p>Your verification code is:</p>

            <h1>${otp}</h1>

            <p>This OTP will expire in 10 minutes.</p>
        `,
    });


}



export async function verifyOtp(otp, rawEmail) {
    if (!otp || !rawEmail || typeof rawEmail !== "string") {
        throw new Error("OTP not found");
    }
    const email = rawEmail.trim().toLowerCase();
    const hashOtp = crypto.createHash("sha256").update(String(otp).trim()).digest("hex");

    const [otpData] = await db.select().from(otpVerification).where(eq(otpVerification.email, email));

    if (!otpData) {
        throw new Error("OTP not found");
    }

    if (otpData.otp !== hashOtp) {
        throw new Error("Invalid OTP");
    }

    if (otpData.expiresAt < new Date()) {
        throw new Error("OTP expired");
    }

    await db.delete(otpVerification).where(eq(otpVerification.email, email));

    return true;

}

