@AGENTS.md
# Project: Interactive 3D Web Application

## Design System: Architectural White (`[#FFFFFF](#)`) primary canvas, Warm Alabaster (`[#F8FAFC](#)`) secondary surfaces, `1px solid [#E2E8F0](#)` hairline borders, Deep Slate (`[#0F172A](#)`) headings, Muted Slate (`[#475569](#)`) copy, Industrial Teal (`[#0D9488](#)`) primary accents, Safety Amber (`[#D97706](#)`) highlights. Top Hero uses `norva-staffing-hero` conversion layout + `axle-journey` scroll-scrubbed 3D stage; below-hero sections use `arc-summit` editorial proof cards.

## Zero-Hallucination Rule (Company Profile 8.0 Only):
- **Entity:** A.N. Brothers (partnership founded 2021), carrying forward 30+ years of legacy from sister/father's firm Unique Color Contractors (est. 1995 / trusted since 2002). Address: A-5, Patel Super Market, Station Road, Bharuch - 392012. Phones: `+91 9725013450`, `+91 8264561382`. Email: `anbrothers2021@gmail.com`.
- **Certifications & Statutory IDs:** `ISO 9001:2015`, `ISO 14001:2015`, `ISO 45001:2018` | PAN `ABVFA4166B` | GST `24ABVFA4166B1ZI` | ESIC `38000550870000606` | PF `SRBRH2624519009`.
- **Verified Metrics:** `30+ Years` Legacy (Since 1995) | `15,00,000+ Sq. Ft.` Painting Completed (Spectrum Dyes & Chemicals Pvt. Ltd., 14 Aug 2024) | `3,000+ Tons` Sandblasting & `1,50,000 Sq. Meter` Painting (NPICSL, 30 Jul 2024) | `Triple ISO` Certified (`9001 · 14001 · 45001`).
- **Only 4 Services:** (1) Industrial Painting Services, (2) Sandblasting Services, (3) Project Work & Maintenance Work, (4) Residential Painting Work. NEVER invent API 653, BS 476, UL 1709, EN 13813, NACE/SSPC inspectors, Fireproofing, MMA Flooring, or RAL codes.
- **Only 12 Clients:** Spectrum Auxichem Pvt. Ltd., Spectrum Dyes and Chemicals Pvt. Ltd., Surat Textile Mills Limited, Garden Silk Mills Limited, Unique Colour Contractor, NPICSL (CETP), Ravi Engineering, Unique Enterprise, Adarsh Construction, UMA Engineering Works, General Engineering (Bharuch), Shree Technika (Jhagadia).
- **Only 13 Machinery Items:** 3 Diesel Portable Compressors, 2 Electric Portable Compressors, 1 Screw Electrical Compressor, 7 Hoppers, 3 Electric Airless Painting Machines, 5 Airless Painting Machines, 1 Air Storage Tank (500 kg), 4 Blasting Nozzles (8mm), 3 Blasting Nozzles (6mm), 5 Air Pipes (30m), 3 Blasting Pipes (30m), 8 Airless Painting Guns, Mechanical Tools & Tackle.

## Tech Stack & Core Libraries
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **3D & WebGL:** `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- **Motion & Scroll:** `gsap` (with ScrollTrigger), `framer-motion`, `lenis` (smooth scroll)
- **UI & Visual Components:** `shadcn/ui`, `@react-bits` registry (`reactbits.dev`), and `motionsites` skill/MCP

## Tool & MCP Workflow (Mandatory)
- **Before writing custom shaders, animated backgrounds, or hero sections from scratch:**
  1. Query the `shadcn` MCP (`@react-bits` registry) for WebGL/animated backgrounds, cursors, and text effects.
  2. Use the `motionsites-web-builder` skill or `motionsites` MCP for 3D scene choreography, hero layouts, and camera/scroll recipes.
- Always install missing packages via `npm install` and verify TypeScript types with `npx tsc --noEmit` after generating 3D components.

## 3D Architecture & Scene Standards
- **Client Boundaries:** Any file importing Three.js, `@react-three/fiber`, or `@react-three/drei` MUST include `"use client";` at the top and be dynamically imported with `{ ssr: false }` when mounted inside Server Components.
- **Canvas Configuration:**
  - Cap pixel ratio with `dpr={[1, 2]}` to prevent GPU lag on 4K/Retina screens.
  - Enable `antialias: true` and `powerPreference: "high-performance"` on `gl`.
  - Wrap all 3D models, HDRIs, and textures in `<Suspense fallback={<CanvasLoader />}>`.
  - **NO RAW HTML TAGS ALLOWED INSIDE `<Canvas>`**: DOM `<div>` elements cannot render inside `<Canvas>`. Any overlay content must use `<Html center>` from `@react-three/drei` or be positioned as a sibling outside of `<Canvas>`.
- **Lighting & Materials:**
  - Never rely on flat default lights alone. Pair `<Environment preset="..." />` (or custom Lightformers) with a directional key light (`castShadow`) and subtle rim/fill lighting.
  - Prefer `MeshPhysicalMaterial` or `MeshStandardMaterial` with realistic `roughness` and `metalness` values over flat `MeshBasicMaterial`.
- **Performance & Memory:**
  - Use `InstancedMesh` whenever rendering more than 20 similar 3D objects.
  - Compress `.glb`/`.gltf` models with Draco/Meshopt and place assets in `/public/models/`.
  - Dispose of custom geometries, materials, and render targets inside `useEffect` cleanup hooks.
  - Provide reduced-motion / lightweight fallback states for mobile viewports (`< 768px`).

## Visual Design & Anti-Generic Rules
- **No AI Boilerplate:** Avoid generic centered cards, default purple gradients, and static hero banners. Establish strong visual hierarchy, custom display typography, high-contrast color tokens, and spatial depth where HTML UI overlays interact cleanly with the 3D canvas (`pointer-events-none` on decorative overlays, `pointer-events-auto` on interactive controls).
- **Scroll Choreography:** Sync DOM scroll progress cleanly with 3D camera movement or model rotation using GSAP `ScrollTrigger` or `@react-three/drei`'s `<ScrollControls>`, keeping frame updates inside `useFrame` (never trigger React `setState` inside `useFrame`).

## Verification Loop
- After creating or modifying 3D scenes, run the dev server (`npm run dev`), check the terminal and browser console for WebGL shader errors, hydration mismatches, or missing assets, and fix all warnings before finishing.

## Technical Guardrails
- Never render HTML tags (`<div>`, `<Html>`) inside R3F `<Canvas>`. Never run `npx playwright test` CLI commands (use `playwright` MCP with `waitUntil: 'domcontentloaded'`).