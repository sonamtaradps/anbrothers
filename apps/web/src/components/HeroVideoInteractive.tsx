// "use client" is automatically added by Next.js for client components

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Responsive hook
function useWindowSize() {
  const [size, setSize] = useState({ width: 0 });
  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

// Error boundary
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ComponentErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Hero Video Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// Main Hero Video Component - INSTANT LOAD, ZERO DELAY
export default function HeroVideoInteractive() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { width } = useWindowSize();
  const isMobile = width < 768;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const video = videoRef.current;
      if (!container || !video) return;

      // ScrollTrigger drives video playback - scrub syncs video to scroll
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        immediateRender: true,
        onUpdate: (self) => {
          const progress = self.progress;
          setScrollProgress(progress);

          // Sync video playback with scroll progress
          if (video.duration) {
            video.currentTime = progress * video.duration;
          }

          // Update progress text
          const loader = document.getElementById("hero-loader-progress");
          if (loader) loader.textContent = `${Math.round(progress * 100)}%`;
        },
      });

      // Play video immediately on load
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be blocked - user will interact
          video.muted = true;
          video.play().catch(() => {});
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero-video"
      className="relative min-h-[240vh] w-full pt-0 sm:pt-0 overflow-hidden opacity-100"
      aria-label="Interactive Industrial Hero Video"
    >
      {/* Full screen video background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          ref={videoRef}
          className="object-cover w-full h-full"
          poster="/media/hero-poster.jpg"
          playsInline
          muted
          loop
          preload="auto"
        >
          <source src="/media/hero-glide-1080p.mp4" type="video/mp4" />
          <source src="/media/hero-glide-720p.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      </div>

      {/* Content overlay - fully interactive, centered vertically */}
      <div className="relative z-10 flex flex-col lg:flex-row h-screen w-full px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="flex-1 lg:w-1/2 flex flex-col justify-center">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            {/* Triple ISO badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-white/30 shadow-sm mb-6 md:mb-8">
              <span className="font-mono text-xs md:text-sm font-semibold text-[var(--color-primary)] tracking-wider">
                ISO 9001:2015 · 14001:2015 · 45001:2018 Certified
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-display font-bold leading-[0.96] tracking-[-0.03em] text-white mb-6 md:mb-8" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
              Industrial Painting, Sandblasting & Protective Coating
            </h1>

            {/* Sub-headline */}
            <p className="text-white/90 max-w-lg mb-8 md:mb-10 leading-relaxed" style={{ fontSize: "clamp(1rem, 1.4vw, 1.125rem)" }}>
              Continuing 30+ years of family legacy since 1995 across Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-12">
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

            {/* Progress rail - Motionsites style */}
            <div className="relative flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-4 md:mt-6 p-3 md:p-4 bg-white/95 backdrop-blur-md rounded-xl border border-white/30 shadow-lg">
              <div
                className="relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 bg-[var(--color-primary)] text-white shadow-[var(--color-primary)]/30"
              >
                <span className="font-mono text-xs md:text-sm font-bold">01</span>
                <span className="whitespace-nowrap font-medium text-xs md:text-sm hidden sm:inline">Industrial</span>
              </div>
              <div
                className="relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 bg-slate-50 text-slate-400"
              >
                <span className="font-mono text-xs md:text-sm font-bold">02</span>
                <span className="whitespace-nowrap font-medium text-xs md:text-sm hidden sm:inline">Precision</span>
              </div>
              <div
                className="relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 bg-slate-50 text-slate-400"
              >
                <span className="font-mono text-xs md:text-sm font-bold">03</span>
                <span className="whitespace-nowrap font-medium text-xs md:text-sm hidden sm:inline">Legacy</span>
              </div>
            </div>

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
  );
}