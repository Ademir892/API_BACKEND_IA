import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// rota para comparar GPT e Gemini
app.post("/compare", async (req, res) => {
  const { message } = req.body;

  try {
    // Chamada GPT
    const gptRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // ou gpt-4/gpt-3.5
        messages: [{ role: "user", content: message }]
      })
    }).then(r => r.json());

    // Chamada Gemini
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: message }] }]
        })
      }
    ).then(r => r.json());


    console.log("GPT RESPONSE:", gptRes);
    console.log("GEMINI RESPONSE:", geminiRes);
    // Montando resposta comparativa
    res.json({
      pergunta: message,
      respostas: {
        GPT: gptRes.choices?.[0]?.message?.content || "Sem resposta do GPT",
        Gemini: geminiRes.candidates?.[0]?.content?.parts?.[0]?.text || "Sem resposta do Gemini"
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(4000, () => console.log("🚀 API rodando em http://localhost:4000"));
