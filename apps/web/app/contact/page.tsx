"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Send, Calendar, MessageSquare, User, FileText } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission handler
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-xs font-medium text-teal-600 ring-1 ring-teal-600/20">
            <MessageSquare className="h-3 w-3" />
            Contact Information
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Get in touch for site inspection, project consultation, or general inquiries
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Office Address */}
              <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-teal-600/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-2">Office Address</h3>
                    <p className="text-slate-600 leading-relaxed">
                      A-5, Patel Super Market<br />
                      Station Road, Bharuch - 392012<br />
                      Gujarat, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-teal-600/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-2">Phone Numbers</h3>
                    <div className="space-y-1 text-slate-600">
                      <div className="flex items-center gap-2">
                        <a href="tel:+919725013450" className="hover:text-teal-600 transition-colors">
                          +91 9725013450
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <a href="tel:+918264561382" className="hover:text-teal-600 transition-colors">
                          +91 8264561382
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-teal-600/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-2">Email</h3>
                    <a
                      href="mailto:anbrothers2021@gmail.com"
                      className="text-slate-600 hover:text-teal-600 transition-colors break-all"
                    >
                      anbrothers2021@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Button */}
      <section className="mb-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl text-center">
            <a
              href="https://wa.me/919725013450"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-teal-600 px-8 py-4 text-white font-medium hover:bg-teal-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 0H2a2 2 0 0 0-2 2v20l4-4 2 2 6-6 2 2 4-4V2a2 2 0 0 0-2-2zM9 15l-3-1-2-1-1-1V5h10v10H9zm7-2l-2 1 1 1v2h-2v-2H9v-2h4l1-1v-2h2v4z"/>
              </svg>
              Chat on WhatsApp
            </a>
            <p className="mt-3 text-sm text-slate-500">
              Available for immediate consultation and project inquiries
            </p>
          </div>
        </div>
      </section>

      {/* Site Visit Request Form */}
      <section className="mb-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="p-6 sm:p-8">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                  Request a Site Visit
                </h2>
                <p className="text-slate-600 mb-8">
                  Schedule a free consultation and site inspection for your industrial painting or sandblasting project.
                </p>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-medium text-slate-700 mb-2 block">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
                          placeholder="Your full name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-slate-700 mb-2 block">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
                          placeholder="+91 XXXXXXXXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-slate-700 mb-2 block">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-slate-700 mb-2 block">Preferred Visit Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          type="date"
                          className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-700 mb-2 block">Subject</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <select
                        className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none appearance-none"
                        defaultValue=""
                      >
                        <option value="">Select a service</option>
                        <option value="industrial-painting">Industrial Painting</option>
                        <option value="sandblasting">Sandblasting</option>
                        <option value="project-maintenance">Project Work & Maintenance</option>
                        <option value="residential-painting">Residential Painting</option>
                        <option value="general">General Inquiry</option>
                      </select>
                      <svg className="absolute right-3 top-3.5 h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-700 mb-2 block">Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none resize-y"
                        placeholder="Please describe your project requirements..."
                      />
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-8 py-3 text-sm font-medium text-white hover:bg-teal-700 transition-colors shadow-lg hover:shadow-xl"
                    >
                      <Send className="h-4 w-4" />
                      Send Site Visit Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}