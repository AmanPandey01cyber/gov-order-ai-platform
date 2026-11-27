import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { HelpCircle, ChevronDown } from "lucide-react";

export default function FAQPage() {
  const faqs = [
    {
      q: "What is GOV-ORDER AI?",
      a: "GOV-ORDER AI is a digital government publishing platform designed to automate document ingestion, multi-page OCR extraction, multilingual AI translation into 8 Indian languages, certified human review workflows, and cryptographic SHA-256 verification of gazette notifications."
    },
    {
      q: "Are the AI translations officially legally binding?",
      a: "No AI translation is published or certified automatically. The platform enforces a mandatory Human-in-the-Loop review where certified linguists and department officers verify every translated line before official gazette publication."
    },
    {
      q: "How does Document Verification work?",
      a: "Every published document version is cryptographically fingerprinted with an immutable SHA-256 digest and a unique Verification ID. Citizens can upload any downloaded PDF or scan the embedded QR code to verify file authenticity and integrity."
    },
    {
      q: "Which Indian languages are currently supported?",
      a: "The platform supports 8 Indian languages: English, Hindi (हिन्दी), Punjabi (ਪੰਜਾਬੀ), Bengali (বাংলা), Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी), and Gujarati (ગુજરાતી)."
    },
    {
      q: "Does the AI Chatbot fabricate answers?",
      a: "No. The GOV-ORDER AI Assistant utilizes a Retrieval-Augmented Generation (RAG) architecture with pgvector. It synthesizes answers strictly from authorized published government orders and cites the source document number and page."
    },
    {
      q: "Who can upload documents to the platform?",
      a: "Only authenticated Government Officers and Department Administrators belonging to verified ministries can draft, upload, and submit documents for review."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">FAQ</span>
        </div>

        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Answers regarding document workflows, multilingual translation accuracy, and cryptographic provenance.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm"
            >
              <h3 className="font-heading font-bold text-slate-900 text-base mb-2 flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-gov-saffron shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
