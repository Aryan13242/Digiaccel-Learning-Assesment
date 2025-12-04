import { Page } from '@playwright/test';

export class TodosPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }
  async addTodo(title: string) {
    await this.page.click('button[data-testid="add-todo"]');
    await this.page.fill('input[name="title"]', title);
    await this.page.click('button[data-testid="save-todo"]');
  }
}
