"use client";

import React from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { History } from "lucide-react";

export default function ReviewHistoryPage() {
  const reviews = [
    { id: "rev-1", docNumber: "DOPT/2026/ESTT-A/119", lang: "Hindi (hi)", date: "2026-11-20", changes: "Refined city allowance rates term in Hindi", status: "APPROVED" },
    { id: "rev-2", docNumber: "DFS/2026/FIN-INC/088", lang: "Tamil (ta)", date: "2026-11-18", changes: "Corrected rural cooperative designations", status: "APPROVED" }
  ];

  return (
    <DashboardLayout role={UserRole.TRANSLATOR}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Translation Review & Correction History
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Audit logs of terms adjusted during human review prior to final gazette approval.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Order Number</th>
                <th className="py-3 px-4">Language</th>
                <th className="py-3 px-4">Linguist Revision Notes</th>
                <th className="py-3 px-4">Review Date</th>
                <th className="py-3 px-4 text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reviews.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{r.docNumber}</td>
                  <td className="py-3 px-4 font-bold">{r.lang}</td>
                  <td className="py-3 px-4 text-slate-700">{r.changes}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{r.date}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {r.status}
                    </span>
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
