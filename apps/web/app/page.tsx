import React from "react";
import Link from "next/link";
import {
  Search,
  ShieldCheck,
  Languages,
  Bot,
  FileText,
  Building2,
  ArrowRight,
  CheckCircle,
  FileCheck,
  Download,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu
} from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MOCK_DEPARTMENTS, MOCK_DOCUMENTS } from "@/lib/mock-data";
import { DocumentCard } from "@/components/ui/DocumentCard";

export default function HomePage() {
  const recentOrders = MOCK_DOCUMENTS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      <PublicHeader />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-gov-navy to-gov-navy-950 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle decorative grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-slate-200 border border-white/20 mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-gov-saffron animate-ping" />
            <span>Official Government Order & Gazette Intelligence Infrastructure</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading leading-tight max-w-5xl mx-auto">
            Centralized Multilingual Platform for{" "}
            <span className="text-gov-saffron">Government Orders & Policies</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Automating the complete lifecycle of official orders: multi-page OCR extraction,
            certified human-in-the-loop translation into 8 Indian languages, SHA-256 tamper verification,
            and grounded citizen assistance.
          </p>

          {/* Central Order Search Bar */}
          <div className="mt-10 max-w-3xl mx-auto bg-white p-2 sm:p-2.5 rounded-2xl shadow-2xl border border-slate-200/50 flex flex-col sm:flex-row items-center gap-2">
            <div className="flex items-center gap-2 flex-1 px-3 w-full">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search orders by number (e.g., MEITY/2026), keywords, or scheme..."
                className="w-full text-sm text-slate-900 placeholder-slate-400 outline-none bg-transparent py-2 font-medium"
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                aria-label="Filter by department"
                className="text-xs bg-slate-100 text-slate-700 px-3 py-2.5 rounded-xl outline-none font-semibold cursor-pointer border border-slate-200 w-full sm:w-auto"
              >
                <option value="">All Ministries</option>
                <option value="dept-1">DoPT</option>
                <option value="dept-2">Finance</option>
                <option value="dept-3">MeitY</option>
                <option value="dept-4">Home Affairs</option>
                <option value="dept-5">Education</option>
              </select>
              <Link
                href="/search"
                className="px-6 py-2.5 bg-gov-navy hover:bg-gov-navy-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md w-full sm:w-auto text-center shrink-0"
              >
                Search
              </Link>
            </div>
          </div>

          {/* Quick Filter Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
            <span className="text-slate-400 font-medium">Trending Searches:</span>
            <Link href="/search?q=Dearness+Allowance" className="hover:text-white underline decoration-gov-saffron">
              Dearness Allowance
            </Link>
            <span>•</span>
            <Link href="/search?q=National+Merit+Scholarship" className="hover:text-white underline decoration-gov-saffron">
              National Merit Scholarship
            </Link>
            <span>•</span>
            <Link href="/search?q=AI+Governance" className="hover:text-white underline decoration-gov-saffron">
              AI Governance Directives
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Statistics Section */}
      <section className="bg-white border-b border-slate-200 py-8 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 border-r last:border-none border-slate-100">
            <div className="text-3xl font-extrabold text-gov-navy font-heading">10,850+</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Gazette Orders Published
            </div>
          </div>
          <div className="p-4 border-r last:border-none border-slate-100">
            <div className="text-3xl font-extrabold text-gov-saffron font-heading">8 Indian</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Official Languages Supported
            </div>
          </div>
          <div className="p-4 border-r last:border-none border-slate-100">
            <div className="text-3xl font-extrabold text-emerald-600 font-heading">100% SHA-256</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Cryptographic Integrity
            </div>
          </div>
          <div className="p-4">
            <div className="text-3xl font-extrabold text-gov-navy font-heading">42 Ministries</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
              Central & State Departments
            </div>
          </div>
        </div>
      </section>

      {/* Recently Published Orders */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-gov-navy bg-gov-navy-50 px-2.5 py-1 rounded-full border border-gov-navy-200 mb-2">
              <TrendingUp className="w-3.5 h-3.5 text-gov-saffron" />
              <span>Gazette Bulletin</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
              Recently Published Government Orders
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Verified orders released by central ministries, certified in Indian languages with digital signatures.
            </p>
          </div>
          <Link
            href="/orders"
            className="inline-flex items-center gap-1 text-sm font-bold text-gov-navy hover:text-gov-navy-700 transition"
          >
            <span>View All Gazette Orders</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentOrders.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      </section>

      {/* Featured Core Pillars: Multilingual AI + Verification + Grounded Chatbot */}
      <section className="bg-slate-100/70 border-y border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
              End-to-End Government Order Lifecycle Architecture
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Combining automated OCR parsing, multilingual neural translation, certified human reviews,
              and tamper-proof document provenance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Translation */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-gov-navy-50 text-gov-navy flex items-center justify-center mb-5">
                <Languages className="w-6 h-6 text-gov-navy" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                Certified Multilingual Translation
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Orders are translated into 8 Indian languages (Hindi, Punjabi, Bengali, Tamil, Telugu,
                Marathi, Gujarati, English). Preserves official administrative glossary terms and legal designations.
              </p>
              <div className="text-xs font-semibold text-gov-navy flex items-center gap-1">
                <span>Human-in-the-Loop Certified</span>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              </div>
            </div>

            {/* Feature 2: Verification */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                Cryptographic SHA-256 & QR Verification
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Every published version generates a cryptographic SHA-256 digest and QR code.
                Citizens can upload any document to verify instant byte-level integrity against the registered registry.
              </p>
              <Link
                href="/verify"
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <span>Launch QR Hash Verifier</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Feature 3: Grounded Chatbot */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-gov-saffron-50 text-gov-saffron flex items-center justify-center mb-5">
                <Bot className="w-6 h-6 text-gov-saffron" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                Grounded RAG Government Assistant
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Ask questions about eligibility criteria, cutoff deadlines, and required documentation.
                Synthesizes answers strictly from published official orders with zero hallucination.
              </p>
              <Link
                href="/assistant"
                className="text-xs font-bold text-gov-saffron hover:text-gov-saffron-600 flex items-center gap-1"
              >
                <span>Chat with AI Assistant</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Government Departments Directory */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
              Government Ministries & Departments
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Browse gazetted notifications and circulars cataloged by issuing administrative authority.
            </p>
          </div>
          <Link
            href="/departments"
            className="inline-flex items-center gap-1 text-sm font-bold text-gov-navy hover:text-gov-navy-700 transition"
          >
            <span>All 42 Departments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_DEPARTMENTS.slice(0, 6).map((dep) => (
            <div
              key={dep.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-gov-navy-300 transition"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold text-gov-navy bg-gov-navy-50 px-2 py-0.5 rounded border border-gov-navy-200">
                  {dep.code}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {dep.orderCount} Orders
                </span>
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-base mb-2">
                {dep.name}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                {dep.description}
              </p>
              <Link
                href={`/orders?dept=${dep.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-gov-navy hover:text-gov-navy-700"
              >
                <span>Browse Published Circulars</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Role Portals Callout */}
      <section className="bg-gov-navy-950 text-white py-14 px-4 sm:px-6 lg:px-8 border-t border-gov-navy-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight mb-4">
            Authorized Administrative & Public Access Portals
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto mb-8">
            Access role-specific interfaces tailored for Super Admins, Department Admins,
            Government Officers, Language Translators, and Citizens.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/login"
              className="px-5 py-2.5 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md"
            >
              Official Department Login
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold text-xs uppercase tracking-wider transition backdrop-blur-sm"
            >
              Citizen Registration
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
