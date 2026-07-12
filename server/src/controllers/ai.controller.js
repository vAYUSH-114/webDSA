import { reviewCode } from "../service/ai.service.js";

export async function review(req, res) {
    try {
        const result = await reviewCode(req.body);
        return res.status(200).json({ success: true, review: JSON.parse(result) })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, error: "Ai review failed" })
    }

}




