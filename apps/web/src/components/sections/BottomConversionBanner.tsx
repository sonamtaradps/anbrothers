"use client";

import Link from "next/link";
import { Phone, FileCheck, ArrowRight, Shield, Award, Truck, Wrench, MessageCircle } from "lucide-react";
import { cn } from "@workspace/ui/lib/utils";
import ViewportVideo from "@/components/ui/ViewportVideo";

const patternSvg = `<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="#ffffff" fill-opacity="0.02"><path d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/></g></g></svg>`;

function patternToUrl(svg: string) {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export default function BottomConversionBanner() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-foreground)] border-t border-[var(--color-border)] py-16 md:py-24 lg:py-28 scroll-mt-24" id="conversion-banner">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--color-primary)]/5 via-transparent to-transparent" />
      <div className={`absolute inset-0 bg-[url("data:image/svg+xml,${patternToUrl(patternSvg)}")] opacity-50`} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-6xl">
          {/* Video Showcase - Fleet Readiness */}
          <div className="relative aspect-video w-full max-w-4xl mx-auto mb-10 md:mb-12 rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-border)]">
            <ViewportVideo src="/media/section-fleet.mp4" />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
            {/* Content overlay */}
            <div className="absolute inset-0 flex items-end p-6 md:p-10 pointer-events-none">
              <div className="w-full pointer-events-auto">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 text-white/80 text-xs md:text-sm font-medium uppercase tracking-wider">
                    <Truck className="h-4 w-4 text-[var(--color-primary)]" />
                    <span className="whitespace-nowrap">13 Owned Machinery & Equipment Units</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80 text-xs md:text-sm font-medium uppercase tracking-wider">
                    <Wrench className="h-4 w-4 text-[var(--color-primary)]" />
                    <span className="whitespace-nowrap">24/7 Plant Maintenance</span>
                  </div>
                </div>
                <p className="text-white/70 text-sm md:text-base max-w-xl leading-relaxed">
                  Our owned fleet of compressors, airless spray units, blasting hoppers, and support equipment ensures immediate mobilization and zero rental dependency across Gujarat's industrial corridors.
                </p>
              </div>
            </div>
          </div>

          {/* Trust badges row */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-8 mb-md:mb-10">
            <div className="flex items-center gap-1.5 text-slate-400/80 text-[10px] md:text-xs font-medium uppercase tracking-wider">
              <Shield className="h-3 w-3 md:h-4 md:w-4 text-[var(--color-primary)]" />
              <span className="whitespace-nowrap">ISO 9001 · 14001 · 45001</span>
            </div>
            <div className="w-px h-5 md:h-6 bg-slate-700 hidden sm:block" />
            <div className="flex items-center gap-1.5 text-slate-400/80 text-[10px] md:text-xs font-medium uppercase tracking-wider">
              <Shield className="h-3 w-3 md:h-4 md:w-4 text-[var(--color-primary)]" />
              <span className="whitespace-nowrap">30+ Years Legacy Since 1995</span>
            </div>
          </div>

          {/* Main headline */}
          <h2 className="mb-5 mb-md:mb-6 text-center font-display text-2.5xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-[1.1]">
            Ready for Industrial Excellence?
          </h2>

          {/* Subheadline */}
          <p className="mb-8 mb-md:mb-10 text-center text-base md:text-lg text-slate-300/80 max-w-2xl mx-auto leading-relaxed">
            Contact our team for immediate assistance with your painting, blasting, or maintenance needs across Gujarat's industrial corridors.
          </p>

          {/* Action Buttons - Call, WhatsApp, Quote */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-10 md:mb-12">
            <Link
              href="tel:+919725013450"
              className="group w-full sm:w-auto px-6 md:px-7 py-3 text-sm md:text-base font-semibold text-[var(--color-foreground)] shadow-lg transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-[var(--color-primary)]/30 flex items-center justify-center gap-1.5 rounded-full bg-white"
            >
              <Phone className="h-4 w-4 group-hover:animate-bounce" />
              Call: +91 97250 13450
            </Link>
            <a
              href="https://wa.me/919725013450"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto px-6 md:px-7 py-3 text-sm md:text-base font-semibold text-[var(--color-foreground)] shadow-lg transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-[var(--color-primary)]/30 flex items-center justify-center gap-1.5 rounded-full bg-white"
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0" />
              WhatsApp: +91 97250 13450
            </a>
            <Link
              href="/contact"
              className="group w-full sm:w-auto px-6 md:px-7 py-3 text-sm md:text:base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-teal-700 hover:shadow-teal-600/40 flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-primary)] whitespace-nowrap flex-nowrap"
            >
              <FileCheck className="h-4 w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">Get a Quote</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </Link>
          </div>

          {/* Secondary trust indicators */}
          <div className="mt-10 mt-md:mt-12 pt-6 pt-md:pt-8 border-t border-slate-800">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
              <div className="p-3">
                <div className="text-1.5xl md:text-2xl font-bold font-mono text-[var(--color-primary)]">24/7</div>
                <div className="mt-1 text-[9px] md:text-xs text-slate-400 uppercase tracking-wider">Emergency Response</div>
              </div>
              <div className="p-3">
                <div className="text-1.5xl md:text-2xl font-bold font-mono text-[var(--color-primary)]">Pan-India</div>
                <div className="mt-1 text-[9px] md:text-xs text-slate-400 uppercase tracking-wider">Mobilization Capability</div>
              </div>
              <div className="p-3">
                <div className="text-1.5xl md:text-2xl font-bold font-mono text-[var(--color-primary)]">Zero</div>
                <div className="mt-1 text-[9px] md:text-xs text-slate-400 uppercase tracking-wider">Safety Incidents</div>
              </div>
              <div className="p-3">
                <div className="text-1.5xl md:text-2xl font-bold font-mono text-[var(--color-primary)]">100%</div>
                <div className="mt-1 text-[9px] md:text-xs text-slate-400 uppercase tracking-wider">ISO Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}