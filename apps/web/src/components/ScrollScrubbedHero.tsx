"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@workspace/ui/lib/utils";

// 4-step process list grounded in Company Profile 8.0
const PROCESS_STEPS = [
  {
    id: "01",
    title: "Site Survey & Estimating",
    description: "Comprehensive technical assessment and project estimating tailored to chemical plants, structural steel, and industrial facilities across Gujarat's GIDC corridors.",
  },
  {
    id: "02",
    title: "Abrasive Sandblasting",
    description: "Surface preparation using our owned compressors, hoppers, and high-quality manmade abrasives to strip rust and contaminants for a clean, consistent blast profile.",
  },
  {
    id: "03",
    title: "High-Performance Protective Coating",
    description: "Large-scale industrial painting with electric and airless spraying systems, advanced color matching, and long-lasting corrosion protection.",
  },
  {
    id: "04",
    title: "24/7 Plant Maintenance & Supervision",
    description: "Direct on-site supervision by experienced engineers and supervisors—delivering round-the-clock shutdown support, inspections, and ongoing maintenance.",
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
  const [videoSrc, setVideoSrc] = useState<string>("/media/hero-glide-720p.mp4");
  const [currentTime, setCurrentTime] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Set video source based on viewport width
  useEffect(() => {
    const getVideoSrc = () => {
      if (typeof window === "undefined") return "/media/hero-glide-720p.mp4";
      return window.innerWidth > 900 ? "/media/hero-glide-1080p.mp4" : "/media/hero-glide-720p.mp4";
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

  // Scroll handling with requestAnimationFrame
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let animationFrameId: number;
    let cur = 0;

    const handleScroll = () => {
      if (!section || !videoRef.current) return;

      const trackTop = section.offsetTop;
      const trackHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;

      // Normalized scroll progress 0 to 1
      const p = clamp(0, (window.scrollY - trackTop) / (trackHeight - windowHeight), 1);
      setCurrentTime(p);

      const video = videoRef.current;
      const duration = video.duration || 0;

      if (duration === 0) return;

      // Target time based on scroll progress
      // Reserve 1/48 second buffer for smoothing
      const target = p * Math.max(0, duration - 1 / 48);

      // Smooth interpolation
      if (prefersReducedMotion) {
        // Snap directly without smoothing
        if (video.readyState >= 2 && !video.seeking) {
          video.currentTime = target;
          cur = target;
        }
      } else {
        cur += (target - cur) * 0.2;
        if (video.readyState >= 2 && !video.seeking && Math.abs(cur - video.currentTime) > 1 / 60) {
          video.currentTime = cur;
        }
      }
    };

    const raf = () => {
      handleScroll();
      animationFrameId = requestAnimationFrame(raf);
    };

    // Handle seeked event to resync
    const handleSeeked = () => {
      if (videoRef.current) {
        cur = videoRef.current.currentTime;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    if (videoRef.current) {
      videoRef.current.addEventListener("seeked", handleSeeked);
    }

    raf();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (videoRef.current) {
        videoRef.current.removeEventListener("seeked", handleSeeked);
      }
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [prefersReducedMotion]);

  // Active step based on scroll progress
  const activeStepIndex = Math.min(
    Math.floor(currentTime * 4 / 0.82) + 1,
    3
  );

  return (
    <section ref={sectionRef} id="hero-track" className="relative h-[420vh] w-full">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-slate-950">
        {/* Video element */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/media/hero-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Readability Scrim */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-slate-950/70 via-slate-950/25 to-slate-950/80" />

        {/* Hero Copy - Centered Top Stage */}
        <div
          className="absolute top-24 sm:top-28 left-0 right-0 px-4 text-center max-w-4xl mx-auto pointer-events-none"
          style={{
            transform: currentTime < 0.12
              ? "translate3d(0, 0, 0) rotateX(0deg) scale(1)"
              : `translate3d(0, ${-34 * easeInOutQuad(clamp(0, currentTime / 0.38, 1))}vh, 0) rotateX(${62 * easeInOutQuad(clamp(0, currentTime / 0.38, 1))}deg) scale(${1 - 0.12 * easeInOutQuad(clamp(0, currentTime / 0.38, 1))})`,
            opacity: currentTime < 0.12 ? 1 : Math.max(0, 1 - (currentTime - 0.12) / 0.5),
            transformOrigin: "bottom center",
            pointerEvents: "auto",
          }}
        >
          {/* Pill badge */}
          <div className="mb-6 inline-block px-4 py-1.5 rounded-full bg-teal-600/15 text-xs font-semibold text-teal-600 border border-teal-600/20">
            ISO 9001:2015 · 14001:2015 · 45001:2018 Certified Contractor
          </div>

          {/* Headline */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] mb-4">
            Industrial Painting, Sandblasting & Protective Coating Contractors
          </h1>

          {/* Sub-headline */}
          <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8">
            Continuing 30+ years of legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
            <a
              href="#services"
              className="whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-colors"
            >
              Explore Services
            </a>
            <a
              href="/AN-Brothers-Company-Profile.pdf"
              download="AN-Brothers-Company-Profile.pdf"
              className="whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-teal-600 bg-white hover:bg-slate-50 transition-colors"
            >
              Download Company Profile
            </a>
          </div>
        </div>

        {/* Scroll Cue */}
        <div
          className="absolute bottom-16 left-0 right-0 flex justify-center pointer-events-none"
          style={{
            opacity: clamp(0, 1 - (currentTime - 0.04) / (0.12 - 0.04), 1),
            visibility: currentTime > 0.04 ? "visible" : "hidden",
          }}
        >
          <span className="text-xs font-medium text-slate-300 tracking-wider">
            SCROLL TO EXPLORE OUR EXECUTION PROCESS
          </span>
        </div>

        {/* 4-Step Process List */}
        <div
          className="absolute bottom-20 left-4 right-4 sm:right-auto sm:left-8 sm:bottom-10 sm:w-[440px] z-20 pointer-events-none"
          style={{
            opacity: currentTime > 0.1 ? Math.min(1, (currentTime - 0.1) / 0.5) : 0,
            transform: currentTime > 0.1 ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200 p-4 shadow-xl">
            {PROCESS_STEPS.map((step, index) => {
              // Determine active range for each step - step ranges are in the same order as PROCESS_STEPS
              const range: { start: number; end: number } = [
                { start: 0, end: 0.42 },
                { start: 0.42, end: 0.62 },
                { start: 0.62, end: 0.82 },
                { start: 0.82, end: 1 },
              ][index]!;
              const isActive = currentTime >= range.start && currentTime < range.end;
              const isExpanded = isActive || currentTime >= range.start - 0.05;

              return (
                <div key={step.id} className="mb-3 last:mb-0">
                  <div
                    className="grid transition-all duration-500"
                    style={{
                      gridTemplateRows: isExpanded ? "1fr" : "0fr",
                      opacity: isActive ? 1 : 0.7,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-600 text-white text-sm font-bold flex items-center justify-center">
                        {step.id}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                        <p
                          className="text-xs text-slate-600 mt-1"
                          style={{
                            maxHeight: isExpanded ? "3em" : "0",
                            opacity: isExpanded ? 1 : 0,
                            transition: "max-height 0.5s ease, opacity 0.3s ease",
                          }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  {index < PROCESS_STEPS.length - 1 && (
                    <div className="h-px bg-slate-200 ml-9 mt-2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}