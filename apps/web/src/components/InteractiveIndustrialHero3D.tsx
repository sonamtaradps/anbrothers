"use client";

import React from "react";
import { useRef, useEffect, Suspense, useState, useEffect as useLayoutEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, PresentationControls, Center, Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Canvas Loader
function CanvasLoader() {
  return (
    <Html center className="flex flex-col items-center gap-3 p-4">
      <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-medium tracking-widest uppercase text-slate-600">
        Loading Industrial Assembly...
      </span>
    </Html>
  );
}

// Error Boundary Component
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("WebGL/Model Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Hero Assembly 3D Model loaded from GLB
function HeroAssemblyModel({ scrollProgress }: { scrollProgress: number }) {
  const gltf = useGLTF("/models/hero-assembly.glb") as { scene: THREE.Group; nodes?: any; materials?: any };

  // Fallback to procedural steel specimen if scene is not available
  if (!gltf?.scene) {
    console.warn("Failed to load hero-assembly.glb, using fallback");
    return <SteelSpecimen scrollProgress={scrollProgress} />;
  }

  // Extract the scene from the GLB
  const scene = gltf.scene;
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  // Spring-damped pointer tilt + scroll-driven rotation
  useFrame(() => {
    if (!groupRef.current) return;

    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;

    // Scroll-driven Y rotation: -0.35 to +1.45 rad
    const scrollRotY = -0.35 + scrollProgress * 1.8;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.05;

    groupRef.current.rotation.x = currentRotation.current.x;
    groupRef.current.rotation.y = currentRotation.current.y;
  });

  // Handle mouse move for interactive tilt
  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current.y = x * 0.15;
    targetRotation.current.x = y * 0.1;
  };

  // Clone scene instances to avoid mutations
  const clonedScene = scene.clone();

  return (
    <Center>
      <group ref={groupRef} name="hero-assembly" onPointerMove={handlePointerMove}>
        <primitive object={clonedScene} />
      </group>
    </Center>
  );
}

// Beveled Steel Specimen Model - Procedural fallback when GLB fails
function SteelSpecimen({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  // Spring-damped pointer tilt + scroll-driven rotation
  useFrame(() => {
    if (!meshRef.current) return;

    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;

    const scrollRotY = -0.35 + scrollProgress * 1.8;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.05;

    meshRef.current.rotation.x = currentRotation.current.x;
    meshRef.current.rotation.y = currentRotation.current.y;
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current.y = x * 0.15;
    targetRotation.current.x = y * 0.1;
  };

  // Build the procedural beveled steel specimen geometry
  const shape = new THREE.Shape();
  const width = 2.0;
  const height = 1.2;
  const depth = 0.8;
  const bevel = 0.12;

  shape.moveTo(-width / 2 + bevel, -height / 2);
  shape.lineTo(width / 2 - bevel, -height / 2);
  shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + bevel);
  shape.lineTo(width / 2, height / 2 - bevel);
  shape.quadraticCurveTo(width / 2, height / 2, width / 2 - bevel, height / 2);
  shape.lineTo(-width / 2 + bevel, height / 2);
  shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - bevel);
  shape.lineTo(-width / 2, -height / 2 + bevel);
  shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + bevel, -height / 2);

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: depth,
    bevelEnabled: true,
    bevelSegments: 8,
    bevelSize: bevel * 0.6,
    bevelThickness: bevel * 0.6,
    bevelOffset: 0,
  };

  return (
    <Center>
      <group ref={meshRef} name="steel-specimen" onPointerMove={handlePointerMove}>
        <mesh geometry={new THREE.ExtrudeGeometry(shape, extrudeSettings)}>
          <meshPhysicalMaterial
            color={new THREE.Color("#0F172A")}
            metalness={0.65}
            roughness={0.28}
            clearcoat={0.35}
            clearcoatRoughness={0.15}
            envMapIntensity={1.4}
            reflectivity={0.85}
            ior={2.5}
          />
        </mesh>
        <mesh position={[0, 0, -depth / 2 - 0.01]}>
          <boxGeometry args={[width * 0.8, height * 0.4, 0.05]} />
          <meshPhysicalMaterial color={new THREE.Color("#0D9488")} metalness={0.8} roughness={0.18} />
        </mesh>
        <mesh position={[0, height / 2 - 0.3, 0]}>
          <boxGeometry args={[width * 0.3, 0.05, depth]} />
          <meshPhysicalMaterial color={new THREE.Color("#D97706")} metalness={0.75} roughness={0.22} />
        </mesh>
      </group>
    </Center>
  );
}

// Progress Rail Component - Clean, no stray horizontal lines
function ProgressRail({ scrollProgress }: { scrollProgress: number }) {
  const steps = [
    { id: "01", label: "Abrasive Sandblasting", threshold: 0 },
    { id: "02", label: "Protective Teal Coating", threshold: 0.335 },
    { id: "03", label: "24/7 Plant Execution", threshold: 0.665 },
  ] as const;

  const getActiveStep = (progress: number): number => {
    if (progress >= steps[2].threshold) return 2;
    if (progress >= steps[1].threshold) return 1;
    return 0;
  };

  const activeIndex = getActiveStep(scrollProgress);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-8 md:mt-10 p-3 md:p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {steps.map((step, index) => {
        const isActive = index === activeIndex;
        const isPassed = index < activeIndex;
        const nextStep = steps[index + 1];
        const progressToNext = nextStep
          ? Math.min(1, Math.max(0, (scrollProgress - step.threshold) / (nextStep.threshold - step.threshold)))
          : 1;

        return (
          <div
            key={step.id}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-500 relative ${
              isActive
                ? "text-[var(--color-primary)] font-semibold"
                : isPassed
                ? "text-slate-600"
                : "text-slate-400"
            }`}
          >
            <span className="font-mono text-xs md:text-sm font-bold whitespace-nowrap">
              {step.id}
            </span>
            <span className="whitespace-nowrap font-medium text-xs md:text-sm hidden sm:inline">
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute -right-[calc(50%+1rem)] top-1/2 -translate-y-1/2 w-[calc(100%+2rem)] h-1 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-primary)] transition-all duration-500 ease-out"
                  style={{ width: `${progressToNext * 100}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// 3D Canvas Component with Error Boundary
function Hero3DCanvas({ scrollProgress }: { scrollProgress: number }) {
  return (
    <ModelErrorBoundary fallback={<CanvasLoader />}>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.5, 4.8], fov: 30 }}
        shadows
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          console.log("Canvas created successfully");
        }}
        onError={(error) => {
          console.error("WebGL Context Error:", error);
        }}
      >
        <Suspense fallback={<CanvasLoader />}>
          {/* Bright studio lighting - Industrial steel environment */}
          <ambientLight intensity={0.5} color="#ffffff" />

          {/* Key directional light from upper right - bright studio */}
          <directionalLight
            position={[8, 12, 8]}
            intensity={4.5}
            color="#ffffff"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.5}
            shadow-camera-far={40}
            shadow-camera-left={-15}
            shadow-camera-right={15}
            shadow-camera-top={15}
            shadow-camera-bottom={-15}
            shadow-bias={-0.0005}
          />

          {/* Fill light from opposite side - cool white */}
          <directionalLight position={[-6, 6, -8]} intensity={1.8} color="#E2E8F0" />

          {/* Rim light for edge definition - warm accent */}
          <directionalLight position={[0, -8, -10]} intensity={0.8} color="#FEF3C7" />

          {/* Ground contact shadows on Warm Alabaster (#F8FAFC) background */}
          <ContactShadows
            position={[0, -1.75, 0]}
            opacity={0.35}
            scale={10}
            blur={2.8}
            color="#F8FAFC"
          />

          {/* Hero Assembly Model from GLB with scroll animation */}
          <HeroAssemblyModel scrollProgress={scrollProgress} />

          {/* PresentationControls for click-drag inspection without hijacking page scroll */}
          <PresentationControls
            global={false}
            cursor
            snap
            speed={1.5}
            zoom={1}
            polar={[-0.3, 0.4]}
            azimuth={[-Math.PI / 2, Math.PI / 2]}
          />
        </Suspense>
      </Canvas>
    </ModelErrorBoundary>
  );
}

export default function InteractiveIndustrialHero3D() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const ctx: gsap.Context = gsap.context(() => {
      const container = canvasContainerRef.current;
      if (!container) return;

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, canvasContainerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={canvasContainerRef}
      id="hero-3d"
      className="relative min-h-[240vh] w-full pt-28 sm:pt-32"
      aria-label="Interactive Industrial Hero"
    >
      {/* Sticky viewport with 3D canvas on right, content on left */}
      <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row">
        {/* LEFT COLUMN - Always Crisp & Readable Content */}
        <div className="flex-1 lg:w-1/2 flex flex-col justify-center px-4 sm:px-6 lg:px-10 xl:px-16 py-12 md:py-0">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Triple ISO Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm mb-6 md:mb-8">
              <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">
                ISO 9001:2015 · 14001:2015 · 45001:2018 Certified Contractor
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-bold leading-[0.96] tracking-[-0.03em] text-[var(--color-foreground)] mb-6 md:mb-8" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              Industrial Painting, Sandblasting & Protective Coating Contractors
            </h1>

            {/* Sub-headline */}
            <p className="text-[var(--color-muted-foreground)] max-w-lg mb-8 md:mb-10 leading-relaxed" style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)" }}>
              Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12">
              <a
                href="#services"
                className="group w-full sm:w-auto px-6 md:px-8 py-3.5 text-sm md:text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] whitespace-nowrap"
              >
                Explore Services
              </a>
              <a
                href="/AN-Brothers-Company-Profile.pdf"
                download="AN-Brothers-Company-Profile.pdf"
                className="group w-full sm:w-auto px-6 md:px-8 py-3.5 text-sm md:text:base font-semibold text-[var(--color-foreground)] shadow-lg transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 whitespace-nowrap"
              >
                Download Company Profile
              </a>
            </div>

            {/* Minimal Typographic Progress Rail */}
            <ProgressRail scrollProgress={scrollProgress} />

            {/* Scroll Cue */}
            <div className="mt-8 md:mt-12 flex justify-center opacity-60 transition-opacity duration-500" style={{ opacity: scrollProgress > 0.1 ? 0 : 0.6 }}>
              <span className="text-xs font-medium text-[var(--color-muted-foreground)] tracking-[0.1em] uppercase border-b border-[var(--color-border)] pb-1">
                SCROLL TO EXPLORE SURFACE TRANSFORMATION
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - True 60fps 3D Interactive Hero Assembly */}
        <div className="flex-1 lg:w-1/2 relative">
          <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8 lg:p-12">
            <div className="relative rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/90 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.08)] overflow-hidden w-full h-[340px] sm:h-[440px] lg:h-[540px]">
              <Hero3DCanvas scrollProgress={scrollProgress} />

              {/* Clean footer bar at bottom - outside Canvas */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 py-3 bg-white/90 border-t border-slate-200">
                  <div className="text-xs font-medium text-slate-600">
                    Scroll: Oxidized → Blasted → Coated
                  </div>
                  <div className="text-xs font-mono text-slate-700">
                    Pressure Vessel & Flange Assembly
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}