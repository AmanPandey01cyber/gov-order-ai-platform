"use client";

import React, { useState, useEffect } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Download, FileText, RefreshCw, CheckCircle2 } from "lucide-react";

export default function DepartmentReportsPage() {
  const [downloading, setDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleExportPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadComplete(true);
      setTimeout(() => setDownloadComplete(false), 3000);
    }, 1200);
  };

  return (
    <DashboardLayout role={UserRole.DEPARTMENT_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Department Reports & Gazette Audit
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Monthly compliance reports, publication frequency, and multilingual completion metrics.
            </p>
          </div>
          <button
            onClick={handleExportPDF}
            disabled={downloading}
            className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
          >
            {downloading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-gov-navy" />
                <span>Generating Report...</span>
              </>
            ) : downloadComplete ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Report Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Export Department PDF Report</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard
            title="Total Monthly Gazettes"
            value="38"
            change="+4 vs last month"
            isPositive={true}
            iconName="FileCheck"
            description="November 2026 report"
          />
          <StatCard
            title="Average Translation Time"
            value="18.5 hrs"
            change="-2.1 hrs"
            isPositive={true}
            iconName="Clock"
            description="From draft to certified review"
          />
          <StatCard
            title="Public View Count"
            value="42,800"
            change="+18% engagement"
            isPositive={true}
            iconName="Users"
            description="Citizen readership"
          />
        </div>

        {/* Audit Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-base font-bold font-heading text-slate-900 mb-1">
            Department Regulatory Gazette History (Q4 2026)
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Recent published statutory records with certified human translation signatures.
          </p>

          <div className="divide-y divide-slate-100">
            {[
              { id: "MEITY/2026/AI-REG/042", title: "National Framework for Ethical AI Deployment", date: "2026-11-15", status: "PUBLISHED", verifiedLanguages: "5 languages" },
              { id: "MEITY/2026/DIG-ID/028", title: "Guidelines for Interoperable Digital Public Infrastructure", date: "2026-10-24", status: "PUBLISHED", verifiedLanguages: "4 languages" },
              { id: "MEITY/2026/DATA-GOV/011", title: "National Non-Personal Data Sharing Framework", date: "2026-09-18", status: "PUBLISHED", verifiedLanguages: "6 languages" }
            ].map((row, idx) => (
              <div key={idx} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-mono font-bold text-gov-navy">{row.id}</span>
                  <p className="text-slate-800 font-medium">{row.title}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold text-slate-500">{row.verifiedLanguages}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                    {row.status}
                  </span>
                  <span className="text-slate-400 font-mono text-[11px]">{row.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
