"use client"

import { useState } from "react"
import { company } from "@/data/company"

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    location: "",
    message: "",
  })

  const services = company.services.map(s => s.title)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Quote submitted:', formData)
  }

  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-surface-surface bg-background p-6 shadow-lg">
      <h2 className="mb-4 text-2xl font-display font-bold text-foreground">Request Site Quote</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Your name"
              required
              className="w-full rounded-lg bg-surface-DEFAULT border border-surface-border px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
              placeholder="Company name"
              required
              className="w-full rounded-lg bg-surface-DEFAULT border border-surface-surface px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="your@email.com"
              required
              className="w-full rounded-lg bg-surface-DEFAULT border border-surface-surface px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="Contact number"
              required
              className="w-full rounded-lg bg-surface-DEFAULT border border-surface-surface px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Service Required</label>
          <select
            value={formData.service}
            onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
            required
            className="w-full rounded-lg bg-surface-DEFAULT border border-surface-surface px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors appearance-none bg-no-repeat bg-right-4 px-3 py-1"
          >
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Project location"
            required
            className="w-full rounded-lg bg-surface-DEFAULT border border-surface-surface px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Project Details</label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
            placeholder="Describe your project requirements..."
            rows={4}
            required
            className="w-full rounded-lg bg-surface-DEFAULT border border-surface-surface px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition-colors resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-teal-600 py-3 text-sm font-medium text-white shadow-lg transition-all hover:bg-teal-700 hover:shadow-xl mt-4"
        >
          Submit Quote Request
        </button>
      </form>
    </div>
  )
}