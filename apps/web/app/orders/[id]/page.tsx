import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  Download,
  ShieldCheck,
  Calendar,
  Building2,
  FileText,
  Languages,
  CheckCircle,
  Share2,
  Eye,
  ArrowLeft,
  Sparkles
} from "lucide-react";

export default function DocumentDetailsPage({ params }: { params: { id: string } }) {
  const doc = MOCK_DOCUMENTS.find((d) => d.id === params.id) || MOCK_DOCUMENTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Back Link & Breadcrumb */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <Link href="/orders" className="hover:text-gov-navy flex items-center gap-1 font-semibold">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Orders List</span>
          </Link>
          <div className="flex items-center space-x-2">
            <span>Official Gazette</span>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{doc.documentNumber}</span>
          </div>
        </div>

        {/* Document Header Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="text-xs font-mono font-bold text-gov-navy bg-gov-navy-50 px-3 py-1 rounded border border-gov-navy-200">
              {doc.documentNumber}
            </span>
            <StatusBadge status={doc.status} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight mb-4">
            {doc.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 border-y border-slate-100 py-4 mb-6">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-gov-navy shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Department</span>
                <span className="font-semibold text-slate-800">{doc.departmentName}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gov-saffron shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Published Date</span>
                <span className="font-semibold text-slate-800">{doc.publishDate}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Verification ID</span>
                <span className="font-mono font-semibold text-slate-800">{doc.verificationId}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Available Languages:</span>
              <div className="flex items-center gap-1.5">
                {doc.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-2 py-0.5 rounded bg-gov-navy-50 text-gov-navy text-xs font-bold uppercase"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/verify?id=${doc.verificationId}&hash=${doc.sha256Hash}`}
                className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verify SHA-256</span>
              </Link>
              <button
                className="px-4 py-2 bg-gov-navy text-white rounded-lg text-xs font-bold hover:bg-gov-navy-800 flex items-center gap-1.5 transition shadow"
              >
                <Download className="w-4 h-4" />
                <span>Download Official PDF ({doc.fileSize})</span>
              </button>
            </div>
          </div>
        </div>

        {/* AI Synopsis & Highlights */}
        <div className="bg-gradient-to-br from-amber-50/50 to-orange-50/40 border border-amber-200/70 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gov-saffron" />
            <h2 className="text-base font-bold font-heading text-slate-900">
              AI-Generated Document Summary & Key Provisions
            </h2>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed mb-4">
            {doc.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-white/80 rounded-xl p-4 border border-amber-100">
              <span className="font-bold text-slate-900 block mb-1">Effective Timelines:</span>
              <p className="text-slate-600">Directive comes into legal force on {doc.effectiveDate}. All affiliated state agencies must submit compliance logs within 60 days.</p>
            </div>
            <div className="bg-white/80 rounded-xl p-4 border border-amber-100">
              <span className="font-bold text-slate-900 block mb-1">Target Purview:</span>
              <p className="text-slate-600">Applies to all gazetted officers, statutory autonomous bodies, and registered citizens claiming beneficiary subsidies.</p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 italic mt-3">
            * Disclaimer: Summary is AI-generated for accessibility. For legal disputes, refer exclusively to the certified PDF.
          </p>
        </div>

        {/* Cryptographic Integrity Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-base font-bold font-heading text-slate-900 mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Cryptographic Document Fingerprint</span>
          </h2>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono text-xs text-slate-700 break-all select-all">
            {doc.sha256Hash}
          </div>
          <p className="text-xs text-slate-500 mt-2">
            This SHA-256 hash was generated at the moment of authorized officer sign-off and is immutably registered in the national gazette database.
          </p>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
