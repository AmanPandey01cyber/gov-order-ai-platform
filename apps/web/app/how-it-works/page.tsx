import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Upload, Cpu, Languages, CheckSquare, Globe, ShieldCheck } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      number: "01",
      title: "Document Ingestion & Metadata Tagging",
      description: "Authorized departmental officers upload PDF, scanned documents, or DOCX files. Metadata such as order number, category, effective date, and department jurisdiction are registered.",
      icon: Upload
    },
    {
      number: "02",
      title: "AI-Powered OCR & Structural Parsing",
      description: "Our FastAPI engine extracts text from scanned pages, cleans OCR noise, preserves paragraph hierarchy, and identifies key dates and deadlines.",
      icon: Cpu
    },
    {
      number: "03",
      title: "Multilingual AI Translation",
      description: "The platform translates the document into requested Indian languages while strictly protecting official legal terminology, dates, and amounts via administrative glossaries.",
      icon: Languages
    },
    {
      number: "04",
      title: "Mandatory Human-in-the-Loop Review",
      description: "Certified translators review the AI translation side-by-side with the original text, make corrections, and submit a certified draft for department approval.",
      icon: CheckSquare
    },
    {
      number: "05",
      title: "Officer Approval & Gazette Publication",
      description: "Department heads review the finalized multilingual order and approve publication. The system generates a cryptographic SHA-256 hash and dynamic QR verification badge.",
      icon: ShieldCheck
    },
    {
      number: "06",
      title: "Citizen Access & Grounded RAG Assistant",
      description: "Published orders are publicly searchable and indexed into pgvector for semantic retrieval. Citizens can read orders, download authentic copies, or ask questions through the AI assistant.",
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">How It Works</span>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-gov-navy-50 text-gov-navy border border-gov-navy-200">
            End-to-End Governance Lifecycle
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight mt-3 mb-4">
            How GOV-ORDER AI Works
          </h1>
          <p className="text-slate-600 text-sm">
            From initial drafting by government departments to public verification and citizen queries — a seamless, tamper-proof, multilingual digital workflow.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black font-heading text-gov-saffron">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-gov-navy-50 text-gov-navy flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gov-navy" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Integrity Callout */}
        <div className="bg-gov-navy text-white rounded-2xl p-8 text-center shadow-lg">
          <h2 className="text-xl font-bold font-heading mb-2">Want to Verify a Document?</h2>
          <p className="text-xs text-slate-300 max-w-xl mx-auto mb-6">
            Enter the Document Verification ID or upload the PDF to match its SHA-256 fingerprint against the official registry.
          </p>
          <Link
            href="/verify"
            className="px-6 py-2.5 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition shadow"
          >
            Go to Verification Portal
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
