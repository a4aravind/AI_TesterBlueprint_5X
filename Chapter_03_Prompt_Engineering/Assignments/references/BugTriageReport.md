# Bug Triage & Defect Aging Report

## 1. Report Header & Governance Metadata
* **Project / Client Account:** `[Client Name – Application / Module Name]`
* **Release / Sprint:** `[e.g., Release 2026.12 / Sprint 18]`
* **Triage Date & Window:** `[YYYY-MM-DD | HH:MM–HH:MM IST]`
* **Environment:** `[QA / UAT / Pre-Prod]`
* **Facilitator (QA Lead):** `[Name]`
* **Attendees:** `[Dev Lead, Product Owner / BA, Delivery Manager]`

---

## 2. Executive Defect Summary & Aging Matrix
| Severity | Total Open | New (Untriaged) | Active (0–3 Days) | Aging (4–7 Days) | Overdue (> 7 Days) | SLA Target (Fix + Retest) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Sev-1 (Critical)** | `[0]` | `[0]` | `[0]` | `[0]` | `[0]` | `24 Hours` |
| **Sev-2 (Major)** | `[0]` | `[0]` | `[0]` | `[0]` | `[0]` | `3 Business Days` |
| **Sev-3 (Minor)** | `[0]` | `[0]` | `[0]` | `[0]` | `[0]` | `5 Business Days` |
| **Sev-4 (Trivial)** | `[0]` | `[0]` | `[0]` | `[0]` | `[0]` | `Next Release` |
| **Total** | **`[0]`** | **`[0]`** | **`[0]`** | **`[0]`** | **`[0]`** | — |

---

## 3. Newly Logged Defects for Triage (Decision Log)
| Defect ID | Summary | Module | Reported Severity | Agreed Severity / Priority | Triage Decision | Assigned Owner | Target Fix Build / ETA |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `[BUG-001]` | `[Concise defect summary]` | `[Module]` | `[Sev-1/2/3/4]` | `[Sev-X / PX]` | `[Accepted / Deferred / Duplicate / Need More Info / Rejected]` | `[Owner Name]` | `[Build # / YYYY-MM-DD]` |
| `[BUG-002]` | `[Concise defect summary]` | `[Module]` | `[Sev-1/2/3/4]` | `[Sev-X / PX]` | `[Accepted / Deferred / Duplicate / Need More Info / Rejected]` | `[Owner Name]` | `[Build # / YYYY-MM-DD]` |

---

## 4. Aging & Blocked Defects Escalation Log (> 5 Days Open)
| Defect ID | Severity | Summary | Age (Days) | Current Status | Blocker / Delay Reason | Escalation Action & Owner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `[BUG-000]` | `[Sev-2]` | `[Concise defect summary]` | `[X Days]` | `[In Progress / Reopened / Need Info]` | `[Root cause of delay or dependency]` | `[Action required + Owner + ETA]` |

---

## 5. Retest Queue & Quality Health Metrics
* **Ready for QA Verification (`Fixed` Status):** `[e.g., X defects deployed in Build #XXX — scheduled for retest today]`
* **Reopen Rate (Current Sprint):** `[e.g., X.X% (X reopened out of XX verified)]` *(Threshold: <= 10%)*
* **Disputed / Rejected Defects Requiring PO Sign-Off:**
  * `[BUG-XXX]: [Reason marked Working as Designed / Pending PO confirmation]`

---

## 6. Governance & Sign-Off Notes
* **Accepted Risks / Deferred High-Severity Items:** `[List any Sev-1/Sev-2 items deferred with Product Owner approval, or write "None"]`
* **Next Triage Call:** `[YYYY-MM-DD | HH:MM IST]`