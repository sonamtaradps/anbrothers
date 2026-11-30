"use client"

import { company } from "@/data/company"

export default function FleetPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 font-display text-4xl font-bold text-foreground">Our Fleet & Machinery</h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {company.fleet.map((item) => (
            <div
              key={item.category}
              className="flex items-center justify-between rounded-lg border border-surface-border bg-surface-DEFAULT p-6 shadow-sm"
            >
              <span className="font-medium text-foreground">{item.category}</span>
              <span className="rounded bg-teal-600/10 px-3 py-1 font-mono text-sm font-bold text-teal-600">
                {item.count} Nos
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}