import assert from "node:assert/strict";
import test from "node:test";
import { createHealthHandler, createTestCaseHandler } from "./api.js";

function createResponse() {
  return {
    headersSent: false,
    status: 0,
    headers: {},
    body: "",
    writeHead(status, headers = {}) {
      this.status = status;
      this.headers = headers;
      this.headersSent = true;
    },
    end(body = "") {
      this.body = body;
    },
    destroy() {}
  };
}

test("health handler reports only integration availability", async () => {
  const handler = createHealthHandler(async () => ({
    JIRA_URL: "https://jira.example.test",
    JIRA_EMAIL: "qa@example.test",
    JIRA_TOKEN: "private-token",
    GROQ_API_KEY: "private-key"
  }));
  const response = createResponse();

  await handler({ method: "GET" }, response);

  assert.equal(response.status, 200);
  assert.deepEqual(JSON.parse(response.body), {
    jiraConfigured: true,
    aiConfigured: true,
    available: true
  });
  assert.equal(response.body.includes("private-token"), false);
  assert.equal(response.body.includes("private-key"), false);
});

test("test-case handler accepts Vercel's parsed JSON body", async () => {
  const handler = createTestCaseHandler(
    async () => ({
      JIRA_URL: "https://jira.example.test",
      JIRA_EMAIL: "qa@example.test",
      JIRA_TOKEN: "private-token",
      GROQ_API_KEY: "private-key"
    }),
    async (issueKey) => `Test Case ID: ${issueKey}-TC-001`
  );
  const response = createResponse();

  await handler({ method: "POST", body: { issueKey: "vwo-123" } }, response);

  assert.equal(response.status, 200);
  assert.deepEqual(JSON.parse(response.body), {
    issueKey: "VWO-123",
    testCase: "Test Case ID: VWO-123-TC-001"
  });
});
