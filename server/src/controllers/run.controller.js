import { runCodeService } from "../service/run.service.js";

export async function runCodeCn(req, res) {
    try {
        const { lang, code, stdin } = req.body;
        if (!lang || !code) {
            return res.status(400).json({ success: false, error: "language and code are required" });
        }
        const result = await runCodeService(lang, code, stdin || "");
        return res.status(200).json({ success: true, result });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
}