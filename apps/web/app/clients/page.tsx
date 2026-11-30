"use client"

import { company } from "@/data/company"
import { Download, FileText, Calendar, User, MapPin } from "lucide-react"

export default function ClientsPage() {
  const appreciationDetails = [
    {
      client: "Spectrum Dyes & Chemicals Pvt. Ltd.",
      signatory: "Pratik Thakar",
      title: "Deputy Manager – Sourcing",
      location: "Palsana, Surat",
      date: "14 Aug 2024",
      metric: "15,00,000+ sq. ft. of high-quality painting work completed",
    },
    {
      client: "New Palsana Industrial Co-operative Society Limited / NPICSL",
      signatory: "Tejas Gohil",
      title: "Sr. Manager, Maintenance Dept.",
      location: "Palsana, Surat",
      date: "30 Jul 2024",
      metric: "1,50,000 sq. meters of painting work and 3,000 Tons of sandblasting work completed since 2019",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
            <FileText className="h-3 w-3" />
            Verified Client Portfolio
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Verified Clients & Appreciation
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Trusted by industry leaders across Gujarat's industrial corridors
          </p>
        </div>
      </section>

      {/* All 12 Clients Grid */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Our 12 Verified Clients
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {company.clients.map((client) => (
                <div
                  key={client}
                  className="group flex items-center justify-center rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm hover:shadow-md hover:border-teal-600/30 transition-all duration-300"
                >
                  <span className="text-sm font-medium text-slate-900 group-hover:text-teal-600">
                    {client}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Appreciation Letters Section */}
      <section id="appreciation-letters" className="mb-16 bg-slate-50 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Client Appreciation Letters
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appreciationDetails.map((item, idx) => (
                <div key={item.client} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-3 py-1 text-[11px] font-semibold text-teal-600 ring-1 ring-teal-600/20">
                      <FileText className="h-3 w-3" />
                      <span>Appreciation Letter {idx + 1}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 mb-4">{item.client}</h3>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <User className="h-4 w-4 text-teal-600 mt-0.5" />
                        <div>
                          <div className="font-medium text-slate-900">{item.signatory}, {item.title}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="h-4 w-4 text-teal-600 mt-0.5" />
                        <span className="text-slate-600">{item.location}</span>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar className="h-4 w-4 text-teal-600 mt-0.5" />
                        <span className="text-slate-600">{item.date}</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-slate-200 mb-4">
                      <p className="text-slate-700 mb-2">To Whom It May Concern,</p>
                      <p className="text-slate-600 mb-2">
                        We are pleased to acknowledge the exceptional quality of work completed by A.N. Brothers on our behalf.
                      </p>
                      <p className="font-bold text-teal-600 mb-2">"{item.metric}"</p>
                      <p className="text-slate-600 text-sm">
                        dated {item.date}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-slate-500">{item.title}</p>
                      <p className="font-medium text-slate-900">{item.signatory}</p>
                      <p className="text-xs text-slate-400">{item.location}</p>
                    </div>

                    <div className="mt-4">
                      <a
                        href="/AN-Brothers-Company-Profile.pdf"
                        download
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-teal-600 bg-white px-4 py-2 text-sm font-medium text-teal-600 hover:bg-teal-600/10 transition-colors"
                      >
                        <Download className="h-4 w-4" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}