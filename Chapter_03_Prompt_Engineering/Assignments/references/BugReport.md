### Title
[Module/Component] - [Concise description of the failure when submitting without a mandatory password]

---

### Environment
* **Application / Build Version:** `[e.g., v2.4.1-rc3]`
* **OS & Version:** `[e.g., Windows 11 23H2 / macOS Sonoma 14.5]`
* **Browser / Client & Version:** `[e.g., Chrome 131.0.6778.86]`
* **Screen Resolution / Viewport:** `[e.g., 1920x1080]`
* **Network Conditions:** `[e.g., Standard broadband / Simulated 3G]`

---

### Preconditions
1. User is on the `[Registration / Login / Password Reset]` screen where password entry is defined as mandatory per product specifications.
2. `[Any required account state, feature flag, or session state — e.g., No active user session exists]`.

---

### Test Data
* **Username / Email:** `[e.g., test.user@example.com]`
* **Password Field Input:** `[Blank / Empty string ("") or whitespace-only ("   ")]`
* **Other Required Fields:** `[Valid entries provided for all other mandatory fields]`

---

### Steps to Reproduce
1. Navigate to `[URL or screen path]`.
2. Enter valid values into all non-password mandatory fields using the **Test Data** above.
3. Leave the **Password** field completely blank.
4. Click the `[Submit / Sign Up / Save]` button.
5. Observe the form behavior, UI feedback, and network activity.

---

### Expected Result
Based on the mandatory-password requirement, the system must block form submission when the password field is empty, prevent the request from completing authentication or account creation, and display an appropriate client-side or server-side validation error message indicating that a password is required. *(Note: Do not assume or hardcode exact UI copy unless defined in the specification.)*

---

### Actual Result
* **Observed Behavior:** `[Document strictly what happened — e.g., Clicking Submit triggers an HTTP 200/400/500 response, the form submits with an empty password, or the UI becomes unresponsive with no validation message shown.]`
* **Assumptions / Unverified Hypotheses:** `[Separate any technical guesses from facts — e.g., Assumption: Client-side HTML5 'required' validation may be bypassed, or the backend endpoint accepts null password payloads.]`

---

### Reproducibility
* **Rate:** `[e.g., Always (5/5 attempts) / Intermittent (2/5 attempts)]`
* **Conditions:** `[Note if reproducible across multiple browsers or restricted to specific configurations]`

---

### Suggested Severity and Rationale
* **Provisional Severity:** `[e.g., Major / High — Provisional]`
* **Rationale:** `[Explain the impact while noting it is subject to triage — e.g., Allowing submission without a mandatory password violates core security/validation requirements and risks downstream authentication failures or invalid account states. Final severity depends on whether server-side enforcement blocks the payload.]`

---

### Attachments
* **Screenshots / Screen Recording:** `[Filename — e.g., missing-password-submission.png]`
* **Console / Network Logs:** `[Filename — e.g., har-capture-auth-endpoint.har]`