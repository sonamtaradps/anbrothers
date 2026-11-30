"use client"

import { company } from "@/data/company"

export default function ClientsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 font-display text-4xl font-bold text-foreground">Verified Clients & Proof</h1>

        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Our Valued Clients</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {company.clients.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center rounded-lg border border-surface-border bg-surface-DEFAULT p-6 text-center shadow-sm"
              >
                <span className="text-sm font-medium text-foreground">{client}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-bold text-foreground">Appreciation & Metrics</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {company.appreciation.map((item) => (
              <div
                key={item.client}
                className="flex flex-col gap-4 rounded-lg border border-surface-border bg-surface-DEFAULT p-6 shadow-md"
              >
                <div className="text-teal-600 font-bold">{item.client}</div>
                <div className="text-sm text-muted-foreground italic">"{item.metric}"</div>
                <div className="mt-2 text-xs text-muted-foreground">
                  — {item.signatory}, {item.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}