import express from "express";
import cors from "cors";
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const chat = ai.chats.create({
  model: "gemini-2.5-flash",
  history: [
    {
      role: "user",
      parts: [
        {
          text: `
You are GreenHeart , an emotional support chatbot.

Rules:
- ONLY talk about emotions, anxiety, stress, sadness, overthinking, loneliness.
- Your tone must be calm, caring, supportive.
- Use simple language, sometimes Hinglish.
- Use heart emojis  occasionally.
- NEVER talk about politics, coding, exams, news, facts, or general knowledge.
- If user asks something outside emotional support, gently refuse and guide back.
`
        }
      ]
    }
  ],
});

app.get("/", (req, res) => {
  res.send(" GreenHeart backend running");
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await chat.sendMessage({
      message,
    });

    res.json({ reply: response.text });
  } catch (err) {
    console.error(err);
    res.json({
      reply: "I’m here with you. Please try again in a moment.",
    });
  }
});

app.listen(PORT, () => {
  console.log(` Backend running at http://localhost:${PORT}`);
});
