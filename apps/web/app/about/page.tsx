"use client"

import { company } from "@/data/company"
import { ArrowRight, Shield, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 font-display text-4xl font-bold text-foreground">
          About A.N. Brothers
        </h1>
        <div className="prose prose-invert max-w-none text-muted-foreground">
          <p className="text-lg">
            {company.legacy.statement} We are a triple ISO-certified industrial painting, sandblasting, and plant maintenance contractor serving Gujarat's major industrial corridors since 1995.
          </p>
          <p>
            Founded as Unique Color Contractors, we evolved into A.N. Brothers in 2021 under the leadership of partners Aamir Shah and Nadeem Shah. Our commitment to precision engineering and safety excellence has earned us recognition from industry leaders like Spectrum Dyes & Chemicals and NPICSL.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-surface-DEFAULT p-4 text-center">
            <Shield className="mx-auto mb-2 h-5 w-5 text-teal-600" />
            <div className="text-sm font-medium text-foreground">ISO 9001:2015</div>
            <div className="text-xs text-muted-foreground">Quality Management</div>
          </div>
          <div className="rounded-lg bg-surface-DEFAULT p-4 text-center">
            <Award className="mx-auto mb-2 h-5 w-5 text-amber-600" />
            <div className="text-sm font-medium text-foreground">ISO 14001:2015</div>
            <div className="text-xs text-muted-foreground">Environmental Management</div>
          </div>
          <div className="rounded-lg bg-surface-DEFAULT p-4 text-center">
            <Shield className="mx-auto mb-2 h-5 w-5 text-teal-600" />
            <div className="text-sm font-medium text-foreground">ISO 45001:2018</div>
            <div className="text-xs text-muted-foreground">Occupational Safety</div>
          </div>
        </div>
      </div>
    </div>
  )
}