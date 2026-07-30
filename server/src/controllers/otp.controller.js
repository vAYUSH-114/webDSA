import { sendOtp, verifyOtp } from "../service/otpAuth.service.js";

export async function sendOtpControl(req, res) {
    try {
        const { email } = req.body;
        await sendOtp(email);
        return res.status(201).json({ success: true, message: "OTP sent  zaxdcscsdc successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export async function verifyOtpControl(req, res) {
    try {
        const { otp, email } = req.body;
        await verifyOtp(otp, email);
        return res.status(201).json({ success: true, message: "OTP verified successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}