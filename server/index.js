import express from "express";
import cors from "cors";
import { askGemini } from "./gemini.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to KLE AI!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "KLE AI backend is running!"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Please provide chat messages."
      });
    }

    const conversation = messages
      .filter(m =>
        ["user", "assistant"].includes(m.role) &&
        typeof m.text === "string"
      )
      .map(m =>
        `${m.role === "user" ? "User" : "KLE AI"}: ${m.text}`
      )
      .join("\n");

    const result = await askGemini(conversation);

    res.json({
      reply: result.output_text || "No response generated."
    });

  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      error: error.message || "Gemini could not generate a response."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`KLE AI backend running on port ${PORT}`);
});