import { test, expect, Page } from "@playwright/test";

const baseUrl = process.env.VWO_BASE_URL || "https://app.vwo.com/";
const loginUrl = process.env.VWO_LOGIN_URL || `${baseUrl}#/login`;
const directDashboardUrl = process.env.VWO_DASHBOARD_URL;
const registeredEmail = process.env.VWO_REGISTERED_EMAIL;
const validPassword = process.env.VWO_VALID_PASSWORD;
const invalidPassword = process.env.VWO_INVALID_PASSWORD;

async function openLoginPage(page: Page): Promise<void> {
  await page.goto(loginUrl);
  await expect(page).toHaveURL(/.*login/i);
}

async function submitLogin(page: Page, email: string, password: string): Promise<void> {
  const emailInput = page.getByRole("textbox", { name: /email/i }).first();
  const passwordInput = page.getByLabel(/password/i).first();
  const submitButton = page.getByRole("button", { name: /sign in|log in|login/i }).first();

  await emailInput.fill(email);
  await passwordInput.fill(password);
  await submitButton.click();
}

test.describe("VWO Login Dashboard Regression Suite - DRAFT", () => {
  test("VWO-LOGIN-TC-001: valid registered credentials allow login", async ({ page }) => {
    test.skip(!registeredEmail || !validPassword, "Set VWO_REGISTERED_EMAIL and VWO_VALID_PASSWORD.");
    await openLoginPage(page);
    await submitLogin(page, registeredEmail!, validPassword!);
    await expect(page).not.toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-002: successful login opens authenticated dashboard", async ({ page }) => {
    test.skip(!registeredEmail || !validPassword, "Set VWO_REGISTERED_EMAIL and VWO_VALID_PASSWORD.");
    await openLoginPage(page);
    await submitLogin(page, registeredEmail!, validPassword!);
    await expect(page).not.toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-003: incorrect password is rejected", async ({ page }) => {
    test.skip(!registeredEmail || !invalidPassword, "Set VWO_REGISTERED_EMAIL and VWO_INVALID_PASSWORD.");
    await openLoginPage(page);
    await submitLogin(page, registeredEmail!, invalidPassword!);
    await expect(page).toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-004: unregistered email is rejected", async ({ page }) => {
    test.skip(!invalidPassword, "Set VWO_INVALID_PASSWORD.");
    await openLoginPage(page);
    await submitLogin(page, "unregistered@example.invalid", invalidPassword!);
    await expect(page).toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-005: empty email is rejected", async ({ page }) => {
    test.skip(!validPassword, "Set VWO_VALID_PASSWORD.");
    await openLoginPage(page);
    await submitLogin(page, "", validPassword!);
    await expect(page).toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-006: empty password is rejected", async ({ page }) => {
    test.skip(!registeredEmail, "Set VWO_REGISTERED_EMAIL.");
    await openLoginPage(page);
    await submitLogin(page, registeredEmail!, "");
    await expect(page).toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-007: both fields empty are rejected", async ({ page }) => {
    await openLoginPage(page);
    await submitLogin(page, "", "");
    await expect(page).toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-008: repeated invalid credentials remain unsuccessful", async ({ page }) => {
    test.skip(!registeredEmail || !invalidPassword, "Set VWO_REGISTERED_EMAIL and VWO_INVALID_PASSWORD.");
    await openLoginPage(page);
    await submitLogin(page, registeredEmail!, invalidPassword!);
    await submitLogin(page, registeredEmail!, invalidPassword!);
    await expect(page).toHaveURL(/.*login/i);
  });

  test("VWO-LOGIN-TC-009: direct dashboard access is denied before login", async ({ page }) => {
    test.skip(!directDashboardUrl, "Set VWO_DASHBOARD_URL after the protected dashboard route is confirmed.");
    await page.goto(directDashboardUrl!);
    await expect(page).not.toHaveURL(new RegExp(directDashboardUrl!.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });

  test("VWO-LOGIN-TC-010: direct dashboard access is denied after logout", async ({ page }) => {
    test.skip(
      !registeredEmail || !validPassword || !directDashboardUrl,
      "Set VWO_REGISTERED_EMAIL, VWO_VALID_PASSWORD, and VWO_DASHBOARD_URL."
    );
    await openLoginPage(page);
    await submitLogin(page, registeredEmail!, validPassword!);
    await expect(page).not.toHaveURL(/.*login/i);

    const logoutButton = page.getByRole("button", { name: /log ?out|sign ?out/i }).first();
    await logoutButton.click();
    await page.goto(directDashboardUrl!);
    await expect(page).not.toHaveURL(new RegExp(directDashboardUrl!.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });
});
