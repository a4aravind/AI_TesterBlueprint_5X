import assert from "node:assert/strict";
import test from "node:test";
import { createTestCase, issueKeyPattern } from "./testCase.js";

test("accepts Jira issue keys and rejects malformed keys", () => {
  assert.equal(issueKeyPattern.test("VWO-123"), true);
  assert.equal(issueKeyPattern.test("vwo-123"), true);
  assert.equal(issueKeyPattern.test("VWO-0"), false);
  assert.equal(issueKeyPattern.test("123-VWO"), false);
});

test("builds the test case in template order and numbers supplied steps", () => {
  const result = createTestCase("vwo-123", {
    title: "Verify profile update",
    preconditions: "The user is signed in.",
    testData: "Display name: Sam",
    steps: "1. Open profile settings.\nSave the updated name.",
    acceptanceCriteria: "The updated name appears on the profile.",
    priority: "High",
    testType: "Positive"
  });

  assert.equal(result, [
    "Test Case ID: VWO-123-TC-001",
    "Summary: Verify profile update",
    "Preconditions: The user is signed in.",
    "Test Data: Display name: Sam",
    "Steps:",
    "1. Open profile settings.",
    "2. Save the updated name.",
    "Expected Result: The updated name appears on the profile.",
    "Priority: High",
    "Test Type: Positive",
    "Status: Not Run"
  ].join("\n"));
});

test("marks missing details for clarification without inventing steps", () => {
  const result = createTestCase("VWO-123", {
    title: "",
    preconditions: "",
    testData: "",
    steps: "",
    acceptanceCriteria: "",
    priority: "",
    testType: ""
  });

  assert.equal(result, [
    "Test Case ID: VWO-123-TC-001",
    "Summary: Needs clarification",
    "Preconditions: Needs clarification",
    "Test Data: Needs clarification",
    "Steps:",
    "Needs clarification — provide executable test steps.",
    "Expected Result: Needs clarification",
    "Priority: Needs clarification",
    "Test Type: Needs clarification",
    "Status: Not Run"
  ].join("\n"));
});

test("uses explicitly labelled details in pasted ticket context", () => {
  const result = createTestCase("VWO-123", {
    title: "",
    description: "Update account profile\nAllow users to update their display name.",
    preconditions: "",
    testData: "",
    steps: "",
    acceptanceCriteria: "",
    priority: "",
    testType: "",
    context: [
      "Preconditions: User is signed in.",
      "Test Data: Display name is Sam.",
      "Steps:",
      "1. Open account settings.",
      "2. Save the new display name.",
      "Expected Result: The profile shows the new display name.",
      "Priority: Medium",
      "Test Type: Positive"
    ].join("\n")
  });

  assert.match(result, /^Summary: Update account profile$/m);
  assert.match(result, /^Preconditions: User is signed in\.$/m);
  assert.match(result, /^1\. Open account settings\.\n2\. Save the new display name\.$/m);
  assert.match(result, /^Expected Result: The profile shows the new display name\.$/m);
  assert.match(result, /^Priority: Medium$/m);
  assert.match(result, /^Test Type: Positive$/m);
});
