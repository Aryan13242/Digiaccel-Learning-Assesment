import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('redirects to login when accessing protected route', async ({ page }) => {
  await page.goto('/protected-route');
  await expect(page).toHaveURL(/login/);
});

test('login flow', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('test','test');
  await expect(page).toHaveURL(/todos/);
});
