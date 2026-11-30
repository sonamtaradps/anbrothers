"use client"

import { company } from "@/data/company"
import { Wrench, Gauge, Droplets, Settings, Briefcase } from "lucide-react"

export default function FleetPage() {
  const equipmentCategories = [
    { name: "Diesel Portable Compressors", count: 3, icon: Engine },
    { name: "Electric Portable Compressors", count: 2, icon: Engine },
    { name: "Screw Electrical Compressor", count: 1, icon: Engine },
    { name: "Blasting Hoppers", count: 7, icon: Droplets },
    { name: "Electric Airless Painting Machines", count: 3, icon: Paintbrush },
    { name: "Airless Painting Machines", count: 5, icon: Paintbrush },
    { name: "Air Storage Tank (500 kg)", count: 1, icon: Tank },
    { name: "Blasting Nozzles (8mm)", count: 4, icon: Nozzle },
    { name: "Blasting Nozzles (6mm)", count: 3, icon: Nozzle },
    { name: "Air Pipes (30 Metre)", count: 5, icon: Pipe },
    { name: "Blasting Pipes (30 Metre)", count: 3, icon: Pipe },
    { name: "Airless Spray Guns", count: 8, icon: Gun },
    { name: "Mechanical Tools & Tackle", count: 1, icon: Briefcase },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
            <Settings className="h-3 w-3" />
            Owned Equipment Fleet
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Owned Tools & Machinery Fleet
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Precision equipment maintained in-house for consistent quality and turnaround
          </p>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-display text-3xl font-bold text-teal-600">
                  {equipmentCategories.reduce((sum, item) => sum + item.count, 0)}
                </h3>
                <p className="text-sm text-slate-500 mt-1">Total Equipment Units</p>
              </div>
              <div className="text-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-display text-3xl font-bold text-teal-600">5</h3>
                <p className="text-sm text-slate-500 mt-1">Equipment Categories</p>
              </div>
              <div className="text-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-display text-3xl font-bold text-teal-600">13</h3>
                <p className="text-sm text-slate-500 mt-1">Individual Equipment Types</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Owned Machinery & Equipment
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {equipmentCategories.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-teal-600/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600/10 text-teal-600">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-slate-900 group-hover:text-teal-600">
                      {item.name}
                    </span>
                  </div>
                  <span className="rounded-full bg-teal-600/10 px-3 py-1 font-bold text-sm text-teal-600">
                    {item.count} Nos
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Icon components
function Engine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M8 14l2-2 4 4 6-6"></path>
    </svg>
  )
}

function Paintbrush({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 22v-3.5c0-1.1-.9-2-2-2v-1"></path>
      <path d="M6 19h12"></path>
      <path d="M14.5 2l.5.5-.5.5L14 4H6"></path>
      <path d="M10 11V2"></path>
      <path d="M8 11v-2"></path>
      <polygon points="14 8 17 11 8 19 4 19"></polygon>
    </svg>
  )
}

function Tank({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="14" width="16" height="4" rx="2"></rect>
      <path d="M4 14v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4"></path>
      <path d="M4 14v-1a4 4 0 0 1 4-4h4"></path>
    </svg>
  )
}

function Nozzle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 20v0"></path>
      <path d="M16 20v-6a4 4 0 0 0-4-4V4a4 4 0 0 0-4 4v6"></path>
      <circle cx="12" cy="14" r="2"></circle>
    </svg>
  )
}

function Pipe({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12 h20"></path>
      <path d="M12 2 v20"></path>
    </svg>
  )
}

function Gun({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h15l5-5v5"></path>
      <line x1="2" y1="12" x2="17" y2="12"></line>
      <path d="M14 19a3 3 0 0 0 3-3v-2a3 3 0 0 0-3-3"></path>
    </svg>
  )
}