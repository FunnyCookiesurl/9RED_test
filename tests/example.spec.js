const { test, expect } = require('@playwright/test');

test('Заголовок страницы Playwright соответствует ожидаемому', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
});