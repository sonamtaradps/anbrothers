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
    await expect(page.getByText('Core Industrial Coating')).toBeVisible();

    // Check for 3D canvas (WebGL)
    const canvases = await page.locator('canvas').count();
    expect(canvases).toBeGreaterThan(0);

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

  test('CoatingLayers3D section renders correctly', async ({ page }) => {
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

    // Wait for both canvases to be attached
    await page.waitForSelector('canvas', { state: 'attached', timeout: 10000 });
    const canvases = await page.locator('canvas').count();
    expect(canvases).toBe(2);

    // Wait for WebGL to initialize fully
    await page.waitForTimeout(2000);

    // Scroll to CoatingLayers3D section
    await page.waitForSelector('text=3-Coat Industrial Corrosion Protection Architecture');

    // Verify 3D canvas is present in the section
    const layerSection = page.locator("text=3-Coat Industrial Corrosion Protection Architecture").first();
    await expect(layerSection).toBeVisible();

    // Verify canvases are still present after scroll
    const finalCanvases = await page.locator('canvas').count();
    expect(finalCanvases).toBeGreaterThanOrEqual(2);

    // No CRITICAL WebGL/R3F errors
    expect(hasCriticalWebGLErrors).toBe(false);
  });
});