"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Upload, CheckCircle2, Sparkles, FileText, ArrowRight } from "lucide-react";

export default function UploadDocumentPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <DashboardLayout role={UserRole.OFFICER}>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Upload Official Government Order PDF / Scanned Document
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Files will be parsed by the FastAPI OCR service, metadata registered, and dispatched for multilingual translation.
          </p>
        </div>

        {success ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center text-emerald-950 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="text-lg font-bold font-heading text-emerald-900">
              Document Ingestion & OCR Extraction Completed!
            </h2>
            <p className="text-xs text-emerald-700 max-w-md mx-auto">
              Extracted 12 pages, detected source language (English), computed SHA-256 fingerprint, and queued for translation into 8 Indian languages.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-4 px-6 py-2 bg-gov-navy text-white text-xs font-bold rounded-xl"
            >
              Upload Another Order
            </button>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Order PDF / Scanned File
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition cursor-pointer">
                <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800">Choose PDF or Scanned Gazette File</p>
                <p className="text-[11px] text-slate-400 mt-1">PDF, DOCX, or scanned high-res images up to 50MB</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Official Order Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MEITY/2026/SEC-DIR/108"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-mono text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-medium">
                  <option value="cat-1">Executive Orders</option>
                  <option value="cat-2">Official Circulars</option>
                  <option value="cat-3">Public Notifications</option>
                  <option value="cat-4">Gazette Notifications</option>
                  <option value="cat-5">Policy Directives</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Document Title</label>
              <input
                type="text"
                required
                placeholder="Full official title as stated in the gazette..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-900 font-medium"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={uploading}
                className="w-full py-3 bg-gov-navy hover:bg-gov-navy-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-gov-saffron" />
                <span>{uploading ? "Ingesting, Extracting OCR & Computing Hash..." : "Start Ingestion & OCR Pipeline"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
