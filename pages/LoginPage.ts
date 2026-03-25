import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginLocators } from '../locators/login.locators';
import { config } from '../utils/envLoader';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.goto('');
  }

  async login(username: string, password: string) {
    await this.page.fill(LoginLocators.username, username);
    await this.page.fill(LoginLocators.password, password);
    await this.page.click(LoginLocators.loginBtn);
  }

  async submitWithEnter(username: string, password: string) {
    await this.page.fill(LoginLocators.username, username);
    await this.page.fill(LoginLocators.password, password);
    await this.page.press(LoginLocators.password, 'Enter');
  }

  async dismissError() {
    await this.page.click(LoginLocators.errorBtn);
  }

  async logout() {
    await this.page.click(LoginLocators.menuBtn);
    await this.page.click(LoginLocators.logoutLink);
  }

  async clearSessionAndReload(context: import('@playwright/test').BrowserContext) {
    await this.page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await context.clearCookies();
    await this.page.reload();
  }

  // Assertions
  async expectLoggedIn() {
    await expect(this.page).toHaveURL(`${config.BASE_URL}inventory.html`);
    await expect(this.page.locator(LoginLocators.pageTitle)).toHaveText('Products');
  }

  async expectLoginPage() {
    await expect(this.page).toHaveURL(config.BASE_URL);
  }

  async expectErrorMessage(text: string) {
    await expect(this.page.locator(LoginLocators.errorMsg)).toContainText(text);
  }

  async expectErrorVisible() {
    await expect(this.page.locator(LoginLocators.errorMsg)).toBeVisible();
  }

  async expectErrorHidden() {
    await expect(this.page.locator(LoginLocators.errorMsg)).not.toBeVisible();
  }

  async expectFieldHasError(field: 'username' | 'password') {
    const locator = field === 'username' ? LoginLocators.username : LoginLocators.password;
    await expect(this.page.locator(locator)).toHaveClass(/error/);
  }
}
