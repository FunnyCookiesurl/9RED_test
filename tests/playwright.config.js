const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Браузеры для запуска
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
  ],
  // Папка с тестами
  testDir: './tests',
  // Запускать тесты параллельно
  fullyParallel: true,
});