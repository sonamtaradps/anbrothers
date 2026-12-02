"use client";

import React, { useRef, useEffect, useState, useMemo, useCallback, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Text } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { EffectComposer, ToneMapping, Bloom } from "@react-three/postprocessing";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// RESPONSIVE BREAKPOINT HOOK - SSR-safe
// ============================================
function useIsMobile(breakpoint: number = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
}

// ============================================
// SCENE CONTENT - All R3F hooks must be INSIDE Canvas
// ============================================
interface SceneContentProps {
  scrollProgress: number;
  videoPath: string;
  mouse: { x: number; y: number };
  isMobile: boolean;
}

function SceneContent({ scrollProgress, videoPath, mouse, isMobile }: SceneContentProps) {
  const { camera, size } = useThree() as { camera: THREE.PerspectiveCamera; size: { width: number; height: number } };
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null!);
  const videoRef = useRef<HTMLVideoElement>(null!);
  const textureRef = useRef<THREE.VideoTexture>(null!);
  const videoDurationRef = useRef<number>(0);
  const logoRef = useRef<THREE.Group>(null!);
  const [currentRotation, setCurrentRotation] = useState({ x: 0, y: 0 });
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 });

  // Create video element and VideoTexture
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

    // Wait for metadata to get duration
    video.onloadedmetadata = () => {
      videoDurationRef.current = video.duration || 0;
    };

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
      material.emissiveIntensity = 0.75;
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
      if (texture) {
        texture.dispose();
      }
    };
  }, [videoPath]);

  // Main R3F loop - consolidated video choreography, camera motion, logo animation, mouse parallax
  useFrame(() => {
    // Video texture updates
    const video = videoRef.current;
    const texture = textureRef.current;

    // CRITICAL: Map scroll progress directly to video.currentTime
    if (video && videoDurationRef.current > 0) {
      video.currentTime = scrollProgress * videoDurationRef.current;
    }

    // Video plane "breathes" with scroll
    if (meshRef.current) {
      const breathe = 1 + Math.sin(scrollProgress * Math.PI * 2) * 0.01;
      meshRef.current.scale.set(breathe, breathe, breathe);
    }

    // Texture drift for cinematic parallax
    if (texture) {
      texture.offset.y = -scrollProgress * 0.02;
    }

    // Surface material intensity based on scroll
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.6 + scrollProgress * 0.4;
      materialRef.current.clearcoat = 0.2 + scrollProgress * 0.5;
      materialRef.current.clearcoatRoughness = Math.max(0.08, 0.4 - scrollProgress * 0.3);
      materialRef.current.needsUpdate = true;
    }

    // Camera scroll choreography with smooth damping
    const damp = 0.05;
    const sp = scrollProgress;

    // Mouse parallax strength reduced on mobile
    const mouseX = isMobile ? 0 : mouse.x * 0.15;
    const mouseY = isMobile ? 0 : mouse.y * 0.2;

    if (sp < 0.4) {
      camera.position.lerp(new THREE.Vector3(
        0 + mouseX,
        0.45,
        4.5 + mouseY
      ), damp);
      camera.fov = THREE.MathUtils.lerp(camera.fov, isMobile ? 36 : 32, damp);
    } else if (sp < 0.7) {
      camera.position.lerp(new THREE.Vector3(
        1 + (isMobile ? 0 : mouse.x * 0.1),
        0.6 + sp * 0.1,
        3.5 - sp * 0.5
      ), damp);
      camera.fov = THREE.MathUtils.lerp(camera.fov, isMobile ? 32 : 26, damp);
    } else {
      camera.position.lerp(new THREE.Vector3(
        -0.5 + (isMobile ? 0 : mouse.x * 0.08),
        0.8 + sp * 0.3,
        3.8 + sp * 0.3
      ), damp);
      camera.fov = THREE.MathUtils.lerp(camera.fov, isMobile ? 36 : 30, damp);
    }
    camera.updateProjectionMatrix();

    // Smooth interpolation for fluid motion
    setCurrentRotation(prev => ({
      x: prev.x + (targetRotation.x - prev.x) * 0.05,
      y: prev.y + (targetRotation.y - prev.y) * 0.05
    }));

    // Logo 3D Text animation and mouse parallax
    if (logoRef.current) {
      const current = currentRotation;

      // Mouse parallax - responsive rotation based on cursor (desktop only)
      const parallaxX = isMobile ? 0 : mouse.x * 0.15;
      const parallaxY = isMobile ? 0 : mouse.y * 0.1;
      logoRef.current.rotation.x = current.x + parallaxY;
      logoRef.current.rotation.y = current.y + parallaxX;

      // Scroll-driven logo movement - upward drift with scroll
      const yOffset = scrollProgress * 0.3;
      logoRef.current.position.y = 0.6 + yOffset;
      logoRef.current.position.z = 0.5 + scrollProgress * 0.5;
    }

    // Material intensity driven by scroll progress
    metalMaterial.emissiveIntensity = 0.2 + scrollProgress * 0.3;
    accentMaterial.emissiveIntensity = 0.3 + scrollProgress * 0.4;
    metalMaterial.needsUpdate = true;
    accentMaterial.needsUpdate = true;

    // Logo breathing effect
    if (logoRef.current) {
      const breathing = 1 + Math.sin(scrollProgress * Math.PI * 2) * 0.01;
      logoRef.current.scale.set(breathing, breathing, breathing);
    }
  });

  // Update target rotation based on scroll progress (outside useFrame)
  useEffect(() => {
    const scrollRot = scrollProgress * 0.25;
    setTargetRotation({
      x: scrollRot * 0.05,
      y: scrollRot * 0.1
    });
  }, [scrollProgress]);

  // Logo 3D Text materials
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

  // Adjust video plane size based on viewport for mobile
  const videoPlaneWidth = isMobile ? 6 : 4;
  const videoPlaneHeight = isMobile ? 3.375 : 2.25;

  return (
    <>
      {/* Background plane - dark slate for contrast */}
      <mesh position={[0, -0.5, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color="#0F172A" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Video Stage - full viewport with VideoTexture */}
      <mesh ref={meshRef} name="video-stage" position={[0, 0, 0]} rotation={[0.02, 0, 0]}>
        <planeGeometry args={[videoPlaneWidth, videoPlaneHeight]} />
        <meshPhysicalMaterial
          ref={materialRef}
          color="#0B1220"
          metalness={0.05}
          roughness={0.45}
          emissive="#FFFFFF"
          emissiveIntensity={0.75}
          clearcoat={0.2}
          clearcoatRoughness={0.4}
          transparent={true}
          opacity={0.98}
        />
      </mesh>

      {/* 3D Logo with mouse parallax */}
      <group ref={logoRef} name="an-brothers-logo">
        <Text
          fontSize={isMobile ? 0.14 : 0.18}
          color="#0F172A"
          anchorX="center"
          anchorY="middle"
          material={metalMaterial}
        >
          A.N. Brothers
        </Text>
        <Text
          fontSize={isMobile ? 0.06 : 0.08}
          color="#0D9488"
          anchorX="center"
          anchorY="top"
          position={[0, -0.18, 0.01]}
          material={accentMaterial}
        >
          Industrial Painting • Sandblasting • Coating
        </Text>
      </group>

      {/* Lighting - cinematic studio setup */}
      <ambientLight intensity={0.35} color="#ffffff" />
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
      <directionalLight position={[-4, 6, -6]} intensity={1.4} color="#E2E8F0" />
      <directionalLight position={[0, -6, -7]} intensity={0.5} color="#FEF3C7" />

      {/* Ground contact shadows */}
      <ContactShadows
        position={[0, -0.9, 0]}
        opacity={0.35}
        scale={7}
        blur={2.8}
        color="#F8FAFC"
      />

      {/* Postprocessing for cinematic depth */}
      <EffectComposer multisampling={isMobile ? 2 : 4}>
        <ToneMapping mode={1} />
        <Bloom
          intensity={isMobile ? 0.15 : 0.3}
          mipmapBlur={true}
          luminanceThreshold={0.4}
          luminanceSmoothing={0.02}
          radius={0.5}
          opacity={isMobile ? 0.15 : 0.25}
        />
      </EffectComposer>
    </>
  );
}

// ============================================
// HERO CANVAS - 3D Canvas wrapper
// ============================================
interface HeroCanvasProps {
  scrollProgress: number;
  videoPath: string;
  isMobile: boolean;
  mouse: { x: number; y: number };
}

function HeroCanvas({ scrollProgress, videoPath, isMobile, mouse }: HeroCanvasProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.4] : [1, 2]}
      gl={{
        antialias: !isMobile,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      }}
      camera={{
        position: [0, 0.45, 4.5] as [number, number, number],
        fov: isMobile ? 36 : 28,
      }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <SceneContent
          scrollProgress={scrollProgress}
          videoPath={videoPath}
          mouse={mouse}
          isMobile={isMobile}
        />
      </Suspense>
    </Canvas>
  );
}

// ============================================
// INTERACTIVE OVERLAY - HTML text that fades by scroll
// ============================================
interface FadingTextGroupProps {
  scrollProgress: number;
  isMobile: boolean;
}

function FadingTextGroup({ scrollProgress, isMobile }: FadingTextGroupProps) {
  // Fade thresholds - text appears/disappears at specific scroll points
  const headlineOpacity = Math.min(1, Math.max(0,
    scrollProgress < 0.08 ? scrollProgress / 0.08 :
    scrollProgress > 0.88 ? (1 - scrollProgress) / 0.12 :
    1
  ));

  const subheadlineOpacity = Math.min(1, Math.max(0,
    scrollProgress < 0.15 ? scrollProgress / 0.15 :
    scrollProgress > 0.92 ? (1 - scrollProgress) / 0.08 :
    1
  ));

  const badgeOpacity = Math.min(1, Math.max(0,
    scrollProgress < 0.18 ? scrollProgress / 0.18 :
    1
  ));

  const buttonOpacity = Math.min(1, Math.max(0,
    scrollProgress < 0.25 ? scrollProgress / 0.25 :
    scrollProgress > 0.88 ? (1 - scrollProgress) / 0.12 :
    1
  ));

  // Vertical parallax for depth layers
  const titleY = -scrollProgress * 0.2;
  const badgeY = scrollProgress * 0.1;

  // Floating parallax on desktop - subtle depth effect for text layers
  const floatingX = isMobile ? 0 : (Math.sin(Date.now() * 0.0003) * 0.008 + Math.cos(Date.now() * 0.0005) * 0.005);
  const floatingY = isMobile ? 0 : (Math.cos(Date.now() * 0.0004) * 0.006 + Math.sin(Date.now() * 0.0006) * 0.004);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Enhanced radial gradient scrim for text legibility - covers more area and adapts to video brightness */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 120% 80% at 50% 20%, transparent 0%, rgba(15, 23, 42, 0.25) 40%, rgba(15, 23, 42, 0.55) 70%, rgba(15, 23, 42, 0.85) 100%),
            radial-gradient(ellipse 100% 60% at 50% 90%, rgba(15, 23, 42, 0.1) 0%, transparent 60%),
            linear-gradient(180deg, rgba(15, 23, 42, 0.6) 0%, transparent 40%, transparent 60%, rgba(15, 23, 42, 0.4) 100%)
          `,
          backdropFilter: 'blur(1px)',
          opacity: isMobile ? 0.9 : 0.85,
        }}
      />

      {/* Content container - positioned for edge-to-edge feel */}
      <div className="relative h-full w-full flex flex-col lg:flex-row justify-center items-start pt-16 lg:pt-24 px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="flex-1 lg:w-1/2 flex flex-col justify-center max-w-xl mx-auto lg:mx-0">
          {/* Triple ISO badge - with floating parallax on desktop */}
          <div
            className="inline-flex items-center gap-3 px-4 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-6 md:mb-8 transition-opacity duration-300"
            style={{
              opacity: badgeOpacity,
              transform: `translateY(${badgeY * 20}px) translateX(${floatingX * 100}px) translateY(${floatingY * 50}px)`
            }}
          >
            {/* Logo badge */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-teal)] flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            {/* Company name and ISO badges */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="font-display font-bold text-[var(--color-primary)] text-sm md:text-base tracking-wide">A.N. Brothers</span>
              <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">ISO 9001:2015 · 14001:2015 · 45001:2018 Certified</span>
            </div>
          </div>

          {/* Main headline - crisp high-contrast typography with floating parallax */}
          <h1
            className="font-display font-bold leading-[0.96] tracking-[-0.03em] text-[var(--color-foreground)] mb-6 md:mb-8 transition-opacity duration-300"
            style={{
              fontSize: isMobile ? "clamp(1.75rem, 6vw, 2.5rem)" : "clamp(2rem, 5vw, 4rem)",
              opacity: headlineOpacity,
              transform: `translateY(${titleY * 30}px) translateX(${floatingX * 150}px) translateY(${floatingY * 80}px)`
            }}
          >
            Industrial Painting, Sandblasting &amp; Protective Coating
          </h1>

          {/* Sub-headline - improved contrast with scrim backing */}
          <p
            className="text-[var(--color-muted-foreground)] max-w-lg mb-8 md:mb-10 leading-relaxed transition-opacity duration-300"
            style={{
              fontSize: isMobile ? "clamp(0.9rem, 2.5vw, 1rem)" : "clamp(1rem, 1.4vw, 1.125rem)",
              opacity: subheadlineOpacity,
              transform: `translateX(${floatingX * 80}px) translateY(${floatingY * 40}px)`
            }}
          >
            Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia &amp; Surat.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12 transition-opacity duration-300"
            style={{ opacity: buttonOpacity }}
          >
            <a
              href="#services"
              className="group w-full sm:w-auto px-5 md:px-7 py-3 text-sm md:text-base font-semibold text-white shadow-xl transition-all duration-300 hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] whitespace-nowrap"
            >
              Explore Services
            </a>
            <a
              href="/AN-Brothers-Company-Profile.pdf"
              download
              className="group w-full sm:w-auto px-5 md:px-7 py-3 text-sm md:text-base font-semibold text-[var(--color-foreground)] shadow-xl transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 whitespace-nowrap"
            >
              Download Profile
            </a>
          </div>

          {/* Scroll cue - fades out after initial reveal */}
          <div
            className="mt-8 md:mt-12 flex justify-center transition-opacity duration-500"
            style={{ opacity: scrollProgress > 0.15 ? 0 : 0.6 }}
          >
            <span className="text-xs font-medium text-[var(--color-muted-foreground)] tracking-[0.1em] uppercase border-b border-[var(--color-border)] pb-1">
              SCROLL TO EXPLORE SURFACE TRANSFORMATION
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================
const VIDEO_PATH = "/media/new-hero-drone-glide-1080p.mp4";

export default function VideoChoreographyHero() {
  const containerRef = useRef<HTMLDivElement>(null!);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  // Mobile breakpoint detection
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Track mouse position for parallax (only on desktop)
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  // Touch handler for mobile scrubbing - more responsive touch sensitivity
  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isMobile) return;
    const touch = e.touches[0];
    if (!touch) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
    setMouse({ x: 0, y });
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) return;
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => window.removeEventListener("touchmove", handleTouchMove);
  }, [isMobile, handleTouchMove]);

  // Initialize Lenis for smooth scroll - optimized for mobile
  useEffect(() => {
    let lenis: Lenis | null = null;

    import("lenis").then((LenisModule) => {
      const Lenis = LenisModule.default;
      lenis = new Lenis({
        duration: isMobile ? 0.8 : 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        autoRaf: true,
        touchMultiplier: isMobile ? 1.5 : 2,
        wheelMultiplier: isMobile ? 0.8 : 1,
      });

      lenis.on("scroll", ScrollTrigger.update);
    });

    return () => {
      if (lenis) lenis.destroy();
    };
  }, [isMobile]);

  // ScrollTrigger drives the video timeline - seamless transition to next section
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx: gsap.Context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: isMobile ? 0.8 : 1,
        immediateRender: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
        // Seamless transition: pin the hero until the next section comes into view
        pin: isMobile ? false : true,
        pinSpacing: true,
      });

      // Entrance animations - play once on mount
      gsap.from(".vc-hero-reveal", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.15,
      });
    }, container);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={containerRef}
      id="hero-video-choreography"
      className="relative w-full overflow-hidden"
      style={{ height: isMobile ? "100vh" : "100vh" }}
      aria-label="Interactive Cinematic Drone Glide Hero"
    >
      {/* Full-screen 3D Canvas with VideoTexture stage */}
      <HeroCanvas
        scrollProgress={scrollProgress}
        videoPath={VIDEO_PATH}
        isMobile={isMobile}
        mouse={mouse}
      />

      {/* Interactive HTML overlay - fades based on scroll */}
      <FadingTextGroup scrollProgress={scrollProgress} isMobile={isMobile} />
    </section>
  );
}