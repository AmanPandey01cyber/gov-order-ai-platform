import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Privacy Policy</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6 text-xs sm:text-sm leading-relaxed text-slate-700">
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
            Data Privacy & Security Policy
          </h1>
          <p className="text-slate-500 text-xs">Last Updated: November 27, 2026</p>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-heading text-slate-900">1. Data Sovereignty</h2>
            <p>
              GOV-ORDER AI complies with national data governance frameworks. All official government orders, administrative files, metadata, audit trails, and citizen query logs reside within secure domestic cloud infrastructure.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-heading text-slate-900">2. Citizen Telemetry & Queries</h2>
            <p>
              When citizens interact with the AI Government Assistant, queries are evaluated strictly against published documents. No personally identifiable information (PII) is sold, shared with commercial advertising entities, or leveraged to train public LLM models.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-heading text-slate-900">3. Cryptographic Storage & Audit Logs</h2>
            <p>
              Every document transition, cryptographic hash computation, and officer approval action is logged in an immutable audit table capturing timestamp, user ID, IP address, and cryptographic signature.
            </p>
          </section>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
