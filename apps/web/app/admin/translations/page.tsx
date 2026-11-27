"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_TRANSLATION_TASKS } from "@/lib/mock-data";
import { Languages, CheckCircle, Clock, AlertCircle, Edit3 } from "lucide-react";

export default function TranslationManagementPage() {
  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              National Translation Bureau Management
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Monitor neural multilingual translations, linguist assignments, and certified human accuracy checks.
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Task ID</th>
                  <th className="py-3 px-4">Document Title</th>
                  <th className="py-3 px-4">Language Pair</th>
                  <th className="py-3 px-4">Assigned Linguist</th>
                  <th className="py-3 px-4">AI Confidence</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_TRANSLATION_TASKS.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono font-bold text-gov-navy">{t.id}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{t.documentTitle}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{t.documentNumber}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold uppercase text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                        {t.sourceLanguage} → {t.targetLanguage}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{t.assignedTo}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">
                      {Math.round(t.confidenceScore * 100)}%
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.status === "APPROVED"
                            ? "bg-emerald-100 text-emerald-800"
                            : t.status === "IN_PROGRESS"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/translator/editor/${t.id}`}
                        className="px-3 py-1 bg-gov-navy text-white hover:bg-gov-navy-800 rounded font-semibold text-xs transition inline-flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Inspect Draft</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
