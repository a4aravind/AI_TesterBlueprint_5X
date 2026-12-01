# Test Plan — VWO-LGIN: VWO Login Dashboard

> Status: **DRAFT — pending human review.** Not approved until a QA owner signs off.

## 1. Scope & Objectives
- **In scope:**
  - Email and password-based login.
  - Mandatory field and email-format validation.
  - Invalid authentication, authentication failures, and error recovery.
  - Successful transition from the login page to the personalized VWO dashboard.
  - Remember Me behavior where it is available.
  - Forgot Password entry point and password recovery availability.
  - Loading, keyboard, and basic responsiveness behavior of the login experience.
  - HTTPS and secure-session indicators observable during testing.
  - Login analytics or tracking only when test instrumentation is available.
- **Out of scope:**
  - Registration and free-trial onboarding.
  - Social login and enterprise SSO implementation unless explicitly enabled for the test account.
  - Password reset backend implementation, account administration, and support-system implementation.
  - Detailed penetration testing, load testing, GDPR/CCPA legal review, and formal WCAG audit.
  - Production data modification, production credential use, and destructive security testing.
- **Objective:** Verify that the VWO login dashboard correctly accepts valid registered credentials, rejects invalid or incomplete authentication data, provides clear and usable feedback, protects sessions, and transitions a successful user to the personalized VWO dashboard within the supplied requirements.

## 2. Gaps & Questions for the author
| # | Area | Finding (⚠️/❌) | Question to author |
|---|------|----------------|--------------------|
| 1 | Mandatory fields | ⚠️ | Which exact UI and accessible messages must appear for missing email or password values? |
| 2 | Email validation | ⚠️ | What email syntax is accepted or rejected, and how should trim, leading/trailing whitespace, and case be handled? |
| 3 | Password policy | ⚠️ | What password length, character, complexity, strength, and strength-indicator rules apply? |
| 4 | Authentication failure | ⚠️ | What exact error message must appear after invalid credentials? |
| 5 | Remember Me | ⚠️ | What persistence period and behavior should apply, and what session data is cleared when the option is not selected? |
| 6 | Session timeout | ⚠️ | What configurable timeout periods apply for normal and Remember Me sessions? |
| 7 | Multi-factor authentication | ⚠️ | Is 2FA required, optional, or enabled only for selected accounts or environments? |
| 8 | SSO | ⚠️ | Which enterprise accounts and protocols should be tested, and what identity-provider test setup is available? |
| 9 | Post-login dashboard | ⚠️ | What user-specific dashboard content and navigation state confirm successful login? |
| 10 | Logout / protected access | ⚠️ | What behavior is required after logout, direct dashboard URL access, or session expiry? |
| 11 | Password reset | ⚠️ | What are the recovery URLs, success states, token validity, and authorized recovery channels? |
| 12 | Rate limiting | ⚠️ | What request threshold, lockout behavior, retry window, and user-facing message apply? |
| 13 | Performance | ⚠️ | Should the sub-2-second target include first load, cached load, or authentication response time, and under which connection profile? |
| 14 | Accessibility | ⚠️ | Which WCAG 2.1 AA success criteria are in this scope and what assistive technologies/browser combinations must be supported? |
| 15 | Responsive behavior | ⚠️ | Which mobile breakpoints, devices, and browsers are approved for testing? |
| 16 | Success metrics | ⚠️ | Are the KPI targets acceptance criteria or product/business monitoring targets? |

## 3. Test Scenarios
| ID | Priority | Type (pos/neg/boundary) | Scenario | Maps to (AC / gap) |
|----|----------|-------------------------|----------|--------------------|
| TS-1 | P0 | Positive | Navigate to the login URL over HTTPS and verify that the login form, email field, password field, and applicable branding load. | Existing login interface / data protection |
| TS-2 | P0 | Positive | Log in with an active registered email and valid password placeholder and verify transition to the personalized dashboard. | Primary authentication; dashboard transition |
| TS-3 | P0 | Negative | Submit with empty email and an entered password; verify missing-field feedback. | User input validation |
| TS-4 | P0 | Negative | Submit with entered email and empty password; verify missing-field feedback. | User input validation |
| TS-5 | P0 | Negative | Submit with both fields empty; verify missing-field feedback. | User input validation |
| TS-6 | P0 | Negative | Enter a malformed email and valid password placeholder; verify format feedback or mark exact behavior for clarification. | Email format verification |
| TS-7 | P0 | Negative | Enter an invalid password for a registered email and verify authentication failure and no dashboard access. | Error handling |
| TS-8 | P0 | Negative | Enter an unregistered or unknown email with a password placeholder and verify authentication failure and no dashboard access. | Error handling |
| TS-9 | P0 | Boundary | Submit valid credentials with whitespace outside the email value and verify expected trim or validation behavior. | Email format verification; gap G2 |
| TS-10 | P1 | Boundary | Submit whitespace-only email or password values and verify expected handling. | Mandatory validation; gap G2/G3 |
| TS-11 | P1 | Positive | Verify email format validation behavior on blur and that feedback is provided before or without submission. | Real-time field validation |
| TS-12 | P1 | Positive | Verify password strength feedback when the supplied password policy is enabled; exact rules require clarification. | Password strength indicators |
| TS-13 | P1 | Positive | Select Remember Me, complete a successful login, sign out, and verify only the PRD-approved persistence behavior. | Returning user / Remember Me |
| TS-14 | P1 | Negative | Complete a successful login without selecting Remember Me and verify the session behavior only for confirmed requirements. | Session management |
| TS-15 | P1 | Negative | Attempt direct dashboard access before authentication and verify protected access behavior. | Secure session handling |
| TS-16 | P1 | Negative | Sign out and verify that protected dashboard access is denied. | Session security |
| TS-17 | P1 | Negative | Leave a session idle and verify timeout behavior only after the approved timeout value is confirmed. | Session management |
| TS-18 | P1 | Negative | Repeat invalid authentication attempts within the approved test limits and verify approved throttling or lockout behavior. | Rate limiting |
| TS-19 | P1 | Positive | Verify loading feedback is shown while authentication is in progress and cleared after success or failure. | Loading states |
| TS-20 | P1 | Positive | Use keyboard-only navigation to reach, complete, and submit the login form. | Keyboard navigation |
| TS-21 | P1 | Positive | Verify that form labels and controls can be associated with assistive technology and that focus is usable. | ARIA labels and clickable labels |
| TS-22 | P1 | Positive | Verify the login experience at approved desktop and mobile viewport sizes. | Responsive design |
| TS-23 | P1 | Positive | Select the Forgot Password entry point and verify that the supplied recovery flow is reachable. | Password recovery |
| TS-24 | P1 | Negative | Submit password recovery data using an invalid or unrecognized account only with approved test data. | Password recovery |
| TS-25 | P1 | Positive | Measure login page load and authentication response time against an approved profile and sub-2-second target. | Page load optimization |
| TS-26 | P1 | Positive | Verify that login traffic uses HTTPS and credentials are not exposed in URLs or accessible page logs. | HTTPS and encryption |
| TS-27 | P1 | Positive | Verify the password and confirmation fields, if present, follow only the confirmed password policy. | Password requirements |
| TS-28 | P2 | Boundary | Exercise the longest and shortest email/password values only when approved policy boundaries are provided. | Password/email gaps |
| TS-29 | P2 | Positive | Verify the test environment records successful and failed authentication events for available analytics instrumentation. | Analytics integration |
| TS-30 | P2 | Positive | Verify theme or branded presentation controls do not alter login or authentication behavior. | Theme support |

## 4. Test Data & Environment
- **Data:**
  - `<registered_email>` and `<valid_password>` for an active test account.
  - `<invalid_password>` for negative authentication testing.
  - `<unregistered_email>` for unknown-account testing.
  - Empty values and approved whitespace-only values.
  - One malformed email address using a documented test format.
  - Separate test accounts for Remember Me and session-timeout scenarios only if these states are supported.
- **Environment / flags:**
  - A non-production or approved VWO test environment exposing `https://app.vwo.com/`.
  - Desktop browser and responsive/mobile browser configurations approved by the QA owner.
  - Network profile for sub-2-second load measurement.
  - HTTPS, analytics instrumentation, and feature flags where applicable.
  - Test account and password-reset configuration supplied outside this test plan.
- **Roles / permissions:**
  - Registered standard user.
  - Logged-out unauthenticated user.
  - Enterprise or SSO user only if the relevant integration is enabled.
  - Unauthorized user or unknown account for negative testing.

## 5. Risks & Assumptions
- **Assumptions made:**
  - The PRD is a requirement baseline, but some statements are future or aspirational implementation details and are not approved acceptance criteria.
  - Test credentials will be placeholders and will be supplied securely by the QA owner.
  - The actual login page may differ from PRD references until the implementation is reviewed.
  - Exact UI validation text, password rules, session timeout values, lockout thresholds, and protected-route behavior are **Requires clarification**.
- **Risks:**
  - Ambiguous or aspirational PRD requirements may lead to incorrect test expectations.
  - Production testing may affect real accounts or user sessions.
  - Third-party identity providers or SSO services may be unavailable.
  - Missing test accounts and feature configurations may block execution.
  - Network, IP address, or location behavior may affect authentication outcomes.
  - Accessibility and performance results may vary between browsers and devices.
  - Shared test accounts may make session and Remember Me results unreliable.

## 6. Entry / Exit criteria
- **Entry:**
  - The PRD gaps and open questions have been triaged or explicitly accepted as limitations.
  - The approved test URL, environment, browser list, and test accounts are available.
  - Test credentials are stored using the organization's approved secure process.
  - Affected login feature flags and recovery/SSO capabilities are confirmed.
- **Exit:**
  - All P0 scenarios are executed with evidence.
  - P1 scenarios are executed or formally deferred by the QA owner.
  - No open Critical or High defect blocks authentication or dashboard access.
  - Known defects and unresolved requirements are documented and assigned.
  - Test evidence, environment details, and requirement traceability are complete.

## 7. Resource Allocation
- One QA engineer for test execution and evidence capture.
- One QA lead or product owner for requirement clarification and sign-off.
- One application administrator for test account and environment configuration.
- Development/support assistance for defect reproduction and environment blocking issues.
- Security or accessibility specialists only for separately approved specialist validation.

## 8. Timelines, Sprint Details
- Planning and requirement clarification: 1-2 working days.
- Environment and test-data setup: 0.5-1 working day.
- Functional execution: 1-2 working days.
- Defect retest and closure review: 0.5-1 working day.
- Dates, sprint number, Jira key, owners, and release milestone: Requires clarification.

---
## HUMAN REVIEW GATE
- **I assumed:** The test plan covers the supplied PRD's login, validation, dashboard, session, recovery, security, performance, and accessibility themes, while treating unquantified details as gaps.
- **I could not confirm:** Exact validation messages, password rules, session timeout, lockout thresholds, SSO/2FA availability, protected dashboard behavior, and approved test devices.
- **Open questions blocking sign-off:** Gaps 1-16 in Section 2 must be reviewed or explicitly accepted as out-of-scope risks.
- **Approve, or edit, before I write test cases / automation.**
