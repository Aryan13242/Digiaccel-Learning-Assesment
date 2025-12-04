import { test, expect } from '@playwright/test';
import { TodosPage } from '../pages/todos.page';
import { LoginPage } from '../pages/login.page';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('test','test');
  await expect(page).toHaveURL(/todos/);
});

test('create and edit todo', async ({ page }) => {
  const todos = new TodosPage(page);
  await todos.addTodo('Playwright todo');
  await expect(page.locator('text=Playwright todo')).toBeVisible();
  await page.click('button[data-testid^="edit-todo-"]');
  await page.fill('input[name="title"]', 'Playwright todo edited');
  await page.click('button[data-testid="save-todo"]');
  await expect(page.locator('text=Playwright todo edited')).toBeVisible();
});
