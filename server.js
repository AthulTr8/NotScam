import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' })); // Allow large payloads for images
app.use(express.static('public'));

// Gemini API Setup
if (!process.env.GEMINI_API_KEY) {
    console.error("ERROR: GEMINI_API_KEY is not set in .env file.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: `You are an Indian Cyber-Crime Expert. Analyze inputs for scams like Digital Arrest, KYC threats, or fake bills. Return ONLY JSON: {"score": 1-10, "reason": "simple words", "action": "one clear instruction"}.`
});

app.post('/api/verify', async (req, res) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            throw new Error("GEMINI_API_KEY is missing. Please check your .env file.");
        }

        const { text, image } = req.body;

        let promptParts = [];

        if (text) {
            promptParts.push(text);
        }

        if (image) {
            const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
            promptParts.push({
                inlineData: {
                    data: base64Data,
                    mimeType: "image/jpeg"
                }
            });
        }

        if (promptParts.length === 0) {
            return res.status(400).json({ error: "No input provided" });
        }

        const result = await model.generateContent(promptParts);
        const response = await result.response;
        const textResponse = response.text();

        const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

        try {
            const jsonResponse = JSON.parse(jsonString);
            res.json(jsonResponse);
        } catch (parseError) {
            console.error("JSON Parse Error:", parseError, "Raw text:", textResponse);
            res.status(500).json({ error: "Failed to parse AI response", raw: textResponse });
        }

    } catch (error) {
        console.error("API Error:", error);
        res.status(500).json({ error: "Server Error: " + error.message });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
