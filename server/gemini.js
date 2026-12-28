import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

export async function askGemini(input) {
  const interaction = await ai.interactions.create({
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    input,
    store: false,
    generation_config: {
      thinking_level: "low"
    }
  });

  return interaction;
}