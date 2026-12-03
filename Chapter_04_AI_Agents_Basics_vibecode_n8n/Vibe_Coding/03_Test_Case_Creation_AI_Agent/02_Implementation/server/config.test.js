import assert from "node:assert/strict";
import test from "node:test";
import { parseEnvironment } from "./config.js";

test("parses colon-delimited secrets and human-readable provider labels", () => {
  const config = parseEnvironment([
    "JIRA_URL: https://jira.example.test",
    "JIRA_EMAIL: qa@example.test",
    "JIRA_TOKEN: jira-secret-placeholder",
    "Groq API Key: groq-secret-placeholder"
  ].join("\n"));

  assert.deepEqual(config, {
    JIRA_URL: "https://jira.example.test",
    JIRA_EMAIL: "qa@example.test",
    JIRA_TOKEN: "jira-secret-placeholder",
    GROQ_API_KEY: "groq-secret-placeholder"
  });
});
