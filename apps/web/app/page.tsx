"use client";

import { company } from "@/data/company"
import Link from "next/link"
import { Download, Phone, FileCheck, Award, Shield, CheckCircle, ArrowRight } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import dynamic from "next/dynamic"

const IndustrialSurfaceHero3D = dynamic(() => import("@/components/three/IndustrialSurfaceHero3D"), { ssr: false })
const AuthorityMetricsRail = dynamic(() => import("@/components/sections/AuthorityMetricsRail"), { ssr: false })
const ClientsShowcase = dynamic(() => import("@/components/sections/ClientsShowcase"), { ssr: false })
const ServicesCards = dynamic(() => import("@/components/sections/ServicesCards"), { ssr: false })
const BottomConversionBanner = dynamic(() => import("@/components/sections/BottomConversionBanner"), { ssr: false })

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col w-full overflow-x-clip">
      {/* Section 1: Hero - Split layout (Norva Staffing Hero left + Axle Journey right) */}
      <section className="relative w-full min-w-0 overflow-hidden pt-16 pb-20 md:pb-28 lg:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* LEFT: Content Column (Norva Staffing Hero style) */}
            <div className="min-w-0 w-full max-w-full pt-4 lg:pt-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
                <svg className="h-3 w-3 text-teal-400" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/>
                  <line x1="12" y1="22" x2="12" y2="2"/>
                  <circle cx="12" cy="8.5" r="1.5"/>
                </svg>
                ISO 9001 · 14001 · 45001 Certified Contractor
              </div>

              <h1 className="mb-6 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] text-slate-900 tracking-tight">
                Industrial Painting, Sandblasting & Protective Coating Contractors
              </h1>

              <p className="mb-8 max-w-xl text-lg text-slate-600 leading-relaxed">
                {company.legacy.statement} Serving Bharuch, Ankleshwar GIDC, Dahej SEZ, Jhagadia & Surat Since 1995 — Specialized in Anti-Corrosive Epoxy/PU Coatings, Abrasive Sandblasting & 24/7 Plant Maintenance.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-white bg-teal-600 shadow-lg transition-all hover:bg-teal-700 hover:shadow-xl"
                >
                  Explore Services
                </Link>
                <Link
                  href="/AN-Brothers-Company-Profile.pdf"
                  download="AN-Brothers-Company-Profile.pdf"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-teal-600 bg-white shadow-lg ring-1 ring-slate-200 transition-all hover:bg-slate-50"
                >
                  <Download className="h-4 w-4" />
                  Download Company Profile
                </Link>
              </div>
            </div>

            {/* RIGHT: Scroll-Driven 3D Hero (Axle Journey style) */}
            <div className="w-full max-w-full min-w-0 lg:sticky lg:top-20 flex justify-center">
              <div className="w-full max-w-[560px]">
                <IndustrialSurfaceHero3D />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Authority Metrics Rail (Arc Summit style) */}
      <div id="metrics" tabIndex={-1}><AuthorityMetricsRail /></div>

      {/* Section 3: Clients Showcase (Arc Summit style) */}
      <ClientsShowcase />

      {/* Section 4: Services Cards (Arc Summit style) */}
      <ServicesCards />

      {/* Section 5: Bottom Conversion Banner (Arc Summit style) */}
      <BottomConversionBanner />
    </div>
  )
}