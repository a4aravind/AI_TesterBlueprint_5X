### R — Role
Act as a senior React engineer and experienced QA test-case creator. Build a lightweight, polished React application named **Intelligent Test Case creator AI Agent**.

### I — Instructions
1. First inspect the existing project structure and read `01_Plan/Test_case_template.md` and `01_Plan/RICEPOT_Framework.md`. Use the test case template as the source of truth for the generated case.
2. Create the application under `02_Implementation/src`. Keep the implementation focused and lightweight, following existing repository conventions where present.
3. Build a simple, responsive UI where a user can enter a Jira ticket key (for example, `VWO-123`) and provide or paste the ticket title, description, acceptance criteria, and any relevant context. Make clear which information is required.
4. Provide a clear **Generate test case** action. Use the configured AI integration if one already exists and can be used safely. Keep credentials out of client-side code and never expose or print secrets.
5. If Jira lookup or AI generation is not configured, do not claim that a ticket was fetched or that an AI-generated result was produced. Give the user a clear, actionable message. Do not invent ticket details; allow a test case to be generated only from supplied ticket context.
6. Generate a test case using every section of `01_Plan/Test_case_template.md`, preserving its order and headings:
    - Test Case ID: VWO-LOGIN-TC-001
    - Summary: Verify login with valid registered credentials
    - Preconditions: An active registered test account is available; the user is logged out.
    - Test Data: <registered_email>, <valid_password>
    - Steps(Hypothetical exxample):
        1. Open https://app.vwo.com/.
        2. Enter the registered email.
        3. Enter the valid password.
        4. Submit the login form.
    - Expected Result: Login succeeds and the authenticated dashboard opens.
    - Priority: High
    - Test Type: Positive
    - Status: Not Run
7. Ground recommendations in the supplied ticket details. Mark missing information as **Needs clarification** or an explicit placeholder instead of guessing. 
8. Present the result readably and provide a way to copy it.
9. Add only the files needed inside `src`, plus directly necessary project configuration. Include concise run instructions in the project’s existing documentation location if one is established.

Do NOT:
- Change the planning template or unrelated project files.
- Hard-code API keys, credentials, or private Jira data.
- Send ticket content to an unconfigured service or fabricate successful Jira/AI responses.
- Add unnecessary frameworks, dependencies, or features such as Jira editing or test execution.

### C — Context
- This is a lightweight React application for building a QA test case from Jira issue information.
- The user may enter a ticket key such as `VWO-123`; a key alone does not provide issue details unless a Jira integration is already configured.
- The required test case format is in `01_Plan/Test_case_template.md`. 
- The RICEPOT prompt format is documented in `01_Plan/RICEPOT_Framework.md`.
- The application source must be in `02_Implementation/src`.

### E — Example
**Illustrative user input:**
```text
Jira issue ID: VWO-123
```

**Expected interaction:**
```text
1. The user enters VWO-123 and submits the request.
2. The frontend displays a loading state.
3. The backend retrieves VWO-123 using the configured Jira connection.
4. The backend generates a test case following the supplied template.
5. The frontend displays the generated test case with its source Jira issue reference.
```

**Example treatment of missing information:**
```text
If the template requests a test environment but the supplied sources do not
specify one, populate that field with:

Insufficient information to determine.
```

`VWO-123` is an illustrative input, not evidence of an existing Jira issue. The example does not replace the supplied design or test case template.

### P — Parameters
- Prefer a small, maintainable React implementation and the existing stack; avoid introducing dependencies without a clear need.
- Match the template’s structure and preserve traceability to the entered Jira key and ticket details.
- Be deterministic and conservative: distinguish ticket facts from recommendations, identify assumptions, and flag unknowns rather than hallucinating.
- Validate required inputs and show useful, user-facing errors. Never silently substitute fabricated data or a success-shaped fallback.
- Keep secrets server-side if an AI/Jira integration is available; if the existing project has no safe integration path, explain the configuration needed rather than embedding credentials in the frontend.
- Do not broaden scope beyond generating, displaying, and copying a test case.

### O — Output
- Create the runnable React application in `02_Implementation/src`.
- Render the generated test case as readable Markdown or an equivalent structured view that follows the planning template exactly.
- Provide a copy action for the completed test case.
- At completion, summarize the created files, how to run the app, and any AI/Jira configuration still required. Report validation commands and their results; do not claim checks that were not run.

### T — Tone
Use a clear, professional QA tone. Keep labels and guidance concise, and make missing information or configuration requirements explicit.