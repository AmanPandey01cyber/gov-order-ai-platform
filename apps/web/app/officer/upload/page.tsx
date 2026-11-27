"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Upload, CheckCircle2, Sparkles, FileText, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";

export default function UploadDocumentPage() {
  const [file, setFile] = useState<File | null>(null);
  const [docNumber, setDocNumber] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("cat-1");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !docNumber || !title) {
      setErrorMsg("Please provide the file, official order number, and document title.");
      return;
    }

    setUploading(true);
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("documentNumber", docNumber.trim());
      formData.append("title", title.trim());
      formData.append("categoryId", category);
      formData.append("description", description.trim());
      formData.append("effectiveDate", new Date().toISOString().split("T")[0]);

      const res = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Failed to upload and fingerprint document.");
        setUploading(false);
        return;
      }

      setUploadResult(data.data);
      setUploading(false);
    } catch (err: any) {
      setErrorMsg("Network error occurred during document upload.");
      setUploading(false);
    }
  };

  return (
    <DashboardLayout role={UserRole.OFFICER}>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Upload Official Government Order PDF / Scanned Document
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Files will be parsed by the FastAPI OCR service, SHA-256 fingerprinted, registered in PostgreSQL, and queued for translation.
          </p>
        </div>

        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {uploadResult ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center text-emerald-950 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="text-lg font-bold font-heading text-emerald-900">
              Document Ingested & Cryptographically Fingerprinted!
            </h2>
            <div className="bg-white p-4 rounded-xl border border-emerald-200/80 text-left text-xs text-slate-800 space-y-2 max-w-lg mx-auto">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Official Order Number</span>
                <span className="font-mono font-bold text-gov-navy">{uploadResult.documentNumber}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Verification ID</span>
                <span className="font-mono font-bold text-slate-900">{uploadResult.verificationId}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Registered SHA-256 Digest</span>
                <span className="font-mono text-[11px] text-slate-600 break-all select-all block bg-slate-50 p-2 rounded border">
                  {uploadResult.sha256Hash}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setUploadResult(null);
                setFile(null);
                setDocNumber("");
                setTitle("");
                setDescription("");
              }}
              className="mt-4 px-6 py-2.5 bg-gov-navy text-white text-xs font-bold rounded-xl hover:bg-gov-navy-800 transition"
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
              <label className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition cursor-pointer block">
                <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-800">
                  {file ? file.name : "Choose PDF or Scanned Gazette File"}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB selected` : "PDF or DOCX documents up to 50MB"}
                </p>
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Official Order Number</label>
                <input
                  type="text"
                  required
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  placeholder="e.g. MEITY/2026/SEC-DIR/108"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-mono text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-medium"
                >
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
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Full official title as stated in the gazette..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-900 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Description / Directive Summary</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of statutory intent and compliance timeline..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-slate-900"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={uploading || !file}
                className="w-full py-3 bg-gov-navy hover:bg-gov-navy-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-gov-saffron" />
                <span>{uploading ? "Ingesting, Extracting OCR & Computing Hash..." : "Ingest Order & Compute SHA-256"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
