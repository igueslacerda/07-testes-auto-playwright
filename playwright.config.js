const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 5000,
  expect: {
    timeout: 5000,
  },
  use: {
    baseURL: 'https://erickwendel.github.io',
    browserName: 'chromium',
    channel: 'chrome',
    headless: false,
    actionTimeout: 5000,
    navigationTimeout: 5000,
  },
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
});
