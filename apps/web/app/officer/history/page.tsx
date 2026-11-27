"use client";

import React from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { History, FileText } from "lucide-react";

export default function DocumentHistoryPage() {
  const historyEntries = [
    {
      id: "hist-1",
      docNumber: "MEITY/2026/AI-REG/042",
      action: "Official Gazette Publication Approved",
      date: "2026-11-15 18:00",
      version: "v1.2 (Signed)"
    },
    {
      id: "hist-2",
      docNumber: "MEITY/2026/AI-REG/042",
      action: "Certified Translation in Punjabi (pa) Approved",
      date: "2026-11-14 16:30",
      version: "v1.1"
    },
    {
      id: "hist-3",
      docNumber: "MEITY/2026/AI-REG/042",
      action: "Initial Order Uploaded & Ingested via OCR",
      date: "2026-11-10 11:20",
      version: "v1.0"
    }
  ];

  return (
    <DashboardLayout role={UserRole.OFFICER}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Order Version History & Lifecycle Audit
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Immutable timeline tracking from drafting to gazette release.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="space-y-6">
            {historyEntries.map((h, i) => (
              <div key={h.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gov-navy-50 text-gov-navy flex items-center justify-center font-bold text-xs ring-4 ring-white">
                    {i + 1}
                  </div>
                  {i < historyEntries.length - 1 && <div className="w-0.5 h-full bg-slate-200 my-1" />}
                </div>
                <div className="pb-4">
                  <span className="font-mono text-xs font-bold text-gov-navy">{h.docNumber}</span>
                  <h2 className="text-sm font-bold text-slate-900 mt-0.5">{h.action}</h2>
                  <div className="flex gap-4 text-[11px] text-slate-500 mt-1 font-mono">
                    <span>{h.date}</span>
                    <span>•</span>
                    <span className="font-bold text-slate-700">{h.version}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
