"use client";

import { useEffect, useRef, useState } from "react";

// Local video sources from public/media
const VIDEO_SOURCES = {
  mobile: "/media/hero-glide-720p.mp4",
  desktop: "/media/hero-glide-1080p.mp4",
  poster: "/media/hero-poster.jpg",
} as const;

// 4-step process list per Company Profile 8.0
const PROCESS_STEPS = [
  {
    id: "01",
    title: "Surface Assessment & Planning",
    description: "Comprehensive site inspection, surface condition analysis, and coating system specification tailored to your facility's environment and operational requirements.",
  },
  {
    id: "02",
    title: "Surface Preparation & Sandblasting",
    description: "ISO 8501 / SSPC-SP compliant abrasive blasting using premium manmade abrasives to achieve Sa 2.5 / Sa 3 near-white and white metal blast profiles.",
  },
  {
    id: "03",
    title: "Protective Coating Application",
    description: "Multi-layer anti-corrosive coating systems (epoxy, polyurethane, zinc-rich) applied by certified painters using airless spray for uniform DFT and maximum adhesion.",
  },
  {
    id: "04",
    title: "Quality Assurance & Handover",
    description: "Wet/dry film thickness verification, holiday detection, adhesion testing, and full documentation package with client walkthrough before project closeout.",
  },
] as const;

// Easing function
function easeInOutQuad(x: number): number {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

// Clamp utility
function clamp(min: number, value: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export default function ScrollScrubbedHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string>(VIDEO_SOURCES.desktop);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const videoCurrentTimeRef = useRef(0);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Set video source based on viewport width (≤ 900px breakpoint)
  useEffect(() => {
    const getVideoSrc = () => {
      if (typeof window === "undefined") return VIDEO_SOURCES.desktop;
      return window.innerWidth <= 900 ? VIDEO_SOURCES.mobile : VIDEO_SOURCES.desktop;
    };
    setVideoSrc(getVideoSrc());

    const handleResize = () => setVideoSrc(getVideoSrc());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Preload and play video
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        // Video autoplay may be blocked, that's ok
      });
    }
  }, [videoSrc]);

  // Handle loadedmetadata to trigger loader hide
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      setVideoLoaded(true);
      // Dispatch event for loader to hide
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("norva-video-loaded"));
      }
    };

    video.addEventListener("loadedmetadata", handleLoaded);
    return () => video.removeEventListener("loadedmetadata", handleLoaded);
  }, []);

  // Scroll handling with requestAnimationFrame - jitter-free video seek
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let animationFrameId: number;
    let cur = 0;

    const handleScroll = () => {
      if (!section) return;

      const trackTop = section.offsetTop;
      const trackHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;

      // Normalized scroll progress 0 to 1
      const p = clamp(0, (window.scrollY - trackTop) / (trackHeight - windowHeight), 1);
      setCurrentTime(p);

      // Video time synchronization - drive currentTime in single RAF loop
      const video = videoRef.current;
      if (video && video.duration > 0) {
        const duration = video.duration;
        // Target time based on scroll progress - clip ends slightly early to prevent black frame
        const target = p * Math.max(0, duration - 1 / 48);

        // Smooth interpolation: cur += (target - cur) * 0.15
        // Only update when readyState >= 2, !video.seeking, and meaningful delta
        if (prefersReducedMotion) {
          if (video.readyState >= 2 && !video.seeking) {
            video.currentTime = target;
            cur = target;
            videoCurrentTimeRef.current = target;
          }
        } else {
          cur += (target - cur) * 0.15;
          if (
            video.readyState >= 2 &&
            !video.seeking &&
            Math.abs(cur - video.currentTime) > 0.025
          ) {
            video.currentTime = cur;
            videoCurrentTimeRef.current = cur;
          }
        }
      }
    };

    const raf = () => {
      handleScroll();
      animationFrameId = requestAnimationFrame(raf);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    raf();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [prefersReducedMotion]);

  // Active step based on scroll progress
  const getActiveStepIndex = (p: number): number => {
    if (p < 0.62) return 0;
    if (p < 0.77) return 1; // Step 02 range
    if (p < 0.92) return 2; // Step 03 range
    return 3; // Step 04 range
  };

  return (
    <section ref={sectionRef} id="hero-track" className="relative h-[420vh] w-full">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[var(--color-background)]">
        {/* Video element - local optimized videos */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster={VIDEO_SOURCES.poster}
          className="h-full w-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Readability Scrim - Balanced dark gradient for legibility at scrollY = 0 */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-slate-950/75 via-slate-950/45 to-slate-950/75" />

        {/* Hero Copy - Centered Top Stage */}
        <div
          className="absolute left-0 right-0 px-4 text-center max-w-4xl mx-auto pointer-events-none"
          style={{
            top: "92u",
            perspective: "900u",
            transform:
              currentTime < 0.1
                ? "translate3d(0, 0, 0) rotateX(0deg) scale(1)"
                : `translate3d(0, ${-34 * easeInOutQuad(clamp(0, currentTime / 0.38, 1))}vh, 0) rotateX(${62 * easeInOutQuad(clamp(0, currentTime / 0.38, 1))}deg) scale(${1 - 0.12 * easeInOutQuad(clamp(0, currentTime / 0.38, 1))})`,
            opacity: currentTime < 0.1 ? 1 : clamp(0, 1 - (currentTime - 0.1) / (0.24 - 0.1), 1),
            transformOrigin: "bottom center",
            pointerEvents: "auto",
          }}
        >
          {/* Headline */}
          <h1 className="font-display font-semibold leading-[0.96] tracking-[-0.045em] text-[var(--color-foreground)] mb-4" style={{ fontSize: "84u" }}>
            Industrial Painting, Sandblasting & Protective Coating Contractors
          </h1>

          {/* Triple ISO Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm border border-[var(--color-border)] shadow-sm mb-6">
            <span className="font-mono text-xs font-semibold text-[var(--color-primary)] tracking-wider">
              ISO 9001:2015 · 14001:2015 · 45001:2018 Certified Contractor
            </span>
          </div>

          {/* Sub-headline */}
          <p className="text-[var(--color-muted-foreground)] max-w-2xl mx-auto mb-8" style={{ fontSize: "18u" }}>
            Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#services"
              className="group w-full sm:w-auto px-6 md:px-8 py-3 text-sm md:text-base font-semibold text-[var(--color-background)] shadow-lg transition-all duration-300 hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] whitespace-nowrap"
            >
              Explore Services
            </a>
            <a
              href="/AN-Brothers-Company-Profile.pdf"
              download="AN-Brothers-Company-Profile.pdf"
              className="group w-full sm:w-auto px-6 md:px-8 py-3 text-sm md:text-base font-semibold text-[var(--color-foreground)] shadow-lg transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-[var(--color-background)] hover:shadow-[var(--color-primary)]/40 flex items-center justify-center gap-2 rounded-full bg-white border border-[var(--color-border)] whitespace-nowrap"
            >
              Download Company Profile
            </a>
          </div>
        </div>

        {/* Scroll Cue */}
        <div
          className="absolute bottom-[36u] left-0 right-0 flex justify-center pointer-events-none"
          style={{
            opacity: clamp(0, 1 - (currentTime - 0.04) / (0.12 - 0.04), 1),
            visibility: currentTime > 0.04 ? "visible" : "hidden",
          }}
        >
          <span className="text-[11.5u] font-medium text-[var(--color-muted-foreground)] tracking-[0.06em] uppercase border-b border-[var(--color-border)] pb-1" style={{
            borderBottomWidth: `${clamp(0, 1 - currentTime / 0.1, 1)}px`
          }}>
            SCROLL TO DISCOVER OUR PROCESS
          </span>
        </div>

        {/* 4-Step Process List */}
        <div
          className="absolute left-[28u] right-[28u] bottom-[36u] z-20 pointer-events-auto"
          style={{
            width: "430u",
            opacity: currentTime > 0.08 ? Math.min(1, (currentTime - 0.08) / (0.24 - 0.08)) : 0,
            transform: currentTime > 0.08 ? "translateY(0)" : "translateY(40px)",
            transition: prefersReducedMotion ? "none" : "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          <div className="bg-slate-950/85 backdrop-blur-md text-white border border-white/15 rounded-[8u] p-[20u] shadow-2xl">
            {PROCESS_STEPS.map((step, index) => {
              const isActive = getActiveStepIndex(currentTime) === index;
              const isExpanded = currentTime >= index * 0.15 - 0.05;

              return (
                <div key={step.id} className="mb-4 last:mb-0">
                  <div
                    className="grid transition-all duration-[450ms]"
                    style={{
                      gridTemplateRows: isExpanded ? "1fr" : "0fr",
                      opacity: isActive ? 1 : 0.72,
                    }}
                  >
                    <div className="flex items-start gap-[12u]">
                      <div
                        className="flex-shrink-0 w-[36u] h-[36u] flex items-center justify-center font-semibold"
                        style={{
                          fontSize: "12.5u",
                          borderRadius: isActive ? "6u" : "50%",
                          backgroundColor: isActive ? "var(--color-primary)" : "transparent",
                          color: isActive ? "var(--color-background)" : "var(--color-muted-foreground)",
                          border: isActive ? "none" : "1px solid var(--color-border)",
                        }}
                      >
                        {step.id}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3
                          className="text-[var(--color-foreground)] font-medium"
                          style={{
                            fontSize: isActive ? "18u" : "12.5u",
                            transition: "font-size 0.3s ease",
                          }}
                        >
                          {step.title}
                        </h3>
                        <p
                          className="text-[var(--color-muted-foreground)] mt-[6u] border-l border-[var(--color-border)] pl-[12u]"
                          style={{
                            fontSize: "18u",
                            maxHeight: isExpanded ? "6em" : "0",
                            opacity: isExpanded ? 1 : 0,
                            transition: "max-height 0.45s ease, opacity 0.3s ease",
                            overflow: "hidden",
                          }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}