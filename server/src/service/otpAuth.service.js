import crypto from "crypto";
import { eq } from "drizzle-orm";

import { db } from "../db.js";
import { otpVerification } from "../schema/otpVerification.js";
import { transporter } from "../utils/transporter.js";

async function sendEmailOverHttpsOrSmtp({ to, subject, html }) {
    const senderEmail = process.env.EMAIL || process.env.EMAIL_USER;

    // 1. Brevo HTTP API (Port 443 — works on Render Free Tier with a verified Gmail sender)
    if (process.env.BREVO_API_KEY) {
        if (!senderEmail) {
            throw new Error("EMAIL or EMAIL_USER must be set as the verified sender address for Brevo.");
        }
        const res = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "api-key": process.env.BREVO_API_KEY,
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                sender: { name: "DSA Visualizer", email: senderEmail },
                to: [{ email: to }],
                subject,
                htmlContent: html,
            }),
            signal: AbortSignal.timeout(10000),
        });
        if (!res.ok) {
            const errText = await res.text().catch(() => "");
            throw new Error(`Brevo email failed (${res.status}): ${errText || "Unknown error"}`);
        }
        return;
    }

    // 2. Resend HTTP API (Port 443 — works on Render Free Tier with a verified domain)
    if (process.env.RESEND_API_KEY) {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: process.env.RESEND_FROM || senderEmail || "onboarding@resend.dev",
                to: [to],
                subject,
                html,
            }),
            signal: AbortSignal.timeout(10000),
        });
        if (!res.ok) {
            const errText = await res.text().catch(() => "");
            throw new Error(`Resend email failed (${res.status}): ${errText || "Unknown error"}`);
        }
        return;
    }

    // 3. Fallback: Gmail SMTP (works locally or on paid Render plans; Render Free Tier blocks ports 25/465/587)
    try {
        await transporter.sendMail({
            from: senderEmail,
            to,
            subject,
            html,
        });
    } catch (err) {
        if (err.code === "ETIMEDOUT" || err.code === "ESOCKET" || err.code === "ECONNREFUSED") {
            throw new Error(
                "Email delivery timed out. Render Free Tier blocks SMTP ports (25/465/587) — configure BREVO_API_KEY or RESEND_API_KEY on the backend, or continue with Google sign-in."
            );
        }
        throw err;
    }
}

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
        expiresAt,
    });

    try {
        await sendEmailOverHttpsOrSmtp({
            to: email,
            subject: "Your DSA Visualizer Verification Code",
            html: `
                <h2>DSA Visualizer Verification</h2>
                <p>Your verification code is:</p>
                <h1>${otp}</h1>
                <p>This OTP will expire in 10 minutes.</p>
            `,
        });
    } catch (err) {
        // Remove the stored OTP so the user isn't blocked by the 60s cooldown when email failed
        await db.delete(otpVerification).where(eq(otpVerification.email, email)).catch(() => {});
        console.error("OTP email send failed:", err);
        throw err;
    }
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
