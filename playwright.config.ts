import { defineConfig, devices } from '@playwright/test';
import fs from 'node:fs';
for (const d of ['axe', 'data', 'screenshots', 'lighthouse']) fs.mkdirSync(`test-results/raporty/${d}`, { recursive: true });

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  retries: 0,
  workers: process.env.CI ? '100%' : '75%',
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/raporty/data/playwright-results.json' }],
    ...(process.env.CI ? [['html', { open: 'never' }] as const] : []),
  ],
  outputDir: 'test-results/raporty/data/test-artifacts',
  use: {
    baseURL: 'http://localhost:4399/portfolio/',
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  // The second server serves the fixture build with blog posts: `npm run build:fixtures` first.
  webServer: [
    {
      command: 'npm run preview -- --port 4399 --ignore-lock',
      url: 'http://localhost:4399/portfolio/',
      reuseExistingServer: true,
      timeout: 60_000,
    },
    {
      command: 'npm run preview -- --port 4398 --ignore-lock',
      url: 'http://localhost:4398/portfolio/',
      env: { BLOG_FIXTURES: '1' },
      reuseExistingServer: true,
      timeout: 60_000,
    },
  ],
  // Domyślnie szybki zestaw (Chromium + emulacja mobilna). Pełna macierz: FULL=1 npm run test:e2e
  projects: [
    { name: 'blog', testMatch: 'blog.spec.ts', use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4398/portfolio/' } },
    { name: 'chromium', testIgnore: 'blog.spec.ts', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile-chrome', testIgnore: 'blog.spec.ts', use: { ...devices['Pixel 7'] } },
    ...(process.env.FULL
      ? [
          { name: 'firefox', testIgnore: 'blog.spec.ts', use: { ...devices['Desktop Firefox'], viewport: { width: 1280, height: 800 } } },
          { name: 'webkit', testIgnore: 'blog.spec.ts', use: { ...devices['Desktop Safari'], viewport: { width: 1280, height: 800 } } },
          { name: 'mobile-safari', testIgnore: 'blog.spec.ts', use: { ...devices['iPhone 14'] } },
        ]
      : []),
  ],
});
