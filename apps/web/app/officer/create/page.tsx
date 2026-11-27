"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Save, Send, Sparkles } from "lucide-react";

export default function CreateDocumentPage() {
  const [title, setTitle] = useState("");
  const [docNumber, setDocNumber] = useState("");
  const [body, setBody] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <DashboardLayout role={UserRole.OFFICER}>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Create Government Order Draft
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Author an official circular or notification directly using the standard administrative editor.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center text-emerald-950">
            <h2 className="text-base font-bold font-heading text-emerald-900">Order Draft Submitted for Review</h2>
            <p className="text-xs text-emerald-700 mt-1">
              Your document draft has been registered and assigned to Department Admin for review.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Order / Circular Number</label>
                <input
                  type="text"
                  required
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  placeholder="e.g. MEITY/2026/AI-DRAFT/09"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Effective Date</label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Order Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Directive subject and purpose..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Order Text Body</label>
              <textarea
                rows={10}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="State the official government notification, statutory directives, eligibility parameters, and compliance dates..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none leading-relaxed font-mono"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                className="px-4 py-2 border rounded-lg text-slate-600 font-bold flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save as Draft</span>
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gov-navy text-white font-bold rounded-lg hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit for Department Review</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
