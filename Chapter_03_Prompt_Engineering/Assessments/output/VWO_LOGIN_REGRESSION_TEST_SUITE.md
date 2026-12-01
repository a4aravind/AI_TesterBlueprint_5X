# VWO Login Dashboard Playwright Regression Suite

> Status: **DRAFT — pending human review.** Not approved until a QA owner signs off.

## Source

- Manual cases: [CLEAR_Test_Cases.md](../../output/CLEAR_Test_Cases.md)
- PRD: [Product Requirements Document_ VWO Login Dashboard.pdf](../../Assignments/references/Product%20Requirements%20Document_%20VWO%20Login%20Dashboard.pdf)
- Executable suite: [VWO_LOGIN_REGRESSION_SUITE.spec.ts](./VWO_LOGIN_REGRESSION_SUITE.spec.ts)

## Human Review Gate

- **I assumed:** The Playwright suite should use accessible role/name locators where possible and leave unconfirmed dashboard behavior configurable.
- **I could not confirm:** Exact validation messages, password policy, protected dashboard route, logout control, and exact post-login URL.
- **Open questions blocking sign-off:** Confirm environment variables, approved test selectors/routes, and whether environment-dependent access-control behavior is part of the accepted regression suite.
- **Approve, or edit, before this suite is considered approved.**

## Suite Configuration

Set approved environment variables before execution:

| Variable | Purpose |
|---|---|
| `VWO_BASE_URL` | Optional base URL. Default: `https://app.vwo.com/` |
| `VWO_LOGIN_URL` | Optional login URL. Default: `<VWO_BASE_URL>#/login` |
| `VWO_DASHBOARD_URL` | Protected dashboard URL for access-control cases |
| `VWO_REGISTERED_EMAIL` | Placeholder resolved by the test environment |
| `VWO_VALID_PASSWORD` | Secret supplied through the approved environment |
| `VWO_INVALID_PASSWORD` | Approved invalid password placeholder |

Do not commit real credentials.

## Regression Coverage

| ID | Test | Priority | Playwright Behavior |
|---|---|---|---|
| VWO-LOGIN-TC-001 | Valid login | High | Requires configured registered credentials; verifies navigation away from login. |
| VWO-LOGIN-TC-002 | Dashboard after valid login | High | Requires configured registered credentials; verifies post-login navigation away from login. |
| VWO-LOGIN-TC-003 | Incorrect password | High | Requires configured registered email and invalid password; verifies login URL remains active. |
| VWO-LOGIN-TC-004 | Unregistered email | High | Uses an unregistered placeholder and approved invalid password; verifies login URL remains active. |
| VWO-LOGIN-TC-005 | Empty email | High | Submits an empty email; expects login URL to remain active. |
| VWO-LOGIN-TC-006 | Empty password | High | Submits an empty password; expects login URL to remain active. |
| VWO-LOGIN-TC-007 | Empty email and password | High | Submits both fields empty; expects login URL to remain active. |
| VWO-LOGIN-TC-008 | Repeated invalid login | Medium | Repeats invalid submission once; verifies login remains unsuccessful. |
| VWO-LOGIN-TC-009 | Direct access before login | High | Skipped until `VWO_DASHBOARD_URL` is confirmed; verifies protected URL is not retained. |
| VWO-LOGIN-TC-010 | Direct access after logout | High | Skipped until credentials and dashboard route are confirmed; verifies protected URL is not retained after logout. |

## Clarifications

- Exact login validation text is **Requires clarification**.
- Password policy and password boundaries are **Requires clarification**.
- Lockout/retry limits are **Requires clarification**.
- The exact logout control and direct dashboard route are **Requires clarification**.
- Successful login should demonstrate dashboard access, but the exact dashboard URL must be confirmed.

## Suggested Execution

```powershell
cd e:\AITesterBlueprint5X\Chapter_02_Prompt_engineering\RICEPOT_Wingify_Login_AntiHallucn\Playwright_framework
npx playwright test e:\AITesterBlueprint5X\Chapter_03_Prompt_Engineering\Assessments\output\VWO_LOGIN_REGRESSION_SUITE.spec.ts
```

This command is a draft recommendation; the suite should be moved into or referenced by an approved Playwright project before formal execution.
