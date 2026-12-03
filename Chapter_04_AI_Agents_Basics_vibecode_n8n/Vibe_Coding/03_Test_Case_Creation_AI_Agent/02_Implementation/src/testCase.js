export const issueKeyPattern = /^[A-Z][A-Z0-9]*-[1-9]\d*$/i;

const clarification = "Needs clarification";

const fieldLabels = [
  "Preconditions",
  "Test Data",
  "Steps",
  "Expected Result",
  "Priority",
  "Test Type"
];

function getLabeledValue(text, label) {
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = text.match(new RegExp(`^\\s*${escapedLabel}:\\s*(.+?)\\s*$`, "im"));
  return match?.[1]?.trim() || "";
}

function getLabeledSteps(text) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => /^\s*Steps:\s*/i.test(line));
  if (start === -1) return "";

  const firstLine = lines[start].replace(/^\s*Steps:\s*/i, "").trim();
  const followingLines = [];
  for (const line of lines.slice(start + 1)) {
    if (new RegExp(`^\\s*(?:${fieldLabels.join("|")}):`, "i").test(line)) break;
    followingLines.push(line);
  }
  return [firstLine, ...followingLines].filter(Boolean).join("\n").trim();
}

function getSteps(value) {
  const steps = value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^(?:(?:\d+[.)])|[-*])\s*/, ""));

  return steps.length
    ? steps.map((step, index) => `${index + 1}. ${step}`).join("\n")
    : `${clarification} — provide executable test steps.`;
}

export function createTestCase(issueKey, details) {
  const key = issueKey.trim().toUpperCase();
  const description = details.description?.trim() || "";
  const context = `${description}\n${details.context?.trim() || ""}`;
  const descriptionSummary = description.split(/\r?\n/).find((line) => line.trim())?.trim() || "";
  const summary = details.title.trim() || descriptionSummary || clarification;
  const preconditions = details.preconditions.trim() || getLabeledValue(context, "Preconditions");
  const testData = details.testData.trim() || getLabeledValue(context, "Test Data");
  const steps = details.steps.trim() || getLabeledSteps(context);
  const expectedResult = details.acceptanceCriteria.trim() || getLabeledValue(context, "Expected Result");
  const priority = details.priority.trim() || getLabeledValue(context, "Priority");
  const testType = details.testType.trim() || getLabeledValue(context, "Test Type");

  return [
    `Test Case ID: ${key}-TC-001`,
    `Summary: ${summary}`,
    `Preconditions: ${preconditions || clarification}`,
    `Test Data: ${testData || clarification}`,
    "Steps:",
    getSteps(steps),
    `Expected Result: ${expectedResult || clarification}`,
    `Priority: ${priority || clarification}`,
    `Test Type: ${testType || clarification}`,
    "Status: Not Run"
  ].join("\n");
}
