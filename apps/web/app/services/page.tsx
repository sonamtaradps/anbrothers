"use client"

import { company } from "@/data/company"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 font-display text-4xl font-bold text-foreground">Our Services</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {company.services.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group flex flex-col gap-3 rounded-lg border border-surface-border bg-surface-DEFAULT p-6 shadow-sm transition-all hover:shadow-lg hover:border-teal-600/30"
            >
              <h2 className="text-xl font-semibold text-foreground group-hover:text-teal-600">
                {service.title}
              </h2>
              <div className="mt-2 flex items-center gap-1 text-xs text-teal-600">
                <ArrowRight className="h-3 w-3" />
                <span>Learn more</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}