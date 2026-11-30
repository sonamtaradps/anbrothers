import { test, expect } from '@playwright/test';

test.describe('Homepage Visual & Console Audit', () => {
  let hasCriticalWebGLErrors = false;
  let consoleErrors: string[] = [];

  test.beforeEach(async ({ page }) => {
    // Track console errors
    page.on('console', msg => {
      const text = msg.text();
      if (msg.type() === 'error') {
        consoleErrors.push(text);
        console.error('Console Error:', text);
      }
      // Track CRITICAL WebGL/R3F errors - shader compilation failures, context loss, crashes
      // Performance warnings like "deprecated", "GPU stall", "using X instead" are NOT critical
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

    // Track JS errors
    page.on('pageerror', error => {
      consoleErrors.push(error.message);
      console.error('Page Error:', error.message);
    });

    // Track page crashes
    page.on('crash', () => {
      consoleErrors.push('Page crashed');
      hasCriticalWebGLErrors = true;
    });
  });

  test('Desktop 1440x900 - zero critical WebGL/R3F errors and screenshots', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

    // Wait for 3D canvas to render
    await page.waitForSelector('canvas', { state: 'attached' });

    // Small delay for WebGL to initialize
    await page.waitForTimeout(1000);

    // Capture screenshots
    await page.screenshot({ path: 'e2e/screenshots/desktop-homepage.png', fullPage: true });
    await page.screenshot({ path: 'e2e/screenshots/desktop-hero-section.png', clip: { x: 0, y: 0, width: 1440, height: 400 } });

    // Verify key sections exist using getByText-like approach
    // Heading is "Industrial Painting, Sandblasting & Protective Coating Contractors"
    await expect(page.getByText(/Industrial Painting, Sandblasting/)).toBeVisible();
    await expect(page.getByText('Our Services')).toBeVisible();

    // Check for 1 3D canvas (Hero 3D)
    const canvases = await page.locator('canvas').count();
    expect(canvases).toBe(1);

    // No CRITICAL WebGL/R3F errors (only performance warnings allowed)
    expect(hasCriticalWebGLErrors).toBe(false);
  });

  test('Mobile 390x844 - zero critical WebGL/R3F errors and screenshots', async ({ page }) => {
    consoleErrors = [];
    hasCriticalWebGLErrors = false;

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

    // Wait for 3D canvas to render
    await page.waitForSelector('canvas', { state: 'attached' });
    await page.waitForTimeout(1000);

    // Capture screenshots
    await page.screenshot({ path: 'e2e/screenshots/mobile-homepage.png', fullPage: true });

    // No CRITICAL WebGL/R3F errors
    expect(hasCriticalWebGLErrors).toBe(false);
  });

  test('Hero 3D section renders correctly', async ({ page }) => {
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('canvas', { state: 'attached' });
    await page.waitForTimeout(1000);

    // Verify Hero section content
    await expect(page.getByText(/Industrial Painting, Sandblasting/)).toBeVisible();
    await expect(page.getByText('ISO Certified Contractor')).toBeVisible();
    await expect(page.getByText('Explore Services')).toBeVisible();

    // Verify canvas exists in hero
    const heroCanvas = page.locator('section').first().locator('canvas');
    const canvasCount = await heroCanvas.count();
    expect(canvasCount).toBeGreaterThan(0);
  });

  test('Services section renders correctly', async ({ page }) => {
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

    // Wait for canvas to be attached
    await page.waitForSelector('canvas', { state: 'attached' });
    await page.waitForTimeout(1000);

    // Scroll to Services section
    await page.waitForSelector('text=Our Services');

    // Verify services cards are present
    await expect(page.getByText('Industrial Painting Services')).toBeVisible();
    await expect(page.getByText('Sandblasting Services')).toBeVisible();
    await expect(page.getByText('Project Work & Maintenance Work')).toBeVisible();
    await expect(page.getByText('Residential Painting Work')).toBeVisible();

    // Verify only 1 canvas (Hero 3D)
    const canvases = await page.locator('canvas').count();
    expect(canvases).toBe(1);

    // No CRITICAL WebGL/R3F errors
    expect(hasCriticalWebGLErrors).toBe(false);
  });
});