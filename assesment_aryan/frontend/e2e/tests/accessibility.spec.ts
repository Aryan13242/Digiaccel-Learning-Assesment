import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LoginPage } from '../pages/login.page';

test('basic accessibility on todos page', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('test','test');
  await expect(page).toHaveURL(/todos/);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.length).toBe(0);
});
