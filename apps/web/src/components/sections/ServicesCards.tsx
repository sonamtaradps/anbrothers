"use client";

import Link from "next/link";
import { cn } from "@workspace/ui/lib/utils";
import { ArrowRight, Brush, Wind, Wrench, Home } from "lucide-react";

const SERVICES = [
  {
    title: "Industrial Painting Services",
    href: "/services/industrial-painting",
    description: "High-performance anti-corrosive coatings, large-scale industrial painting, advanced color matching, and full project estimating to maintenance programs.",
    icon: Brush,
    badge: "Protective Coatings",
  },
  {
    title: "Sandblasting Services",
    href: "/services/sandblasting",
    description: "State-of-the-art abrasive sandblasting using high-quality manmade abrasives to remove rust, scale, and contaminants for a clean, consistent metal blast profile.",
    icon: Wind,
    badge: "Surface Preparation",
  },
  {
    title: "Project Work & Maintenance Work",
    href: "/services/project-maintenance",
    description: "Turnkey project planning, management, execution, and monitoring alongside facility and equipment inspections, repairs, upgrades, and replacements.",
    icon: Wrench,
    badge: "24/7 Plant Support",
  },
  {
    title: "Residential Painting Work",
    href: "/services/residential-painting",
    description: "Complete surface preparation, priming, and durable interior/exterior finishes for homes, apartments, bungalows, and villas.",
    icon: Home,
    badge: "Interior & Exterior",
  },
] as const;

function ServiceCard({ service }: { service: typeof SERVICES[number] }) {
  const Icon = service.icon;
  return (
    <Link
      href={service.href}
      className="group relative flex flex-col h-full rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-teal-600/30 hover:-translate-y-1"
    >
      {/* Top badge */}
      <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-teal-600/10 px-3 py-1 text-[11px] font-semibold text-teal-600 ring-1 ring-teal-600/20">
        {service.badge}
      </div>

      {/* Icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
        <Icon className="h-6 w-6" />
      </div>

      {/* Title */}
      <h3 className="mb-3 font-display text-xl md:text-2xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
        {service.title}
      </h3>

      {/* Description */}
      <p className="flex-1 text-sm md:text-base text-slate-600 leading-relaxed mb-5">
        {service.description}
      </p>

      {/* CTA */}
      <div className="flex items-center gap-2 text-teal-600 font-medium text-sm group-hover:gap-3 transition-all">
        <span>View Details</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

export default function ServicesCards() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 scroll-mt-24" id="services">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Industrial Painting, Sandblasting, Project & Maintenance, and Residential Painting services across Gujarat.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-full min-w-0">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}