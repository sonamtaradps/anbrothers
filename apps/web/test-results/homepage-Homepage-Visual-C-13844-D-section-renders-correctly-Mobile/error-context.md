# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: homepage.spec.ts >> Homepage Visual & Console Audit >> Hero 3D section renders correctly
- Location: e2e\homepage.spec.ts:92:3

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
      - generic [ref=e4]:
        - generic [ref=e5]:
          - link "ANB A.N. BROTHERS" [ref=e6] [cursor=pointer]:
            - /url: /
            - generic [ref=e7]: ANB
            - generic [ref=e9]: A.N. BROTHERS
          - button "Toggle menu" [ref=e10]
        - generic:
          - navigation:
            - link "Services":
              - /url: /services
            - link "Fleet & Machinery":
              - /url: /fleet
            - link "Clients & Proof":
              - /url: /clients
            - link "About":
              - /url: /about
            - link "Contact":
              - /url: /contact
            - link "Request Site Quote":
              - /url: /quote
    - main [ref=e12]:
      - generic [ref=e13]:
        - generic [ref=e16]:
          - generic [ref=e17]:
            - generic [ref=e18]: ISO 9001 · 14001 · 45001 Certified Contractor
            - heading "Industrial Painting, Sandblasting & Protective Coating Contractors" [level=1] [ref=e22]
            - paragraph [ref=e23]: Continuing 30+ years of family legacy in industrial excellence. Serving Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat Since 1995 — Specialized in Anti-Corrosive Epoxy/PU Coatings, SA 2.5 Abrasive Blasting & 24/7 Plant Maintenance.
            - generic [ref=e24]:
              - link "Explore Services" [ref=e25] [cursor=pointer]:
                - /url: /services
              - link "Download Company Profile" [ref=e26] [cursor=pointer]:
                - /url: /AN-Brothers-Company-Profile.pdf
          - generic [ref=e31]:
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
        - generic [ref=e38]:
          - generic [ref=e40]:
            - generic [ref=e41]: 30+
            - generic [ref=e42]: Years Industrial Legacy
            - generic [ref=e43]: Since 1995
          - generic [ref=e45]:
            - generic [ref=e46]: 15,00,000+
            - generic [ref=e47]: Sq Ft Coated
            - generic [ref=e48]: Spectrum Verified
          - generic [ref=e50]:
            - generic [ref=e51]: 3,000+
            - generic [ref=e52]: Tons Grit Blasted
            - generic [ref=e53]: NPICSL Verified
          - generic [ref=e55]:
            - generic [ref=e56]: ISO
            - generic [ref=e57]: 9001 · 14001 · 45001
            - generic [ref=e58]: Certified Standards
        - generic [ref=e61]:
          - generic [ref=e62]:
            - heading "Some of Our Clients" [level=2] [ref=e63]
            - paragraph [ref=e64]: TRUSTED ACROSS GUJARAT'S INDUSTRIAL CORRIDORS
          - generic [ref=e65]:
            - generic [ref=e66]:
              - generic [ref=e67]:
                - text: Spectrum
                - generic [ref=e68]: Dyes & Chemicals Pvt. Ltd.
              - generic [ref=e69]:
                - paragraph [ref=e70]: Industrial
                - paragraph [ref=e71]: Gujarat
            - generic [ref=e72]:
              - generic [ref=e73]:
                - text: Spectrum
                - generic [ref=e74]: Auxichem Pvt. Ltd.
              - generic [ref=e75]:
                - paragraph [ref=e76]: Industrial
                - paragraph [ref=e77]: Gujarat
            - generic [ref=e78]:
              - generic [ref=e79]:
                - text: Garden
                - generic [ref=e80]: Silk Mills Limited
              - generic [ref=e81]:
                - paragraph [ref=e82]: Industrial
                - paragraph [ref=e83]: Gujarat
            - generic [ref=e84]:
              - generic [ref=e85]:
                - text: Surat
                - generic [ref=e86]: Textile Mills Limited
              - generic [ref=e87]:
                - paragraph [ref=e88]: Industrial
                - paragraph [ref=e89]: Gujarat
            - generic [ref=e90]:
              - generic [ref=e91]:
                - text: NPICSL
                - generic [ref=e92]: (CETP - New Palsana Industrial Co-operative Society Ltd.)
              - generic [ref=e93]:
                - paragraph [ref=e94]: Industrial
                - paragraph [ref=e95]: Gujarat
            - generic [ref=e96]:
              - generic [ref=e97]:
                - text: Shree
                - generic [ref=e98]: Technika (Jhagadia)
              - generic [ref=e99]:
                - paragraph [ref=e100]: Industrial
                - paragraph [ref=e101]: Gujarat
            - generic [ref=e102]:
              - generic [ref=e103]:
                - text: General
                - generic [ref=e104]: Engineering (Bharuch)
              - generic [ref=e105]:
                - paragraph [ref=e106]: Industrial
                - paragraph [ref=e107]: Gujarat
            - generic [ref=e108]:
              - generic [ref=e109]:
                - text: Ravi
                - generic [ref=e110]: Engineering
              - generic [ref=e111]:
                - paragraph [ref=e112]: Engineering
                - paragraph [ref=e113]: Jhagadia
            - generic [ref=e114]:
              - generic [ref=e115]:
                - text: UMA
                - generic [ref=e116]: Engineering Works
              - generic [ref=e117]:
                - paragraph [ref=e118]: Industrial
                - paragraph [ref=e119]: Gujarat
            - generic [ref=e120]:
              - generic [ref=e121]:
                - text: Adarsh
                - generic [ref=e122]: Construction
              - generic [ref=e123]:
                - paragraph [ref=e124]: Construction
                - paragraph [ref=e125]: Surat
            - generic [ref=e126]:
              - generic [ref=e127]:
                - text: Unique
                - generic [ref=e128]: Enterprise
              - generic [ref=e129]:
                - paragraph [ref=e130]: Enterprise
                - paragraph [ref=e131]: Surat
            - generic [ref=e132]:
              - generic [ref=e133]:
                - text: Unique
                - generic [ref=e134]: Color Contractors
              - generic [ref=e135]:
                - paragraph [ref=e136]: Industrial
                - paragraph [ref=e137]: Gujarat
        - generic [ref=e139]:
          - generic [ref=e140]:
            - heading "Our Services" [level=2] [ref=e141]
            - paragraph [ref=e142]: Industrial Painting, Sandblasting, Project & Maintenance, and Residential Painting services across Gujarat.
          - generic [ref=e143]:
            - link "ISO 12944-5 Industrial Painting Services Anti-corrosive epoxy & polyurethane coatings for machinery, structures, tanks & piping. C5-M marine grade systems. View Details" [ref=e144] [cursor=pointer]:
              - /url: /services/industrial-painting
              - generic [ref=e145]: ISO 12944-5
              - heading "Industrial Painting Services" [level=3] [ref=e151]
              - paragraph [ref=e152]: Anti-corrosive epoxy & polyurethane coatings for machinery, structures, tanks & piping. C5-M marine grade systems.
              - generic [ref=e153]: View Details
            - link "SA 2.5 Certified Sandblasting Services SA 2.5 / SA 3 blast cleaning to ISO 8501-1. Copper slag, steel grit & garnet media. Mobile & in-shop capability. View Details" [ref=e157] [cursor=pointer]:
              - /url: /services/sandblasting
              - generic [ref=e158]: SA 2.5 Certified
              - heading "Sandblasting Services" [level=3] [ref=e164]
              - paragraph [ref=e165]: SA 2.5 / SA 3 blast cleaning to ISO 8501-1. Copper slag, steel grit & garnet media. Mobile & in-shop capability.
              - generic [ref=e166]: View Details
            - link "24/7 Support Project Work & Maintenance Work Turnkey coating projects & AMC contracts. 24/7 plant shutdown support. NACE/SSPC certified inspectors on staff. View Details" [ref=e170] [cursor=pointer]:
              - /url: /services/project-maintenance
              - generic [ref=e171]: 24/7 Support
              - heading "Project Work & Maintenance Work" [level=3] [ref=e175]
              - paragraph [ref=e176]: Turnkey coating projects & AMC contracts. 24/7 plant shutdown support. NACE/SSPC certified inspectors on staff.
              - generic [ref=e177]: View Details
            - link "Quality Finish Residential Painting Work Interior & exterior residential painting. Premium-quality finishes with durable, weather-resistant coatings. View Details" [ref=e181] [cursor=pointer]:
              - /url: /services/residential-painting
              - generic [ref=e182]: Quality Finish
              - heading "Residential Painting Work" [level=3] [ref=e187]
              - paragraph [ref=e188]: Interior & exterior residential painting. Premium-quality finishes with durable, weather-resistant coatings.
              - generic [ref=e189]: View Details
        - generic [ref=e197]:
          - generic [ref=e198]:
            - generic [ref=e199]: ISO 9001 · 14001 · 45001
            - generic [ref=e203]: 30+ Years Legacy Since 1995
          - heading "Ready for Industrial Excellence?" [level=2] [ref=e207]
          - paragraph [ref=e208]: Contact our team for immediate assistance with your painting, blasting, or maintenance needs across Gujarat's industrial corridors.
          - generic [ref=e209]:
            - 'link "Call Partner: +91 97250 13450" [ref=e210] [cursor=pointer]':
              - /url: tel:+919725013450
            - link "Appreciation Letters from Our Clients" [ref=e213] [cursor=pointer]:
              - /url: /clients#appreciation-letters
          - generic [ref=e222]:
            - generic [ref=e223]:
              - generic [ref=e224]: 24/7
              - generic [ref=e225]: Emergency Response
            - generic [ref=e226]:
              - generic [ref=e227]: Pan-India
              - generic [ref=e228]: Mobilization Capability
            - generic [ref=e229]:
              - generic [ref=e230]: Zero
              - generic [ref=e231]: Safety Incidents
            - generic [ref=e232]:
              - generic [ref=e233]: 100%
              - generic [ref=e234]: ISO Compliant
    - contentinfo [ref=e235]:
      - generic [ref=e236]:
        - generic [ref=e237]:
          - generic [ref=e238]:
            - generic [ref=e239]:
              - generic [ref=e240]: ANB
              - text: A.N. Brothers
            - paragraph [ref=e242]:
              - text: Continuing 30+ years of family legacy in industrial excellence.
              - generic [ref=e243]: Established 1995 • Unique Color Contractors
          - generic [ref=e244]:
            - heading "Services" [level=3] [ref=e245]
            - list [ref=e246]:
              - listitem [ref=e247]:
                - link "Industrial Painting Services" [ref=e248] [cursor=pointer]:
                  - /url: /services/industrial-painting
              - listitem [ref=e249]:
                - link "Sandblasting Services" [ref=e250] [cursor=pointer]:
                  - /url: /services/sandblasting
              - listitem [ref=e251]:
                - link "Project Work & Maintenance Work" [ref=e252] [cursor=pointer]:
                  - /url: /services/project-maintenance
              - listitem [ref=e253]:
                - link "Residential Painting Work" [ref=e254] [cursor=pointer]:
                  - /url: /services/residential-painting
          - generic [ref=e255]:
            - heading "Industrial Corridors We Serve" [level=3] [ref=e256]
            - list [ref=e257]:
              - listitem [ref=e258]:
                - generic [ref=e259]: Bharuch
              - listitem [ref=e260]:
                - generic [ref=e261]: Ankleshwar GIDC
              - listitem [ref=e262]:
                - generic [ref=e263]: Dahej SEZ/PCPIR
              - listitem [ref=e264]:
                - generic [ref=e265]: Jhagadia GIDC
              - listitem [ref=e266]:
                - generic [ref=e267]: Panoli GIDC
              - listitem [ref=e268]:
                - generic [ref=e269]: Vilayat
              - listitem [ref=e270]:
                - generic [ref=e271]: Palsana / Surat
          - generic [ref=e272]:
            - heading "Statutory Compliance" [level=3] [ref=e273]
            - generic [ref=e274]:
              - generic [ref=e275]: "GST: 24ABVFA4166B1ZI"
              - generic [ref=e278]: "PF: SRBRH2624519009"
              - generic [ref=e281]: "ESIC: 38000550870000606"
        - generic [ref=e285]:
          - generic [ref=e286]:
            - generic [ref=e287]: ISO 9001:2015
            - generic [ref=e288]: ISO 14001:2015
            - generic [ref=e289]: ISO 45001:2018
          - paragraph [ref=e290]: © 2026 A.N. Brothers. All rights reserved.
    - generic [ref=e293]:
      - link [ref=e294] [cursor=pointer]:
        - /url: https://wa.me/919725013450?text=Hello%20A.N.%20Brothers%2C%20we%20would%20like%20to%20discuss%20an%20industrial%20painting%20%2F%20sandblasting%20requirement.
        - button "WhatsApp" [ref=e295]
      - link [ref=e298] [cursor=pointer]:
        - /url: tel:+919725013450
        - button "Call Now" [ref=e299]
  - generic [ref=e306] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e307]
    - generic [ref=e311]:
      - button "Open issues overlay" [ref=e312]:
        - generic [ref=e313]:
          - generic [aria-hidden] [ref=e314]: "1"
          - generic [ref=e315]: "2"
        - generic [ref=e316]:
          - text: Issue
          - generic [aria-hidden] [ref=e317]: s
      - button "Collapse issues badge" [ref=e318]
  - alert [ref=e321]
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
  63  |     await expect(page.getByText(/Industrial Painting, Sandblasting/)).toBeVisible();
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
> 98  |     await expect(page.getByText(/Industrial Painting, Sandblasting/)).toBeVisible();
      |                                                                       ^ Error: expect(locator).toBeVisible() failed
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