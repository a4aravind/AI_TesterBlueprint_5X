# Bug Triage & Defect Aging Report — VWO Login

> **Status: DRAFT — pending human review.** This is a hypothetical triage exercise based on unexecuted test cases, not a report of confirmed defects in app.vwo.com. Do not treat proposed severity or priority as an approved bug assignment.

## 1. Report Header & Governance Metadata
* **Project / Client Account:** VWO — Login Module
* **Release / Sprint:** Not supplied
* **Triage Date & Window:** 2026-12-01 | Time window not supplied
* **Environment:** Not supplied; test cases are Not Run
* **Facilitator (QA Lead):** Not supplied
* **Attendees:** Not supplied
* **Source:** `Assignments/output/VWO_LOGIN_10_TEST_CASES.md`
* **Reference:** `Assignments/references/BugTriageReport.md`; VWO Login PRD

## 2. Executive Defect Summary & Aging Matrix

No defects have been observed or logged from these cases because all ten test cases are marked **Not Run**. The counts below are actual current defect counts, not estimates.

| Severity | Total Open | New (Untriaged) | Active (0–3 Days) | Aging (4–7 Days) | Overdue (> 7 Days) | SLA Target (Fix + Retest) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Sev-1 (Critical)** | 0 | 0 | 0 | 0 | 0 | 24 Hours (template target; confirm organizational SLA) |
| **Sev-2 (Major)** | 0 | 0 | 0 | 0 | 0 | 3 Business Days (template target; confirm organizational SLA) |
| **Sev-3 (Minor)** | 0 | 0 | 0 | 0 | 0 | 5 Business Days (template target; confirm organizational SLA) |
| **Sev-4 (Trivial)** | 0 | 0 | 0 | 0 | 0 | Next Release (template target; confirm organizational SLA) |
| **Total** | **0** | **0** | **0** | **0** | **0** | — |

### Proposed Hypothetical Triage by Test Case

Severity describes the impact if the test case fails; priority describes the recommended order for addressing that hypothetical failure. These ratings are proposed recommendations and do not mean that a defect exists.

| Test Case ID | Scenario / Failure Mode | Test Priority | Proposed Defect Severity | Proposed Defect Priority | Rationale |
|---|---|---:|---|---:|---|
| VWO-LOGIN-TC-001 | Valid registered credentials fail to log in. | High | Sev-2 (Major) | P1 | Core login unavailable to registered users; affects primary product access. |
| VWO-LOGIN-TC-002 | Successful login does not open the authenticated dashboard. | High | Sev-2 (Major) | P1 | Users cannot reach the main product workflow after authentication. |
| VWO-LOGIN-TC-003 | Incorrect password is accepted or authenticated access is granted. | High | Sev-1 (Critical) | P0 | Potential unauthorized access; requires immediate security and product triage if verified. |
| VWO-LOGIN-TC-004 | Unregistered email is granted authenticated access. | High | Sev-1 (Critical) | P0 | Potential unauthorized access; depends on actual authentication behavior and must be verified. |
| VWO-LOGIN-TC-005 | Empty email results in successful authentication or protected access. | High | Sev-1 (Critical) if access is granted; otherwise Sev-3 (Minor) for missing/poor feedback | P0 if access is granted; otherwise P2 | Mandatory-field failure is security-critical only if authentication succeeds; feedback-only issues have lower impact. |
| VWO-LOGIN-TC-006 | Empty password results in successful authentication or protected access. | High | Sev-1 (Critical) if access is granted; otherwise Sev-3 (Minor) for missing/poor feedback | P0 if access is granted; otherwise P2 | A missing-password authentication bypass is critical; a validation-feedback defect alone is lower impact. |
| VWO-LOGIN-TC-007 | Invalid credentials grant dashboard access. | High | Sev-1 (Critical) | P0 | Direct authentication bypass risk if reproduced. |
| VWO-LOGIN-TC-008 | Dashboard is accessible before login. | High | Sev-1 (Critical) | P0 | Exposure of authenticated content to an unauthenticated user. |
| VWO-LOGIN-TC-009 | Dashboard remains accessible after logout. | High | Sev-1 (Critical) | P0 | Potentially exposes a user account or protected data after logout. |
| VWO-LOGIN-TC-010 | Valid user is authenticated but cannot access the dashboard. | High | Sev-2 (Major) | P1 | Blocks the expected successful-login workflow for authorized users. |

## 3. Newly Logged Defects for Triage (Decision Log)

No confirmed defects have been logged. The following entries are **hypothetical failure modes** associated with the manual test cases. If a failure is observed, capture evidence and actual impact before filing or assigning severity. Proposed actions are triage recommendations only.

| Defect ID | Summary | Module | Reported Severity | Agreed Severity / Priority | Triage Decision | Assigned Owner | Target Fix Build / ETA |
|---|---|---|---|---|---|---|---|
| Candidate — TC-001/002/010 | Valid registered user cannot complete login or reach dashboard. | Login / Dashboard | Not reported | Proposed Sev-2 / P1 | Need More Info — execute and capture evidence first | Unassigned | Not scheduled |
| Candidate — TC-003/004/007 | Invalid or unregistered credentials grant authenticated access. | Authentication | Not reported | Proposed Sev-1 / P0 | Need More Info — treat as urgent security triage if reproduced | Unassigned | Not scheduled |
| Candidate — TC-005/006 | Empty mandatory field permits authentication, or mandatory feedback is missing. | Login validation | Not reported | Proposed Sev-1 / P0 if access granted; otherwise Sev-3 / P2 | Need More Info — confirm whether authentication succeeds and clarify expected feedback | Unassigned | Not scheduled |
| Candidate — TC-008 | Direct dashboard access works without authentication. | Access control | Not reported | Proposed Sev-1 / P0 | Need More Info — verify route and protected content in approved environment | Unassigned | Not scheduled |
| Candidate — TC-009 | Dashboard remains accessible after logout. | Session / Access control | Not reported | Proposed Sev-1 / P0 | Need More Info — verify logout completion, route, and protected content | Unassigned | Not scheduled |

## 4. Aging & Blocked Defects Escalation Log (> 5 Days Open)

No open defects are known, so there are no aging or blocked defects to escalate.

| Defect ID | Severity | Summary | Age (Days) | Current Status | Blocker / Delay Reason | Escalation Action & Owner |
|---|---|---|---:|---|---|---|
| None | — | No confirmed defects logged | 0 | Not applicable | Test cases remain Not Run | Execute the cases and create evidence-backed defects if failures occur |

## 5. Retest Queue & Quality Health Metrics
* **Ready for QA Verification (`Fixed` Status):** None — no confirmed or fixed defects supplied.
* **Reopen Rate (Current Sprint):** Not measurable — no defects have been verified or reopened.
* **Disputed / Rejected Defects Requiring PO Sign-Off:** None reported.
* **Execution state:** All ten source test cases are marked **Not Run**.
* **Requires clarification:** Exact field-validation behavior, protected dashboard URL and redirect behavior, and post-logout access expectations are not fully specified in the test-case source. Resolve these before finalizing related defect expectations.

## 6. Governance & Sign-Off Notes
* **Accepted Risks / Deferred High-Severity Items:** None recorded. The Sev-1/P0 ratings above are hypothetical recommendations only; any reproduced access-control failure should be escalated immediately under the organization's security incident process.
* **Next Triage Call:** Not scheduled.
* **Human review gate:** QA Lead and Product Owner should review and edit the proposed severity/priority mapping before approval. Confirm organizational severity definitions and SLA targets.
