# VWO Login Functionality Test Cases

Test Case ID: VWO-LOGIN-TC-001
Summary: Verify login with valid registered credentials
Preconditions: An active registered test account is available; the user is logged out.
Test Data: <registered_email>, <valid_password>
Steps:

1. Open https://app.vwo.com/.
2. Enter the registered email.
3. Enter the valid password.
4. Submit the login form.

Expected Result: Login succeeds and the authenticated dashboard opens.
Priority: High
Test Type: Positive
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-002
Summary: Verify login with an incorrect password
Preconditions: An active registered test account is available; the user is logged out.
Test Data: <registered_email>, <invalid_password>
Steps:

1. Open https://app.vwo.com/.
2. Enter the registered email.
3. Enter an invalid password.
4. Submit the login form.

Expected Result: Login is rejected and the authenticated dashboard does not open.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-003
Summary: Verify login with an unregistered email
Preconditions: The user is logged out.
Test Data: <unregistered_email>, <valid_password>
Steps:

1. Open https://app.vwo.com/.
2. Enter an unregistered email.
3. Enter a password.
4. Submit the login form.

Expected Result: Login is rejected and the authenticated dashboard does not open.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-004
Summary: Verify login with an empty email field
Preconditions: The user is logged out.
Test Data: Empty email; <valid_password>
Steps:

1. Open https://app.vwo.com/.
2. Leave the email field empty.
3. Enter a valid password.
4. Submit the login form.

Expected Result: Login is not successful and the authenticated dashboard does not open. The exact mandatory-field error behavior is Requires clarification.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-005
Summary: Verify login with an empty password field
Preconditions: The user is logged out.
Test Data: <registered_email>; empty password
Steps:

1. Open https://app.vwo.com/.
2. Enter a registered email.
3. Leave the password field empty.
4. Submit the login form.

Expected Result: Login is not successful and the authenticated dashboard does not open. The exact mandatory-field error behavior is Requires clarification.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-006
Summary: Verify login with both mandatory fields empty
Preconditions: The user is logged out.
Test Data: Empty email; empty password
Steps:

1. Open https://app.vwo.com/.
2. Leave the email field empty.
3. Leave the password field empty.
4. Submit the login form.

Expected Result: Login is not successful and the authenticated dashboard does not open. The exact mandatory-field error behavior is Requires clarification.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-007
Summary: Verify invalid credentials cannot open the dashboard
Preconditions: The user is logged out.
Test Data: <unregistered_email>, <invalid_password>
Steps:

1. Open https://app.vwo.com/.
2. Enter an unregistered email.
3. Enter an invalid password.
4. Submit the login form.

Expected Result: Login is rejected and no authenticated dashboard content is displayed.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-008
Summary: Verify dashboard access is denied before login
Preconditions: The user is logged out; a valid dashboard URL is known.
Test Data: No login credentials
Steps:

1. Open https://app.vwo.com/.
2. Do not enter credentials.
3. Navigate directly to the authenticated dashboard URL.

Expected Result: Authenticated dashboard content is not accessible. The exact redirect or denial behavior is Requires clarification.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-009
Summary: Verify dashboard access is denied after logout
Preconditions: A registered user is logged in and has access to the authenticated dashboard.
Test Data: <registered_email>, <valid_password>
Steps:

1. Open https://app.vwo.com/.
2. Log in with the registered credentials.
3. Confirm that the authenticated dashboard opens.
4. Log out of the application.
5. Navigate directly to the authenticated dashboard URL.

Expected Result: Authenticated dashboard content remains inaccessible after logout. The exact redirect behavior is Requires clarification.
Priority: High
Test Type: Negative
Status: Not Run

---

Test Case ID: VWO-LOGIN-TC-010
Summary: Verify successful login grants dashboard access
Preconditions: An active registered test account is available; the user is logged out.
Test Data: <registered_email>, <valid_password>
Steps:

1. Open https://app.vwo.com/.
2. Enter the registered email.
3. Enter the valid password.
4. Submit the login form.
5. Navigate within the authenticated application to verify dashboard access.

Expected Result: Login succeeds and the authenticated dashboard is accessible to the registered user.
Priority: High
Test Type: Positive
Status: Not Run
