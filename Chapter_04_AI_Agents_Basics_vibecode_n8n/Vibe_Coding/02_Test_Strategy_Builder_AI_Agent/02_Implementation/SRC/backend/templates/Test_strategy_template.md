### Test Strategy: [Feature / Story Name — e.g., Checkout Promo Code Validation]
* **Jira Ticket:** [VWO-123]
* **Owner:** [QA Lead / Tester Name]
* **Environment:** [QA / Staging / Sandbox URL]

#### 1. Objective & Scope
* **Goal:** Verify that [new feature or fix] works as expected without breaking existing [core flow].
* **In Scope:** [List specific flows, APIs, roles, or UI states].
* **Out of Scope:** [List unrelated modules or future phases].

#### 2. Test Approach & Types
* **Functional / Positive & Negative:** Valid inputs, invalid inputs, edge cases, permission checks.
* **Integration / API:** Request/response payloads, status codes, third-party sandbox behavior.
* **Regression:** Smoke and regression checks on adjacent user journeys.
* **Cross-Browser / Device:** [e.g., Chrome, Safari, iOS/Android viewports].

#### 3. Test Data & Environment Setup
* **Test Accounts / Data:** [e.g., active user, expired promo code, guest user].
* **Mocking / Stubs:** [Any test doubles, sandbox keys, or feature flags required].

#### 4. Entry & Exit Criteria
* **Entry Criteria:** Code merged to test branch, build deployed cleanly, test data ready.
* **Exit Criteria:** 100% of high/critical test cases passed; zero open Blocker/Critical bugs; Medium bugs triaged or accepted.

#### 5. Risks & Mitigation
* **Risk:** [e.g., Third-party sandbox downtime or delayed API keys].
* **Mitigation:** [e.g., Use mocked responses first, then run end-to-end check once sandbox is up].
