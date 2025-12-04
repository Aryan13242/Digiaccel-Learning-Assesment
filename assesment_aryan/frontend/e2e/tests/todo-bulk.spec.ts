import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('test','test');
  await expect(page).toHaveURL(/todos/);
});

test('bulk complete', async ({ page }) => {
  for (let i=0;i<2;i++){
    await page.click('button[data-testid="add-todo"]');
    await page.fill('input[name="title"]', `Bulk ${i}`);
    await page.click('button[data-testid="save-todo"]');
  }
  await page.click('button[data-testid="select-all"]');
  await page.click('button[data-testid="bulk-complete"]');
  const completed = page.locator('.todo.completed');
  await expect(completed).toHaveCount(2);
});
