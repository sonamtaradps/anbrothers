"use client";

import { useRef, useState, useEffect, Suspense, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, PerformanceMonitor, Html } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@workspace/ui/lib/utils";

// 3-Coat System Specification Data
const COAT_LAYERS = [
  {
    id: "primer",
    label: "Primer",
    spec: "Zinc-Rich Epoxy",
    thickness: "75 µm DFT",
    standard: "ISO 12944-5",
    color: "#F59E0B",
    roughness: 0.55,
    metalness: 0.25,
    description: "Cathodic protection for steel substrate. Zinc content >80% in dry film. Surface tolerant — applies to SA 2.5 / St 3.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    spec: "Micaceous Iron Oxide (MIO) Epoxy",
    thickness: "125 µm DFT",
    standard: "ISO 12944-5",
    color: "#475569",
    roughness: 0.45,
    metalness: 0.4,
    description: "Barrier coat with platelet structure. MIO flakes create tortuous path for moisture/ions. High build, excellent overcoat window.",
  },
  {
    id: "topcoat",
    label: "Topcoat",
    spec: "Aliphatic Polyurethane",
    thickness: "60 µm DFT",
    standard: "ISO 12944-5",
    color: "#0D9488",
    roughness: 0.18,
    metalness: 0.88,
    description: "UV-stable, chemical-resistant finish. Aliphatic urethane retains gloss & color. Resists splash, fumes, weathering. Teal RAL 5018.",
  },
] as const;

const SUBSTRATE = {
  label: "Steel Substrate",
  spec: "SA 2.5 Blast Profile",
  thickness: "75–100 µm Profile",
  standard: "ISO 8501-1",
  color: "#CBD5E1",
  roughness: 0.32,
  metalness: 0.82,
  description: "Near-white metal blast. Profile 50–75 µm. Salt contamination <20 mg/m². Visual standard ISO 8501-1 Sa 2.5.",
};

// Cross-section geometry: stacked horizontal slabs
function CoatingCrossSection({ activeLayer }: { activeLayer: string | null }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshesRef = useRef<Map<string, THREE.Mesh | null>>(new Map());
  const initializedRef = useRef(false);

  // Initialize meshes only once
  useEffect(() => {
    if (!groupRef.current || initializedRef.current) return;

    initializedRef.current = true;
    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        meshesRef.current.set(child.name, child);
      }
    });
  }, []);

  // Animate active layer elevation and highlight
  useFrame(() => {
    if (!groupRef.current || !initializedRef.current) return;

    meshesRef.current.forEach((mesh, name) => {
      if (!mesh) return;

      const isActive = name === activeLayer;
      const targetY = isActive ? 0.12 : 0;
      const targetEmissiveIntensity = isActive ? 0.6 : 0;

      // Smooth elevation
      mesh.position.y += (targetY - mesh.position.y) * 0.15;

      // Smooth emissive highlight via material
      const material = mesh.material as THREE.MeshPhysicalMaterial;
      if (material) {
        material.emissiveIntensity += (targetEmissiveIntensity - material.emissiveIntensity) * 0.12;
        material.needsUpdate = true;
      }
    });

    // Subtle rotation for depth perception
    groupRef.current.rotation.y += 0.08 * 0.016;
    if (groupRef.current.rotation.y > Math.PI * 2) groupRef.current.rotation.y -= Math.PI * 2;
  });

  // Build the cross-section: substrate + 3 coating layers
  const layerHeight = 0.15;
  const totalLayers = 4; // substrate + 3 coats
  const baseWidth = 2.2;
  const baseDepth = 1.4;

  return (
    <group ref={groupRef} position={[0, -totalLayers * layerHeight * 0.5, 0]} name="coating-cross-section">
      {/* Steel Substrate (bottom) */}
      <mesh
        name="substrate"
        geometry={new THREE.BoxGeometry(baseWidth, layerHeight * 1.8, baseDepth)}
        position={[0, layerHeight * 0.9, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={SUBSTRATE.color}
          roughness={SUBSTRATE.roughness}
          metalness={SUBSTRATE.metalness}
          emissive={SUBSTRATE.color}
          emissiveIntensity={0}
        />
      </mesh>

      {/* Primer Layer */}
      <mesh
        name="primer"
        geometry={new THREE.BoxGeometry(baseWidth * 1.02, layerHeight, baseDepth * 1.02)}
        position={[0, layerHeight * 2.5, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={COAT_LAYERS[0].color}
          roughness={COAT_LAYERS[0].roughness}
          metalness={COAT_LAYERS[0].metalness}
          emissive={COAT_LAYERS[0].color}
          emissiveIntensity={0}
        />
      </mesh>

      {/* Intermediate Layer */}
      <mesh
        name="intermediate"
        geometry={new THREE.BoxGeometry(baseWidth * 1.04, layerHeight, baseDepth * 1.04)}
        position={[0, layerHeight * 3.5, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={COAT_LAYERS[1].color}
          roughness={COAT_LAYERS[1].roughness}
          metalness={COAT_LAYERS[1].metalness}
          emissive={COAT_LAYERS[1].color}
          emissiveIntensity={0}
        />
      </mesh>

      {/* Topcoat Layer */}
      <mesh
        name="topcoat"
        geometry={new THREE.BoxGeometry(baseWidth * 1.06, layerHeight, baseDepth * 1.06)}
        position={[0, layerHeight * 4.5, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={COAT_LAYERS[2].color}
          roughness={COAT_LAYERS[2].roughness}
          metalness={COAT_LAYERS[2].metalness}
          emissive={COAT_LAYERS[2].color}
          emissiveIntensity={0}
        />
      </mesh>

      {/* Dimension indicator lines - subtle wireframe edges */}
      <group name="dimension-lines">
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            geometry={new THREE.BoxGeometry(0.015, layerHeight * totalLayers * 1.2, 0.015)}
            position={[side * baseWidth * 0.55, 0, -baseDepth * 0.55 - 0.15]}
          >
            <meshBasicMaterial color="#E2E8F0" transparent opacity={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CanvasLoader() {
  return (
    <Html center className="w-full h-full flex items-center justify-center bg-slate-50 text-slate-500 text-xs tracking-widest uppercase">
      Loading Coating Architecture...
    </Html>
  );
}

// 3D Canvas Component - Framed Cross-Section View
function CoatingCrossSectionCanvas({ activeLayer }: { activeLayer: string | null }) {
  const [dpr, setDpr] = useState(1);

  return (
    <div className="relative w-full h-[480px] md:h-[520px] lg:h-[560px] rounded-xl border border-slate-200 bg-white overflow-hidden">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [3.2, 1.2, 3.2], fov: 35 }}
        shadows
        onCreated={({ gl }) => {
          gl.setClearColor(0xF4F6F9, 1);
        }}
      >
        <Suspense fallback={<CanvasLoader />}>
          {/* Clean studio environment */}
          <Environment
            preset="studio"
            background={false}
            resolution={256}
          />

          {/* Key light - top-left, casts shadows */}
          <directionalLight
            position={[3, 5, 3]}
            intensity={2.5}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.5}
            shadow-camera-far={15}
            shadow-camera-left={-4}
            shadow-camera-right={4}
            shadow-camera-top={4}
            shadow-camera-bottom={-4}
            shadow-bias={-0.0005}
          />

          {/* Fill light - opposite side */}
          <directionalLight
            position={[-2, 3, -3]}
            intensity={0.7}
          />

          {/* Rim light for layer separation */}
          <directionalLight
            position={[0, -4, -4]}
            intensity={0.4}
          />

          {/* Ground contact shadows */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.25}
            scale={6}
            blur={2}
            color="#0F172A"
          />

          <CoatingCrossSection activeLayer={activeLayer} />

          <PerformanceMonitor onIncline={() => setDpr(2)} onDecline={() => setDpr(1)} />
        </Suspense>
      </Canvas>

      {/* Frame label - DOM overlay outside canvas */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 px-3 py-1.5 shadow-sm">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-500">Cross-Section View</span>
        </div>
      </div>

      {/* DFT Total indicator */}
      <div className="absolute bottom-3 right-3 z-10 pointer-events-none">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 px-3 py-1.5 shadow-sm text-right">
          <div className="text-[10px] font-semibold tracking-widest uppercase text-slate-500">Total DFT</div>
          <div className="text-sm font-mono font-bold text-slate-900">260 µm</div>
        </div>
      </div>
    </div>
  );
}

// DOM Specification Card Component
type LayerType = typeof COAT_LAYERS[number] | (typeof SUBSTRATE & { thickness: string });

function SpecCard({
  layer,
  isActive,
  onClick,
}: {
  layer: LayerType;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full text-left p-5 rounded-xl border-2 transition-all duration-300",
        "hover:shadow-lg hover:-translate-y-0.5",
        isActive
          ? "border-teal-600 bg-teal-50 shadow-md ring-2 ring-teal-600/20"
          : "border-slate-200 bg-white hover:border-slate-300"
      )}
      style={{ borderLeftColor: isActive ? layer.color : undefined }}
    >
      {/* Active indicator bar */}
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" style={{ backgroundColor: layer.color }} />
      )}

      <div className="flex items-start gap-4">
        {/* Color swatch + Layer label */}
        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: layer.color }}>
          <span className="text-white font-mono text-xs font-bold tracking-wider">
            {layer.thickness}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <h4 className="font-semibold text-slate-900 group-hover:text-teal-600 transition-colors">
              {layer.label}
            </h4>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100">
              {layer.standard}
            </span>
          </div>

          <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{layer.spec}</p>

          <p className="mt-3 text-xs text-slate-500 leading-relaxed">{layer.description}</p>
        </div>

        {/* Chevron indicator */}
        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </button>
  );
}

export default function CoatingLayers3D() {
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  // Handle hover/click on spec cards to highlight 3D layer
  const handleLayerSelect = (layerId: string) => {
    setActiveLayer((prev) => (prev === layerId ? null : layerId));
  };

  // Also listen for scroll position to auto-highlight (optional enhancement)
  useEffect(() => {
    const handleScroll = () => {
      // Could add scroll-based auto-highlight here if desired
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full py-16 md:py-24" id="coating-architecture">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            3-Coat Industrial Corrosion Protection Architecture
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            ISO 12944-5 compliant system: Zinc-rich epoxy primer → MIO epoxy intermediate → Aliphatic polyurethane topcoat.
            Total 260 µm DFT for C5-M marine/chemical environments.
          </p>
        </div>

        {/* 2-Column Layout: DOM Spec Cards (Left) + 3D Cross-Section (Right) */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* LEFT: Specification Cards */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 lg:pr-0">
            {/* Substrate Card */}
            <SpecCard
              layer={{
                ...SUBSTRATE,
                thickness: SUBSTRATE.thickness,
              } as typeof COAT_LAYERS[0]}
              isActive={activeLayer === "substrate"}
              onClick={() => handleLayerSelect("substrate")}
            />

            {/* Coating Layer Cards */}
            {COAT_LAYERS.map((layer) => (
              <SpecCard
                key={layer.id}
                layer={layer}
                isActive={activeLayer === layer.id}
                onClick={() => handleLayerSelect(layer.id)}
              />
            ))}

            {/* System Summary Card */}
            <div className="mt-4 p-5 rounded-xl bg-slate-50 border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <svg className="h-5 w-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                System Summary
              </h4>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-slate-500">Standard</dt>
                  <dd className="font-mono font-medium text-slate-900">ISO 12944-5 / C5-M</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Total DFT</dt>
                  <dd className="font-mono font-medium text-slate-900">260 µm</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Surface Prep</dt>
                  <dd className="font-mono font-medium text-slate-900">SA 2.5 (ISO 8501-1)</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Profile</dt>
                  <dd className="font-mono font-medium text-slate-900">50–75 µm</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-slate-500">Topcoat Color</dt>
                  <dd className="font-mono font-medium text-slate-900">Teal RAL 5018 (#0D9488)</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-slate-500">Salt Tolerance</dt>
                  <dd className="font-mono font-medium text-slate-900">{`< 20 mg/m² (ISO 8502)`}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* RIGHT: Framed 3D Cross-Section */}
          <div className="sticky top-24 lg:top-28">
            <CoatingCrossSectionCanvas activeLayer={activeLayer} />

            {/* Active Layer Callout - DOM, below canvas */}
            {activeLayer && (
              <div className="mt-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COAT_LAYERS.find(l => l.id === activeLayer)?.color || SUBSTRATE.color }}>
                    <span className="text-white font-mono text-xs font-bold">
                      {COAT_LAYERS.find(l => l.id === activeLayer)?.thickness || SUBSTRATE.thickness}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900 capitalize">{activeLayer === "substrate" ? "Steel Substrate" : activeLayer}</h5>
                    <p className="text-sm text-slate-600">
                      {activeLayer === "substrate"
                        ? SUBSTRATE.description
                        : COAT_LAYERS.find(l => l.id === activeLayer)?.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!activeLayer && (
              <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <p className="text-sm text-slate-600">
                  Hover or click a specification card to highlight a layer in the cross-section.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}