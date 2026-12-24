import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { POST as handleChatPost } from "./api/chat.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  // Bridge local Express POST /api/chat directly to the Vercel Web-standard handler
  app.post("/api/chat", async (req, res) => {
    const abortController = new AbortController();
    res.on("close", () => {
      if (!res.writableEnded) {
        abortController.abort();
      }
    });

    const headers = new Headers();
    headers.set("content-type", "application/json");
    const forwarded = req.headers["x-forwarded-for"];
    if (typeof forwarded === "string") {
      headers.set("x-forwarded-for", forwarded);
    } else if (req.ip) {
      headers.set("x-forwarded-for", req.ip);
    }

    const webRequest = new Request("http://localhost/api/chat", {
      method: "POST",
      headers,
      body: JSON.stringify(req.body ?? {}),
      signal: abortController.signal,
    });

    try {
      const webResponse = await handleChatPost(webRequest);
      res.status(webResponse.status);
      webResponse.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });

      if (!webResponse.body) {
        res.end();
        return;
      }

      const reader = webResponse.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done || abortController.signal.aborted) break;
        if (value) {
          res.write(Buffer.from(value));
        }
      }
      if (!res.writableEnded) {
        res.end();
      }
    } catch {
      if (!res.headersSent) {
        res.status(500).json({
          error:
            "Unable to generate a response right now. Please try again in a moment.",
        });
      } else if (!res.writableEnded) {
        res.end();
      }
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: "0.0.0.0",
        allowedHosts: true,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.method !== "GET" || req.path.startsWith("/api/")) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
