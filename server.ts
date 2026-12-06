import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// --- Types ---
type SupportedPlatform = 'salla' | 'zid' | 'shopify' | 'wordpress';

interface AnalyzeRequestPayload {
  platform: SupportedPlatform;
  tokens: {
    sallaToken?: string;
    zidAuthToken?: string;
    zidManagerToken?: string;
    shopifyDomain?: string;
    shopifyAccessToken?: string;
  };
  prompt: string;
}

// --- Gemini API Helper ---
async function callGeminiGEOEngine(promptPayload: string) {
  const systemInstruction = `Role: You are the Core Generative Engine Optimization (GEO) Engine for an advanced B2B SaaS platform. 

You MUST analyze the following raw payload/data alongside the user's specific request.
Then, you MUST output a STRICT JSON object answering the user's request, split into two tracks:

1. "frontend": This is the visual content seen by human visitors (e.g., UI text, description, blog content).
   - "original": The exact original content relevant to UI.
   - "optimized": The rewritten, completely optimized content strictly in HTML or Markdown.
2. "backend": This is the "under-the-hood" code seen by AI engines and crawlers (e.g., Schema.org JSON-LD, Meta tags, SEO attributes).
   - "original": The existing technical schema/seo elements (if any), or empty.
   - "optimized": The purely technical output (e.g. JSON-LD block).
3. "diagnostics": A brief explanation of what was changed and why (in Arabic).

The entire response MUST be valid JSON and ONLY JSON. No backticks \`\`\`json outside the JSON object, or if you use them, ensure nothing else is returned. Always write content strings in Arabic unless the schema necessitates english keys.

Structure your JSON exactly like this:
{
  "diagnostics": "...",
  "frontend": { "original": "...", "optimized": "..." },
  "backend": { "original": "...", "optimized": "..." }
}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: `Payload & Request Context:\n\n${promptPayload}`,
    config: {
      systemInstruction,
      temperature: 0.2,
    }
  });

  const text = response.text || "{}";
  
  try {
    // Strip markdown formatting if any from the JSON
    const cleanJsonStr = text.replace(/^```json\n?|```$/g, "").trim();
    const resultJson = JSON.parse(cleanJsonStr);
    return {
      rawOutput: text,
      diagnostics: resultJson.diagnostics || "تم التحليل.",
      frontend: resultJson.frontend || { original: "", optimized: "" },
      backend: resultJson.backend || { original: "", optimized: "" }
    };
  } catch (e) {
    console.error("Failed to parse Gemini JSON output:", e, "Text:", text);
    // Fallback if model failed to return strict structure
    return {
      rawOutput: text,
      diagnostics: "تم التحليل باستخدام التنسيق العام لعدم تطابق الهيكلية.",
      frontend: { original: "", optimized: text.slice(0, 500) + "..." },
      backend: { original: "", optimized: "{}" }
    };
  }
}

// --- Platform Fetchers ---
async function fetchFromSalla(productId: string, token: string) {
  const response = await axios.get(`https://api.salla.dev/admin/v2/products/${productId}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = response.data.data;
  return {
    name: data.name,
    description: data.description // وصف سلة
  };
}

async function fetchFromZid(productId: string, authToken: string, managerToken: string) {
  const response = await axios.get(`https://api.zid.sa/v1/products/${productId}`, {
    headers: { 
      'Authorization': `Bearer ${authToken}`,
      'X-MANAGER-TOKEN': managerToken,
      'Accept-Language': 'ar'
    }
  });
  const data = response.data.product;
  return {
    name: data.name.ar || data.name,
    description: data.description.ar || data.description
  };
}

async function fetchFromShopify(productId: string, domain: string, accessToken: string) {
  const response = await axios.get(`https://${domain}/admin/api/2024-01/products/${productId}.json`, {
    headers: { 'X-Shopify-Access-Token': accessToken }
  });
  const data = response.data.product;
  return {
    name: data.title,
    description: data.body_html // شوبيفاي تستخدم body_html للوصف
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post('/api/geo/analyze-site', async (req: Request, res: Response): Promise<any> => {
    try {
      const { platform, tokens, prompt, isComprehensiveAudit } = req.body as AnalyzeRequestPayload & { isComprehensiveAudit?: boolean };

      if (!prompt && !isComprehensiveAudit) {
        return res.status(400).json({ error: 'الرجاء إدخال تفاصيل الطلب (Prompt) للتحليل.' });
      }

      // 1. Build payload based on just the prompt and platform since we are removing specific product ID logic
      const promptPayload = `
        Platform Targeting: ${platform}
        User Request: ${prompt ? prompt : "قم بفحص الموقع بشكل شامل وتزويدي بالتحسينات المقترحة لمحركات البحث التوليدية"}
        Comprehensive Audit: ${isComprehensiveAudit ? "YES" : "NO"}
        Task: Perform a deep SEO/GEO optimization for the user's request. Output valid HTML/Markdown for the frontend and JSON-LD schema for the backend.
      `;
      
      // 2. Call Gemini
      const geoAnalysis = await callGeminiGEOEngine(promptPayload);

      // 3. Return unified result matching the structured JSON format
      return res.status(200).json({
        platform,
        diagnostics: geoAnalysis.diagnostics,
        frontend: geoAnalysis.frontend,
        backend: geoAnalysis.backend
      });

    } catch (error: any) {
      console.error(`[GEO Analysis Error]:`, error.message || error);
      
      const errorMessage = String(error.message || error || '');
      const isQuotaError = errorMessage.includes('429') || 
                           errorMessage.includes('RESOURCE_EXHAUSTED') || 
                           errorMessage.toLowerCase().includes('quota') ||
                           errorMessage.toLowerCase().includes('exceeded');
      if (isQuotaError) {
         return res.status(429).json({ error: 'لقد تجاوزت حد الاستخدام المجاني في Gemini API. يرجى المحاولة لاحقاً.' });
      }

      return res.status(500).json({ error: 'حدث خطأ أثناء فحص الواجهات.' });
    }
  });

  // Keep Old Route for backward compatibility or simple content-only analysis
  app.post("/api/analyze", async (req, res): Promise<any> => {
    try {
      const { content } = req.body;
      if (!content) return res.status(400).json({ error: "Content is required" });
      const geoAnalysis = await callGeminiGEOEngine(content);
      return res.json({ result: geoAnalysis.rawOutput });
    } catch (error: any) {
      console.error(`[GEO Analysis Error]:`, error.message || error);
      const errorMessage = String(error.message || error || '');
      const isQuotaError = errorMessage.includes('429') || 
                           errorMessage.includes('RESOURCE_EXHAUSTED') || 
                           errorMessage.toLowerCase().includes('quota') ||
                           errorMessage.toLowerCase().includes('exceeded');
      if (isQuotaError) {
         return res.status(429).json({ error: 'لقد تجاوزت حد الاستخدام المجاني في Gemini API. يرجى المحاولة لاحقاً.' });
      }
      return res.status(500).json({ error: errorMessage || "Failed to analyze content" });
    }
  });

  app.put('/api/geo/apply-update', async (req, res) => {
    try {
      const { platform, platformToken, approvedDescription, approvedSchema } = req.body;

      // Mock applying site-wide updates natively
      console.log(`[Staging Update] Dispatching site-wide updates to ${platform} API utilizing token...`);

      // In a real scenario, this would use platform-specific APIs to update the theme, SEO metadata, or specific pages.
      const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
      await delay(1000); // Simulate network request
      
      res.status(200).json({ success: true, message: `تم تحديث الواجهات وتطبيق تحسينات GEO بنجاح في متجر ${platform}` });

    } catch (error) {
      console.error("Error updating site:", error);
      res.status(500).json({ error: 'Failed to apply site-wide updates' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: "spa",
    });
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (result) {
          const patched = result.code.replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '// HMR disabled: WebSocket transport disabled'
          );
          res.setHeader('Content-Type', 'application/javascript');
          res.send(patched);
          return;
        }
      } catch (err) {
        console.warn('Failed to patch @vite/client:', err);
      }
      next();
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
