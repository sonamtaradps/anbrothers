"use client";

import { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, PerformanceMonitor, Html } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Material presets for the 3 surface transformation zones
const SURFACE_PRESETS = {
  oxidized: {
    color: "#8B3A1E",
    roughness: 0.88,
    metalness: 0.18,
    emissive: "#4B2415",
    emissiveIntensity: 0.25,
    clearcoat: 0,
    clearcoatRoughness: 0,
    name: "Oxidized Steel",
  },
  blast: {
    color: "#CBD5E1",
    roughness: 0.32,
    metalness: 0.85,
    emissive: "#94A3B8",
    emissiveIntensity: 0.15,
    clearcoat: 0,
    clearcoatRoughness: 0,
    name: "SA 2.5 Blast",
  },
  coated: {
    color: "#0D9488",
    roughness: 0.18,
    metalness: 0.9,
    emissive: "#0D9488",
    emissiveIntensity: 0.35,
    clearcoat: 0.85,
    clearcoatRoughness: 0.15,
    name: "Teal Topcoat",
  },
} as const;

// Default oxidized material that will be animated
const defaultMaterial = new THREE.MeshPhysicalMaterial({
  color: SURFACE_PRESETS.oxidized.color,
  roughness: SURFACE_PRESETS.oxidized.roughness,
  metalness: SURFACE_PRESETS.oxidized.metalness,
  emissive: SURFACE_PRESETS.oxidized.emissive,
  emissiveIntensity: SURFACE_PRESETS.oxidized.emissiveIntensity,
  clearcoat: 0,
  clearcoatRoughness: 0,
});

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

    // Apply to all stored materials
    materialsRef.current.forEach((material) => {
      material.color.copy(color);
      material.roughness = roughness;
      material.metalness = metalness;
      material.emissive.copy(emissive);
      material.emissiveIntensity = emissiveIntensity;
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
    <div ref={canvasRef} className="relative w-full h-[520px] md:h-[600px] lg:h-[700px] overflow-hidden" data-hero-section>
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

      {/* DOM Micro-captions - OUTSIDE Canvas, positioned absolutely */}
      <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10">
        <div className="flex flex-col items-start gap-1 max-w-xs">
          <div className="text-[10px] font-semibold tracking-widest uppercase text-slate-500">
            Surface Transformation Zone
          </div>
          <div className="text-xs font-medium text-slate-600/80">
            Scroll: Oxidized Steel → SA 2.5 Blast → Teal Topcoat
          </div>
        </div>
      </div>

      {/* Zone indicators - DOM, outside canvas */}
      <div className="pointer-events-none absolute top-6 right-6 z-10">
        <div className="flex flex-col gap-2 items-end" id="zone-indicators">
          <div className="flex items-center gap-2 text-right">
            <div className="w-2 h-2 rounded-full bg-[#8B3A1E]" />
            <span className="text-[10px] font-mono text-slate-500">Zone 1: Oxidized</span>
          </div>
          <div className="flex items-center gap-2 text-right">
            <div className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            <span className="text-[10px] font-mono text-slate-500">Zone 2: SA 2.5 Blast</span>
          </div>
          <div className="flex items-center gap-2 text-right">
            <div className="w-2 h-2 rounded-full bg-[#0D9488]" />
            <span className="text-[10px] font-mono text-slate-500">Zone 3: Teal Topcoat</span>
          </div>
        </div>
      </div>

      {/* Assembly label - DOM, bottom right - outside Canvas */}
      <div className="pointer-events-none absolute bottom-6 right-6 z-10 text-right">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 px-3 py-2 shadow-sm">
          <div className="text-[10px] font-semibold tracking-widest uppercase text-slate-500">Assembly</div>
          <div className="text-xs font-mono text-slate-700">Horizontal Girder + Pressure Vessel Flange</div>
        </div>
      </div>
    </div>
  );
}