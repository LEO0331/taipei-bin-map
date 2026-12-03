const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: 'amenity-expansion-preview.spec.js',
  outputDir: '../../test-results/amenity-expansion-preview',
  reporter: 'list',
  workers: 1,
  timeout: 45_000,
  use: { baseURL: 'http://127.0.0.1:5268' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 5268 --strictPort',
    url: 'http://127.0.0.1:5268',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'expansion-preview-desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'expansion-preview-mobile', use: { ...devices['Pixel 5'] } },
  ],
});
