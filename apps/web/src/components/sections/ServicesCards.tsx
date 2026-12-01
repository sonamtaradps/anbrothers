"use client";

import Link from "next/link";
import { cn } from "@workspace/ui/lib/utils";
import { ArrowRight, Brush, Wind, Wrench, Home, X } from "lucide-react";
import ViewportVideo from "@/components/ui/ViewportVideo";
import { useState } from "react";

const SERVICES = [
  {
    title: "Industrial Painting Services",
    href: "/services/industrial-painting",
    description: "High-performance anti-corrosive coatings, large-scale industrial painting, advanced color matching, and full project estimating to maintenance programs.",
    icon: Brush,
    badge: "Protective Coatings",
    video: "/media/section-coating.mp4",
    scope: "Epoxy · Polyurethane · Zinc-Rich Primers · Airless Spray · DFT Verification",
    verifiedMetric: "15,00,000+ Sq. Ft. (Spectrum Dyes, 14 Aug 2024)",
  },
  {
    title: "Sandblasting Services",
    href: "/services/sandblasting",
    description: "State-of-the-art abrasive sandblasting using high-quality manmade abrasives to remove rust, scale, and contaminants for a clean, consistent metal blast profile.",
    icon: Wind,
    badge: "Surface Preparation",
    video: "/media/section-beam-blasting.mp4",
    scope: "Sa 2.5 / Sa 3 Blast Profile · Premium Manmade Abrasives · Dust Suppression · ISO 8501 / SSPC-SP Compliance",
    verifiedMetric: "3,000+ Tons & 1,50,000 Sq. M. (NPICSL, 30 Jul 2024)",
  },
  {
    title: "Project Work & Maintenance Work",
    href: "/services/project-maintenance",
    description: "Turnkey project planning, management, execution, and monitoring alongside facility and equipment inspections, repairs, upgrades, and replacements.",
    icon: Wrench,
    badge: "24/7 Plant Support",
    video: "/media/section-pipe-blasting.mp4",
    scope: "Turnkey Execution · Shutdown Maintenance · Equipment Upgrades · 24/7 Emergency Response · Plant Inspections",
    verifiedMetric: "Triple ISO 9001/14001/45001",
  },
  {
    title: "Residential Painting Work",
    href: "/services/residential-painting",
    description: "Complete surface preparation, priming, and durable interior/exterior finishes for homes, apartments, bungalows, and villas.",
    icon: Home,
    badge: "Interior & Exterior",
    video: "/media/section-fleet.mp4",
    scope: "Surface Prep & Priming · Interior / Exterior Finishes · Apartments · Bungalows · Villas · Weatherproof Coatings",
    verifiedMetric: "30+ Years Legacy (Since 1995)",
  },
] as const;

interface ServiceRowProps {
  service: typeof SERVICES[number];
  index: number;
  reverse: boolean;
  onClick: () => void;
}

function ServiceRow({ service, index, reverse, onClick }: ServiceRowProps) {
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      onClick={onClick}
      className={cn(
        "relative flex flex-col lg:flex-row gap-8 lg:gap-12 py-16 lg:py-20 min-h-[480px] lg:min-h-[520px] cursor-pointer transform transition-transform duration-300 hover:scale-102",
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

        {/* Verified Metric - Company Profile 8.0 */}
        <div className="mb-6 lg:mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-sm font-semibold text-[var(--color-foreground)]">
            <span className="font-mono text-xs tracking-wider">Verified:</span>
            <span className="font-mono text-xs">{service.verifiedMetric}</span>
          </span>
        </div>

        {/* Scope Highlights */}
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
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <span className="relative">View Service Details</span>
          <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default function ServicesCards() {
  const [modalService, setModalService] = useState<typeof SERVICES[number] | null>(null);

  const handleServiceClick = (service: typeof SERVICES[number]) => {
    setModalService(service);
  };

  const closeModal = () => {
    setModalService(null);
  };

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
              onClick={() => handleServiceClick(service)}
            />
          ))}
        </div>
      </div>

      {/* Project Gallery Modal */}
      {modalService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div className="relative w-full max-w-4xl mx-4 overflow-hidden rounded-xl bg-white shadow-2xl">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg transition-all duration-200"
            >
              <X className="h-5 w-5 text-slate-700" />
            </button>
            <div className="aspect-video w-full">
              <ViewportVideo src={modalService.video} />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[var(--color-foreground)] mb-3">
                {modalService.title}
              </h3>
              <p className="text-[var(--color-muted-foreground)] mb-4">
                {modalService.description}
              </p>
              <div className="flex flex-wrap gap-2 text-sm mb-4">
                <span className="font-medium text-[var(--color-foreground)]">Scope:</span>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                  {modalService.scope}
                </span>
              </div>
              <div className="flex items-center justify-end gap-3">
                <Link
                  href={modalService.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[var(--color-foreground)] bg-slate-100 hover:bg-slate-200 rounded-full transition-all duration-200"
                  onClick={closeModal}
                >
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}