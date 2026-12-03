import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig } from "./config.js";
import { createHealthHandler, createTestCaseHandler, getIntegrationStatus } from "./api.js";

const implementationRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distributionRoot = resolve(implementationRoot, "dist");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

async function serveStatic(request, response, url) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }

  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^[/\\]+/, "");
  const filePath = resolve(distributionRoot, relativePath);
  if (filePath !== distributionRoot && !filePath.startsWith(`${distributionRoot}${sep}`)) {
    response.writeHead(403);
    response.end();
    return;
  }

  try {
    const fileInfo = await stat(filePath);
    if (!fileInfo.isFile()) throw new Error("Not a file");
    const content = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Content-Length": content.length
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}

export async function createAppServer() {
  const config = await loadConfig();
  const apiHandlers = {
    "/api/health": createHealthHandler(async () => config),
    "/api/test-cases": createTestCaseHandler(async () => config)
  };
  return createServer(async (request, response) => {
    const url = new URL(request.url || "/", "http://127.0.0.1");
    if (url.pathname.startsWith("/api/")) {
      const handler = apiHandlers[url.pathname];
      if (handler) await handler(request, response);
      else {
        response.writeHead(404);
        response.end();
      }
    } else {
      await serveStatic(request, response, url);
    }
  });
}

export async function startServer() {
  const config = await loadConfig();
  const status = getIntegrationStatus(config);
  const server = await createAppServer();
  const port = Number(config.PORT || 3001);

  await new Promise((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(port, "127.0.0.1", resolveListen);
  });

  console.log(`Test case server listening on http://127.0.0.1:${port}`);
  console.log(`Jira settings found: ${status.jiraConfigured}; Groq settings found: ${status.aiConfigured}`);
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer().catch(() => {
    console.error("Could not start the test case server.");
    process.exitCode = 1;
  });
}
