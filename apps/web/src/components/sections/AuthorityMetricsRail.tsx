"use client";

import { cn } from "@workspace/ui/lib/utils";

const METRICS = [
  {
    value: "30+",
    label: "Years Industrial Legacy",
    sublabel: "Since 1995",
    icon: "calendar",
  },
  {
    value: "15,00,000+",
    label: "Sq Ft Coated",
    sublabel: "Spectrum Verified",
    icon: "square",
  },
  {
    value: "3,000+",
    label: "Tons Grit Blasted",
    sublabel: "NPICSL Verified",
    icon: "target",
  },
  {
    value: "ISO",
    label: "9001 · 14001 · 45001",
    sublabel: "Certified Standards",
    icon: "award",
  },
] as const;

function MetricItem({ metric }: { metric: typeof METRICS[number] }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center min-w-[160px]">
      <div className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono text-[var(--color-primary)] tracking-tight">
        {metric.value}
      </div>
      <div className="text-sm font-semibold text-[var(--color-foreground)] leading-snug">
        {metric.label}
      </div>
      <div className="text-xs uppercase tracking-widest text-[var(--color-primary)]/70 font-medium">
        {metric.sublabel}
      </div>
    </div>
  );
}

export default function AuthorityMetricsRail() {
  return (
    <section className="py-12 md:py-16 bg-[var(--color-background)] border-y border-[var(--color-border)] scroll-mt-24" id="authority-metrics">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 sm:justify-center items-center">
            {METRICS.map((metric, index) => (
              <div key={index} className="relative">
                <MetricItem metric={metric} />
                {index < METRICS.length - 1 && (
                  <div className="hidden md:block absolute right-[-50%] top-1/2 -translate-y-1/2 w-px h-8 bg-[var(--color-border)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}