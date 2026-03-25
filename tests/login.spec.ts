import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LoginLocators } from '../locators/login.locators';
import { TestData } from '../utils/testData';
import { config } from '../utils/envLoader';

test.describe('Login Functionality - SauceDemo', () => {

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.expectLoginPage();
  });

  // ─────────────────────────────────────────────────────────
  // GROUP 1: Successful Login Scenarios
  // ─────────────────────────────────────────────────────────
  test.describe('Successful Login', () => {

    test('TC-01: standard_user can log in successfully', async () => {
      await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
      await loginPage.expectLoggedIn();
    });

  });

  // ─────────────────────────────────────────────────────────
  // GROUP 2: Failed Login - Invalid Credentials
  // ─────────────────────────────────────────────────────────
  test.describe('Failed Login - Invalid Credentials', () => {

    test('TC-06: locked_out_user is blocked from logging in', async () => {
      await loginPage.login(TestData.users.locked.username, TestData.users.locked.password);
      await loginPage.expectErrorMessage(TestData.errors.lockedOut);
      await loginPage.expectLoginPage();
    });

    test('TC-07: wrong password shows error message', async () => {
      await loginPage.login(TestData.users.standard.username, 'wrong_password');
      await loginPage.expectErrorMessage(TestData.errors.credMismatch);
      await loginPage.expectLoginPage();
    });

    test('TC-08: non-existent username shows error message', async () => {
      await loginPage.login(TestData.users.invalid.username, TestData.users.standard.password);
      await loginPage.expectErrorMessage(TestData.errors.credMismatch);
      await loginPage.expectLoginPage();
    });

    test('TC-09: both username and password wrong shows error', async () => {
      await loginPage.login(TestData.users.invalid.username, TestData.users.invalid.password);
      await loginPage.expectErrorMessage(TestData.errors.credMismatch);
    });

  });

  // ─────────────────────────────────────────────────────────
  // GROUP 3: Empty Field Validation
  // ─────────────────────────────────────────────────────────
  test.describe('Failed Login - Empty Fields', () => {

    test('TC-10: empty username shows validation error', async () => {
      await loginPage.login('', TestData.users.standard.password);
      await loginPage.expectErrorMessage(TestData.errors.usernameReq);
    });

    test('TC-11: empty password shows validation error', async () => {
      await loginPage.login(TestData.users.standard.username, '');
      await loginPage.expectErrorMessage(TestData.errors.passwordReq);
    });

    test('TC-12: both fields empty shows username required error', async ({ page }) => {
      await page.click(LoginLocators.loginBtn);
      await loginPage.expectErrorMessage(TestData.errors.usernameReq);
    });

  });

  // ─────────────────────────────────────────────────────────
  // GROUP 4: Error Handling & UI Behavior
  // ─────────────────────────────────────────────────────────
  test.describe('Error Handling & UI Behavior', () => {

    test('TC-13: error message can be dismissed via close button', async () => {
      await loginPage.login('', '');
      await loginPage.expectErrorVisible();
      await loginPage.dismissError();
      await loginPage.expectErrorHidden();
    });

    test('TC-17: pressing Enter key submits the login form', async ({ page }) => {
      await loginPage.submitWithEnter(TestData.users.standard.username, TestData.users.standard.password);
      await expect(page).toHaveURL(`${config.BASE_URL}inventory.html`);
    });

  });

  // ─────────────────────────────────────────────────────────
  // GROUP 6: Session & Logout
  // ─────────────────────────────────────────────────────────
  test.describe('Session & Logout', () => {

    test('TC-23: user can log out successfully', async ({ page }) => {
      await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
      await loginPage.expectLoggedIn();
      await loginPage.logout();
      await loginPage.expectLoginPage();
      await expect(page.locator(LoginLocators.loginBtn)).toBeVisible();
    });

    test('TC-24: after logout, back button does not re-enter the app', async ({ page }) => {
      await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
      await loginPage.expectLoggedIn();
      // Opt the inventory page out of bfcache (Firefox/WebKit cache pages in memory;
      // without this, goBack() restores the cached page without re-running JS auth checks)
      await page.evaluate('window.addEventListener("unload", () => {})');
      await loginPage.logout();
      await page.goBack();
      await loginPage.expectLoginPage();
    });

    test('TC-25: session is not preserved after storage and cookies are cleared', async ({ page, context }) => {
      await loginPage.login(TestData.users.standard.username, TestData.users.standard.password);
      await loginPage.expectLoggedIn();
      await loginPage.clearSessionAndReload(context);
      await loginPage.expectLoginPage();
    });

  });

  // ─────────────────────────────────────────────────────────
  // GROUP 7: UI & Accessibility
  // ─────────────────────────────────────────────────────────
  test.describe('UI & Accessibility', () => {

    test('TC-26: login page has correct title', async ({ page }) => {
      await expect(page).toHaveTitle('Swag Labs');
    });

    test('TC-27: username and password fields are visible on load', async ({ page }) => {
      await expect(page.locator(LoginLocators.username)).toBeVisible();
      await expect(page.locator(LoginLocators.password)).toBeVisible();
    });

    test('TC-28: login button is visible and enabled on page load', async ({ page }) => {
      await expect(page.locator(LoginLocators.loginBtn)).toBeVisible();
      await expect(page.locator(LoginLocators.loginBtn)).toBeEnabled();
    });

    test('TC-29: username field accepts input correctly', async ({ page }) => {
      await page.fill(LoginLocators.username, TestData.users.standard.username);
      await expect(page.locator(LoginLocators.username)).toHaveValue(TestData.users.standard.username);
    });

    test('TC-30: password field accepts input correctly', async ({ page }) => {
      await page.fill(LoginLocators.password, TestData.users.standard.password);
      await expect(page.locator(LoginLocators.password)).toHaveValue(TestData.users.standard.password);
    });

  });

});
