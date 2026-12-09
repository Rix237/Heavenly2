import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import { createServer as createViteServer } from "vite";
import {
  injectSeoMetaIntoHtml,
  resolvePageSeoMeta,
  SITE_DEFAULT_ORIGIN,
} from "./src/data/seoMeta.ts";

function getRequestOrigin(req: express.Request): string {
  const configuredAppUrl = process.env.APP_URL;
  if (configuredAppUrl) {
    return configuredAppUrl.replace(/\/+$/, "");
  }

  const forwardedProto = req.headers["x-forwarded-proto"];
  const proto =
    typeof forwardedProto === "string"
      ? forwardedProto.split(",")[0].trim()
      : req.protocol || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host;

  if (typeof host === "string" && host && !host.startsWith("localhost") && !host.startsWith("127.0.0.1")) {
    return `${proto}://${host}`;
  }

  return SITE_DEFAULT_ORIGIN;
}

function isHtmlPageRequest(req: express.Request): boolean {
  if (req.method !== "GET" && req.method !== "HEAD") return false;
  if (req.path.startsWith("/api/")) return false;
  if (req.path.startsWith("/@") || req.path.startsWith("/src/") || req.path.startsWith("/node_modules/")) {
    return false;
  }
  // Skip requests targeting static asset file extensions (except .html)
  const ext = path.extname(req.path);
  if (ext && ext.toLowerCase() !== ".html") return false;
  return true;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = 3000;

  // Custom API routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", framework: "Node.js (Express) + Vite" });
  });

  if (process.env.NODE_ENV !== "production") {
    const isHmrDisabled = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      plugins: isHmrDisabled
        ? [
            {
              name: "disable-hmr-client-ws",
              enforce: "post",
              transform(code, id) {
                if (id.endsWith("/dist/client/client.mjs") || id.includes("@vite/client")) {
                  return code.replace(
                    "transport.connect(createHMRHandler(handleMessage));",
                    "/* HMR disabled: WebSocket connection skipped */"
                  );
                }
              },
            },
          ]
        : [],
      server: {
        middlewareMode: true,
        host: "0.0.0.0",
        port: PORT,
        hmr: isHmrDisabled ? false : { server: httpServer },
      },
      appType: "custom",
    });

    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (!isHtmlPageRequest(req)) return next();

      try {
        const indexPath = path.resolve(process.cwd(), "index.html");
        const rawHtml = fs.readFileSync(indexPath, "utf-8");
        const url = new URL(req.originalUrl, "http://localhost");
        const pageMeta = resolvePageSeoMeta(url.pathname, url.search);
        const htmlWithMeta = injectSeoMetaIntoHtml(rawHtml, pageMeta, getRequestOrigin(req));
        const transformedHtml = await vite.transformIndexHtml(req.originalUrl, htmlWithMeta);

        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(transformedHtml);
      } catch (error) {
        vite.ssrFixStacktrace(error as Error);
        next(error);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    const distIndexPath = path.join(distPath, "index.html");

    app.use(express.static(distPath, { index: false }));

    app.use((req, res, next) => {
      if (!isHtmlPageRequest(req)) return next();

      try {
        const rawHtml = fs.readFileSync(distIndexPath, "utf-8");
        const url = new URL(req.originalUrl, "http://localhost");
        const pageMeta = resolvePageSeoMeta(url.pathname, url.search);
        const htmlWithMeta = injectSeoMetaIntoHtml(rawHtml, pageMeta, getRequestOrigin(req));

        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).send(htmlWithMeta);
      } catch (error) {
        next(error);
      }
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
