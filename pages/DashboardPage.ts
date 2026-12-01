import { type Locator, type Page, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('.oxd-topbar-header-breadcrumb h6');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/web\/index\.php\/dashboard/);
    await expect(this.heading).toHaveText('Dashboard');
  }
}
