"use client";

import { cn } from "@workspace/ui/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  variant?: "default" | "navbar" | "footer";
}

const sizeStyles = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-18 h-18",
};

const textSizeStyles = {
  sm: "text-[11u]",
  md: "text-[16u]",
  lg: "text-[20u]",
};

const taglineSizeStyles = {
  sm: "text-[5u]",
  md: "text-[6.5u]",
  lg: "text-[8u]",
};

export default function BrandLogo({
  className,
  size = "md",
  showTagline = true,
  variant = "default",
}: BrandLogoProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1.5 transition-transform duration-300 ease-out",
        "perspective-[1000px]",
        "hover:rotate-x-[8deg] hover:rotate-y-[-6deg] hover:scale-[1.02]",
        className
      )}
      style={{
        transformStyle: "preserve-3d",
      } as React.CSSProperties}
    >
      {/* ANB Monogram Emblem - Precision-engineered geometric interlocking I-beam / shield geometry */}
      <svg
        viewBox="0 0 120 120"
        className={cn(sizeStyles[size], "select-none transform-gpu", "transition-transform duration-300 ease-out")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        role="img"
        aria-label="A.N. Brothers Industrial Logo"
      >
        {/* Safety Amber precision accent - center crosshair */}
        <circle cx="60" cy="60" r="8" fill="#D97706" />

        {/* Outer structural shield frame - Deep Slate */}
        <path
          d="M60 10 C33.5 10 12 30.5 12 56 C12 70.5 24 85 42 95 L60 112 L78 95 C96 85 108 70.5 108 56 C108 30.5 86.5 10 60 10 Z"
          stroke="#0F172A"
          strokeWidth="3"
          fill="none"
        />

        {/* Inner protective shield - Industrial Teal */}
        <path
          d="M60 18 C43.5 18 30 30.5 30 47 C30 55.5 38 64 49 69.5 L60 80 L71 69.5 C82 64 90 55.5 90 47 C90 30.5 76.5 18 60 18 Z"
          stroke="#0D9488"
          strokeWidth="2.5"
          fill="none"
        />

        {/* I-Beam vertical web (structural steel) - Deep Slate */}
        <rect x="55" y="22" width="10" height="70" fill="#0F172A" rx="1" />

        {/* I-Beam top flange - Deep Slate */}
        <rect x="40" y="22" width="40" height="8" fill="#0F172A" rx="1" />

        {/* I-Beam bottom flange - Deep Slate */}
        <rect x="40" y="84" width="40" height="8" fill="#0F172A" rx="1" />

        {/* I-Beam horizontal connector (A-N-B crossbars) - Industrial Teal */}
        <rect x="32" y="48" width="56" height="4" fill="#0D9488" rx="1" />
        <rect x="32" y="68" width="56" height="4" fill="#0D9488" rx="1" />

        {/* Precision rivets - Safety Amber accent */}
        <circle cx="36" cy="50" r="2" fill="#D97706" />
        <circle cx="84" cy="50" r="2" fill="#D97706" />
        <circle cx="36" cy="70" r="2" fill="#D97706" />
        <circle cx="84" cy="70" r="2" fill="#D97706" />
      </svg>

      {/* Typography */}
      <div className="flex flex-col items-center text-center leading-tight transition-transform duration-300 ease-out">
        <span
          className={cn(
            "font-display font-bold tracking-[0.06em] text-[var(--color-foreground)]",
            textSizeStyles[size]
          )}
        >
          A.N. BROTHERS
        </span>
        {showTagline && (
          <span
            className={cn(
              "font-mono font-medium uppercase tracking-[0.15em] text-[var(--color-primary)]",
              taglineSizeStyles[size]
            )}
          >
            EST. 1995 LEGACY
          </span>
        )}
      </div>
    </div>
  );
}