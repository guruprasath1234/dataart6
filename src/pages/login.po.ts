// src/pages/login.po.ts
import { Page } from '@playwright/test';
import type { TCredentials } from '../types/TTypes';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: string = '[data-test="username"]';
  readonly passwordInput: string = '[data-test="password"]';
  readonly loginButton: string = '[data-test="login-button"]';
  readonly errorContainer: string = '[data-test="error"]';

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async isVisible(): Promise<boolean> {
    return this.page.isVisible(this.loginButton);
  }

  async logIn(creds: TCredentials): Promise<void> {
    await this.page.fill(this.usernameInput, creds.username);
    await this.page.fill(this.passwordInput, creds.password);
    await this.page.click(this.loginButton);
    // wait for navigation or home page element - caller tests will assert
    await this.page.waitForLoadState('networkidle');
  }

  async getErrorText(): Promise<string> {
    if (await this.page.isVisible(this.errorContainer)) {
      return this.page.textContent(this.errorContainer) ?? '';
    }
    return '';
  }
}
