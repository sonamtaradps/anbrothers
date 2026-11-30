import { test, expect } from '@playwright/test';

const PAGES = [
  { path: '/clients', name: 'Clients', expectedTitle: 'Verified Clients & Appreciation' },
  { path: '/fleet', name: 'Fleet', expectedTitle: 'Owned Tools & Machinery Fleet' },
  { path: '/services', name: 'Services', expectedTitle: 'Our Services' },
  { path: '/about', name: 'About', expectedTitle: 'About A.N. Brothers' },
  { path: '/contact', name: 'Contact', expectedTitle: 'Contact Us' },
];

test.describe('Inner Pages Verification', () => {
  let hasCriticalWebGLErrors = false;
  let consoleErrors: string[] = [];

  test.beforeEach(async ({ page }) => {
    hasCriticalWebGLErrors = false;
    consoleErrors = [];

    // Track console errors
    page.on('console', msg => {
      const text = msg.text();
      if (msg.type() === 'error') {
        consoleErrors.push(text);
        console.error('Console Error:', text);
      }
      const criticalWebGLErrors = [
        /webglcontextlost/i,
        /error.*shader/i,
        /compilation failed/i,
        /invalid.*operation/i,
        /out of memory/i,
        /webgl.*invalid/i,
        /glsl.*error/i,
      ];

      const isCriticalError = criticalWebGLErrors.some(regex => regex.test(text));
      if (isCriticalError) {
        hasCriticalWebGLErrors = true;
        console.error('CRITICAL WebGL Error detected:', text);
      }
    });

    page.on('pageerror', error => {
      consoleErrors.push(error.message);
      console.error('Page Error:', error.message);
    });

    page.on('crash', () => {
      consoleErrors.push('Page crashed');
      hasCriticalWebGLErrors = true;
    });
  });

  for (const { path, name, expectedTitle } of PAGES) {
    test(`[Desktop 1440x900] ${name} page loads`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`http://localhost:3000${path}`, { waitUntil: 'domcontentloaded' });

      // Wait for page to load
      await page.waitForTimeout(1000);

      // Check for h1 heading
      const h1 = page.locator('h1');
      await expect(h1).toBeVisible();
      await expect(h1).toContainText(name);

      // Console errors check
      expect(hasCriticalWebGLErrors).toBe(false);
    });

    test(`[Mobile 390x844] ${name} page loads`, async ({ page }) => {
      hasCriticalWebGLErrors = false;
      consoleErrors = [];

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`http://localhost:3000${path}`, { waitUntil: 'domcontentloaded' });

      // Wait for page to load
      await page.waitForTimeout(1000);

      // Check for h1 heading
      const h1 = page.locator('h1');
      await expect(h1).toBeVisible();

      // Console errors check
      expect(hasCriticalWebGLErrors).toBe(false);
    });
  }
});