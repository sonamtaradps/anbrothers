# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: homepage.spec.ts >> Homepage Visual & Console Audit >> Desktop 1440x900 - zero critical WebGL/R3F errors and screenshots
- Location: e2e\homepage.spec.ts:47:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Industrial Painting, Sandblasting/)
Expected: visible
Error: strict mode violation: getByText(/Industrial Painting, Sandblasting/) resolved to 2 elements:
    1) <h1 class="mb-6 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-slate-900 tracking-tight">Industrial Painting, Sandblasting & Protective Co…</h1> aka getByRole('heading', { name: 'Industrial Painting,' })
    2) <p class="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Industrial Painting, Sandblasting, Project & Main…</p> aka getByText('Industrial Painting, Sandblasting, Project & Maintenance, and Residential')

Call log:
  - Expect "toBeVisible" getByText(/Industrial Painting, Sandblasting/) with timeout 5000ms
  - waiting for getByText(/Industrial Painting, Sandblasting/)

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e5]:
        - link "ANB A.N. BROTHERS" [ref=e6] [cursor=pointer]:
          - /url: /
          - generic [ref=e7]: ANB
          - generic [ref=e9]: A.N. BROTHERS
        - navigation [ref=e10]:
          - link "Services" [ref=e11] [cursor=pointer]:
            - /url: /services
          - link "Fleet & Machinery" [ref=e12] [cursor=pointer]:
            - /url: /fleet
          - link "Clients & Proof" [ref=e13] [cursor=pointer]:
            - /url: /clients
          - link "About" [ref=e14] [cursor=pointer]:
            - /url: /about
          - link "Contact" [ref=e15] [cursor=pointer]:
            - /url: /contact
          - link "Request Site Quote" [ref=e16] [cursor=pointer]:
            - /url: /quote
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e21]:
          - generic [ref=e22]:
            - generic [ref=e23]: ISO 9001 · 14001 · 45001 Certified Contractor
            - heading "Industrial Painting, Sandblasting & Protective Coating Contractors" [level=1] [ref=e27]
            - paragraph [ref=e28]: Continuing 30+ years of family legacy in industrial excellence. Serving Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat Since 1995 — Specialized in Anti-Corrosive Epoxy/PU Coatings, SA 2.5 Abrasive Blasting & 24/7 Plant Maintenance.
            - generic [ref=e29]:
              - link "Explore Services" [ref=e30] [cursor=pointer]:
                - /url: /services
              - link "Download Company Profile" [ref=e31] [cursor=pointer]:
                - /url: /AN-Brothers-Company-Profile.pdf
          - generic [ref=e36]:
            - generic:
              - generic:
                - generic: Surface Transformation Zone
                - generic: "Scroll: Oxidized Steel → SA 2.5 Blast → Teal Topcoat"
            - generic:
              - generic:
                - generic: "Zone 1: Oxidized"
                - generic: "Zone 2: SA 2.5 Blast"
                - generic: "Zone 3: Teal Topcoat"
            - generic:
              - generic:
                - generic: Assembly
                - generic: Horizontal Girder + Pressure Vessel Flange
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]: 30+
            - generic [ref=e47]: Years Industrial Legacy
            - generic [ref=e48]: Since 1995
          - generic [ref=e51]:
            - generic [ref=e52]: 15,00,000+
            - generic [ref=e53]: Sq Ft Coated
            - generic [ref=e54]: Spectrum Verified
          - generic [ref=e57]:
            - generic [ref=e58]: 3,000+
            - generic [ref=e59]: Tons Grit Blasted
            - generic [ref=e60]: NPICSL Verified
          - generic [ref=e63]:
            - generic [ref=e64]: ISO
            - generic [ref=e65]: 9001 · 14001 · 45001
            - generic [ref=e66]: Certified Standards
        - generic [ref=e69]:
          - generic [ref=e70]:
            - heading "Some of Our Clients" [level=2] [ref=e71]
            - paragraph [ref=e72]: TRUSTED ACROSS GUJARAT'S INDUSTRIAL CORRIDORS
          - generic [ref=e73]:
            - generic [ref=e74]:
              - generic [ref=e75]:
                - text: Spectrum
                - generic [ref=e76]: Dyes & Chemicals Pvt. Ltd.
              - generic [ref=e77]:
                - paragraph [ref=e78]: Industrial
                - paragraph [ref=e79]: Gujarat
            - generic [ref=e80]:
              - generic [ref=e81]:
                - text: Spectrum
                - generic [ref=e82]: Auxichem Pvt. Ltd.
              - generic [ref=e83]:
                - paragraph [ref=e84]: Industrial
                - paragraph [ref=e85]: Gujarat
            - generic [ref=e86]:
              - generic [ref=e87]:
                - text: Garden
                - generic [ref=e88]: Silk Mills Limited
              - generic [ref=e89]:
                - paragraph [ref=e90]: Industrial
                - paragraph [ref=e91]: Gujarat
            - generic [ref=e92]:
              - generic [ref=e93]:
                - text: Surat
                - generic [ref=e94]: Textile Mills Limited
              - generic [ref=e95]:
                - paragraph [ref=e96]: Industrial
                - paragraph [ref=e97]: Gujarat
            - generic [ref=e98]:
              - generic [ref=e99]:
                - text: NPICSL
                - generic [ref=e100]: (CETP - New Palsana Industrial Co-operative Society Ltd.)
              - generic [ref=e101]:
                - paragraph [ref=e102]: Industrial
                - paragraph [ref=e103]: Gujarat
            - generic [ref=e104]:
              - generic [ref=e105]:
                - text: Shree
                - generic [ref=e106]: Technika (Jhagadia)
              - generic [ref=e107]:
                - paragraph [ref=e108]: Industrial
                - paragraph [ref=e109]: Gujarat
            - generic [ref=e110]:
              - generic [ref=e111]:
                - text: General
                - generic [ref=e112]: Engineering (Bharuch)
              - generic [ref=e113]:
                - paragraph [ref=e114]: Industrial
                - paragraph [ref=e115]: Gujarat
            - generic [ref=e116]:
              - generic [ref=e117]:
                - text: Ravi
                - generic [ref=e118]: Engineering
              - generic [ref=e119]:
                - paragraph [ref=e120]: Engineering
                - paragraph [ref=e121]: Jhagadia
            - generic [ref=e122]:
              - generic [ref=e123]:
                - text: UMA
                - generic [ref=e124]: Engineering Works
              - generic [ref=e125]:
                - paragraph [ref=e126]: Industrial
                - paragraph [ref=e127]: Gujarat
            - generic [ref=e128]:
              - generic [ref=e129]:
                - text: Adarsh
                - generic [ref=e130]: Construction
              - generic [ref=e131]:
                - paragraph [ref=e132]: Construction
                - paragraph [ref=e133]: Surat
            - generic [ref=e134]:
              - generic [ref=e135]:
                - text: Unique
                - generic [ref=e136]: Enterprise
              - generic [ref=e137]:
                - paragraph [ref=e138]: Enterprise
                - paragraph [ref=e139]: Surat
            - generic [ref=e140]:
              - generic [ref=e141]:
                - text: Unique
                - generic [ref=e142]: Color Contractors
              - generic [ref=e143]:
                - paragraph [ref=e144]: Industrial
                - paragraph [ref=e145]: Gujarat
        - generic [ref=e147]:
          - generic [ref=e148]:
            - heading "Our Services" [level=2] [ref=e149]
            - paragraph [ref=e150]: Industrial Painting, Sandblasting, Project & Maintenance, and Residential Painting services across Gujarat.
          - generic [ref=e151]:
            - link "ISO 12944-5 Industrial Painting Services Anti-corrosive epoxy & polyurethane coatings for machinery, structures, tanks & piping. C5-M marine grade systems. View Details" [ref=e152] [cursor=pointer]:
              - /url: /services/industrial-painting
              - generic [ref=e153]: ISO 12944-5
              - heading "Industrial Painting Services" [level=3] [ref=e159]
              - paragraph [ref=e160]: Anti-corrosive epoxy & polyurethane coatings for machinery, structures, tanks & piping. C5-M marine grade systems.
              - generic [ref=e161]: View Details
            - link "SA 2.5 Certified Sandblasting Services SA 2.5 / SA 3 blast cleaning to ISO 8501-1. Copper slag, steel grit & garnet media. Mobile & in-shop capability. View Details" [ref=e165] [cursor=pointer]:
              - /url: /services/sandblasting
              - generic [ref=e166]: SA 2.5 Certified
              - heading "Sandblasting Services" [level=3] [ref=e172]
              - paragraph [ref=e173]: SA 2.5 / SA 3 blast cleaning to ISO 8501-1. Copper slag, steel grit & garnet media. Mobile & in-shop capability.
              - generic [ref=e174]: View Details
            - link "24/7 Support Project Work & Maintenance Work Turnkey coating projects & AMC contracts. 24/7 plant shutdown support. NACE/SSPC certified inspectors on staff. View Details" [ref=e178] [cursor=pointer]:
              - /url: /services/project-maintenance
              - generic [ref=e179]: 24/7 Support
              - heading "Project Work & Maintenance Work" [level=3] [ref=e183]
              - paragraph [ref=e184]: Turnkey coating projects & AMC contracts. 24/7 plant shutdown support. NACE/SSPC certified inspectors on staff.
              - generic [ref=e185]: View Details
            - link "Quality Finish Residential Painting Work Interior & exterior residential painting. Premium-quality finishes with durable, weather-resistant coatings. View Details" [ref=e189] [cursor=pointer]:
              - /url: /services/residential-painting
              - generic [ref=e190]: Quality Finish
              - heading "Residential Painting Work" [level=3] [ref=e195]
              - paragraph [ref=e196]: Interior & exterior residential painting. Premium-quality finishes with durable, weather-resistant coatings.
              - generic [ref=e197]: View Details
        - generic [ref=e205]:
          - generic [ref=e206]:
            - generic [ref=e207]: ISO 9001 · 14001 · 45001
            - generic [ref=e212]: 30+ Years Legacy Since 1995
          - heading "Ready for Industrial Excellence?" [level=2] [ref=e216]
          - paragraph [ref=e217]: Contact our team for immediate assistance with your painting, blasting, or maintenance needs across Gujarat's industrial corridors.
          - generic [ref=e218]:
            - 'link "Call Partner: +91 97250 13450" [ref=e219] [cursor=pointer]':
              - /url: tel:+919725013450
            - link "Appreciation Letters from Our Clients" [ref=e222] [cursor=pointer]:
              - /url: /clients#appreciation-letters
          - generic [ref=e231]:
            - generic [ref=e232]:
              - generic [ref=e233]: 24/7
              - generic [ref=e234]: Emergency Response
            - generic [ref=e235]:
              - generic [ref=e236]: Pan-India
              - generic [ref=e237]: Mobilization Capability
            - generic [ref=e238]:
              - generic [ref=e239]: Zero
              - generic [ref=e240]: Safety Incidents
            - generic [ref=e241]:
              - generic [ref=e242]: 100%
              - generic [ref=e243]: ISO Compliant
    - contentinfo [ref=e244]:
      - generic [ref=e245]:
        - generic [ref=e246]:
          - generic [ref=e247]:
            - generic [ref=e248]:
              - generic [ref=e249]: ANB
              - text: A.N. Brothers
            - paragraph [ref=e251]:
              - text: Continuing 30+ years of family legacy in industrial excellence.
              - generic [ref=e252]: Established 1995 • Unique Color Contractors
          - generic [ref=e253]:
            - heading "Services" [level=3] [ref=e254]
            - list [ref=e255]:
              - listitem [ref=e256]:
                - link "Industrial Painting Services" [ref=e257] [cursor=pointer]:
                  - /url: /services/industrial-painting
              - listitem [ref=e258]:
                - link "Sandblasting Services" [ref=e259] [cursor=pointer]:
                  - /url: /services/sandblasting
              - listitem [ref=e260]:
                - link "Project Work & Maintenance Work" [ref=e261] [cursor=pointer]:
                  - /url: /services/project-maintenance
              - listitem [ref=e262]:
                - link "Residential Painting Work" [ref=e263] [cursor=pointer]:
                  - /url: /services/residential-painting
          - generic [ref=e264]:
            - heading "Industrial Corridors We Serve" [level=3] [ref=e265]
            - list [ref=e266]:
              - listitem [ref=e267]:
                - generic [ref=e268]: Bharuch
              - listitem [ref=e269]:
                - generic [ref=e270]: Ankleshwar GIDC
              - listitem [ref=e271]:
                - generic [ref=e272]: Dahej SEZ/PCPIR
              - listitem [ref=e273]:
                - generic [ref=e274]: Jhagadia GIDC
              - listitem [ref=e275]:
                - generic [ref=e276]: Panoli GIDC
              - listitem [ref=e277]:
                - generic [ref=e278]: Vilayat
              - listitem [ref=e279]:
                - generic [ref=e280]: Palsana / Surat
          - generic [ref=e281]:
            - heading "Statutory Compliance" [level=3] [ref=e282]
            - generic [ref=e283]:
              - generic [ref=e284]: "GST: 24ABVFA4166B1ZI"
              - generic [ref=e287]: "PF: SRBRH2624519009"
              - generic [ref=e290]: "ESIC: 38000550870000606"
        - generic [ref=e294]:
          - generic [ref=e295]:
            - generic [ref=e296]: ISO 9001:2015
            - generic [ref=e297]: ISO 14001:2015
            - generic [ref=e298]: ISO 45001:2018
          - paragraph [ref=e299]: © 2026 A.N. Brothers. All rights reserved.
    - generic:
      - generic:
        - generic:
          - link "WhatsApp" [ref=e301] [cursor=pointer]:
            - /url: https://wa.me/919725013450?text=Hello%20A.N.%20Brothers%2C%20we%20would%20like%20to%20discuss%20an%20industrial%20painting%20%2F%20sandblasting%20requirement.
          - link "Call Now" [ref=e305] [cursor=pointer]:
            - /url: tel:+919725013450
  - generic [ref=e312] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e313]
    - generic [ref=e317]:
      - button "Open issues overlay" [ref=e318]:
        - generic [ref=e319]:
          - generic [aria-hidden] [ref=e320]: "1"
          - generic [ref=e321]: "2"
        - generic [ref=e322]:
          - text: Issue
          - generic [aria-hidden] [ref=e323]: s
      - button "Collapse issues badge" [ref=e324]
  - alert [ref=e327]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test.describe('Homepage Visual & Console Audit', () => {
  4   |   let hasCriticalWebGLErrors = false;
  5   |   let consoleErrors: string[] = [];
  6   | 
  7   |   test.beforeEach(async ({ page }) => {
  8   |     // Track console errors
  9   |     page.on('console', msg => {
  10  |       const text = msg.text();
  11  |       if (msg.type() === 'error') {
  12  |         consoleErrors.push(text);
  13  |         console.error('Console Error:', text);
  14  |       }
  15  |       // Track CRITICAL WebGL/R3F errors - shader compilation failures, context loss, crashes
  16  |       // Performance warnings like "deprecated", "GPU stall", "using X instead" are NOT critical
  17  |       const criticalWebGLErrors = [
  18  |         /webglcontextlost/i,
  19  |         /error.*shader/i,
  20  |         /compilation failed/i,
  21  |         /invalid.*operation/i,
  22  |         /out of memory/i,
  23  |         /webgl.*invalid/i,
  24  |         /glsl.*error/i,
  25  |       ];
  26  | 
  27  |       const isCriticalError = criticalWebGLErrors.some(regex => regex.test(text));
  28  |       if (isCriticalError) {
  29  |         hasCriticalWebGLErrors = true;
  30  |         console.error('CRITICAL WebGL Error detected:', text);
  31  |       }
  32  |     });
  33  | 
  34  |     // Track JS errors
  35  |     page.on('pageerror', error => {
  36  |       consoleErrors.push(error.message);
  37  |       console.error('Page Error:', error.message);
  38  |     });
  39  | 
  40  |     // Track page crashes
  41  |     page.on('crash', () => {
  42  |       consoleErrors.push('Page crashed');
  43  |       hasCriticalWebGLErrors = true;
  44  |     });
  45  |   });
  46  | 
  47  |   test('Desktop 1440x900 - zero critical WebGL/R3F errors and screenshots', async ({ page }) => {
  48  |     await page.setViewportSize({ width: 1440, height: 900 });
  49  |     await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  50  | 
  51  |     // Wait for 3D canvas to render
  52  |     await page.waitForSelector('canvas', { state: 'attached' });
  53  | 
  54  |     // Small delay for WebGL to initialize
  55  |     await page.waitForTimeout(1000);
  56  | 
  57  |     // Capture screenshots
  58  |     await page.screenshot({ path: 'e2e/screenshots/desktop-homepage.png', fullPage: true });
  59  |     await page.screenshot({ path: 'e2e/screenshots/desktop-hero-section.png', clip: { x: 0, y: 0, width: 1440, height: 400 } });
  60  | 
  61  |     // Verify key sections exist using getByText-like approach
  62  |     // Heading is "Industrial Painting, Sandblasting & Protective Coating Contractors"
> 63  |     await expect(page.getByText(/Industrial Painting, Sandblasting/)).toBeVisible();
      |                                                                       ^ Error: expect(locator).toBeVisible() failed
  64  |     await expect(page.getByText('Our Services')).toBeVisible();
  65  | 
  66  |     // Check for 1 3D canvas (Hero 3D)
  67  |     const canvases = await page.locator('canvas').count();
  68  |     expect(canvases).toBe(1);
  69  | 
  70  |     // No CRITICAL WebGL/R3F errors (only performance warnings allowed)
  71  |     expect(hasCriticalWebGLErrors).toBe(false);
  72  |   });
  73  | 
  74  |   test('Mobile 390x844 - zero critical WebGL/R3F errors and screenshots', async ({ page }) => {
  75  |     consoleErrors = [];
  76  |     hasCriticalWebGLErrors = false;
  77  | 
  78  |     await page.setViewportSize({ width: 390, height: 844 });
  79  |     await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  80  | 
  81  |     // Wait for 3D canvas to render
  82  |     await page.waitForSelector('canvas', { state: 'attached' });
  83  |     await page.waitForTimeout(1000);
  84  | 
  85  |     // Capture screenshots
  86  |     await page.screenshot({ path: 'e2e/screenshots/mobile-homepage.png', fullPage: true });
  87  | 
  88  |     // No CRITICAL WebGL/R3F errors
  89  |     expect(hasCriticalWebGLErrors).toBe(false);
  90  |   });
  91  | 
  92  |   test('Hero 3D section renders correctly', async ({ page }) => {
  93  |     await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  94  |     await page.waitForSelector('canvas', { state: 'attached' });
  95  |     await page.waitForTimeout(1000);
  96  | 
  97  |     // Verify Hero section content
  98  |     await expect(page.getByText(/Industrial Painting, Sandblasting/)).toBeVisible();
  99  |     await expect(page.getByText('ISO Certified Contractor')).toBeVisible();
  100 |     await expect(page.getByText('Explore Services')).toBeVisible();
  101 | 
  102 |     // Verify canvas exists in hero
  103 |     const heroCanvas = page.locator('section').first().locator('canvas');
  104 |     const canvasCount = await heroCanvas.count();
  105 |     expect(canvasCount).toBeGreaterThan(0);
  106 |   });
  107 | 
  108 |   test('Services section renders correctly', async ({ page }) => {
  109 |     await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  110 | 
  111 |     // Wait for canvas to be attached
  112 |     await page.waitForSelector('canvas', { state: 'attached' });
  113 |     await page.waitForTimeout(1000);
  114 | 
  115 |     // Scroll to Services section
  116 |     await page.waitForSelector('text=Our Services');
  117 | 
  118 |     // Verify services cards are present
  119 |     await expect(page.getByText('Industrial Painting Services')).toBeVisible();
  120 |     await expect(page.getByText('Sandblasting Services')).toBeVisible();
  121 |     await expect(page.getByText('Project Work & Maintenance Work')).toBeVisible();
  122 |     await expect(page.getByText('Residential Painting Work')).toBeVisible();
  123 | 
  124 |     // Verify only 1 canvas (Hero 3D)
  125 |     const canvases = await page.locator('canvas').count();
  126 |     expect(canvases).toBe(1);
  127 | 
  128 |     // No CRITICAL WebGL/R3F errors
  129 |     expect(hasCriticalWebGLErrors).toBe(false);
  130 |   });
  131 | });
```