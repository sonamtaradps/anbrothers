"use client";

import Link from "next/link";
import { cn } from "@workspace/ui/lib/utils";
import { ArrowRight, Brush, Wind, Wrench, Home } from "lucide-react";
import ViewportVideo from "@/components/ui/ViewportVideo";

const SERVICES = [
  {
    title: "Industrial Painting Services",
    href: "/services/industrial-painting",
    description: "High-performance anti-corrosive coatings, large-scale industrial painting, advanced color matching, and full project estimating to maintenance programs.",
    icon: Brush,
    badge: "Protective Coatings",
    video: "/media/section-coating.mp4",
    scope: "Epoxy · Polyurethane · Zinc-Rich Primers · Airless Spray · DFT Verification",
  },
  {
    title: "Sandblasting Services",
    href: "/services/sandblasting",
    description: "State-of-the-art abrasive sandblasting using high-quality manmade abrasives to remove rust, scale, and contaminants for a clean, consistent metal blast profile.",
    icon: Wind,
    badge: "Surface Preparation",
    video: "/media/section-beam-blasting.mp4",
    scope: "Sa 2.5 / Sa 3 Blast Profile · Premium Manmade Abrasives · Dust Suppression · ISO 8501 / SSPC-SP Compliance",
  },
  {
    title: "Project Work & Maintenance Work",
    href: "/services/project-maintenance",
    description: "Turnkey project planning, management, execution, and monitoring alongside facility and equipment inspections, repairs, upgrades, and replacements.",
    icon: Wrench,
    badge: "24/7 Plant Support",
    video: "/media/section-pipe-blasting.mp4",
    scope: "Turnkey Execution · Shutdown Maintenance · Equipment Upgrades · 24/7 Emergency Response · Plant Inspections",
  },
  {
    title: "Residential Painting Work",
    href: "/services/residential-painting",
    description: "Complete surface preparation, priming, and durable interior/exterior finishes for homes, apartments, bungalows, and villas.",
    icon: Home,
    badge: "Interior & Exterior",
    video: "/media/section-fleet.mp4",
    scope: "Surface Prep & Priming · Interior / Exterior Finishes · Apartments · Bungalows · Villas · Weatherproof Coatings",
  },
] as const;

function ServiceRow({ service, index, reverse }: { service: typeof SERVICES[number]; index: number; reverse: boolean }) {
  const Icon = service.icon;
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      className={cn(
        "relative flex flex-col lg:flex-row gap-8 lg:gap-12 py-16 lg:py-20 min-h-[480px] lg:min-h-[520px]",
        reverse ? "lg:flex-row-reverse" : ""
      )}
      style={{ borderTop: index > 0 ? "1px solid #E2E8F0" : "none" }}
    >
      {/* Video Column - Frameless 16:9 viewport */}
      <div className={cn("relative flex-1 lg:w-1/2 min-h-[360px] lg:min-h-[420px] flex-shrink-0", reverse && "lg:mr-auto")}>
        <div className="absolute inset-0 rounded-xl overflow-hidden">
          <ViewportVideo
            src={service.video}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          />
          {/* Subtle gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/10 pointer-events-none" />
          {/* Badge on video */}
          <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[var(--color-primary)] ring-1 ring-slate-200 shadow-sm">
            {service.badge}
          </div>
        </div>
      </div>

      {/* Content Column - Editorial typography */}
      <div className={cn("flex-1 lg:w-1/2 flex flex-col justify-center px-2 lg:px-8", reverse ? "lg:ml-auto" : "")}>
        {/* Oversized index number */}
        <div className="mb-6 lg:mb-8 flex items-end gap-3">
          <span className="font-mono text-[6rem] lg:text-[8rem] font-bold text-slate-100 leading-none tracking-tight">
            {stepNumber}
          </span>
          <div className="pb-2 lg:pb-3 border-b-2 border-[var(--color-primary)]">
            <span className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Service
            </span>
          </div>
        </div>

        {/* Service Title */}
        <h3 className="mb-4 lg:mb-6 font-display text-3xl lg:text-4xl font-bold text-[var(--color-foreground)] leading-tight tracking-tight">
          {service.title}
        </h3>

        {/* Scope Highlights - Verified Company Profile 8.0 */}
        <div className="mb-6 lg:mb-8 flex flex-wrap gap-2 text-sm text-[var(--color-muted-foreground)]">
          <span className="font-medium text-[var(--color-foreground)]">Scope:</span>
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
            {service.scope}
          </span>
        </div>

        {/* Description */}
        <p className="mb-8 lg:mb-10 text-base lg:text-lg text-[var(--color-muted-foreground)] leading-relaxed max-w-lg">
          {service.description}
        </p>

        {/* CTA Link */}
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 whitespace-nowrap text-base font-semibold text-[var(--color-primary)] hover:gap-3 transition-all duration-300"
        >
          <span className="relative">View Service Details</span>
          <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default function ServicesCards() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 scroll-mt-24" id="services">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-foreground)] tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 lg:mt-6 text-lg lg:text-xl text-[var(--color-muted-foreground)] max-w-3xl mx-auto">
            Industrial Painting, Sandblasting, Project & Maintenance, and Residential Painting services across Gujarat.
          </p>
        </div>

        {/* Architectural Editorial Rows */}
        <div className="space-y-0">
          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.title}
              service={service}
              index={index}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}