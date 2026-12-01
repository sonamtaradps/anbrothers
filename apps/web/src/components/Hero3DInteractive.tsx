// "use client" is automatically added by Next.js for client components

import React, { useRef, useEffect, Suspense, useState, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Center, Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Ultra-light responsive hook
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

// Minimal loader - subtle, not blocking
function CanvasLoader() {
  return (
    <Html center className="flex flex-col items-center gap-2 p-4 opacity-40">
      <div className="w-3 h-3 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      <span className="text-[9px] font-medium tracking-widest uppercase text-slate-600">
        Loading
      </span>
    </Html>
  );
}

// Error Boundary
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
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Hero 3D Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// Animated 3D Logo - instant visibility, breathing + scroll rotation
function AnimatedLogo({ scrollProgress, isMobile }: { scrollProgress: number; isMobile: boolean }) {
  const logoRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  const logoMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0F172A", metalness: 0.55, roughness: 0.38,
    clearcoat: 0.28, clearcoatRoughness: 0.12,
    emissive: "#0D9488", emissiveIntensity: 0.25
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0D9488", metalness: 0.7, roughness: 0.25,
    emissive: "#0D9488", emissiveIntensity: 0.2
  }), []);

  useFrame(() => {
    if (!logoRef.current) return;
    const lerp = (c: number, t: number, f: number) => c + (t - c) * f;
    currentRotation.current.x = lerp(currentRotation.current.x, targetRotation.current.x, 0.03);
    currentRotation.current.y = lerp(currentRotation.current.y, targetRotation.current.y, 0.03);
    logoRef.current.rotation.x = currentRotation.current.x;
    logoRef.current.rotation.y = currentRotation.current.y;
    logoMaterial.emissiveIntensity = Math.min(scrollProgress * 0.6 + 0.3, 1);
    accentMaterial.emissiveIntensity = Math.min(scrollProgress * 0.4 + 0.15, 1);
    logoMaterial.needsUpdate = true;
    accentMaterial.needsUpdate = true;
  });

  useEffect(() => {
    // Instant rotation response tied to scroll
    const rotation = scrollProgress * 0.18;
    targetRotation.current = { x: rotation * 0.04, y: rotation * 0.08 };
    if (logoRef.current) {
      const breathing = 1 + Math.sin(scrollProgress * Math.PI * 2 + Date.now() * 0.001) * 0.018;
      logoRef.current.scale.set(breathing, breathing, breathing);
    }
  }, [scrollProgress]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current = { x: x * 0.04, y: y * 0.03 };
  }, []);

  return (
    <Center>
      <group
        ref={logoRef}
        name="hero-logo"
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerMove}
      >
        <mesh geometry={new THREE.BoxGeometry(1.05, 0.25, 0.1)} material={logoMaterial} />
        <mesh position={[0, -0.12, 0]} geometry={new THREE.BoxGeometry(0.7, 0.06, 0.06)} material={accentMaterial} />
        <mesh
          position={[0, -0.24, -0.06]}
          geometry={new THREE.PlaneGeometry(2.2, 1.3)}
          material={new THREE.MeshBasicMaterial({ color: "#1E293B", opacity: 0.06, transparent: true })}
        />
      </group>
    </Center>
  );
}

// Hero Assembly Model from GLB with normalized scale
function HeroAssemblyModel({ scrollProgress }: { scrollProgress: number }) {
  const gltf = useGLTF("/models/hero-assembly.glb") as unknown as { scene: THREE.Group };
  if (!gltf?.scene) return <SteelSpecimen scrollProgress={scrollProgress} />;
  const scene = gltf.scene;
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  const normalizedScene = useMemo(() => {
    const clone = scene.clone();
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      clone.scale.setScalar(1 / maxDim);
      const center = new THREE.Vector3();
      box.getCenter(center);
      clone.position.sub(center);
    }
    return clone;
  }, [scene]);

  useFrame(() => {
    if (!groupRef.current) return;
    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.03;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.03;
    const scrollRotY = -0.35 + scrollProgress * 1.5;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.04;
    groupRef.current.rotation.x = currentRotation.current.x;
    groupRef.current.rotation.y = currentRotation.current.y;
  });

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current.y = x * 0.12;
    targetRotation.current.x = y * 0.08;
  }, []);

  return (
    <group ref={groupRef} name="hero-assembly" onPointerMove={handlePointerMove}>
      <primitive object={normalizedScene} />
    </group>
  );
}

// Steel Specimen Fallback - instant loading with memoized geometries/materials
function SteelSpecimen({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  // Memoized materials for performance
  const mainMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0F172A",
    metalness: 0.5,
    roughness: 0.45,
    clearcoat: 0.2,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.1,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0D9488",
    metalness: 0.65,
    roughness: 0.18,
  }), []);

  const highlightMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#D97706",
    metalness: 0.6,
    roughness: 0.2,
  }), []);

  // Memoized geometry
  const { extrudeGeometry, boxGeometry1, boxGeometry2 } = useMemo(() => {
    const width = 1.7, height = 1.05, depth = 0.65, bevel = 0.09;

    const shape = new THREE.Shape();
    shape.moveTo(-width / 2 + bevel, -height / 2);
    shape.lineTo(width / 2 - bevel, -height / 2);
    shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + bevel);
    shape.lineTo(width / 2, height / 2 - bevel);
    shape.quadraticCurveTo(width / 2, height / 2, width / 2 - bevel, height / 2);
    shape.lineTo(-width / 2 + bevel, height / 2);
    shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - bevel);
    shape.lineTo(-width / 2, -height / 2 + bevel);
    shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + bevel, -height / 2);

    const extrudeSettings = {
      depth,
      bevelEnabled: true,
      bevelSegments: 5,
      bevelSize: bevel * 0.4,
      bevelThickness: bevel * 0.4,
    };

    return {
      extrudeGeometry: new THREE.ExtrudeGeometry(shape, extrudeSettings),
      boxGeometry1: new THREE.BoxGeometry(width * 0.65, height * 0.28, 0.038),
      boxGeometry2: new THREE.BoxGeometry(width * 0.22, 0.038, depth),
    };
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;
    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.03;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.03;
    const scrollRotY = -0.35 + scrollProgress * 1.5;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.04;
    meshRef.current.rotation.x = currentRotation.current.x;
    meshRef.current.rotation.y = currentRotation.current.y;
  });

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current.y = x * 0.12;
    targetRotation.current.x = y * 0.08;
  }, []);

  const width = 1.7, height = 1.05, depth = 0.65;

  return (
    <Center>
      <group ref={meshRef} name="steel-specimen" onPointerMove={handlePointerMove}>
        <mesh geometry={extrudeGeometry} material={mainMaterial} />
        <mesh position={[0, 0, -depth / 2 - 0.008]} geometry={boxGeometry1} material={accentMaterial} />
        <mesh position={[0, height / 2 - 0.22, 0]} geometry={boxGeometry2} material={highlightMaterial} />
      </group>
    </Center>
  );
}

// Hero 3D Canvas - INSTANT RENDER, mobile-optimized
function Hero3DCanvas({ scrollProgress, isMobile }: { scrollProgress: number; isMobile: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <ModelErrorBoundary fallback={<CanvasLoader />}>
      <Canvas
        ref={canvasRef}
        dpr={isMobile ? [1, 1.4] : [1, 2]}
        gl={{ antialias: isMobile ? false : true, powerPreference: "high-performance" }}
        camera={{
          position: isMobile ? [0, 0.28, 1.8] : [0, 0.45, 4.5],
          fov: isMobile ? 42 : 28,
        }}
        shadows={isMobile}
        onCreated={({ gl }) => gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))}
      >
        <Suspense fallback={<CanvasLoader />}>
          {/* Animated background shader */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
            <planeGeometry args={[14, 8]} />
            <shaderMaterial
              args={[{
                uniforms: {
                  uScroll: { value: scrollProgress },
                  uTime: { value: 0 },
                },
                vertexShader: `
                  varying vec2 vUv;
                  void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1);
                  }
                `,
                fragmentShader: `
                  varying vec2 vUv;
                  uniform float uScroll;
                  uniform float uTime;
                  void main() {
                    vec3 base = mix(vec3(0.08,0.12,0.18), vec3(0.03,0.07,0.12), uScroll);
                    float noise = sin(vUv.x*5.0+uTime)*0.01*(1.0-uScroll);
                    gl_FragColor = vec4(base+vec3(noise)*0.1, 1.0);
                  }
                `,
                transparent: true,
                side: THREE.DoubleSide,
              }]}
            />
          </mesh>

          {/* Lighting - mobile optimized */}
          <ambientLight intensity={isMobile ? 0.9 : 0.5} color="#ffffff" />
          <directionalLight
            position={[5, 7, 5]}
            intensity={isMobile ? 2.5 : 4.5}
            color="#ffffff"
            castShadow
            shadow-mapSize-width={isMobile ? 384 : 2048}
            shadow-mapSize-height={isMobile ? 384 : 2048}
            shadow-camera-near={0.4}
            shadow-camera-far={25}
            shadow-camera-left={-8}
            shadow-camera-right={8}
            shadow-camera-top={8}
            shadow-camera-bottom={-8}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-4, 6, -6]} intensity={1.4} color="#E2E8F0" />
          <directionalLight position={[0, -6, -7]} intensity={0.5} color="#FEF3C7" />
          <ContactShadows
            position={[0, -0.9, 0]}
            opacity={isMobile ? 0.2 : 0.35}
            scale={7}
            blur={isMobile ? 1.5 : 2.8}
            color="#F8FAFC"
          />

          {/* Animated logo + assembly model */}
          <AnimatedLogo scrollProgress={scrollProgress} isMobile={isMobile} />
          <HeroAssemblyModel scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </ModelErrorBoundary>
  );
}

// Mobile-first progress rail
function ProgressRail({ scrollProgress, isMobile }: { scrollProgress: number; isMobile: boolean }) {
  const steps = [
    { id: "01", label: "Industrial", threshold: 0 },
    { id: "02", label: "Precision", threshold: 0.335 },
    { id: "03", label: "Legacy", threshold: 0.665 },
  ] as const;

  const getActiveStep = (p: number) =>
    p >= steps[2].threshold ? 2 : p >= steps[1].threshold ? 1 : 0;
  const activeIndex = getActiveStep(scrollProgress);
  const currentStep = steps[activeIndex];
  const nextStep = steps[activeIndex + 1];
  const progressToNext = nextStep
    ? Math.min(1, Math.max(0, (scrollProgress - currentStep.threshold) / (nextStep.threshold - currentStep.threshold)))
    : 1;

  return (
    <div className="relative flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-4 md:mt-6 p-3 md:p-4 bg-white/95 backdrop-blur-md rounded-xl border border-slate-200 shadow-lg">
      {steps.map((step, index) => {
        const isActive = index === activeIndex;
        const isPassed = index < activeIndex;
        return (
          <div
            key={step.id}
            className={`relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActive
                ? "bg-[var(--color-primary)] text-white shadow-[var(--color-primary)]/30"
                : isPassed
                  ? "bg-slate-100 text-slate-600"
                  : "bg-slate-50 text-slate-400"
            }`}
          >
            <span className="font-mono text-xs md:text-sm font-bold">{step.id}</span>
            <span className="whitespace-nowrap font-medium text-xs md:text-sm hidden sm:inline">
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute -right-[calc(50%+0.75rem)] top-1/2 -translate-y-1/2 w-[calc(100%+1.5rem)] h-1 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-primary)] transition-all duration-300"
                  style={{ width: `${progressToNext * 100}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
      {isMobile && (
        <div className="w-full mt-2">
          <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-[var(--color-primary)] transition-all duration-300" style={{ width: `${scrollProgress * 100}%` }} />
          </div>
          <div className="mt-1 flex justify-between text-[9px] text-slate-500">
            <span>Start</span>
            <span>Middle</span>
            <span>End</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Main Hero Component - INSTANT LOAD, ZERO DELAY
export default function Hero3DInteractive() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { width, height } = useWindowSize();
  const isMobile = width < 768;

  useEffect(() => {
    const ctx: gsap.Context = gsap.context(() => {
      const container = canvasContainerRef.current;
      if (!container) return;

      // ScrollTrigger - instant response, no pin conflicts
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        immediateRender: false,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const loader = document.getElementById("hero-loader-progress");
          if (loader) loader.textContent = `${Math.round(self.progress * 100)}%`;
        },
      });
    }, canvasContainerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={canvasContainerRef}
      id="hero-3d"
      className="relative min-h-[240vh] w-full pt-0 sm:pt-0 opacity-100"
      aria-label="Interactive Industrial Hero"
    >
      {/* FULL SCREEN 3D - VISIBLE IMMEDIATELY */}
      <div className="absolute inset-0 w-full h-full">
        <Hero3DCanvas scrollProgress={scrollProgress} isMobile={isMobile} />
      </div>

      {/* Content overlay - fully interactive */}
      <div className="relative z-10 flex flex-col lg:flex-row h-screen w-full">
        <div className="flex-1 lg:w-1/2 flex flex-col justify-center px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Triple ISO badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm mb-6 md:mb-8">
              <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">
                ISO 9001:2015 · 14001:2015 · 45001:2018 Certified
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-display font-bold leading-[0.96] tracking-[-0.03em] text-[var(--color-foreground)] mb-6 md:mb-8" style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}>
              Industrial Painting, Sandblasting & Protective Coating
            </h1>

            {/* Sub-headline */}
            <p className="text-[var(--color-muted-foreground)] max-w-lg mb-8 md:mb-10 leading-relaxed" style={{ fontSize: "clamp(1rem, 1.4vw, 1.125rem)" }}>
              Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12">
              <a
                href="#services"
                className="group w-full sm:w-auto px-5 md:px-7 py-3 text-sm md:text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] whitespace-nowrap"
              >
                Explore Services
              </a>
              <a
                href="/AN-Brothers-Company-Profile.pdf"
                download
                className="group w-full sm:w-auto px-5 md:px-7 py-3 text-sm md:text-base font-semibold text-[var(--color-foreground)] shadow-lg transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 whitespace-nowrap"
              >
                Download Profile
              </a>
            </div>

            {/* Progress rail */}
            <ProgressRail scrollProgress={scrollProgress} isMobile={isMobile} />

            {/* Scroll cue */}
            <div className="mt-8 md:mt-12 flex justify-center opacity-60 transition-opacity duration-500" style={{ opacity: scrollProgress > 0.1 ? 0 : 0.6 }}>
              <span className="text-xs font-medium text-[var(--color-muted-foreground)] tracking-[0.1em] uppercase border-b border-[var(--color-border)] pb-1">
                SCROLL TO EXPLORE SURFACE TRANSFORMATION
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}