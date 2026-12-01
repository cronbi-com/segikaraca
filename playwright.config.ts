import { defineConfig, devices } from '@playwright/test';

// Firefox kullanıcı kararıyla çalıştırılmaz. Chromium ve WebKit kullanılır.
export default defineConfig({
  testDir: 'tests',
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:4378/segikaraca/', trace: 'retain-on-failure' },
  webServer: { command: 'npx astro preview --port 4378', url: 'http://localhost:4378/segikaraca/', reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'chromium-masaustu', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 900 } } },
    { name: 'webkit-masaustu', use: { ...devices['Desktop Safari'], viewport: { width: 1366, height: 900 } } },
    { name: 'chromium-telefon', use: { ...devices['Pixel 7'] } },
    { name: 'webkit-telefon', use: { ...devices['iPhone 14'] } },
  ],
});
