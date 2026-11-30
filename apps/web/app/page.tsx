"use client";

import { company } from "@/data/company"
import Link from "next/link"
import { Download, Phone, FileCheck, Award, Shield, CheckCircle, ArrowRight } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import dynamic from "next/dynamic"

const IndustrialSurfaceHero3D = dynamic(() => import("@/components/three/IndustrialSurfaceHero3D"), { ssr: false })
const CoatingLayers3D = dynamic(() => import("@/components/three/CoatingLayers3D"), { ssr: false })

// Authority Metrics Strip - verified numbers (30+ Years | 15,00,000+ | 3,000+ Tons | ISO Certified)
function AuthorityMetrics() {
  return (
    <section className="py-12 md:py-16 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row gap-6 sm:justify-center items-center">
            <div className="flex flex-col items-center text-slate-900 text-sm">
              <div className="text-3xl sm:text-4xl font-bold font-mono text-teal-600">30+ Years</div>
              <div className="text-xs uppercase tracking-widest text-teal-600/70">Industrial Legacy (Since 1995)</div>
            </div>
            <div className="h-8 w-px bg-slate-200 sm:w-px sm:h-8 hidden sm:block" />
            <div className="flex flex-col items-center text-slate-900 text-sm">
              <div className="text-3xl sm:text-4xl font-bold font-mono text-teal-600">15,00,000+</div>
              <div className="text-xs uppercase tracking-widest text-teal-600/70">Sq. Ft. Coated (Spectrum Verified)</div>
            </div>
            <div className="h-8 w-px bg-slate-200 sm:w-px sm:h-8 hidden sm:block" />
            <div className="flex flex-col items-center text-slate-900 text-sm">
              <div className="text-3xl sm:text-4xl font-bold font-mono text-teal-600">3,000+ Tons</div>
              <div className="text-xs uppercase tracking-widest text-teal-600/70">Grit Blasting (NPICSL Verified)</div>
            </div>
            <div className="h-8 w-px bg-slate-200 sm:w-px sm:h-8 hidden sm:block" />
            <div className="flex flex-col items-center text-slate-900 text-sm">
              <div className="text-3xl sm:text-4xl font-bold font-mono text-teal-600">ISO Certified</div>
              <div className="text-xs uppercase tracking-widest text-teal-600/70">9001 · 14001 · 45001 Standards</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Preview card component
function PreviewCard({ title, href, description }: { title: string; href: string; description: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-teal-600/30"
    >
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-600">
          {title}
        </h3>
        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-teal-600" />
      </div>
      <p className="text-sm text-slate-600">{description}</p>
    </Link>
  )
}

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col w-full overflow-x-clip">
      {/* Section 1: Hero - Full width, split layout on desktop */}
      <section className="relative w-full min-w-0 overflow-hidden pt-16 pb-20 md:pb-28 lg:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* LEFT: Content */}
            <div className="min-w-0 w-full max-w-full">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
                <svg className="h-3 w-3 text-teal-400" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/>
                  <line x1="12" y1="22" x2="12" y2="2"/>
                  <circle cx="12" cy="8.5" r="1.5"/>
                </svg>
                ISO Certified Contractor
              </div>

              <h1 className="mb-6 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-slate-900 tracking-tight">
                Industrial Painting, Sandblasting & Protective Coating Contractors
              </h1>

              <p className="mb-8 max-w-xl text-lg text-slate-600 leading-relaxed">
                {company.legacy.statement} Serving Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat Since 1995 — Specialized in Anti-Corrosive Epoxy/PU Coatings, SA 2.5 Abrasive Blasting & 24/7 Plant Maintenance.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className="rounded-full bg-teal-600 px-8 py-3 text-sm font-medium text-white shadow-lg transition-all hover:bg-teal-700 hover:shadow-xl w-full sm:w-auto"
                >
                  Explore Services
                </Link>
                <Link
                  href="/AN-Brothers-Company-Profile.pdf"
                  download="AN-Brothers-Company-Profile.pdf"
                  className="rounded-full bg-teal-600 px-8 py-3 text-sm font-medium text-white shadow-lg transition-all hover:bg-teal-700 hover:shadow-xl w-full sm:w-auto"
                >
                  <Download className="h-4 w-4 mr-2 inline-block" />Download Company Profile
                </Link>
              </div>
            </div>

            {/* RIGHT: Scroll-Driven 3D Hero */}
            <div className="w-full max-w-full min-w-0 lg:sticky lg:top-20">
              <IndustrialSurfaceHero3D />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Authority Metrics Strip */}
      <AuthorityMetrics />

      {/* Section 3: Some of Our Clients Marquee */}
      <section className="w-full min-w-0 overflow-hidden py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-6 text-center font-display text-3xl md:text-4xl font-bold text-slate-900">
              Some of Our Clients
            </h2>
            <div className="text-center mb-10">
              <p className="text-xs uppercase tracking-wider text-teal-600">
                TRUSTED ACROSS GUJARAT'S INDUSTRIAL CORRIDORS
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 w-full max-w-full min-w-0">
              {company.clients.map((client: string) => (
                <div
                  key={client}
                  className="flex items-center justify-center rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:shadow-lg transition-all pointer-events-auto w-full max-w-full min-w-0"
                >
                  <span className="text-xs font-medium text-teal-600">
                    {client.split(" ")[0]}
                  </span>
                  <span className="text-xs font-medium text-slate-500 ml-2">
                    {client.includes("Spectrum") ? "Chemicals • Palsana, Surat" :
                     client.includes("Garden Silk") || client.includes("Surat Textile") ? "Textiles • Surat" :
                     client.includes("NPICSL") ? "Engineering • Jhagadia GIDC" :
                     client.includes("Shree Technika") ? "Engineering • Jhagadia" :
                     client.includes("General Engineering") ? "Engineering • Bharuch" :
                     client.includes("Ravi Engineering") ? "Engineering" :
                     client.includes("UMA Engineering") ? "Engineering • Jhagadia GIDC" :
                     client.includes("Adarsh Construction") ? "Construction • Surat" :
                     client.includes("Unique Enterprise") ? "Enterprise" : "Industrial"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Industrial Coating & Surface Preparation Services */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-28 w-full min-w-0">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center font-display text-3xl md:text-4xl font-bold text-slate-900">
            Core Industrial Coating & Surface Preparation Services
          </h2>
          <p className="mb-10 text-center text-sm text-slate-600 max-w-2xl mx-auto">
            End-to-end corrosion protection, abrasive blasting, and annual maintenance contracts engineered for chemical, dye, textile, and heavy engineering plants.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 w-full max-w-full min-w-0">
            <PreviewCard
              title="Industrial Painting"
              href="/services/industrial-painting"
              description="Protective coatings for machinery, structures, and facilities with certified ISO standards."
            />
            <PreviewCard
              title="Abrasive Sandblasting"
              href="/services/sandblasting"
              description="Precision surface preparation for steel, concrete, and industrial components."
            />
            <PreviewCard
              title="Project & Maintenance"
              href="/services/project-maintenance"
              description="Annual contracts and turnkey industrial projects with 24/7 support."
            />
          </div>
        </div>
      </section>

      {/* Section 5: 3-Coat Industrial Corrosion Protection Architecture - Full section with 2-col layout */}
      <CoatingLayers3D />

      {/* Section 6: Bottom CTA Banner */}
      <section className="bg-slate-50 border-t border-slate-200 py-16 md:py-20 w-full min-w-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4 font-display text-2xl md:text-3xl font-bold text-slate-900">
            Ready for Industrial Excellence?
          </h2>
          <p className="mb-8 text-sm text-slate-600 max-w-xl mx-auto">
            Contact our team for immediate assistance with your painting, blasting, or maintenance needs.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="tel:+919725013450"
              className="rounded-full bg-white px-8 py-3 text-sm font-medium text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-teal-600 hover:text-white hover:ring-teal-600 w-full sm:w-auto"
            >
              <Phone className="h-4 w-4 mr-2 inline-block" />Call Partner
            </Link>
            <Link
              href="/clients#appreciation-letters"
              className="rounded-full bg-teal-600 px-8 py-3 text-sm font-medium text-white shadow-lg transition-all hover:bg-teal-700 w-full sm:w-auto"
            >
              <FileCheck className="h-4 w-4 mr-2 inline-block" />Appreciation Letters from Our Clients
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}