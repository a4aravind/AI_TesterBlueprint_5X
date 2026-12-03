import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
app.use(express.json({ limit: "8kb" }));

const directory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(directory, "../../..");
const envPath = path.join(projectRoot, ".env");
const templatePath = path.join(directory, "templates", "Test_strategy_template.md");
const issueKeyPattern = /^[A-Z][A-Z0-9]*-[1-9]\d*$/i;
const missing = "Insufficient information to determine.";
const requiredHeadings = [
  "#### 1. Objective & Scope",
  "#### 2. Test Approach & Types",
  "#### 3. Test Data & Environment Setup",
  "#### 4. Entry & Exit Criteria",
  "#### 5. Risks & Mitigation"
];

function readEnvFile() {
  if (!fs.existsSync(envPath)) return {};
  const values = {};
  for (const rawLine of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim().replace(/^[\u200B-\u200D\uFEFF]+/, "");
    if (!line || line.startsWith("#")) continue;
    const separatorIndex = line.search(/[:=]/);
    if (separatorIndex <= 0) continue;
    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, "");
    values[key] = value;
  }
  return values;
}

function getConfig() {
  const file = readEnvFile();
  return {
    jiraUrl: process.env.JIRA_URL || file.JIRA_URL || "",
    jiraEmail: process.env.JIRA_EMAIL || file.JIRA_EMAIL || "",
    jiraToken: process.env.JIRA_TOKEN || file.JIRA_TOKEN || "",
    groqKey: process.env.GROQ_API_KEY || file.GROQ_API_KEY || "",
    groqModel: process.env.GROQ_MODEL || file.GROQ_MODEL || "openai/gpt-oss-20b"
  };
}

function adfToText(value) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(adfToText).filter(Boolean).join("\n");
  if (!value || typeof value !== "object") return "";
  const text = typeof value.text === "string" ? value.text
    : typeof value.value === "string" ? value.value
      : "";
  const content = adfToText(value.content);
  return [text, content].filter(Boolean).join(text && content ? "\n" : "");
}

function boundedText(value, maxLength = 10000) {
  const text = adfToText(value).trim();
  if (!text) return missing;
  return text.length > maxLength ? `${text.slice(0, maxLength)}\n[Truncated]` : text;
}

function extractIssue(issue) {
  const fields = issue.fields || {};
  const names = issue.names || {};
  const acceptanceFields = Object.entries(fields)
    .filter(([id]) => /acceptance criteria/i.test(names[id] || ""))
    .map(([, value]) => boundedText(value, 5000))
    .filter((value) => value !== missing);

  return {
    key: issue.key,
    title: boundedText(fields.summary, 1000),
    description: boundedText(fields.description),
    acceptanceCriteria: acceptanceFields.join("\n") || missing,
    issueType: boundedText(fields.issuetype?.name, 200),
    status: boundedText(fields.status?.name, 200),
    priority: boundedText(fields.priority?.name, 200),
    environment: boundedText(fields.environment, 2000),
    components: Array.isArray(fields.components)
      ? fields.components.map((component) => component.name).filter(Boolean).join(", ") || missing
      : missing,
    labels: Array.isArray(fields.labels) ? fields.labels.join(", ") || missing : missing
  };
}

function jiraUrl(config) {
  let url;
  try {
    url = new URL(config.jiraUrl);
  } catch {
    throw new Error("JIRA_URL must be a valid Jira base URL.");
  }
  if (url.protocol !== "https:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    throw new Error("JIRA_URL must use HTTPS.");
  }
  return url.toString().replace(/\/$/, "");
}

async function getJiraIssue(config, key) {
  const baseUrl = jiraUrl(config);
  const auth = Buffer.from(`${config.jiraEmail}:${config.jiraToken}`).toString("base64");
  let response;
  try {
    response = await fetch(
      `${baseUrl}/rest/api/3/issue/${encodeURIComponent(key)}?fields=*all&expand=names`,
      {
        headers: { Authorization: `Basic ${auth}`, Accept: "application/json" },
        signal: AbortSignal.timeout(15000)
      }
    );
  } catch (error) {
    if (error?.name === "TimeoutError") throw new Error("Jira did not respond in time. Please try again.");
    throw new Error("Could not reach Jira. Check the server connection and JIRA_URL.");
  }

  if (response.status === 401) throw new Error("Jira authentication failed. Check JIRA_EMAIL and JIRA_TOKEN.");
  if (response.status === 403) throw new Error("Jira denied access to this issue.");
  if (response.status === 404) throw new Error(`Jira issue ${key} was not found or is not accessible.`);
  if (!response.ok) throw new Error(`Jira could not retrieve this issue (HTTP ${response.status}).`);

  const issue = await response.json().catch(() => null);
  if (!issue?.key || !issue?.fields) throw new Error("Jira returned an invalid issue response.");
  return extractIssue(issue);
}

async function generateStrategy(config, issue) {
  const template = await fs.promises.readFile(templatePath, "utf8");
  let response;
  try {
    response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.groqKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: config.groqModel,
        temperature: 0.1,
        messages: [
          {
            role: "system",
            content: [
              "You are a senior QA test strategist. Generate a Markdown test strategy using the exact template included in the user message.",
              "Preserve the template's title, headings, order, and named fields. Fill every section using only the supplied Jira issue data.",
              `For any unknown value, write exactly: ${missing}`,
              "Do not invent ticket facts, claim tests have run, or include content outside the strategy."
            ].join(" ")
          },
          {
            role: "user",
            content: `Use this exact planning template:\n\n${template}\n\nJira issue data (authoritative source):\n${JSON.stringify(issue)}`
          }
        ]
      }),
      signal: AbortSignal.timeout(45000)
    });
  } catch (error) {
    if (error?.name === "TimeoutError") throw new Error("AI generation timed out. Please try again.");
    throw new Error("Could not reach the configured AI provider.");
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Groq could not access model "${config.groqModel}". Set GROQ_MODEL to a model enabled for your Groq project.`);
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error("Groq rejected the API key or denied access. Check GROQ_API_KEY and the model permissions.");
    }
    throw new Error(`AI generation failed (HTTP ${response.status}). Check the Groq configuration and try again.`);
  }
  const data = await response.json().catch(() => null);
  const strategy = data?.choices?.[0]?.message?.content?.trim();
  if (!strategy) throw new Error("The AI provider returned an empty strategy. Please try again.");
  let headingPosition = strategy.indexOf("### Test Strategy:");
  if (headingPosition < 0) {
    throw new Error("The AI response did not follow the planning template. Please try again.");
  }
  for (const heading of requiredHeadings) {
    headingPosition = strategy.indexOf(heading, headingPosition + 1);
    if (headingPosition < 0) {
      throw new Error("The AI response did not follow the planning template. Please try again.");
    }
  }
  return strategy;
}

app.get("/api/health", (_request, response) => {
  const config = getConfig();
  const jiraConfigured = Boolean(config.jiraUrl && config.jiraEmail && config.jiraToken);
  const aiConfigured = Boolean(config.groqKey);
  response.json({
    available: jiraConfigured && aiConfigured,
    jiraConfigured,
    aiConfigured
  });
});

app.post("/api/generate", async (request, response) => {
  const issueKey = String(request.body?.issueKey || "").trim().toUpperCase();
  if (!issueKeyPattern.test(issueKey)) {
    return response.status(400).json({ error: "Enter a valid Jira issue key, for example VWO-123." });
  }

  const config = getConfig();
  if (!config.jiraUrl || !config.jiraEmail || !config.jiraToken) {
    return response.status(503).json({ error: "Jira is not configured. Set JIRA_URL, JIRA_EMAIL, and JIRA_TOKEN on the backend." });
  }
  if (!config.groqKey) {
    return response.status(503).json({ error: "AI generation is not configured. Set GROQ_API_KEY on the backend." });
  }

  try {
    const issue = await getJiraIssue(config, issueKey);
    const strategy = await generateStrategy(config, issue);
    return response.json({ issueKey: issue.key, strategy });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error while generating the strategy.";
    const status = message.startsWith("JIRA_URL") || message.startsWith("JIRA_URL must") ? 400
      : message.startsWith("Jira authentication") ? 401
        : message.startsWith("Jira denied") ? 403
          : message.includes("not found or is not accessible") ? 404
            : message.startsWith("Jira is not configured") || message.startsWith("AI generation is not configured") ? 503
              : message.startsWith("Could not reach Jira") || message.startsWith("Could not reach the configured AI") ? 502
                : 502;
    return response.status(status).json({ error: message });
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Request body must be valid JSON." });
  }
  if (error?.type === "entity.too.large") {
    return response.status(413).json({ error: "Request body is too large." });
  }
  return response.status(500).json({ error: "Unexpected server error." });
});

const port = Number(process.env.PORT || 3001);
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(port, "127.0.0.1", () => {
    console.log(`Test Strategy Builder API listening on http://127.0.0.1:${port}`);
  });
}

export default app;
