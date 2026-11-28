"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import {
  ShieldCheck,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Copy,
  FileText,
  QrCode,
  Clock,
  Building2,
  Hash,
  ExternalLink
} from "lucide-react";

interface VerificationResult {
  verified: boolean;
  verificationId?: string;
  sha256Hash?: string;
  documentTitle?: string;
  documentNumber?: string;
  department?: string;
  departmentCode?: string;
  version?: number;
  status?: string;
  timestamp?: string;
  message?: string;
}

function VerifyDocumentContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const initialHash = searchParams.get("hash") || "";
  const initialNumber = searchParams.get("number") || "";

  const [verificationId, setVerificationId] = useState(initialId || initialNumber);
  const [hashInput, setHashInput] = useState(initialHash);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isHashing, setIsHashing] = useState(false);
  const [computedHash, setComputedHash] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialId || initialHash || initialNumber) {
      handleVerify(initialId || initialNumber, initialHash);
    }
  }, []);

  const handleVerify = async (idToVerify?: string, hashToVerify?: string) => {
    const id = (idToVerify || verificationId).trim();
    const hash = (hashToVerify || hashInput).trim();

    if (!id && !hash) return;

    setIsVerifying(true);
    setResult(null);

    try {
      const params = new URLSearchParams();
      if (id) params.set("id", id);
      if (hash) params.set("hash", hash);

      const res = await fetch(`/api/verification?${params.toString()}`);
      const json = await res.json();

      if (res.ok && json.data) {
        setResult(json.data);
      } else {
        setResult({
          verified: false,
          message: json.error || "No verified government order matching this identifier or hash was found."
        });
      }
    } catch {
      setResult({
        verified: false,
        message: "Verification service is temporarily unavailable. Please try again later."
      });
    } finally {
      setIsVerifying(false);
    }
  };

  // Client-side SHA-256 file hashing using Web Crypto API
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsHashing(true);
    setUploadedFileName(file.name);
    setComputedHash(null);
    setResult(null);

    try {
      const buffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

      setComputedHash(hashHex);
      setHashInput(hashHex);

      // Auto-verify against backend
      await handleVerifyWithHash(hashHex);
    } catch {
      setComputedHash(null);
      setResult({
        verified: false,
        message: "Failed to compute file hash. Please ensure the file is accessible."
      });
    } finally {
      setIsHashing(false);
    }
  };

  const handleVerifyWithHash = async (hash: string) => {
    setIsVerifying(true);
    try {
      const res = await fetch(`/api/verification?hash=${encodeURIComponent(hash)}`);
      const json = await res.json();

      if (res.ok && json.data) {
        setResult(json.data);
      } else {
        setResult({
          verified: false,
          message: "No verified government order matching this document hash was found. The file may have been modified."
        });
      }
    } catch {
      setResult({
        verified: false,
        message: "Verification service is temporarily unavailable."
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Verification Input Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        {/* ID Verification */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Enter Document Verification ID or Order Number
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={verificationId}
              onChange={(e) => setVerificationId(e.target.value)}
              placeholder="e.g. GOV-ORD-2026-MEITY-8F92A1 or MEITY/2026/AI-REG/042"
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white"
            />
            <button
              onClick={() => handleVerify()}
              disabled={(!verificationId.trim() && !hashInput.trim()) || isVerifying}
              className="px-6 py-3 bg-gov-navy text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-gov-navy-800 transition shadow disabled:opacity-50 shrink-0 flex items-center gap-2"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hash Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Or Paste SHA-256 Hash Directly
          </label>
          <input
            type="text"
            value={hashInput}
            onChange={(e) => setHashInput(e.target.value)}
            placeholder="e.g. e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white"
          />
        </div>

        {/* PDF Upload for Client-Side Hashing */}
        <div className="border-t border-slate-100 pt-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Or Upload Official PDF for Instant SHA-256 Verification
          </label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50/50 hover:border-gov-navy-300 transition cursor-pointer"
          >
            {isHashing ? (
              <div className="flex items-center justify-center gap-2 text-gov-navy text-sm">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-medium">Computing SHA-256 digest of {uploadedFileName}...</span>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-medium text-slate-700">
                  Click or drag & drop the PDF file to compute its client-side SHA-256 digest
                </p>
                <p className="text-[11px] text-slate-400 mt-1">PDF documents up to 50 MB • Hashing runs entirely in your browser</p>
              </>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileUpload}
            className="hidden"
          />

          {/* Show computed hash */}
          {computedHash && (
            <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">
                    Computed SHA-256 ({uploadedFileName})
                  </span>
                  <span className="font-mono text-[11px] text-slate-700 break-all select-all">
                    {computedHash}
                  </span>
                </div>
                <button
                  onClick={() => copyToClipboard(computedHash)}
                  className="p-1.5 text-slate-400 hover:text-gov-navy transition shrink-0"
                  title="Copy hash"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Verification Results Panel */}
      {result && (
        <div
          className={`rounded-2xl border p-8 shadow-md transition-all ${
            result.verified
              ? "bg-emerald-50/60 border-emerald-200 text-emerald-950"
              : "bg-rose-50 border-rose-200 text-rose-950"
          }`}
        >
          {result.verified ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-heading text-emerald-900">
                    Authenticity & Cryptographic Integrity Verified
                  </h2>
                  <p className="text-xs text-emerald-700">
                    The document hash matches the authenticated record registered by the issuing ministry.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-emerald-200/80 p-5 space-y-4 text-xs text-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1 mb-0.5">
                      <FileText className="w-3 h-3" /> Title
                    </span>
                    <span className="font-bold text-sm text-slate-900">{result.documentTitle}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1 mb-0.5">
                      <Hash className="w-3 h-3" /> Order Number
                    </span>
                    <span className="font-mono font-bold text-slate-900">{result.documentNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1 mb-0.5">
                      <Building2 className="w-3 h-3" /> Department
                    </span>
                    <span className="font-semibold text-slate-700">{result.department}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1 mb-0.5">
                      <QrCode className="w-3 h-3" /> Verification ID
                    </span>
                    <span className="font-mono font-semibold text-gov-navy">{result.verificationId}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1 mb-0.5">
                      <ShieldCheck className="w-3 h-3" /> Status
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                      {result.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1 mb-0.5">
                      <Clock className="w-3 h-3" /> Verified At
                    </span>
                    <span className="font-mono text-[11px] text-slate-600">
                      {result.timestamp ? new Date(result.timestamp).toLocaleString("en-IN") : "—"}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">
                    Registered SHA-256 Digest
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-600 break-all select-all block bg-slate-50 p-2 rounded border border-slate-200 flex-1">
                      {result.sha256Hash}
                    </span>
                    <button
                      onClick={() => copyToClipboard(result.sha256Hash || "")}
                      className="p-1.5 text-slate-400 hover:text-gov-navy transition shrink-0"
                      title="Copy hash"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Hash Match Check */}
                {computedHash && result.sha256Hash && (
                  <div
                    className={`p-3 rounded-lg border text-xs font-semibold flex items-center gap-2 ${
                      computedHash === result.sha256Hash
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-amber-50 border-amber-200 text-amber-700"
                    }`}
                  >
                    {computedHash === result.sha256Hash ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>File hash matches the registered gazette digest — document is unmodified.</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4" />
                        <span>
                          File hash does NOT match the registered digest. The document may have been altered.
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-7 h-7 text-rose-600" />
              </div>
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
            Verify the cryptographic authenticity of published government orders using the Verification ID, QR Code link, SHA-256 hash, or by uploading the official PDF.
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
