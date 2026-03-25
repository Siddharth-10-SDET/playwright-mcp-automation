import { Page } from '@playwright/test';
import { config } from '../utils/envLoader';

export class BasePage {
  constructor(protected page: Page) {}

  async goto(path: string = '') {
    await this.page.goto(`${config.BASE_URL}${path}`);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }
}
