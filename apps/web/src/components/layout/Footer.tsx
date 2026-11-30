import Link from "next/link"
import { company } from "@/data/company"
import { cn } from "@workspace/ui/lib/utils"

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50 pb-12 pt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Legacy Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600">
                <span className="font-display text-sm font-bold text-white tracking-tight">ANB</span>
              </div>
              A.N. Brothers
            </div>
            <p className="mt-4 text-sm text-slate-600">
              {company.legacy.statement}
              <br />
              <span className="mt-2 block font-mono text-xs text-slate-500">
                Established 1995 • {company.legacy.originalName}
              </span>
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {company.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="hover:text-teal-600"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corridors */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Industrial Corridors We Serve</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {company.serviceCorridors.map((corridor) => (
                <li key={corridor}>
                  <span className="block">{corridor}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Statutory Compliance</h3>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-teal-600" />
                <span>GST: {company.compliance.gstin}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-teal-600" />
                <span>PF: {company.compliance.pf}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-teal-600" />
                <span>ESIC: {company.compliance.esic}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom compliance strip */}
        <div className="mt-12 border-t border-slate-200 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-4">
              <span className="rounded-full bg-teal-600 px-2 py-0.5 text-xs font-medium text-white">ISO 9001:2015</span>
              <span className="rounded-full bg-teal-600 px-2 py-0.5 text-xs font-medium text-white">ISO 14001:2015</span>
              <span className="rounded-full bg-teal-600 px-2 py-0.5 text-xs font-medium text-white">ISO 45001:2018</span>
            </div>
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} A.N. Brothers. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}