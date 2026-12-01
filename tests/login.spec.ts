import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';


test.describe('Login', () => {

  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).goto();
  });

  test('valid credentials open the dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    await loginPage.login('Admin', 'admin123');
    await dashboardPage.expectLoaded();
  });

  test('invalid password shows an error and stays on the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('Admin', 'wrong-password');
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
