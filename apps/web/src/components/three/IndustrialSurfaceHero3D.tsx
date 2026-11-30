"use client";

import { useRef, useEffect, Suspense, useState, useCallback, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, PerformanceMonitor, Html } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Material presets for the 3 surface transformation zones
const SURFACE_PRESETS = {
  rusted: {
    color: "#8B3A1E",
    roughness: 0.88,
    metalness: 0.18,
    emissive: "#4B2415",
    emissiveIntensity: 0.25,
    name: "Rusted Steel",
  },
  blast: {
    color: "#CBD5E1",
    roughness: 0.32,
    metalness: 0.82,
    emissive: "#94A3B8",
    emissiveIntensity: 0.15,
    name: "SA 2.5 Blast",
  },
  coated: {
    color: "#0D9488",
    roughness: 0.16,
    metalness: 0.9,
    emissive: "#0D9488",
    emissiveIntensity: 0.35,
    name: "Teal Coated",
  },
} as const;

// Default rusted material that will be animated
const defaultMaterial = new THREE.MeshPhysicalMaterial({
  color: SURFACE_PRESETS.rusted.color,
  roughness: SURFACE_PRESETS.rusted.roughness,
  metalness: SURFACE_PRESETS.rusted.metalness,
  emissive: SURFACE_PRESETS.rusted.emissive,
  emissiveIntensity: SURFACE_PRESETS.rusted.emissiveIntensity,
});

// Hero-scaled Industrial I-Beam with Bolted Pipe Manifold Assembly
function IndustrialStructure() {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);
  const frameIdRef = useRef<number>(0);

  // Store material references for direct manipulation
  const materialsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);

  // Update progress from global window value (set by ScrollTrigger)
  useFrame(() => {
    if (!groupRef.current) return;

    const progress = (window as any).__heroProgress ?? progressRef.current;
    progressRef.current = progress;

    if (materialsRef.current.length === 0) return;

    // Three-zone boundaries
    const zone1End = 0.335;
    const zone2End = 0.665;

    let fromPreset: keyof typeof SURFACE_PRESETS = "rusted";
    let toPreset: keyof typeof SURFACE_PRESETS = "coated";
    let localT = 0;

    if (progress < zone1End) {
      fromPreset = "rusted";
      toPreset = "blast";
      localT = progress / zone1End;
    } else if (progress < zone2End) {
      fromPreset = "blast";
      toPreset = "coated";
      localT = (progress - zone1End) / (zone2End - zone1End);
    } else {
      fromPreset = "coated";
      toPreset = "coated";
      localT = 1;
    }

    const fromData = SURFACE_PRESETS[fromPreset];
    const toData = SURFACE_PRESETS[toPreset];

    // Interpolate material properties
    const color = new THREE.Color().lerpColors(
      new THREE.Color(fromData.color),
      new THREE.Color(toData.color),
      localT
    );
    const roughness = fromData.roughness + (toData.roughness - fromData.roughness) * localT;
    const metalness = fromData.metalness + (toData.metalness - fromData.metalness) * localT;
    const emissive = new THREE.Color().lerpColors(
      new THREE.Color(fromData.emissive),
      new THREE.Color(toData.emissive),
      localT
    );
    const emissiveIntensity = fromData.emissiveIntensity + (toData.emissiveIntensity - fromData.emissiveIntensity) * localT;

    // Apply to all stored materials
    materialsRef.current.forEach((material) => {
      material.color.copy(color);
      material.roughness = roughness;
      material.metalness = metalness;
      material.emissive.copy(emissive);
      material.emissiveIntensity = emissiveIntensity;
      material.needsUpdate = true;
    });
  });

  // Collect materials when component mounts
  useEffect(() => {
    if (!groupRef.current) return;

    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhysicalMaterial) {
        if (!materialsRef.current.includes(child.material)) {
          materialsRef.current.push(child.material);
        }
      }
    });
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, 0]} name="industrial-structure">
      {/* I-Beam Web Plate (central vertical plate) - Hero scale */}
      <mesh geometry={new THREE.BoxGeometry(0.12, 2.8, 0.12)} position={[0, 0, 0]} material={defaultMaterial.clone()} name="iBeamWeb" />

      {/* Top Flange of I-Beam */}
      <mesh geometry={new THREE.BoxGeometry(0.38, 0.12, 0.12)} position={[0, 1.46, 0]} material={defaultMaterial.clone()} name="topFlange" />

      {/* Bottom Flange of I-Beam */}
      <mesh geometry={new THREE.BoxGeometry(0.38, 0.12, 0.12)} position={[0, -1.46, 0]} material={defaultMaterial.clone()} name="bottomFlange" />

      {/* Vertical Stiffener Plates (web reinforcement) - 3 plates */}
      {[-0.85, 0, 0.85].map((y, i) => (
        <mesh key={i} geometry={new THREE.BoxGeometry(0.1, 0.45, 0.08)} position={[0, y, 0.1]} material={defaultMaterial.clone()} name={`stiffener-${i}`} />
      ))}

      {/* Pipe Manifold Assembly (top of beam) - Large industrial pipe flange */}
      <mesh geometry={new THREE.CylinderGeometry(0.28, 0.28, 0.1, 32)} position={[0, 1.78, 0]} material={defaultMaterial.clone()} name="pipeFlange" />

      {/* Pipe Extension rising from flange */}
      <mesh geometry={new THREE.CylinderGeometry(0.22, 0.22, 0.9, 32)} position={[0, 2.38, 0]} material={defaultMaterial.clone()} name="pipeExtension" />

      {/* Top Cap on Pipe */}
      <mesh geometry={new THREE.CylinderGeometry(0.24, 0.24, 0.05, 32)} position={[0, 2.85, 0]} material={defaultMaterial.clone()} name="pipeCap" />

      {/* Bolt Circle - 16 Heavy Hex Bolts around pipe flange - using bolt material */}
      <group name="bolts">
        {Array.from({ length: 16 }, (_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const radius = 0.34;
          const boltMaterial = new THREE.MeshPhysicalMaterial({ metalness: 0.85, roughness: 0.25 });
          return (
            <mesh
              key={i}
              geometry={new THREE.BoxGeometry(0.032, 0.055, 0.032)}
              material={boltMaterial}
              position={[Math.cos(angle) * radius, 1.81, Math.sin(angle) * radius]}
              name={`bolt-${i}`}
            />
          );
        })}
      </group>

      {/* Bottom Base Plate - Heavy mounting plate */}
      <mesh geometry={new THREE.CylinderGeometry(0.45, 0.45, 0.08, 32)} position={[0, -1.62, 0]} material={defaultMaterial.clone()} name="basePlate" />

      {/* Anchor Bolts - 4 large anchor bolts in base plate */}
      <group name="anchorBolts">
        {[-0.25, 0.25].map((x) =>
          [-0.25, 0.25].map((z) => {
            const boltMaterial = new THREE.MeshPhysicalMaterial({ metalness: 0.85, roughness: 0.25 });
            return (
              <mesh
                key={`${x}-${z}`}
                geometry={new THREE.CylinderGeometry(0.035, 0.035, 0.25, 16)}
                material={boltMaterial}
                position={[x, -1.52, z]}
              />
            );
          })
        )}
      </group>

      {/* Side Gusset Plates - Triangular reinforcement plates */}
      {[-1, 1].map((side) => {
        const gussetMaterial = new THREE.MeshPhysicalMaterial({ ...defaultMaterial });
        return (
          <mesh
            key={side}
            geometry={new THREE.BoxGeometry(0.08, 0.6, 0.4)}
            position={[side * 0.23, 0, 0.25]}
            rotation={[0, 0, side * -0.35]}
            material={gussetMaterial}
            name={`gusset-${side}`}
          />
        );
      })}
    </group>
  );
}

export default function IndustrialSurfaceHero3D() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx: gsap.Context = gsap.context(() => {
      // ScrollTrigger scrub animation - drives progress 0 to 1 over scroll
      ScrollTrigger.create({
        trigger: canvasRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1, // Smooth scrub, no pin
        onUpdate: (self) => {
          // Progress goes from 0 to 1 as user scrolls through the section
          const progress = self.progress;
          (window as any).__heroProgress = progress;
        },
      });
    }, canvasRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={canvasRef} className="relative w-full h-[520px] md:h-[600px] lg:h-[700px] overflow-hidden" data-hero-section>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [3.2, 0.2, 3.8], fov: 42 }}
        shadows
      >
        <Suspense fallback={
          <Html center className="text-slate-600 text-xs tracking-widest uppercase">
            Loading Industrial Surface...
          </Html>
        }>
          {/* Studio lighting environment */}
          <Environment preset="studio" background={false} resolution={256} />

          {/* Key directional light with shadows */}
          <directionalLight
            position={[4, 8, 4]}
            intensity={2.2}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.5}
            shadow-camera-far={20}
            shadow-camera-left={-6}
            shadow-camera-right={6}
            shadow-camera-top={6}
            shadow-camera-bottom={-6}
            shadow-bias={-0.0005}
          />

          {/* Fill light from opposite side */}
          <directionalLight position={[-3, 3, -4]} intensity={0.6} />

          {/* Rim light for edge definition */}
          <directionalLight position={[0, -5, -5]} intensity={0.35} />

          {/* Ground contact shadows */}
          <ContactShadows position={[0, -1.7, 0]} opacity={0.35} scale={8} blur={2.5} color="#0F172A" />

          {/* The industrial structure with proper material handling */}
          <IndustrialStructure />

          <PerformanceMonitor />
        </Suspense>
      </Canvas>

      {/* DOM Micro-captions - OUTSIDE Canvas, positioned absolutely */}
      <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10">
        <div className="flex flex-col items-start gap-1 max-w-xs">
          <div className="text-[10px] font-semibold tracking-widest uppercase text-slate-500">
            Surface Transformation
          </div>
          <div className="text-xs font-medium text-slate-600/80">
            Scroll to reveal: Rusted Steel → SA 2.5 Blast → Teal Coated
          </div>
        </div>
      </div>

      {/* Zone indicators - DOM, outside canvas */}
      <div className="pointer-events-none absolute top-6 right-6 z-10">
        <div className="flex flex-col gap-2 items-end" id="zone-indicators">
          <div className="flex items-center gap-2 text-right">
            <div className="w-2 h-2 rounded-full bg-[#8B3A1E]" />
            <span className="text-[10px] font-mono text-slate-500">Zone 1: Rusted</span>
          </div>
          <div className="flex items-center gap-2 text-right">
            <div className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            <span className="text-[10px] font-mono text-slate-500">Zone 2: SA 2.5 Blast</span>
          </div>
          <div className="flex items-center gap-2 text-right">
            <div className="w-2 h-2 rounded-full bg-[#0D9488]" />
            <span className="text-[10px] font-mono text-slate-500">Zone 3: Teal Coated</span>
          </div>
        </div>
      </div>
    </div>
  );
}