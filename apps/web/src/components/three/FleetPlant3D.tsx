"use client";

import React, { useRef, useEffect, Suspense, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, PresentationControls, Center, Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Canvas Loader
function FleetCanvasLoader() {
  return (
    <Html center className="flex flex-col items-center gap-3 p-4">
      <div className="w-6 h-6 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-medium tracking-widest uppercase text-slate-600">
        Loading Fleet Assets...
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

class FleetErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("WebGL/Fleet Model Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Fleet Plant Model loaded from GLB
function FleetPlantModel({ scrollProgress }: { scrollProgress: number }) {
  const gltf = useGLTF("/models/plant-isometric.glb") as unknown as { scene: THREE.Group };

  // Fallback to procedural equipment if scene is not available
  if (!gltf?.scene) {
    console.warn("Failed to load plant-isometric.glb, using fallback");
    return <FleetEquipmentFallback scrollProgress={scrollProgress} />;
  }

  const scene = gltf.scene;
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!groupRef.current) return;

    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;

    // Subtle scroll-driven parallax
    const scrollRotX = scrollProgress * 0.3;
    currentRotation.current.x += (scrollRotX - currentRotation.current.x) * 0.05;
    currentRotation.current.y += 0;

    groupRef.current.rotation.x = currentRotation.current.x;
    groupRef.current.rotation.y = currentRotation.current.y;
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current.y = x * 0.1;
    targetRotation.current.x = y * 0.05;
  };

  const clonedScene = scene.clone();

  return (
    <Center>
      <group ref={groupRef} name="fleet-plant" onPointerMove={handlePointerMove}>
        <primitive object={clonedScene} />
      </group>
    </Center>
  );
}

// Procedural fleet equipment fallback when GLB fails
function FleetEquipmentFallback({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Group>(null);
  const currentRotation = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!meshRef.current) return;

    currentRotation.current.x += (0 - currentRotation.current.x) * 0.08;
    currentRotation.current.y += (0 - currentRotation.current.y) * 0.08;

    currentRotation.current.x += scrollProgress * 0.1;
    meshRef.current.rotation.x = currentRotation.current.x;
    meshRef.current.rotation.y = currentRotation.current.y;
  });

  return (
    <Center>
      <group ref={meshRef} name="fleet-equipment">
        {/* Diesel Portable Compressor */}
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={`compressor-${i}`} position={[-3 + i * 2, 0, -2]}>
            <cylinderGeometry args={[0.3, 0.3, 1.2, 8]} />
            <meshPhysicalMaterial color="#0F172A" metalness={0.7} roughness={0.2} />
          </mesh>
        ))}

        {/* Airless Painting Machine - Main unit */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.5, 0.6, 0.4]} />
          <meshPhysicalMaterial color="#0D9488" metalness={0.75} roughness={0.15} />
        </mesh>

        {/* Air Storage Tank */}
        <mesh position={[3, 0, 1]}>
          <cylinderGeometry args={[0.25, 0.25, 1.5, 16]} />
          <meshPhysicalMaterial color="#7C3AED" metalness={0.8} roughness={0.1} />
        </mesh>
      </group>
    </Center>
  );
}

// 3D Canvas Component
function FleetPlant3DCanvas({ scrollProgress }: { scrollProgress: number }) {
  return (
    <FleetErrorBoundary fallback={<FleetCanvasLoader />}>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.3, 2.2], fov: 35 }}
        shadows
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        }}
      >
        <Suspense fallback={<FleetCanvasLoader />}>
          <ambientLight intensity={0.4} color="#ffffff" />

          <directionalLight
            position={[4, 6, 4]}
            intensity={2.0}
            color="#ffffff"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={0.5}
            shadow-camera-far={20}
            shadow-camera-left={-8}
            shadow-camera-right={8}
            shadow-camera-top={8}
            shadow-camera-bottom={-8}
          />

          <directionalLight position={[-3, 3, -4]} intensity={0.8} color="#E2E8F0" />

          <ContactShadows
            position={[0, -0.85, 0]}
            opacity={0.3}
            scale={6}
            blur={2}
            color="#F8FAFC"
          />

          <FleetPlantModel scrollProgress={scrollProgress} />

          <PresentationControls
            global={false}
            cursor
            snap
            speed={1}
            zoom={1}
            polar={[-0.3, 0.25]}
            azimuth={[-Math.PI / 2, Math.PI / 2]}
          />
        </Suspense>
      </Canvas>
    </FleetErrorBoundary>
  );
}

interface FleetPlant3DProps {
  scrollProgress?: number;
  className?: string;
}

export default function FleetPlant3D({ scrollProgress = 0, className }: FleetPlant3DProps) {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx: gsap.Context = gsap.context(() => {
      if (!canvasContainerRef.current || scrollProgress === undefined) return;

      ScrollTrigger.create({
        trigger: canvasContainerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          setProgress(scrollProgress === 0 ? self.progress : scrollProgress);
        },
      });
    }, canvasContainerRef);

    return () => ctx.revert();
  }, [scrollProgress]);

  return (
    <div ref={canvasContainerRef} className={className} aria-label="Fleet Equipment 3D Showcase">
      <FleetPlant3DCanvas scrollProgress={progress} />
    </div>
  );
}