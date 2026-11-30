"use client"

import { company } from "@/data/company"
import { Brush, Wind, Wrench, Home, ArrowRight, Calendar, Bell, CreditCard } from "lucide-react"

// Custom icon components
const Chevron = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
)

const SERVICES = [
  {
    title: "Industrial Painting Services",
    description: "High-performance protective coatings against corrosion & rust, large-scale industrial painting, advanced color matching, estimating to maintenance programs",
    icon: Brush,
    href: "/services/industrial-painting",
  },
  {
    title: "Sandblasting Services",
    description: "Steel & metal surface cleaning/preparation using high-quality manmade abrasives for a clean, consistent blast profile",
    icon: Wind,
    href: "/services/sandblasting",
  },
  {
    title: "Project Work & Maintenance Work",
    description: "Turnkey project planning, management, execution, monitoring; equipment & facility inspections, repairs, upgrades, replacements",
    icon: Wrench,
    href: "/services/project-maintenance",
  },
  {
    title: "Residential Painting Work",
    description: "Interior & exterior painting, surface preparation, priming for homes, apartments, bungalows, villas",
    icon: Home,
    href: "/services/residential-painting",
  },
]

const contractTerms = [
  { title: "24/7 Service", description: "Round-the-clock service available as per client requirement", icon: Calendar },
  { title: "Direct Supervision", description: "Work executed under direct client supervision", icon: Bell },
  { title: "Adherence to Standing Orders", description: "Compliance with client standing orders and procedures", icon: Chevron },
  { title: "Annual Renewal", description: "Contracts renewed annually in April", icon: Calendar },
  { title: "Advance Notice", description: "1-month advance notice for termination", icon: Bell },
  { title: "Billing Terms", description: "Monthly billing cleared by the 10th via A/c payee cheque or NEFT/RTGS", icon: CreditCard },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
            <Brush className="h-3 w-3" />
            Core Service Offerings
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Specialized industrial painting, sandblasting, project & maintenance, and residential painting services
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="group flex flex-col h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-teal-600/30"
                >
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-3 py-1 text-[11px] font-semibold text-teal-600 ring-1 ring-teal-600/20">
                    <service.icon className="h-3 w-3" />
                    <span>{service.title.split(' ').slice(0, 3).join(' ')}</span>
                  </div>

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                    <service.icon className="h-6 w-6" />
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="flex-1 text-sm md:text-base text-slate-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <a
                    href={service.href}
                    className="mt-auto inline-flex items-center gap-2 text-teal-600 font-medium text-sm hover:gap-3 transition-all"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contract Terms Section */}
      <section className="mb-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Responsibility & Contract Framework
            </h2>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <p className="text-slate-600 leading-relaxed mb-6 text-center">
                Our contractual framework is designed for clarity and operational excellence:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contractTerms.map((term) => (
                  <div
                    key={term.title}
                    className="group flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 hover:border-teal-600/30 transition-all"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <term.icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900">{term.title}</h4>
                      <p className="text-sm text-slate-500 mt-0.5">{term.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-500">
                  All contracts are renewed annually in April with 1-month advance notice for termination.
                  Monthly billing is cleared by the 10th via A/c payee cheque or NEFT/RTGS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}