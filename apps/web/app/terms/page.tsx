import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Terms & Conditions</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-6 text-xs sm:text-sm leading-relaxed text-slate-700">
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
            Terms of Use & Legal Disclaimers
          </h1>
          <p className="text-slate-500 text-xs">Last Updated: November 27, 2026</p>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-heading text-slate-900">1. Official Authenticity Disclaimer</h2>
            <p>
              While published government orders on GOV-ORDER AI are cryptographically fingerprinted using SHA-256 digests, in cases of legal arbitration or statutory disputes, the signed original gazette notification published under the authority of the President of India or State Governor remains the binding legal record.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-heading text-slate-900">2. AI Assistance & Summaries</h2>
            <p>
              AI-generated synopses, eligibility breakdowns, and chatbot explanations are provided for citizen convenience and rapid comprehension. Users should verify critical submission deadlines directly from the registered document PDF before submitting legal applications.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-heading text-slate-900">3. Tamper Verification</h2>
            <p>
              A matching SHA-256 hash confirms that the uploaded file matches byte-for-byte the file approved by the issuing officer. Altered or forged documents will immediately trigger a hash mismatch warning on the verification portal.
            </p>
          </section>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
