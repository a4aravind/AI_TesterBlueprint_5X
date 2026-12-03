import { loadConfig } from "./config.js";
import { generateTestCase, IntegrationError } from "./generate.js";
import { issueKeyPattern } from "../src/testCase.js";

const maxRequestBytes = 8192;

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(data));
}

export function getIntegrationStatus(config) {
  const jiraConfigured = Boolean(config.JIRA_URL && config.JIRA_EMAIL && config.JIRA_TOKEN);
  const aiConfigured = Boolean(config.GROQ_API_KEY);
  return { jiraConfigured, aiConfigured, available: jiraConfigured && aiConfigured };
}

function parseJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    throw new IntegrationError(400, "Request body must be valid JSON.");
  }
}

async function readJsonBody(request) {
  if (request.body !== undefined) {
    const body = typeof request.body === "string" ? parseJson(request.body) : request.body;
    if (Buffer.byteLength(JSON.stringify(body)) > maxRequestBytes) {
      throw new IntegrationError(413, "Request is too large.");
    }
    return body;
  }

  let body = "";
  let bytes = 0;
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxRequestBytes) {
      throw new IntegrationError(413, "Request is too large.");
    }
    body += chunk.toString("utf8");
  }
  return parseJson(body);
}

function withErrors(handler) {
  return async (request, response) => {
    try {
      await handler(request, response);
    } catch (error) {
      const status = error instanceof IntegrationError ? error.status : 500;
      const message = error instanceof IntegrationError
        ? error.message
        : "Test case generation failed unexpectedly. Please retry.";
      if (status === 500) console.error("Unexpected integration server error.");
      if (!response.headersSent) sendJson(response, status, { error: message });
      else response.destroy();
    }
  };
}

export function createHealthHandler(configLoader = loadConfig) {
  return withErrors(async (request, response) => {
    if (request.method !== "GET") {
      response.writeHead(405, { Allow: "GET" });
      response.end();
      return;
    }
    sendJson(response, 200, getIntegrationStatus(await configLoader()));
  });
}

export function createTestCaseHandler(configLoader = loadConfig, generator = generateTestCase) {
  return withErrors(async (request, response) => {
    if (request.method !== "POST") {
      response.writeHead(405, { Allow: "POST" });
      response.end();
      return;
    }

    const config = await configLoader();
    if (!getIntegrationStatus(config).available) {
      throw new IntegrationError(
        503,
        "Jira and Groq settings are incomplete. Check the server-side environment configuration."
      );
    }

    const body = await readJsonBody(request);
    const issueKey = typeof body?.issueKey === "string" ? body.issueKey.trim().toUpperCase() : "";
    if (!issueKeyPattern.test(issueKey)) {
      throw new IntegrationError(400, "Enter a valid Jira issue key, for example VWO-123.");
    }

    const testCase = await generator(issueKey, config);
    sendJson(response, 200, { issueKey, testCase });
  });
}
