"use client";

import { cn } from "@workspace/ui/lib/utils"
import dynamic from "next/dynamic"

const ScrollScrubbedHero = dynamic(() => import("@/components/ScrollScrubbedHero"), { ssr: false })
const AuthorityMetricsRail = dynamic(() => import("@/components/sections/AuthorityMetricsRail"), { ssr: false })
const ClientsShowcase = dynamic(() => import("@/components/sections/ClientsShowcase"), { ssr: false })
const ServicesCards = dynamic(() => import("@/components/sections/ServicesCards"), { ssr: false })
const BottomConversionBanner = dynamic(() => import("@/components/sections/BottomConversionBanner"), { ssr: false })

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col w-full overflow-x-clip">
      {/* Section 1: 420vh Scroll-Scrubbed Video Hero */}
      <ScrollScrubbedHero />

      {/* Section 2: Authority Metrics Rail */}
      <div id="metrics" tabIndex={-1}><AuthorityMetricsRail /></div>

      {/* Section 3: Clients Showcase (All 12 verified clients) */}
      <ClientsShowcase />

      {/* Section 4: Services Cards (The 4 verified services) */}
      <ServicesCards />

      {/* Section 5: Bottom Conversion Banner */}
      <BottomConversionBanner />
    </div>
  )
}