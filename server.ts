import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini SDK client to prevent crashes if key is missing on startup
let aiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// 1. API Route: Health Check
app.get("/api/health", (req, res) => {
  const isAiReady = getGemini() !== null;
  res.json({
    status: "ok",
    aiConfigured: isAiReady,
    timestamp: new Date().toISOString()
  });
});

// 2. API Route: Generate AI Reply Draft for Inquiries
app.post("/api/generate-reply", async (req, res) => {
  const { name, company, topic, message } = req.body;
  if (!name || !topic || !message) {
    return res.status(400).json({ error: "Missing required parameters (name, topic, message)" });
  }

  const ai = getGemini();
  if (!ai) {
    // If key is missing or not configured yet, let's log and return a 503 so client triggers offline smart fallback
    console.warn("Gemini API is not configured on this server (GEMINI_API_KEY is missing or default).");
    return res.status(503).json({ error: "Gemini API is not configured yet. Triggering intelligent client-side fallback." });
  }

  try {
    const prompt = `你是一位顶尖的首席人工智能官 (CAIO) 与 AI 业务负责人（赵元章 / Siounex Zhao）。
请针对以下来访线索（Lead）撰写一封高情商、专业且极具商业吸引力的中英文商务邮件回复草稿：

访客姓名: ${name}
访客公司/机构: ${company}
沟通主题: ${topic}
留言内容:
"""
${message}
"""

邮件回复指南：
1. 始终保持热情、沉稳且具有商业领袖智慧的高管态度。
2. 针对其留言内容和主题痛点进行具有事实价值的研判回应。
3. 邮件末尾主动邀约微信 (Siounex_Zhao) 或安排一期半小时的时效性线上视频会议（Zoom/腾讯会议）。
4. 输出格式必须是一封完整的正式商务邮件。必须包含【邮件主题 (Subject)】与【正文 (Body)】。
5. 保持结果与 ROI 导向的语调（可提及其主导构建的 OPC 智能调度平台节省 18% 直接履约成本，或智能量化回测年化收益 34.2% 作为说服力点）。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "你现在是顶尖数字化与AI战略专家赵元章（Siounex）。请始终以其专业、理性、ROI与效率导向的商业口吻回复，确保产出的商务草稿无大模型幻觉，行文得体高效。",
      }
    });

    const replyText = response.text || "";
    return res.json({ reply: replyText.trim() });
  } catch (err: any) {
    console.error("Gemini API Call failed in server backend:", err);
    return res.status(500).json({ error: err.message || "Failed to generate reply" });
  }
});

// 3. Mount Vite Dev Middleware or Serve Production Static Bundle
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static files serving...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully active on http://0.0.0.0:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start Express-Vite backend server:", err);
});
