## Context:
I need functional test cases for https://app.vwo.com/. For this exercise, the approved requirements state:

Valid registered credentials allow login.
Invalid credentials are rejected.
Email and password are mandatory.
Successful login opens the authenticated dashboard.

## Role:
Act as a senior QA engineer writing a clear, reproducible bug report.

## Instructions:
Generate 10 distinct test cases covering valid login, incorrect password, unregistered email, empty fields, and access control before and after login. Write numbered steps and observable expected results.

## Style:
Use this filled example as the format:

Test Case ID: VWO-LOGIN-TC-001
Summary: Verify login with valid registered credentials
Preconditions: An active registered test account is available; the user is logged out.
Test Data: <registered_email>, <valid_password>
Steps:

Open https://app.vwo.com/.
Enter the registered email.
Enter the valid password.
Submit the login form.
Expected Result: Login succeeds and the authenticated dashboard opens.
Priority: High
Test Type: Positive
Status: Not Run

## Parameters:
Create exactly 10 test cases.
Use only the requirements supplied above.
Use placeholders for credentials; never include real passwords.
Do not invent exact validation messages or password policies.
Set execution status to “Not Run.”
If an expected result depends on missing requirements, mark it “Requires clarification.”
