"use client";

import { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, PerformanceMonitor, Html } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

// Material presets for the 3 surface transformation zones
const SURFACE_PRESETS = {
  oxidized: {
    color: "#8B3A1E",
    roughness: 0.95,
    metalness: 0.15,
    emissive: "#4B2415",
    emissiveIntensity: 0.3,
    clearcoat: 0,
    clearcoatRoughness: 0,
    name: "Oxidized Steel",
  },
  blast: {
    color: "#CBD5E1",
    roughness: 0.45,
    metalness: 0.75,
    emissive: "#94A3B8",
    emissiveIntensity: 0.2,
    clearcoat: 0,
    clearcoatRoughness: 0,
    name: "Abrasive Blasted",
  },
  coated: {
    color: "#0D9488",
    roughness: 0.12,
    metalness: 0.95,
    emissive: "#0D9488",
    emissiveIntensity: 0.45,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    name: "Protective Topcoat",
  },
} as const;

// Default oxidized material that will be animated
const defaultMaterial = new THREE.MeshPhysicalMaterial({
  color: SURFACE_PRESETS.oxidized.color,
  roughness: SURFACE_PRESETS.oxidized.roughness,
  metalness: SURFACE_PRESETS.oxidized.metalness,
  emissive: SURFACE_PRESETS.oxidized.emissive,
  emissiveIntensity: SURFACE_PRESETS.oxidized.emissiveIntensity,
  clearcoat: SURFACE_PRESETS.oxidized.clearcoat,
  clearcoatRoughness: SURFACE_PRESETS.oxidized.clearcoatRoughness,
});

// Procedural noise texture for realistic surface variation
const createNoiseTexture = () => {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < data.length; i += 4) {
    const value = Math.random() * 255;
    data[i] = value;     // R
    data[i + 1] = value; // G
    data[i + 2] = value; // B
    data[i + 3] = 255;  // A
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.needsUpdate = true;
  return texture;
};

// Bolt material (stays metallic)
const boltMaterial = new THREE.MeshPhysicalMaterial({
  color: "#374151",
  roughness: 0.25,
  metalness: 0.85,
  emissive: "#1F2937",
  emissiveIntensity: 0.1,
});

// Horizontal/Isometric Industrial Steel Girder & Bolted Pressure-Vessel Flange Assembly
function IndustrialStructure() {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);
  const materialsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);

  // Set initial progress to 0.45 for dramatic start position
  useLayoutEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).__heroProgress = 0.45;
    }
  }, []);

  // Update progress from global window value (set by ScrollTrigger)
  useFrame(() => {
    if (!groupRef.current) return;

    const progress = (window as any).__heroProgress ?? progressRef.current;
    progressRef.current = progress;

    if (materialsRef.current.length === 0) return;

    // Three-zone boundaries
    const zone1End = 0.335;
    const zone2End = 0.665;

    let fromPreset: keyof typeof SURFACE_PRESETS = "oxidized";
    let toPreset: keyof typeof SURFACE_PRESETS = "coated";
    let localT = 0;

    if (progress < zone1End) {
      fromPreset = "oxidized";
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
    const clearcoat = (fromData.clearcoat ?? 0) + ((toData.clearcoat ?? 0) - (fromData.clearcoat ?? 0)) * localT;
    const clearcoatRoughness = (fromData.clearcoatRoughness ?? 0) + ((toData.clearcoatRoughness ?? 0) - (fromData.clearcoatRoughness ?? 0)) * localT;

    // Apply to all stored materials with noise variation
    materialsRef.current.forEach((material) => {
      material.color.copy(color);
      material.roughness = roughness * (0.9 + 0.1 * Math.random());
      material.metalness = metalness * (0.95 + 0.05 * Math.random());
      material.emissive.copy(emissive);
      material.emissiveIntensity = emissiveIntensity * (0.9 + 0.1 * Math.random());
      material.clearcoat = clearcoat;
      material.clearcoatRoughness = clearcoatRoughness;
      material.needsUpdate = true;
    });
  });

  // Collect materials when component mounts
  useEffect(() => {
    if (!groupRef.current) return;

    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhysicalMaterial) {
        // Only collect materials that should animate (not bolts)
        if (child.name.startsWith("bolt") || child.name.startsWith("anchor")) return;
        if (!materialsRef.current.includes(child.material)) {
          materialsRef.current.push(child.material);
        }
      }
    });
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, 0]} name="industrial-girder-assembly">
      {/* Main Horizontal I-Beam Girder - Web Plate */}
      <mesh geometry={new THREE.BoxGeometry(0.15, 3.2, 0.15)} position={[0, 0, 0]} material={defaultMaterial.clone()} name="girderWeb" />

      {/* Top Flange - Horizontal */}
      <mesh geometry={new THREE.BoxGeometry(0.5, 0.15, 0.15)} position={[0, 1.675, 0]} material={defaultMaterial.clone()} name="topFlange" />

      {/* Bottom Flange - Horizontal */}
      <mesh geometry={new THREE.BoxGeometry(0.5, 0.15, 0.15)} position={[0, -1.675, 0]} material={defaultMaterial.clone()} name="bottomFlange" />

      {/* Pressure Vessel Flange Assembly - Right end of girder (horizontal) */}
      <group name="pressureVesselFlange" position={[0, 0, 1.8]}>
        {/* Flange Ring - Large circular plate */}
        <mesh geometry={new THREE.CylinderGeometry(0.6, 0.6, 0.12, 32)} position={[0, 0, 0]} material={defaultMaterial.clone()} name="flangeRing" />

        {/* Bolt Circle - 24 Heavy Hex Bolts around flange */}
        <group name="flangeBolts">
          {Array.from({ length: 24 }, (_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const radius = 0.45;
            return (
              <mesh
                key={i}
                geometry={new THREE.BoxGeometry(0.04, 0.08, 0.04)}
                material={boltMaterial}
                position={[Math.cos(angle) * radius, 0.1, Math.sin(angle) * radius]}
                name={`flange-bolt-${i}`}
              />
            );
          })}
        </group>

        {/* Pressure Vessel Nozzle / Pipe Stub */}
        <mesh geometry={new THREE.CylinderGeometry(0.25, 0.25, 0.8, 32)} position={[0, 0.5, 0]} material={defaultMaterial.clone()} name="nozzlePipe" />

        {/* Nozzle Flange (smaller) at end of pipe */}
        <mesh geometry={new THREE.CylinderGeometry(0.35, 0.35, 0.08, 32)} position={[0, 0.94, 0]} material={defaultMaterial.clone()} name="nozzleFlange" />

        {/* Nozzle Bolts - 8 bolts */}
        <group name="nozzleBolts">
          {Array.from({ length: 8 }, (_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 0.22;
            return (
              <mesh
                key={i}
                geometry={new THREE.CylinderGeometry(0.025, 0.025, 0.12, 12)}
                material={boltMaterial}
                position={[Math.cos(angle) * radius, 0.98, Math.sin(angle) * radius]}
                name={`nozzle-bolt-${i}`}
              />
            );
          })}
        </group>

        {/* Blind Flange / End Cap on nozzle */}
        <mesh geometry={new THREE.CylinderGeometry(0.28, 0.28, 0.06, 32)} position={[0, 1.3, 0]} material={defaultMaterial.clone()} name="blindFlange" />
      </group>

      {/* Left End - Support / Base Plate Assembly */}
      <group name="supportAssembly" position={[0, 0, -1.8]}>
        {/* Base Plate */}
        <mesh geometry={new THREE.CylinderGeometry(0.55, 0.55, 0.1, 32)} position={[0, -1.775, 0]} material={defaultMaterial.clone()} name="basePlate" />

        {/* Anchor Bolts - 4 large anchors */}
        <group name="anchorBolts">
          {[-0.3, 0.3].map((x) =>
            [-0.3, 0.3].map((z) => (
              <mesh
                key={`${x}-${z}`}
                geometry={new THREE.CylinderGeometry(0.04, 0.04, 0.3, 16)}
                material={boltMaterial}
                position={[x, -1.6, z]}
                name={`anchor-bolt-${x}-${z}`}
              />
            ))
          )}
        </group>

        {/* Vertical Support Column */}
        <mesh geometry={new THREE.CylinderGeometry(0.18, 0.18, 1.5, 32)} position={[0, -1.0, 0]} material={defaultMaterial.clone()} name="supportColumn" />

        {/* Gusset Plates - Triangular reinforcement */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            geometry={new THREE.BoxGeometry(0.1, 0.7, 0.5)}
            position={[side * 0.325, -1.3, 0.3]}
            rotation={[0, 0, side * -0.4]}
            material={defaultMaterial.clone()}
            name={`gusset-${side}`}
          />
        ))}
      </group>

      {/* Stiffener Plates along girder web - 4 vertical stiffeners */}
      {[-1.0, -0.33, 0.33, 1.0].map((y, i) => (
        <mesh
          key={i}
          geometry={new THREE.BoxGeometry(0.12, 0.5, 0.1)}
          position={[0, y, 0.125]}
          material={defaultMaterial.clone()}
          name={`stiffener-${i}`}
        />
      ))}

      {/* Horizontal Stiffener Ribs on top flange */}
      {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => (
        <mesh
          key={i}
          geometry={new THREE.BoxGeometry(0.08, 0.12, 0.18)}
          position={[x, 1.7, 0]}
          material={defaultMaterial.clone()}
          name={`topRib-${i}`}
        />
      ))}

      {/* Lifting Lugs on top flange - 2 lugs */}
      {[-1.4, 1.4].map((x, i) => (
        <group key={i} name={`liftingLug-${i}`} position={[x, 1.85, 0]}>
          <mesh geometry={new THREE.BoxGeometry(0.12, 0.06, 0.12)} position={[0, 0, 0]} material={defaultMaterial.clone()} name="lugBase" />
          <mesh geometry={new THREE.TorusGeometry(0.06, 0.02, 8, 16, Math.PI)} position={[0, -0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} material={boltMaterial} name="lugHole" />
        </group>
      ))}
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
    <div ref={canvasRef} className="relative rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-slate-100/80 shadow-sm overflow-hidden" data-hero-section>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 1.3, 4.8], fov: 35 }}
        shadows
      >
        <Suspense fallback={
          <Html center className="text-slate-600 text-xs tracking-widest uppercase">
            Loading Industrial Girder Assembly...
          </Html>
        }>
          {/* Studio lighting environment */}
          <Environment preset="studio" background={false} resolution={256} />

          {/* Key directional light with shadows - Industrial studio lighting */}
          <directionalLight
            position={[5, 10, 5]}
            intensity={2.5}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.5}
            shadow-camera-far={25}
            shadow-camera-left={-8}
            shadow-camera-right={8}
            shadow-camera-top={8}
            shadow-camera-bottom={-8}
            shadow-bias={-0.0005}
          />

          {/* Fill light from opposite side - cooler */}
          <directionalLight position={[-4, 4, -5]} intensity={0.7} color="#E2E8F0" />

          {/* Rim light for edge definition - warm accent */}
          <directionalLight position={[0, -6, -6]} intensity={0.4} color="#FEF3C7" />

          {/* Ground contact shadows on Warm Alabaster (#F8FAFC) background */}
          <ContactShadows position={[0, -1.85, 0]} opacity={0.35} scale={12} blur={3} color="#F8FAFC" />

          {/* The industrial girder & pressure vessel flange assembly */}
          <IndustrialStructure />

          <PerformanceMonitor />
        </Suspense>
      </Canvas>

      {/* Clean flex footer bar at bottom - outside Canvas */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 py-3 bg-white/90 border-t border-slate-200">
          <div className="text-xs font-medium text-slate-600">
            Scroll to Reveal: Oxidized → Blasted → Coated
          </div>
          <div className="text-xs font-mono text-slate-700">
            Industrial Vessel & Flange Assembly
          </div>
        </div>
      </div>
    </div>
  );
}