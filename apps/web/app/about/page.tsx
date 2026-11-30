"use client"

import { company } from "@/data/company"
import { Shield, Award, Users, MapPin, Phone, Mail, Briefcase, Wrench, ClipboardCheck, FileText, BarChart3 } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
            <Briefcase className="h-3 w-3" />
            Company Heritage Since 1995
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            About A.N. Brothers
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Continuing 30+ years of family legacy in industrial excellence
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                  Our Heritage
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Established in 2021, <strong>A.N. Brothers</strong> carries forward 30+ years of legacy from our founding firm <strong>Unique Color Contractors</strong> (established 1995).
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Our commitment to precision engineering and safety excellence has grown from a single workshop to serving multiple industrial corridors across Gujarat. Recognized by industry leaders like Spectrum Dyes & Chemicals and NPICSL.
                </p>
                <div className="mt-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
                    <Calendar className="h-3 w-3" />
                    <span>Established: 2021 | Legacy: Since 1995</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">Founded As</div>
                  <div className="font-medium text-slate-900">Unique Color Contractors (1995)</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">Rebranded</div>
                  <div className="font-medium text-slate-900">A.N. Brothers (2021)</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">Experience</div>
                  <div className="font-medium text-slate-900">30+ Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="mb-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Leadership Team
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                      <Users className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">Aamir Shah</h3>
                    <p className="text-sm text-slate-500 mb-2">Partner</p>
                    <p className="text-sm text-slate-600">Leadership & Strategic Partnerships</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                      <Users className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">Nadeem Shah</h3>
                    <p className="text-sm text-slate-500 mb-2">Partner</p>
                    <p className="text-sm text-slate-600">Operations & Client Relations</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                      <Users className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">Neyaz Ahmed Shah</h3>
                    <p className="text-sm text-slate-500 mb-2">Manager</p>
                    <p className="text-sm text-slate-600">Project Management & Coordination</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                      <Users className="h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">Suraj Singh</h3>
                    <p className="text-sm text-slate-500 mb-2">Site Coordinator</p>
                    <p className="text-sm text-slate-600">Site Operations & Coordination</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Corridors */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Service Corridors
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {company.serviceCorridors.map((corridor) => (
                <div
                  key={corridor}
                  className="group flex items-center justify-center rounded-xl border border-slate-200 bg-white p-4 text-center hover:border-teal-600/30 transition-all"
                >
                  <div className="flex flex-col items-center gap-1">
                    <MapPin className="h-4 w-4 text-teal-600" />
                    <span className="text-sm font-medium text-slate-900">{corridor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
              Triple ISO & Statutory Registrations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Certifications */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">ISO 9001:2015</div>
                    <div className="text-sm text-slate-500">Quality Management System</div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">ISO 14001:2015</div>
                    <div className="text-sm text-slate-500">Environmental Management System</div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">ISO 45001:2018</div>
                    <div className="text-sm text-slate-500">Occupational Health & Safety</div>
                  </div>
                </div>
              </div>

              {/* Statutory Registrations */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">PAN</div>
                  <div className="font-mono font-medium text-slate-900">ABVFA4166B</div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">GSTIN</div>
                  <div className="font-mono font-medium text-slate-900">24ABVFA4166B1ZI</div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">ESIC</div>
                  <div className="font-mono font-medium text-slate-900">38000550870000606</div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="text-slate-500 text-sm mb-1">PF</div>
                  <div className="font-mono font-medium text-slate-900">SRBRH2624519009</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const Calendar = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
)