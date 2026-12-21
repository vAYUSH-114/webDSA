import { sendOtp, verifyOtp } from "../service/otpAuth.service.js";

export async function sendOtpControl(req, res) {
    try {
        const { email } = req.body;
        if (!email || typeof email !== "string" || !email.trim()) {
            return res.status(400).json({ success: false, error: "Email is required", message: "Email is required" });
        }
        await sendOtp(email.trim().toLowerCase());
        return res.status(200).json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message, message: error.message });
    }
}

export async function verifyOtpControl(req, res) {
    try {
        const { otp, email } = req.body;
        if (!otp || !email || typeof email !== "string" || !email.trim()) {
            return res.status(400).json({ success: false, error: "Email and OTP are required", message: "Email and OTP are required" });
        }
        await verifyOtp(String(otp).trim(), email.trim().toLowerCase());
        return res.status(200).json({ success: true, message: "OTP verified successfully" });
    } catch (error) {
        const isClientError = ["OTP not found", "Invalid OTP", "OTP expired"].includes(error.message);
        const status = isClientError ? 400 : 500;
        return res.status(status).json({ success: false, error: error.message, message: error.message });
    }
}