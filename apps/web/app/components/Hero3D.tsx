"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useEffect, useRef, useState, Suspense } from "react";
import Lenis from "lenis";

// Torus Knot Component - Glassmorphic with mouse reactivity
function TorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Glassmorphic material with iridescence
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x1a1a2e,
    roughness: 0.15,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transmission: 0.95,
    thickness: 1.5,
    ior: 1.5,
    iridescence: 0.8,
    iridescenceIOR: 1.3,
    specularIntensity: 1.0,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0.9,
  });

  // Mouse move handler
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = (e.target as HTMLCanvasElement).getBoundingClientRect();
      setMouse({
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((e.clientY - rect.top) / rect.height) * 2 + 1,
      });
    };

    const canvas = document.querySelector("canvas");
    canvas?.addEventListener("mousemove", handleMouseMove);
    canvas?.addEventListener("mouseenter", () => setIsHovering(true));
    canvas?.addEventListener("mouseleave", () => setIsHovering(false));

    return () => {
      canvas?.removeEventListener("mousemove", handleMouseMove);
      canvas?.removeEventListener("mouseenter", () => setIsHovering(true));
      canvas?.removeEventListener("mouseleave", () => setIsHovering(false));
    };
  }, []);

  // Animation loop - mouse-reactive floating and rotation
  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;

    const time = state.clock.getElapsedTime();

    // Idle floating animation
    const floatY = Math.sin(time * 0.7) * 0.15;
    const floatX = Math.cos(time * 0.5) * 0.1;
    const floatZ = Math.sin(time * 0.3) * 0.08;

    // Mouse-reactive rotation (smoothed)
    const targetRotX = mouse.y * 0.3;
    const targetRotY = mouse.x * 0.5;

    groupRef.current.position.lerp(
      new THREE.Vector3(floatX, floatY, floatZ),
      0.05
    );

    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.03;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.03;

    // Continuous slow rotation
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.1;

    // Iridescence intensity based on hover
    material.iridescence = isHovering ? 1.0 : 0.6;
    material.envMapIntensity = isHovering ? 2.0 : 1.3;
    material.clearcoat = isHovering ? 1.0 : 0.9;
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        geometry={new THREE.TorusKnotGeometry(1.2, 0.4, 200, 32, 3, 4)}
        material={material}
        castShadow
        receiveShadow
      />
      {/* Inner glow mesh for extra depth */}
      <mesh
        geometry={new THREE.TorusKnotGeometry(1.15, 0.35, 150, 24, 3, 4)}
        material={new THREE.MeshPhysicalMaterial({
          color: 0x00ffff,
          roughness: 0.0,
          metalness: 0.0,
          transmission: 1.0,
          opacity: 0.05,
          transparent: true,
          side: THREE.BackSide,
          envMapIntensity: 0.5,
        })}
      />
    </group>
  );
}

// Studio Lighting Setup
function StudioLights() {
  return (
    <>
      {/* Environment for reflections */}
      <Environment
        preset="studio"
        background={false}
        environmentIntensity={1.2}
      />
      {/* Key light - main directional */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0001}
      />
      {/* Rim light - back right */}
      <directionalLight
        position={[-6, 4, -6]}
        intensity={1.5}
        color="#ffebcc"
      />
      {/* Fill light - front left */}
      <directionalLight
        position={[-4, 3, 6]}
        intensity={1}
        color="#cceeff"
      />
      {/* Top soft light */}
      <directionalLight
        position={[0, 10, 0]}
        intensity={0.8}
        color="#fff8f0"
      />
      {/* Accent light - subtle color */}
      <pointLight
        position={[3, 2, -4]}
        intensity={50}
        color="#ff6b9d"
        decay={2}
        distance={15}
      />
      <pointLight
        position={[-3, -2, 4]}
        intensity={40}
        color="#00d4ff"
        decay={2}
        distance={15}
      />
    </>
  );
}

// Canvas Loader using Html from drei - must be inside Canvas via <Html center>
function CanvasLoader() {
  return (
    <Html center className="text-white">
      <div
        style={{
          fontFamily: "ui-monospace, monospace",
          fontSize: "12px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        Loading scene...
      </div>
    </Html>
  );
}

// 3D Canvas Component
function HeroCanvas() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0, 6], fov: 35 }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <StudioLights />
        <TorusKnot />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
          autoRotate={false}
        />
      </Suspense>
    </Canvas>
  );
}


// Text Reveal Animation Component
function AnimatedText() {
  return (
    <motion.div
      className="pointer-events-none"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.h1
        className="text-5xl md:text-7xl lg:text-9xl font-medium tracking-tight leading-[0.95] text-white"
        initial={{ opacity: 0, y: 30, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        Sculpting<span className="block"> Light</span>
      </motion.h1>
      <motion.p
        className="mt-6 text-lg md:text-xl text-neutral-400 max-w-xl leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Real-time glassmorphic forms that breathe with your cursor.
        Studio-grade WebGL in the browser.
      </motion.p>
      <motion.div
        className="mt-10 flex items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.button
          className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Enter Studio
        </motion.button>
        <motion.button
          className="px-8 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-sm font-medium text-neutral-300 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Work
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// Stats Counter Component
function StatsCounter() {
  const stats = [
    { value: 60, label: "FPS Target", suffix: "" },
    { value: 2.5, label: "MB Bundle", suffix: "" },
    { value: 0, label: "Dependencies", suffix: "+" },
  ];

  return (
    <motion.div
      className="grid grid-cols-3 gap-8 md:gap-12 pt-16 border-t border-white/10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="text-3xl md:text-4xl lg:text-5xl font-medium text-white tabular-nums"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {stat.value}{stat.suffix}
          </motion.span>
          <p className="mt-2 text-sm text-neutral-500 font-medium tracking-wide uppercase">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Navigation Component
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 pointer-events-auto">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          className="text-xl font-medium text-white tracking-tight"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          LUMEN
        </motion.div>
        <motion.div
          className="hidden md:flex items-center gap-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {["Studio", "Materials", "Pricing"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm text-neutral-400 hover:text-white transition-colors duration-300 font-medium"
            >
              {item}
            </a>
          ))}
        </motion.div>
        <motion.div
          className="hidden md:flex items-center gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#"
            className="text-sm text-neutral-400 hover:text-white transition-colors duration-300 font-medium"
          >
            Sign In
          </a>
          <button className="px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300">
            Get Started
          </button>
        </motion.div>
      </div>
    </nav>
  );
}

// Scroll Progress Indicator
function ScrollIndicator() {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.5 }}
    >
      <motion.div
        className="flex flex-col items-center gap-2 text-neutral-500"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
        <span className="text-xs tracking-widest uppercase">Scroll</span>
      </motion.div>
    </motion.div>
  );
}

// Main Hero Section
export default function Hero3D() {
  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-950 text-white">
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 212, 255, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(255, 107, 157, 0.06) 0%, transparent 50%),
            radial-gradient(ellipse 50% 30% at 10% 30%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
            #050507
          `,
        }}
      />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <Navigation />
      <ScrollIndicator />

      {/* Main Hero Content */}
      <main className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl w-full mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen">
            {/* Left: Text Content */}
            <div className="z-10 relative">
              <AnimatedText />
              <StatsCounter />
            </div>

            {/* Right: 3D Canvas */}
            <div className="relative z-10 lg:order-first">
              <div
                className="relative aspect-square max-w-[600px] mx-auto"
                style={{ perspective: "1000px" }}
              >
                <HeroCanvas />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Content sections below hero for scroll demonstration */}
      <section className="relative z-20 px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="space-y-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-6">
                Built for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">modern web</span>
              </h2>
              <p className="text-lg text-neutral-400 leading-relaxed">
                This interactive 3D hero demonstrates glassmorphic materials with real-time iridescence,
                studio-grade lighting, and buttery-smooth Lenis scroll. Every frame renders at 60fps
                with zero dependencies on heavy runtime libraries.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Glassmorphic Material",
                  desc: "Physical-based rendering with transmission, iridescence, and clearcoat layers",
                },
                {
                  title: "Mouse Reactive",
                  desc: "Real-time cursor tracking drives rotation, position, and material intensity",
                },
                {
                  title: "Studio Lighting",
                  desc: "Multi-light setup with Environment maps, key, rim, fill, and accent lights",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="relative z-20 px-6 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-sm">© 2024 LUMEN Studio. Crafted with Three.js & React Three Fiber.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Twitter</a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">GitHub</a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
}