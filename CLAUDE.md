@AGENTS.md
# Project: Interactive 3D Web Application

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