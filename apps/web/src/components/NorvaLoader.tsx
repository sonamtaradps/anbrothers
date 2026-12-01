"use client";

import { useEffect, useState } from "react";

interface NorvaLoaderProps {
  onVideoLoaded?: () => void;
  prefersReducedMotion?: boolean;
}

export default function NorvaLoader({ onVideoLoaded, prefersReducedMotion = false }: NorvaLoaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // Fade out .6s after 350ms from video load, or after 3.5s max
    const handleVideoLoaded = () => {
      setVideoLoaded(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 350 + 600); // 350ms delay + 600ms fade
      return () => clearTimeout(timer);
    };

    if (onVideoLoaded) {
      // Listen for video loaded event
      const handleLoad = () => {
        handleVideoLoaded();
        onVideoLoaded();
      };
      window.addEventListener("norva-video-loaded", handleLoad);
      return () => window.removeEventListener("norva-video-loaded", handleLoad);
    }

    // Fallback: 3.5s max
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, [onVideoLoaded]);

  // Listen for video loaded from ScrollScrubbedHero
  useEffect(() => {
    const handleLoad = () => {
      setVideoLoaded(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 950); // 350ms + 600ms fade
      return () => clearTimeout(timer);
    };
    window.addEventListener("norva-video-loaded", handleLoad);
    return () => window.removeEventListener("norva-video-loaded", handleLoad);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-canvas)]"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.6s ease",
        pointerEvents: isVisible ? "auto" : "none",
      }}
    >
      <div className="relative" style={{ width: "200u", height: "200u" }}>
        {/* Wide dotted ellipse */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 200"
          className="absolute inset-0"
          fill="none"
        >
          <ellipse
            cx="100"
            cy="100"
            rx="90"
            ry="50"
            stroke="rgba(63, 216, 255, 0.4)"
            strokeWidth="1"
            strokeDasharray="8 12"
            style={{
              animation: prefersReducedMotion ? "none" : "spin 1.6s ease-in-out infinite",
            }}
          />
        </svg>

        {/* Circular dotted ellipse */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 200"
          className="absolute inset-0"
          fill="none"
        >
          <circle
            cx="100"
            cy="100"
            r="60"
            stroke="rgba(63, 216, 255, 0.3)"
            strokeWidth="1"
            strokeDasharray="6 10"
            style={{
              animation: prefersReducedMotion ? "none" : "spin 1.6s ease-in-out infinite reverse",
            }}
          />
        </svg>

        {/* Mark - six cyan squares in a ring + lime chevron */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: prefersReducedMotion ? "none" : "spin 1.6s ease-in-out infinite",
            transformOrigin: "center center",
          }}
        >
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
          >
            {/* 6 cyan squares in a ring */}
            <g>
              {[...Array(6)].map((_, i) => {
                const angle = (i * 60 - 90) * Math.PI / 180;
                const r = 40;
                const x = 60 + r * Math.cos(angle) - 6;
                const y = 60 + r * Math.sin(angle) - 6;
                const rotation = (angle * 180 / Math.PI) + 45;

                return (
                  <rect
                    key={i}
                    x={x}
                    y={y}
                    width={12}
                    height={12}
                    fill="#3fd8ff"
                    rx="2"
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transformOrigin: `${x + 6}px ${y + 6}px`,
                    }}
                  />
                );
              })}
            </g>

            {/* Lime chevron in center */}
            <path
              d="M45 60 L60 75 L75 60"
              stroke="#c6ff2e"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>

        {/* CSS Animations injected via style tag */}
        <style dangerouslySetInnerHTML={{
          __html: `
            @keyframes norva-spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `
        }} />
      </div>
    </div>
  );
}