// "use client"
import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// SMOOTH SCROLL (Lenis) - Singleton Pattern
// ============================================
let lenisInstance: Lenis | null = null;

function initLenis(): Lenis | null {
  if (typeof window === "undefined") return null;
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    autoRaf: true,
    touchMultiplier: 2,
  });

  // Sync Lenis with ScrollTrigger
  lenisInstance.on("scroll", ScrollTrigger.update);

  return lenisInstance;
}

function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

// ============================================
// RESPONSIVE HOOK
// ============================================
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

// ============================================
// ERROR BOUNDARY
// ============================================
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class HeroErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("HeroVideoScrubber Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// ============================================
// FALLBACK LOADER
// ============================================
function HeroFallback() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin mb-4" />
      <p className="font-mono text-xs tracking-widest uppercase text-slate-600">Loading Cinematic Hero</p>
    </div>
  );
}

// ============================================
// PARALLAX TEXT LAYER COMPONENT
// ============================================
interface ParallaxTextProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // 0 = static, 1 = same as scroll, >1 = faster, <0 = reverse
  delay?: number; // GSAP scrub delay for this element
}

function ParallaxText({ children, className = "", speed = 0.3, delay = 0 }: ParallaxTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = ref.current;
      if (!el) return;

      // Create a ScrollTrigger just for this element's parallax
      ScrollTrigger.create({
        trigger: "#hero-video-scrubber",
        start: "top top",
        end: "bottom top",
        scrub: delay || 0.5,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  const transformY = progress * speed * 100; // Parallax offset in viewport units

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: `translate3d(0, ${transformY}vh, 0)`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

// ============================================
// SCROLL PROGRESS INDICATOR (Cinematic)
// ============================================
function ScrollProgressIndicator({ progress }: { progress: number }) {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-4" aria-hidden="true">
      {/* Circular Progress */}
      <div className="relative w-12 h-12">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeDasharray={2 * Math.PI * 45}
            strokeDashoffset={2 * Math.PI * 45 * (1 - progress)}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 0.3s ease-out",
              filter: "drop-shadow(0 0 8px rgba(13, 148, 136, 0.6))",
            }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white">
          {Math.round(progress * 100)}%
        </span>
      </div>

      {/* Scroll Labels */}
      <div className="flex flex-col items-end gap-6 text-white/60 font-mono text-xs tracking-widest uppercase">
        <span>BEGIN</span>
        <span className="w-px h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
        <span>END</span>
      </div>
    </div>
  );
}

// ============================================
// MAIN HERO COMPONENT
// ============================================
export default function HeroVideoScrubber() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const { width, height } = useWindowSize();
  const isMobile = width < 768;

  // Video ready handler - wait for canplaythrough
  const handleCanPlayThrough = useCallback(() => {
    const video = videoRef.current;
    if (video && video.duration) {
      setVideoDuration(video.duration);
      setIsVideoReady(true);
    }
  }, []);

  // Handle video metadata loaded
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (video && video.duration) {
      setVideoDuration(video.duration);
    }
  }, []);

  // Initialize Lenis + ScrollTrigger + Video Scrubbing
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Initialize Lenis smooth scroll
    initLenis();

    // Wait for video to be ready before creating ScrollTrigger
    const initScrollTrigger = () => {
      const ctx = gsap.context(() => {
        // Main scroll scrub - drives video playback
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom top",
          scrub: 0.8, // Smooth, buttery scrub - higher = more lag/smoother
          immediateRender: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            setScrollProgress(progress);

            // Sync video playback with scroll progress using rAF for smoothness
            if (video.duration && !video.paused) {
              const targetTime = progress * video.duration;
              // Only update if difference is significant (prevents micro-jitter)
              if (Math.abs(video.currentTime - targetTime) > 0.02) {
                video.currentTime = targetTime;
              }
            }
          },
        });

        // Staggered reveal for text elements
        gsap.from(".hero-reveal", {
          scrollTrigger: {
            trigger: container,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 1,
          },
          opacity: 0,
          y: 60,
          duration: 1.5,
          ease: "power3.out",
          stagger: 0.15,
        });

        // Scale reveal for badge
        gsap.from(".hero-badge", {
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 35%",
            scrub: 1,
          },
          opacity: 0,
          scale: 0.85,
          duration: 1.5,
          ease: "back.out(1.5)",
        });

        // CTA buttons reveal
        gsap.from(".hero-cta", {
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 40%",
            scrub: 1,
          },
          opacity: 0,
          y: 40,
          duration: 1.5,
          ease: "power3.out",
          stagger: 0.1,
        });
      }, container);

      return () => ctx.revert();
    };

    // Only initialize if video is ready, otherwise wait for canplaythrough
    if (isVideoReady) {
      initScrollTrigger();
    } else {
      // Add a one-time listener for canplaythrough
      const onReady = () => {
        video.removeEventListener("canplaythrough", onReady);
        initScrollTrigger();
      };
      video.addEventListener("canplaythrough", onReady);

      // Fallback timeout
      const timeout = setTimeout(() => {
        video.removeEventListener("canplaythrough", onReady);
        initScrollTrigger();
      }, 3000);

      return () => {
        clearTimeout(timeout);
        video.removeEventListener("canplaythrough", onReady);
      };
    }
  }, [isVideoReady]);

  // Ensure video plays on load (for mobile)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Note: We don't destroy Lenis here as it's a singleton for the whole app
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <HeroErrorBoundary fallback={<HeroFallback />}>
      <section
        ref={containerRef}
        id="hero-video-scrubber"
        className="relative min-h-[240vh] w-full overflow-hidden"
        aria-label="Cinematic Industrial Hero"
      >
        {/* ========================================
            VIDEO BACKGROUND - PINNED & FULL SCREEN
            ======================================== */}
        <div className="sticky top-0 h-screen w-full z-0">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            poster="/media/hero-poster.jpg"
            playsInline
            muted
            loop
            preload="auto"
            onCanPlayThrough={handleCanPlayThrough}
            onLoadedMetadata={handleLoadedMetadata}
          >
            <source src="/media/hero-glide-1080p.mp4" type="video/mp4" />
            <source src="/media/hero-glide-720p.mp4" type="video/mp4" />
          </video>

          {/* Cinematic Multi-Layer Gradient Overlay */}
          <div className="absolute inset-0 z-10" aria-hidden="true">
            {/* Base vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/70" />
            {/* Radial vignette for depth */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse 120% 100% at 50% 0%, transparent 30%, rgba(0,0,0,0.45) 100%),
                  radial-gradient(ellipse 100% 80% at 50% 100%, transparent 30%, rgba(0,0,0,0.45) 100%)
                `,
              }}
            />
            {/* Teal accent glow at center */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse 60% 40% at 50% 50%, rgba(13, 148, 136, 0.08) 0%, transparent 70%)
                `,
              }}
            />
            {/* Top highlight for text readability */}
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-black/50 to-transparent" />
            {/* Bottom highlight */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Subtle film grain overlay */}
          <div
            className="absolute inset-0 z-20 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `
                url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")
              `,
              backgroundSize: "256px 256px",
              animation: "grain 0.15s infinite",
            }}
          />
        </div>

        {/* ========================================
            SCROLLING HTML CONTENT OVER VIDEO
            ======================================== */}
        <div className="relative z-30 flex flex-col lg:flex-row h-screen w-full px-4 sm:px-6 lg:px-10 xl:px-16">
          <div className="flex-1 lg:w-1/2 flex flex-col justify-center">
            <div className="max-w-xl mx-auto lg:mx-0 w-full">

              {/* Triple ISO Badge - Parallax Layer 1 (slowest) */}
              <ParallaxText speed={0.15} delay={0.6} className="hero-reveal hero-badge">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-white/30 shadow-sm">
                  <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">
                    ISO 9001:2015 · 14001:2015 · 45001:2018 Certified
                  </span>
                </div>
              </ParallaxText>

              {/* Main Headline - Parallax Layer 2 */}
              <ParallaxText speed={0.25} delay={0.7} className="hero-reveal">
                <h1 className="font-display font-bold leading-[0.92] tracking-[-0.03em] text-white mb-6 md:mb-8" style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)" }}>
                  Industrial Painting,<br />
                  <span className="text-[var(--color-primary)]">Sandblasting</span> &<br />
                  Protective Coating
                </h1>
              </ParallaxText>

              {/* Sub-headline - Parallax Layer 3 */}
              <ParallaxText speed={0.35} delay={0.8} className="hero-reveal">
                <p className="text-white/90 max-w-lg mb-8 md:mb-10 leading-relaxed" style={{ fontSize: "clamp(1rem, 1.4vw, 1.125rem)" }}>
                  Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
                </p>
              </ParallaxText>

              {/* CTA Buttons - Parallax Layer 4 (fastest) */}
              <ParallaxText speed={0.45} delay={0.9} className="hero-reveal">
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12">
                  <a
                    href="#services"
                    className="hero-cta group w-full sm:w-auto px-6 md:px-8 py-3.5 text-sm md:text-base font-semibold text-white shadow-xl transition-all duration-400 hover:shadow-[var(--color-primary)]/50 flex items-center justify-center gap-2 rounded-2xl bg-[var(--color-primary)] whitespace-nowrap"
                  >
                    Explore Services
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <a
                    href="/AN-Brothers-Company-Profile.pdf"
                    download
                    className="hero-cta group w-full sm:w-auto px-6 md:px-8 py-3.5 text-sm md:text-base font-semibold text-white shadow-xl transition-all duration-400 hover:bg-white/90 hover:text-[var(--color-foreground)] flex items-center justify-center gap-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 whitespace-nowrap"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Profile
                  </a>
                </div>
              </ParallaxText>

              {/* Progress Rail - Parallax Layer 3 */}
              <ParallaxText speed={0.35} delay={0.8} className="hero-reveal">
                <ProgressRail scrollProgress={scrollProgress} isMobile={isMobile} />
              </ParallaxText>

              {/* Scroll Cue - Parallax Layer 2 */}
              <ParallaxText speed={0.25} delay={0.7} className="hero-reveal">
                <div className="mt-8 md:mt-12 flex justify-center opacity-60 transition-opacity duration-700" style={{ opacity: scrollProgress > 0.1 ? 0 : 0.6 }}>
                  <span className="text-xs font-medium text-white/70 tracking-[0.15em] uppercase border-b border-white/30 pb-1 flex items-center gap-2">
                    SCROLL TO EXPLORE
                    <svg className="w-3 h-3 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    SURFACE TRANSFORMATION
                  </span>
                </div>
              </ParallaxText>

            </div>
          </div>
        </div>

        {/* ========================================
            SCROLL PROGRESS INDICATOR (Right Side)
            ======================================== */}
        <ScrollProgressIndicator progress={scrollProgress} />

        {/* ========================================
            STYLE INJECTION FOR ANIMATIONS
            ======================================== */}
        <style jsx global>{`
          @keyframes grain {
            0% { transform: translate(0, 0); }
            10% { transform: translate(-5%, -10%); }
            20% { transform: translate(-15%, 5%); }
            30% { transform: translate(7%, -25%); }
            40% { transform: translate(-5%, 25%); }
            50% { transform: translate(-15%, 10%); }
            60% { transform: translate(15%, 0%); }
            70% { transform: translate(0%, 15%); }
            80% { transform: translate(-10%, 10%); }
            90% { transform: translate(10%, -5%); }
            100% { transform: translate(0, 0); }
          }

          @keyframes pulse-glow {
            0%, 100% { opacity: 0.08; }
            50% { opacity: 0.15; }
          }
        `}</style>
      </section>
    </HeroErrorBoundary>
  );
}

// ============================================
// PROGRESS RAIL COMPONENT
// ============================================
function ProgressRail({ scrollProgress, isMobile }: { scrollProgress: number; isMobile: boolean }) {
  const steps = [
    { id: "01", label: "Abrasive\nSandblasting", threshold: 0 },
    { id: "02", label: "Protective\nTeal Coating", threshold: 0.335 },
    { id: "03", label: "24/7 Plant\nExecution", threshold: 0.665 },
  ] as const;

  const getActiveStep = (p: number): number => {
    if (p >= steps[2].threshold) return 2;
    if (p >= steps[1].threshold) return 1;
    return 0;
  };

  const activeIndex = getActiveStep(scrollProgress);

  return (
    <div className="relative flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-4 md:mt-6 p-3 md:p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 shadow-xl">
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
            className={`relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-400 ${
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
            <span>BEGIN</span>
            <span>MIDPOINT</span>
            <span>END</span>
          </div>
        </div>
      )}
    </div>
  );
}