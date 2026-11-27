"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Contact & Grievances</span>
        </div>

        <div className="mb-10">
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
            Central Grievance & Technical Helpdesk
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Reach out for official department registration, gazette publication inquiries, or citizen support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-gov-navy-50 text-gov-navy flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-gov-navy" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-sm mb-1">Central Secretariat</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                National Informatics Center, A-Block, CGO Complex, Lodhi Road, New Delhi, 110003
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-sm mb-1">Toll-Free Helpline</h3>
              <p className="text-xs text-slate-600">1800-11-2026 (Mon-Sat, 9:00 AM - 6:00 PM IST)</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-gov-saffron-50 text-gov-saffron flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-gov-saffron" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-sm mb-1">Official Email</h3>
              <p className="text-xs text-slate-600">helpdesk@govorder.gov.in</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-lg font-bold font-heading text-slate-900 mb-4">
              Submit an Official Inquiry or Grievance
            </h2>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center text-emerald-900">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-bold text-base">Inquiry Submitted Successfully</h3>
                <p className="text-xs text-emerald-700 mt-1">
                  Ticket reference #GOV-HELP-2026-891 has been generated and dispatched to the designated nodal officer.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. ramesh@example.com"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department / Ministry (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Ministry of Electronics and IT"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Subject / Order Reference</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Discrepancy in Order MEITY/2026/AI-REG/042 translation"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Detailed Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide full description of your query or grievance..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gov-navy text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Official Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
