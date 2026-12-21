import { reviewCode } from "../service/ai.service.js";

export async function review(req, res) {
    try {
        const result = await reviewCode(req.body);
        const cleaned = String(result || "")
            .trim()
            .replace(/^```(?:json)?\s*/i, "")
            .replace(/\s*```$/, "");
        return res.status(200).json({ success: true, review: JSON.parse(cleaned) })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, error: "Ai review failed" })
    }

}




