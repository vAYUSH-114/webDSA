import { GoogleGenAI } from "@google/genai";
import { buildPrompt } from "../prompts/aiPrompt.js";

// The SDK automatically looks for process.env.GEMINI_API_KEY. 
// If you use GOOGLE_API_KEY, explicitly passing it like this is correct.
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

export async function reviewCode(data) {
    const prompt = buildPrompt(data);

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash", // Updated to a standard production model name
        contents: prompt,        // Fixed: changed 'content' to 'contents'
        config: {
            temperature: 0.7,
            maxOutputTokens: 2048,
        },
    });

    return response.text;
}