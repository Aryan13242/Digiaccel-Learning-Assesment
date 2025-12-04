import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('test','test');
  await expect(page).toHaveURL(/todos/);
});

test('optimistic toggle with rollback on server error', async ({ page }) => {
  await page.click('button[data-testid="add-todo"]');
  await page.fill('input[name="title"]', 'Optimistic todo');
  await page.click('button[data-testid="save-todo"]');
  await expect(page.locator('text=Optimistic todo')).toBeVisible();

  await page.route('**/api/todos/*/toggle', route => {
    route.fulfill({ status: 500, body: 'server error' });
  });

  const checkbox = page.locator('input[type="checkbox"]').first();
  const before = await checkbox.isChecked();
  await checkbox.click();
  await expect(checkbox).not.toHaveJSProperty('checked', before);
  await page.waitForTimeout(500);
  const after = await checkbox.isChecked();
  expect(after).toBe(before);
});
