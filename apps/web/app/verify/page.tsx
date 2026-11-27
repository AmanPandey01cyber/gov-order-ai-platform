"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { ShieldCheck, Upload, CheckCircle2, AlertTriangle } from "lucide-react";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

function VerifyDocumentContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const initialHash = searchParams.get("hash") || "";

  const [verificationId, setVerificationId] = useState(initialId);
  const [result, setResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (initialId || initialHash) {
      handleVerify(initialId, initialHash);
    }
  }, [initialId, initialHash]);

  const handleVerify = (idToVerify?: string, hashToVerify?: string) => {
    setIsVerifying(true);
    setTimeout(() => {
      const match = MOCK_DOCUMENTS.find(
        (d) =>
          d.verificationId.toLowerCase() === (idToVerify || verificationId).trim().toLowerCase() ||
          d.sha256Hash === (hashToVerify || initialHash)
      );

      if (match) {
        setResult({
          isValid: true,
          document: match,
          verifiedAt: new Date().toISOString()
        });
      } else {
        setResult({
          isValid: false,
          message: "No registered government order found with this verification ID or hash."
        });
      }
      setIsVerifying(false);
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Verification Input Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Enter Document Verification ID
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={verificationId}
              onChange={(e) => setVerificationId(e.target.value)}
              placeholder="e.g. GOV-ORD-2026-MEITY-8F92A1"
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white"
            />
            <button
              onClick={() => handleVerify()}
              disabled={!verificationId.trim() || isVerifying}
              className="px-6 py-3 bg-gov-navy text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-gov-navy-800 transition shadow disabled:opacity-50 shrink-0"
            >
              {isVerifying ? "Verifying..." : "Verify Hash"}
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Or Upload Official PDF for Hash Verification
          </label>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50/50 transition cursor-pointer">
            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-xs font-medium text-slate-700">
              Click or drag & drop the PDF file to compute its client-side SHA-256 digest
            </p>
            <p className="text-[11px] text-slate-400 mt-1">PDF documents up to 50 MB</p>
          </div>
        </div>
      </div>

      {/* Verification Results Panel */}
      {result && (
        <div
          className={`rounded-2xl border p-8 shadow-md transition-all ${
            result.isValid
              ? "bg-emerald-50/60 border-emerald-200 text-emerald-950"
              : "bg-rose-50 border-rose-200 text-rose-950"
          }`}
        >
          {result.isValid ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <h2 className="text-lg font-bold font-heading text-emerald-900">
                    Authenticity & Cryptographic Integrity Verified
                  </h2>
                  <p className="text-xs text-emerald-700">
                    The document hash matches the authenticated record registered by the issuing ministry.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-emerald-200/80 p-5 space-y-3 text-xs text-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Title</span>
                    <span className="font-bold text-sm text-slate-900">{result.document.title}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Order Number</span>
                    <span className="font-mono font-bold text-slate-900">{result.document.documentNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Department</span>
                    <span className="font-semibold text-slate-700">{result.document.departmentName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Publication Date</span>
                    <span className="font-semibold text-slate-700">{result.document.publishDate}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Registered SHA-256 Digest</span>
                  <span className="font-mono text-[11px] text-slate-600 break-all select-all block bg-slate-50 p-2 rounded border border-slate-200">
                    {result.document.sha256Hash}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-rose-600 shrink-0" />
              <div>
                <h2 className="text-base font-bold font-heading text-rose-900">
                  Document Verification Failed
                </h2>
                <p className="text-xs text-rose-700 mt-0.5">
                  {result.message} Please check the verification ID or confirm if the order was published officially.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function VerifyDocumentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Verify Document</span>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
            Official Document Integrity & QR Verifier
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Verify the cryptographic authenticity of published government orders using the Verification ID, QR Code link, or SHA-256 hash.
          </p>
        </div>

        <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading verifier parameters...</div>}>
          <VerifyDocumentContent />
        </Suspense>
      </main>

      <PublicFooter />
    </div>
  );
}
