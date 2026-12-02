"use client";

import React, { useRef, useEffect, useState, useMemo, useCallback, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Center,
  Environment,
  Html,
  Text,
} from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// 3D VIDEO PLANE - The cinematic stage
// The "Motionsites Secret": the video is a VideoTexture
// created here and bound DIRECTLY to the stage material
// (map + emissiveMap) so it renders on the 3D mesh itself.
// ============================================

function VideoStage({ scrollProgress, videoPath }: { scrollProgress: number; videoPath: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null!);
  const videoRef = useRef<HTMLVideoElement>(null!);
  const textureRef = useRef<THREE.VideoTexture>(null!);

  // Create the hidden <video>, wrap it in a VideoTexture,
  // and bind the texture straight onto the stage material.
  useEffect(() => {
    const video = document.createElement("video");
    video.src = videoPath;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.autoplay = true;
    video.style.display = "none";
    document.body.appendChild(video);
    videoRef.current = video;

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    textureRef.current = texture;

    const material = materialRef.current;
    if (material) {
      material.map = texture;
      material.emissiveMap = texture;
      material.needsUpdate = true;
    }

    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });

    return () => {
      document.body.removeChild(video);
      if (material) {
        material.map = null;
        material.emissiveMap = null;
        material.needsUpdate = true;
      }
      texture.dispose();
    };
  }, [videoPath]);

  useFrame(() => {
    if (!meshRef.current) return;

    const t = scrollProgress;

    // 3D transformations based on scroll
    const distortion = Math.sin(t * Math.PI) * 0.05;
    meshRef.current.scale.x = 4 + distortion;
    meshRef.current.scale.y = 2.25 + distortion * 0.5;
    meshRef.current.rotation.z = t * 0.05;

    // Position the video stage
    meshRef.current.position.x = -Math.sin(t * Math.PI) * 0.3;
    meshRef.current.position.y = Math.cos(t * Math.PI * 0.5) * 0.15;

    // Scroll-driven playback rate (0.8x at rest -> 1.6x mid-scroll)
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8 + t * 0.8;
    }

    // Subtle vertical texture drift — cinematic parallax on the surface
    if (textureRef.current) {
      textureRef.current.offset.y = -t * 0.06;
    }

    // Scroll-driven surface response: the "coating cures" as you scroll
    const material = materialRef.current;
    if (material) {
      material.emissiveIntensity = 0.55 + t * 0.35;
      material.clearcoat = 0.2 + t * 0.45;
      material.clearcoatRoughness = Math.max(0.08, 0.35 - t * 0.2);
      material.roughness = Math.max(0.18, 0.45 - t * 0.2);
    }
  });

  return (
    <mesh ref={meshRef} name="video-stage" position={[0, 0, 0]} rotation={[0.05, 0, 0]}>
      <planeGeometry args={[4, 2.25]} />
      <meshPhysicalMaterial
        ref={materialRef}
        color="#0B1220"
        metalness={0.05}
        roughness={0.45}
        emissive="#FFFFFF"
        emissiveIntensity={0.55}
        clearcoat={0.2}
        clearcoatRoughness={0.35}
        transparent={true}
        opacity={0.95}
      />
    </mesh>
  );
}

// ============================================
// 3D A.N. Brothers Logo
// Converted to 3D text asset - reacts to lighting
// ============================================

function ANBrothersLogo({ scrollProgress }: { scrollProgress: number }) {
  const logoRef = useRef<THREE.Group>(null!);

  // Materials for logo
  const metalMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0F172A",
    metalness: 0.65,
    roughness: 0.25,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
    emissive: "#0D9488",
    emissiveIntensity: 0.2,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0D9488",
    metalness: 0.8,
    roughness: 0.15,
    clearcoat: 0.6,
    emissive: "#0D9488",
    emissiveIntensity: 0.3,
  }), []);

  useFrame(() => {
    if (!logoRef.current) return;

    // Subtle breathing animation
    const breathing = 1 + Math.sin(scrollProgress * Math.PI * 4 + Date.now() * 0.001) * 0.008;
    logoRef.current.scale.set(breathing, breathing, breathing);

    // Rotation based on scroll
    logoRef.current.rotation.y = scrollProgress * 0.5;
    logoRef.current.rotation.x = Math.sin(scrollProgress * Math.PI) * 0.1;

    // Material intensity
    metalMaterial.emissiveIntensity = 0.2 + scrollProgress * 0.3;
    accentMaterial.emissiveIntensity = 0.3 + scrollProgress * 0.4;
    metalMaterial.needsUpdate = true;
    accentMaterial.needsUpdate = true;
  });

  return (
    <group ref={logoRef} name="an-brothers-logo" position={[0, 0.8, 0.5]}>
      <Text
        fontSize={0.18}
        color="#0F172A"
        anchorX="center"
        anchorY="middle"
      >
        A.N. Brothers
      </Text>
      <Text
        fontSize={0.09}
        color="#0D9488"
        anchorX="center"
        anchorY="top"
        position={[0, -0.15, 0.01]}
      >
        Industrial Painting • Sandblasting • Coating
      </Text>
    </group>
  );
}

// ============================================
// Industrial Assembly Model (3D Steel Specimen)
// ============================================

function IndustrialSpecimen({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Group>(null!);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  // Base industrial steel material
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

  // Create geometry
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
    shape.quadraticCurveTo(-width / 2, -height / 2 + bevel, -width / 2, -height / 2);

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

    // Smooth rotation interpolation
    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.03;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.03;

    // Scroll-driven Y rotation
    const scrollRotY = -0.35 + scrollProgress * 1.5;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.04;

    meshRef.current.rotation.x = currentRotation.current.x;
    meshRef.current.rotation.y = currentRotation.current.y;

    // Transform materials based on scroll (like HeroMotionsites)
    if (scrollProgress >= 0.33 && scrollProgress < 0.66) {
      const intensity = (scrollProgress - 0.33) / 0.33;
      mainMaterial.emissiveIntensity = THREE.MathUtils.lerp(0, 0.35, intensity);
      mainMaterial.metalness = THREE.MathUtils.lerp(0.5, 0.8, intensity);
      mainMaterial.roughness = THREE.MathUtils.lerp(0.45, 0.15, intensity);
      mainMaterial.needsUpdate = true;
    } else if (scrollProgress >= 0.66) {
      mainMaterial.emissiveIntensity = 0.35;
      mainMaterial.metalness = 0.8;
      mainMaterial.roughness = 0.15;
      mainMaterial.needsUpdate = true;
    }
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
    <group ref={meshRef} name="industrial-specimen" onPointerMove={handlePointerMove}>
      <mesh geometry={extrudeGeometry} material={mainMaterial} />
      <mesh position={[0, 0, -depth / 2 - 0.008]} geometry={boxGeometry1} material={accentMaterial} />
      <mesh position={[0, height / 2 - 0.22, 0]} geometry={boxGeometry2} material={highlightMaterial} />
    </group>
  );
}

// ============================================
// Full-Screen 3D Canvas
// ============================================

interface Hero3DCanvasProps {
  scrollProgress: number;
  videoPath: string;
}

function MotionsitesCanvas({ scrollProgress, videoPath }: Hero3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null!);

  return (
    <Canvas
      ref={canvasRef}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      }}
      camera={{
        position: [0, 0.45, 4.5],
        fov: 28
      }}
      shadows
    >
      <Suspense fallback={null}>
        {/* Environment lighting */}
        <Environment preset="studio" background={false} />

        {/* Key light - bright studio from upper right */}
        <directionalLight
          position={[5, 7, 5]}
          intensity={4.5}
          color="#ffffff"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={25}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-bias={-0.0004}
        />

        {/* Fill light - cool white from opposite side */}
        <directionalLight position={[-4, 6, -6]} intensity={1.4} color="#E2E8F0" />

        {/* Rim light - warm accent for edge definition */}
        <directionalLight position={[0, -6, -7]} intensity={0.5} color="#FEF3C7" />

        {/* Ground contact shadows */}
        <ContactShadows
          position={[0, -0.9, 0]}
          opacity={0.35}
          scale={7}
          blur={2.8}
          color="#F8FAFC"
        />

        {/* Video Stage - The 3D transformation surface */}
        <VideoStage scrollProgress={scrollProgress} videoPath={videoPath} />

        {/* 3D Logo - Inside the scene, reacting to lighting */}
        <ANBrothersLogo scrollProgress={scrollProgress} />

        {/* Industrial Steel Specimen */}
        <Center>
          <IndustrialSpecimen scrollProgress={scrollProgress} />
        </Center>
      </Suspense>
    </Canvas>
  );
}

// ============================================
// Progress Rail Component
// ============================================

function ProgressRail({ scrollProgress, isMobile }: { scrollProgress: number; isMobile: boolean }) {
  const steps = [
    { id: "01", label: "Abrasive\nSandblasting", threshold: 0 },
    { id: "02", label: "Protective\nCoating", threshold: 0.335 },
    { id: "03", label: "24/7 Plant\nExecution", threshold: 0.665 },
  ] as const;

  const getActiveStep = (p: number): number =>
    p >= steps[2].threshold ? 2 : p >= steps[1].threshold ? 1 : 0;

  const activeIndex = getActiveStep(scrollProgress);
  const currentStep = steps[activeIndex]!;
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
                  ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  : "bg-slate-50 text-slate-400 hover:bg-slate-100"
            }`}
          >
            <span className="font-mono text-xs md:text-sm font-bold">{step.id}</span>
            <span className="whitespace-nowrap font-medium text-xs md:text-sm hidden sm:inline">
              {step.label}
            </span>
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

// ============================================
// Mobile detection hook
// ============================================

function useIsMobile(breakpoint: number = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
}

// ============================================
// Main Hero Component - Revolutionary Motionsites Architecture
// ============================================

const VIDEO_PATH = "/media/hero-glide-1080p.mp4";

export default function HeroMotionsitesRadical() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isMobile = useIsMobile();

  // Lenis smooth scroll singleton (pattern from existing codebase)
  useEffect(() => {
    // Initialize Lenis for smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      autoRaf: true,
      touchMultiplier: 2,
    });

    // Sync Lenis with ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      lenis.destroy();
    };
  }, []);

  // ScrollTrigger drives the 3D stage
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const ctx: gsap.Context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        immediateRender: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      // Entrance reveal - plays once on mount (above-the-fold content
      // must be fully visible at rest, not scrubbed against scroll)
      gsap.from(".motionsite-reveal", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.12,
        ease: "power2.out",
        delay: 0.15,
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={canvasContainerRef}
      id="hero-motionsites-radical"
      className="relative min-h-screen w-full pt-0 sm:pt-0 opacity-100"
      aria-label="Interactive Industrial Hero - Motionsites Architecture"
    >
      {/* FULL SCREEN 3D CANVAS - Single unified stage */}
      <div className="absolute inset-0 w-full h-full">
        <MotionsitesCanvas scrollProgress={scrollProgress} videoPath={VIDEO_PATH} />
      </div>

      {/* Content overlay - seamlessly integrated with 3D stage */}
      <div className="relative z-10 flex flex-col lg:flex-row h-screen w-full px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="flex-1 lg:w-1/2 flex flex-col justify-center">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Triple ISO badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm mb-6 md:mb-8 motionsite-reveal">
              <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">
                ISO 9001:2015 · 14001:2015 · 45001:2018 Certified
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-display font-bold leading-[0.96] tracking-[-0.03em] text-[var(--color-foreground)] mb-6 md:mb-8 motionsite-reveal" style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}>
              Industrial Painting, Sandblasting & Protective Coating
            </h1>

            {/* Sub-headline */}
            <p className="text-[var(--color-muted-foreground)] max-w-lg mb-8 md:mb-10 leading-relaxed motionsite-reveal" style={{ fontSize: "clamp(1rem, 1.4vw, 1.125rem)" }}>
              Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12 motionsite-reveal">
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