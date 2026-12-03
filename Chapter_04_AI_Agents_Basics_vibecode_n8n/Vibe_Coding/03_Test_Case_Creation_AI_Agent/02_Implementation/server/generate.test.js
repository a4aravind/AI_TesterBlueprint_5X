import assert from "node:assert/strict";
import test from "node:test";
import { generateTestCase, normalizeTestCase, toPlainText } from "./generate.js";

test("extracts readable text from Jira rich-text descriptions", () => {
  const text = toPlainText({
    type: "doc",
    content: [
      { type: "paragraph", content: [{ type: "text", text: "User can sign in." }] },
      { type: "paragraph", content: [{ type: "text", text: "Invalid data is rejected." }] }
    ]
  });

  assert.equal(text, "User can sign in.\nInvalid data is rejected.");
});

test("keeps inline Jira formatting runs in the same sentence", () => {
  const text = toPlainText({
    type: "paragraph",
    content: [
      { type: "text", text: "The " },
      { type: "text", text: "account" },
      { type: "text", text: " is active." }
    ]
  });

  assert.equal(text, "The account is active.");
});

test("normalizes the case ID and status while preserving template field order", () => {
  const output = normalizeTestCase([
    "Test Case ID: wrong-id",
    "Summary: Sign in with valid credentials",
    "Preconditions: Account exists.",
    "Test Data: Needs clarification",
    "Steps:",
    "1. Open the sign-in page.",
    "Expected Result: User reaches the dashboard.",
    "Priority: High",
    "Test Type: Positive",
    "Status: In Progress"
  ].join("\n"), "VWO-123");

  assert.match(output, /^Test Case ID: VWO-123-TC-001/m);
  assert.match(output, /Status: Not Run$/);
});

test("rejects AI responses that omit required template sections", () => {
  assert.throws(
    () => normalizeTestCase("Test Case ID: VWO-123-TC-001\nSummary: Incomplete", "VWO-123"),
    /did not match the required test case template/
  );
});

test("retrieves a Jira issue and calls Groq with the supported default model", async () => {
  const seenRequests = [];
  const fetchMock = async (input, options) => {
    const url = new URL(input);
    seenRequests.push({ url, options });

    if (url.pathname.endsWith("/rest/api/3/field")) {
      return Response.json([{ id: "customfield_10001", name: "Acceptance Criteria" }]);
    }
    if (url.pathname.endsWith("/rest/api/3/issue/VWO-123")) {
      return Response.json({
        fields: {
          summary: "Update account profile",
          description: {
            type: "doc",
            content: [{
              type: "paragraph",
              content: [{ type: "text", text: "Allow an account holder to update their display name." }]
            }]
          },
          customfield_10001: "The updated name is visible on the profile.",
          priority: { name: "Medium" }
        }
      });
    }
    if (url.hostname === "api.groq.com") {
      const request = JSON.parse(options.body);
      assert.equal(request.model, "openai/gpt-oss-120b");
      assert.equal(request.max_completion_tokens, 1400);
      assert.match(request.messages[1].content, /The updated name is visible on the profile/);
      return Response.json({
        choices: [{
          message: {
            content: [
              "Test Case ID: VWO-123-TC-001",
              "Summary: Verify profile update",
              "Preconditions: Account is signed in.",
              "Test Data: Needs clarification",
              "Steps:",
              "1. Update the display name.",
              "Expected Result: The updated name is visible on the profile.",
              "Priority: Medium",
              "Test Type: Positive",
              "Status: Not Run"
            ].join("\n")
          }
        }]
      });
    }
    throw new Error("Unexpected mock request");
  };

  const testCase = await generateTestCase("VWO-123", {
    JIRA_URL: "https://jira.example.test",
    JIRA_EMAIL: "qa@example.test",
    JIRA_TOKEN: "test-token",
    GROQ_API_KEY: "test-api-key"
  }, fetchMock);

  assert.match(testCase, /^Test Case ID: VWO-123-TC-001/m);
  assert.equal(seenRequests.length, 3);
  assert.ok(seenRequests.every(({ options }) => options.headers.Authorization));
});
