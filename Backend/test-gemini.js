import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: interviewReportJsonSchema
    }
});

const parsedResponse = JSON.parse(response.text);

testGemini();