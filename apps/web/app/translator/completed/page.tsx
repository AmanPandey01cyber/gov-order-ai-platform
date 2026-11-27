"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CheckCircle2, FileText } from "lucide-react";

export default function CompletedTranslationsPage() {
  const completed = [
    { id: "comp-1", docNumber: "MEITY/2026/AI-REG/042", title: "National Framework for Ethical AI Deployment", lang: "Punjabi (pa)", completedDate: "2026-11-27" },
    { id: "comp-2", docNumber: "DOPT/2026/ESTT-A/119", title: "Revision of Dearness Allowance Rates", lang: "Hindi (hi)", completedDate: "2026-11-20" },
    { id: "comp-3", docNumber: "DFS/2026/FIN-INC/088", title: "Mandatory Unified QR for Rural Cooperatives", lang: "Tamil (ta)", completedDate: "2026-11-15" }
  ];

  return (
    <DashboardLayout role={UserRole.TRANSLATOR}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Completed & Certified Translations
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Orders certified and officially approved for public gazette publication.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Order Number</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Certified Language</th>
                <th className="py-3 px-4">Sign-Off Date</th>
                <th className="py-3 px-4 text-right">View Gazette</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {completed.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{c.docNumber}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{c.title}</td>
                  <td className="py-3 px-4 font-semibold text-emerald-800">{c.lang}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{c.completedDate}</td>
                  <td className="py-3 px-4 text-right">
                    <Link href={`/orders/doc-101`} className="font-bold text-gov-navy hover:underline">
                      Public Copy
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
