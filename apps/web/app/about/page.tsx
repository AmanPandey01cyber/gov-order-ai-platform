import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { ShieldCheck, Target, Award, Users, BookOpen, CheckCircle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">About Us</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-gov-navy-50 text-gov-navy mb-4 border border-gov-navy-200">
            <ShieldCheck className="w-4 h-4 text-gov-saffron" />
            <span>National Governance Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight mb-4">
            About GOV-ORDER AI
          </h1>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            <strong>GOV-ORDER AI</strong> is a centralized digital governance infrastructure designed to eliminate linguistic barriers in public administration. Built as an advanced Major Project in Computer Science & Engineering, the platform automates the end-to-end publishing lifecycle of official government orders, statutory gazettes, and administrative circulars.
          </p>
        </div>

        {/* Core Objectives */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-gov-navy-50 text-gov-navy flex items-center justify-center mb-4">
              <Target className="w-5 h-5 text-gov-navy" />
            </div>
            <h2 className="text-lg font-bold font-heading text-slate-900 mb-2">Our Mission</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              To ensure that every citizen across India can read, understand, and verify official government orders in their regional language within minutes of publication, without depending on unofficial intermediaries.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-lg font-bold font-heading text-slate-900 mb-2">Integrity First</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every document is cryptographically fingerprinted using SHA-256 and verified through certified officer approval workflows. AI serves as a powerful assistant, while certified human translators guarantee legal accuracy.
            </p>
          </div>
        </div>

        {/* Key Architectural Pillars */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <h2 className="text-xl font-bold font-heading text-slate-900 mb-6">Key Platform Capabilities</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Multi-page OCR Document Parsing</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Extracts clean text and structural headings from complex, scanned government orders and DOCX files.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Certified Translation into 8 Indian Languages</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Translates documents into English, Hindi, Punjabi, Bengali, Tamil, Telugu, Marathi, and Gujarati with glossary enforcement.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Cryptographic Verification & Tamper Prevention</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Generates deterministic SHA-256 hashes and dynamic QR verification codes linked directly to published records.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Grounded RAG Citizen AI Assistant</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Enables citizens to ask natural-language questions and receive grounded responses cited directly from official orders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
