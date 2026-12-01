// "use client" is automatically added by Next.js for client components

import React, { useRef, useEffect, useState, useMemo, useCallback, createContext, useContext } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { ContactShadows, Center, Html, useGLTF, PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { EffectComposer, Bloom, DepthOfField, ToneMapping, RenderPass } from "@react-three/postprocessing";

// ============================================
// SMOOTH SCROLL (Lenis) - Motionsites pattern
// ============================================
let lenisInstance: Lenis | null = null;

function initLenis(): Lenis | null {
  if (typeof window === "undefined") return null;
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical",
    gestureDirection: "vertical",
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  // Sync Lenis with ScrollTrigger
  lenisInstance.on("scroll", ScrollTrigger.update);

  // Connect Lenis to GSAP ticker
  gsap.ticker.add((time: number) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  gsap.ticker.remove((time: number) => {
    lenisInstance?.raf(time * 1000);
  });
}

// ============================================
// CONTEXT FOR UI-TO-3D INTERACTION
// ============================================
interface AssemblyNodesContextType {
  highlightedPart: string | null;
  setHighlightedPart: (name: string | null) => void;
  nodeRefs: Map<string, React.RefObject<THREE.Mesh>>;
  registerNode: (name: string, ref: React.RefObject<THREE.Mesh>) => void;
  originalMaterials: Map<string, THREE.Material[]>;
}

const AssemblyNodesContext = createContext<AssemblyNodesContextType | null>(null);

function useAssemblyNodes() {
  const context = useContext(AssemblyNodesContext);
  if (!context) {
    throw new Error("useAssemblyNodes must be used within AssemblyNodesProvider");
  }
  return context;
}

// ============================================
// LOADER - minimal and instant
// ============================================
function CanvasLoader() {
  return (
    <Html center className="flex flex-col items-center gap-2 p-4 opacity-50">
      <div className="w-3 h-3 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      <span className="text-[9px] font-medium tracking-widest uppercase text-slate-600">
        Loading Assembly
      </span>
    </Html>
  );
}

// ============================================
// ERROR BOUNDARY - properly typed
// ============================================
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

// ============================================
// ANIMATED 3D LOGO - scroll-responsive with bloom
// ============================================
function AnimatedLogo({ scrollProgress }: { scrollProgress: number }) {
  const logoRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  const logoMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0F172A", metalness: 0.55, roughness: 0.38,
    clearcoat: 0.28, clearcoatRoughness: 0.12,
    emissive: "#0D9488", emissiveIntensity: 0.25,
    transmission: 0.1, thickness: 0.5,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0D9488", metalness: 0.7, roughness: 0.25,
    emissive: "#0D9488", emissiveIntensity: 0.2,
    clearcoat: 0.5, clearcoatRoughness: 0.1,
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
        <mesh position={[0, -0.24, -0.06]} geometry={new THREE.PlaneGeometry(2.2, 1.3)} material={new THREE.MeshBasicMaterial({ color: "#1E293B", opacity: 0.06, transparent: true })} />
      </group>
    </Center>
  );
}

// ============================================
// HERO ASSEMBLY MODEL - Scroll-driven choreography
// ============================================
function HeroAssemblyModel({ scrollProgress }: { scrollProgress: number }) {
  const { nodeRefs, registerNode, originalMaterials, highlightedPart } = useAssemblyNodes();
  const gltf = useGLTF("/models/hero-assembly.glb") as unknown as { scene: THREE.Group; nodes?: Record<string, THREE.Mesh>; materials?: any };

  if (!gltf?.scene) return <SteelSpecimen scrollProgress={scrollProgress} />;

  const scene = gltf.scene;
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });
  const cameraRef = useRef<THREE.Camera>(null);

  // Normalize and prepare scene with node extraction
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

    // Extract and register named nodes for choreography
    clone.traverse((child) => {
      if (child.isMesh && child.name) {
        const ref = { current: child as THREE.Mesh } as React.RefObject<THREE.Mesh>;
        registerNode(child.name, ref);

        // Store original materials for highlight restoration
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        originalMaterials.set(child.name, mats.map(m => m.clone()));
      }
    });

    return clone;
  }, [scene, registerNode, originalMaterials]);

  // Scroll-driven choreography
  useFrame((state) => {
    if (!groupRef.current || !cameraRef.current) return;

    // Smooth rotation interpolation
    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.03;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.03;

    // Scroll-driven Y rotation
    const scrollRotY = -0.35 + scrollProgress * 1.5;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.04;

    groupRef.current.rotation.x = currentRotation.current.x;
    groupRef.current.rotation.y = currentRotation.current.y;

    // --- NODE ANIMATIONS BASED ON SCROLL PROGRESS ---
    nodeRefs.forEach((ref, name) => {
      const mesh = ref.current;
      if (!mesh) return;

      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

      // Part-specific animations at thresholds
      if (name.toLowerCase().includes("flange") || name.toLowerCase().includes("bolt")) {
        // Step 1: Sandblasting (0.0 - 0.33) - parts translate/scale
        if (scrollProgress < 0.33) {
          const intensity = scrollProgress / 0.33;
          mesh.position.y = THREE.MathUtils.lerp(0, 0.15, intensity);
          mesh.scale.setScalar(THREE.MathUtils.lerp(1, 1.02, intensity));
        }
      }

      if (name.toLowerCase().includes("vessel") || name.toLowerCase().includes("shell") || name.toLowerCase().includes("body")) {
        // Step 2: Coating (0.33 - 0.66) - emissive intensity increase
        if (scrollProgress >= 0.33 && scrollProgress < 0.66) {
          const intensity = (scrollProgress - 0.33) / 0.33;
          materials.forEach((mat, i) => {
            if (mat instanceof THREE.MeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
              mat.emissiveIntensity = THREE.MathUtils.lerp(0, 0.35, intensity);
              mat.metalness = THREE.MathUtils.lerp(mat.metalness || 0.5, 0.8, intensity);
              mat.roughness = THREE.MathUtils.lerp(mat.roughness || 0.4, 0.15, intensity);
              mat.needsUpdate = true;
            }
          });
        } else if (scrollProgress >= 0.66) {
          materials.forEach((mat) => {
            if (mat instanceof THREE.MeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
              mat.emissiveIntensity = 0.35;
              mat.metalness = 0.8;
              mat.roughness = 0.15;
              mat.needsUpdate = true;
            }
          });
        }
      }

      if (name.toLowerCase().includes("nozzle") || name.toLowerCase().includes("gun") || name.toLowerCase().includes("spray")) {
        // Step 3: Execution (0.66 - 1.0) - scale pulse and position
        if (scrollProgress >= 0.66) {
          const intensity = (scrollProgress - 0.66) / 0.34;
          mesh.scale.setScalar(THREE.MathUtils.lerp(1, 1.05, Math.sin(intensity * Math.PI * 4) * 0.5 + 0.5));
        }
      }

      // Highlight on hover from UI
      if (highlightedPart && name === highlightedPart) {
        materials.forEach((mat) => {
          if (mat instanceof THREE.MeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
            mat.emissiveIntensity = Math.max(mat.emissiveIntensity || 0, 0.6);
            mat.emissive.setHex(0xD97706); // Safety Amber highlight
            mat.needsUpdate = true;
          }
        });
      } else if (highlightedPart !== null && name !== highlightedPart) {
        // Restore original for non-highlighted parts
        const orig = originalMaterials.get(name);
        if (orig) {
          materials.forEach((mat, i) => {
            if (mat instanceof THREE.MeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
              const o = orig[i];
              mat.emissiveIntensity = o.emissiveIntensity || 0;
              mat.emissive.copy(o.emissive);
              mat.metalness = o.metalness;
              mat.roughness = o.roughness;
              mat.needsUpdate = true;
            }
          });
        }
      }
    });

    // --- CAMERA CHOREOGRAPHY ---
    const camera = state.camera;
    cameraRef.current = camera;

    // Smooth camera position transitions based on scroll thresholds
    if (scrollProgress < 0.33) {
      // Focus on overall assembly
      camera.position.lerp(new THREE.Vector3(0, 0.45, 4.5), 0.05);
      camera.fov = THREE.MathUtils.lerp(camera.fov, 28, 0.05);
    } else if (scrollProgress < 0.66) {
      // Dolly in to vessel/coating area
      camera.position.lerp(new THREE.Vector3(1.2, 0.6, 3.2), 0.05);
      camera.fov = THREE.MathUtils.lerp(camera.fov, 22, 0.05);
    } else {
      // Pull back slightly for execution view
      camera.position.lerp(new THREE.Vector3(-0.8, 0.8, 3.8), 0.05);
      camera.fov = THREE.MathUtils.lerp(camera.fov, 25, 0.05);
    }
    camera.updateProjectionMatrix();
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

// ============================================
// STEEL SPECIMEN FALLBACK - fully memoized
// ============================================
function SteelSpecimen({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });

  const mainMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0F172A", metalness: 0.5, roughness: 0.45,
    clearcoat: 0.2, clearcoatRoughness: 0.08, envMapIntensity: 1.1,
    emissive: "#0D9488", emissiveIntensity: 0,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#0D9488", metalness: 0.65, roughness: 0.18,
    emissive: "#0D9488", emissiveIntensity: 0,
  }), []);

  const highlightMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#D97706", metalness: 0.6, roughness: 0.2,
    emissive: "#D97706", emissiveIntensity: 0,
  }), []);

  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const width = 1.7, height = 1.05, depth = 0.65, bevel = 0.09;
    s.moveTo(-width / 2 + bevel, -height / 2);
    s.lineTo(width / 2 - bevel, -height / 2);
    s.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + bevel);
    s.lineTo(width / 2, height / 2 - bevel);
    s.quadraticCurveTo(width / 2, height / 2, width / 2 - bevel, height / 2);
    s.lineTo(-width / 2 + bevel, height / 2);
    s.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - bevel);
    s.quadraticCurveTo(-width / 2, -height / 2 + bevel, -width / 2, -height / 2);
    return s;
  }, []);

  const extrudeSettings = useMemo((): THREE.ExtrudeGeometryOptions => ({
    depth: 0.65,
    bevelEnabled: true,
    bevelSegments: 5,
    bevelSize: 0.09 * 0.4,
    bevelThickness: 0.09 * 0.4,
  }), []);

  const extrudeGeometry = useMemo(() => new THREE.ExtrudeGeometry(shape, extrudeSettings), [shape, extrudeSettings]);
  const boxGeometry1 = useMemo(() => new THREE.BoxGeometry(1.7 * 0.65, 1.05 * 0.28, 0.038), []);
  const boxGeometry2 = useMemo(() => new THREE.BoxGeometry(1.7 * 0.22, 0.038, 0.65), []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    targetRotation.current.y = x * 0.12;
    targetRotation.current.x = y * 0.08;
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;
    currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.03;
    currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.03;
    const scrollRotY = -0.35 + scrollProgress * 1.5;
    currentRotation.current.y += (scrollRotY - currentRotation.current.y) * 0.04;
    meshRef.current.rotation.x = currentRotation.current.x;
    meshRef.current.rotation.y = currentRotation.current.y;

    // Scroll-driven emissive for fallback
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

  return (
    <Center>
      <group ref={meshRef} name="steel-specimen" onPointerMove={handlePointerMove}>
        <mesh geometry={extrudeGeometry} material={mainMaterial} />
        <mesh position={[0, 0, -0.65 / 2 - 0.008]} geometry={boxGeometry1} material={accentMaterial} />
        <mesh position={[0, 1.05 / 2 - 0.22, 0]} geometry={boxGeometry2} material={highlightMaterial} />
      </group>
    </Center>
  );
}

// ============================================
// POSTPROCESSING EFFECTS COMPOSER
// ============================================
function PostProcessingEffects() {
  return (
    <EffectComposer multisampling={8}>
      <RenderPass />
      <ToneMapping mode={ToneMapping.ACESFilmic} exposure={1.1} />
      <Bloom
        intensity={0.35}
        mipmapBlur={true}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.025}
        radius={0.6}
        distinguishable={true}
      />
      <DepthOfField
        focalDistance={4.5}
        focalLength={0.025}
        fstop={2.8}
        bokehScale={2.5}
        width={128}
        height={128}
      />
    </EffectComposer>
  );
}

// ============================================
// HERO 3D CANVAS - with postprocessing
// ============================================
function Hero3DCanvas({ scrollProgress }: { scrollProgress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = width < 768;

  return (
    <ModelErrorBoundary fallback={<CanvasLoader />}>
      <Canvas
        ref={canvasRef}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
        camera={{ position: [0, 0.45, 4.5], fov: 28 }}
        shadows
        onCreated={({ gl }) => gl.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))}
      >
        <Suspense fallback={<CanvasLoader />}>
          {/* Animated background shader - industrial floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
            <planeGeometry args={[14, 8]} />
            <meshStandardMaterial color="#0F172A" roughness={0.8} metalness={0.1} />
          </mesh>

          {/* Lighting - Cinematic studio setup */}
          <ambientLight intensity={0.4} color="#ffffff" />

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

          {/* Animated Logo */}
          <AnimatedLogo scrollProgress={scrollProgress} />

          {/* Hero Assembly with choreography */}
          <HeroAssemblyModel scrollProgress={scrollProgress} />

          {/* PresentationControls for click-drag inspection */}
          <PresentationControls
            global={false}
            cursor
            snap
            speed={1.5}
            zoom={1}
            polar={[-0.3, 0.4]}
            azimuth={[-Math.PI / 2, Math.PI / 2]}
          />

          {/* Postprocessing Effects */}
          <PostProcessingEffects />
        </Suspense>
      </Canvas>
    </ModelErrorBoundary>
  );
}

// ============================================
// PROGRESS RAIL - Motionsites style with hover interaction
// ============================================
function ProgressRail({ scrollProgress }: { scrollProgress: number }) {
  const { highlightedPart, setHighlightedPart } = useAssemblyNodes();

  const steps = [
    { id: "01", label: "Abrasive\nSandblasting", threshold: 0, targetPart: "flange_01" },
    { id: "02", label: "Protective\nTeal Coating", threshold: 0.335, targetPart: "vessel_body" },
    { id: "03", label: "24/7 Plant\nExecution", threshold: 0.665, targetPart: "spray_nozzle" },
  ] as const;

  const getActiveStep = (p: number): number => {
    if (p >= steps[2].threshold) return 2;
    if (p >= steps[1].threshold) return 1;
    return 0;
  };

  const activeIndex = getActiveStep(scrollProgress);

  const handleStepHover = (partName: string | null) => {
    setHighlightedPart(partName);
  };

  return (
    <div className="relative flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-4 md:mt-6 p-3 md:p-4 bg-white/95 backdrop-blur-md rounded-xl border border-slate-200 shadow-lg">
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
            className={`relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 cursor-pointer ${
              isActive
                ? "bg-[var(--color-primary)] text-white shadow-[var(--color-primary)]/30"
                : isPassed
                ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                : "bg-slate-50 text-slate-400 hover:bg-slate-100"
            }`}
            onMouseEnter={() => handleStepHover(step.targetPart)}
            onMouseLeave={() => handleStepHover(null)}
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
    </div>
  );
}

// ============================================
// MAIN HERO COMPONENT - MOTIONSITES PATTERN
// ============================================
export default function HeroMotionsites() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { width } = useWindowSize();
  const isMobile = width < 768;

  // Assembly nodes context state
  const nodeRefs = useMemo(() => new Map<string, React.RefObject<THREE.Mesh>>(), []);
  const originalMaterials = useMemo(() => new Map<string, THREE.Material[]>(), []);
  const [highlightedPart, setHighlightedPart] = useState<string | null>(null);
  const registerNode = useCallback((name: string, ref: React.RefObject<THREE.Mesh>) => {
    nodeRefs.set(name, ref);
  }, [nodeRefs]);

  const assemblyContext = useMemo(() => ({
    highlightedPart,
    setHighlightedPart,
    nodeRefs,
    registerNode,
    originalMaterials,
  }), [highlightedPart, nodeRefs, originalMaterials, registerNode]);

  // Initialize Lenis smooth scroll once
  useEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  // ScrollTrigger drives everything
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    // Main scroll scrub - drives 3D canvas and progress
    ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom top",
      scrub: 1,
      immediateRender: false,
      onUpdate: (self) => {
        const progress = self.progress;
        setScrollProgress(progress);
      },
    });

    // Reveal HTML content elements on scroll
    gsap.from(".hero-reveal", {
      scrollTrigger: {
        trigger: ".hero-reveal",
        start: "top 85%",
        end: "bottom 20%",
        scrub: 1,
      },
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power2.out",
    });
  }, []);

  // Apply Lenis to scroll container
  useEffect(() => {
    if (typeof window !== "undefined" && lenisInstance) {
      lenisInstance.syncScroll();
    }
  }, [lenisInstance]);

  return (
    <AssemblyNodesContext.Provider value={assemblyContext}>
      <section
        ref={canvasContainerRef}
        id="hero-motionsites"
        className="relative min-h-[240vh] w-full pt-0 sm:pt-0 overflow-hidden opacity-100"
        aria-label="Interactive Industrial Hero"
      >
        {/* FULL SCREEN 3D BACKGROUND - FIXED */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Hero3DCanvas scrollProgress={scrollProgress} />
        </div>

        {/* SCROLLING CONTENT - HTML over 3D */}
        <div className="relative z-10 flex flex-col lg:flex-row h-screen w-full px-4 sm:px-6 lg:px-10 xl:px-16 hero-reveal">
          <div className="flex-1 lg:w-1/2 flex flex-col justify-center">
            <div className="max-w-xl mx-auto lg:mx-0 w-full">
              {/* Triple ISO badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-white/30 shadow-sm mb-6 md:mb-8 hero-reveal">
                <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">
                  ISO 9001:2015 · 14001:2015 · 45001:2018 Certified
                </span>
              </div>

              {/* Main headline */}
              <h1 className="font-display font-bold leading-[0.96] tracking-[-0.03em] text-white mb-6 md:mb-8 hero-reveal" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
                Industrial Painting, Sandblasting & Protective Coating
              </h1>

              {/* Sub-headline */}
              <p className="text-white/90 max-w-lg mb-8 md:mb-10 leading-relaxed hero-reveal" style={{ fontSize: "clamp(1rem, 1.4vw, 1.125rem)" }}>
                Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12 hero-reveal">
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

              {/* Progress rail with hover interaction */}
              <ProgressRail scrollProgress={scrollProgress} />

              {/* Scroll cue */}
              <div className="mt-8 md:mt-12 flex justify-center opacity-60 transition-opacity duration-500" style={{ opacity: scrollProgress > 0.1 ? 0 : 0.6 }}>
                <span className="text-xs font-medium text-white tracking-[0.1em] uppercase border-b border-white/30 pb-1">
                  SCROLL TO EXPLORE SURFACE TRANSFORMATION
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AssemblyNodesContext.Provider>
  );
}

// ============================================
// WINDOW SIZE HOOK - for responsive breakpoints
// ============================================
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}