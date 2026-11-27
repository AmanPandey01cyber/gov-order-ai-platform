"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_TRANSLATION_TASKS } from "@/lib/mock-data";
import { Edit3 } from "lucide-react";

export default function AssignedTasksPage() {
  return (
    <DashboardLayout role={UserRole.TRANSLATOR}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            My Assigned Translation Tasks
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Orders queued for certified translation review and official linguist authorization.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Task ID</th>
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Source → Target</th>
                <th className="py-3 px-4">AI Confidence</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_TRANSLATION_TASKS.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{t.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{t.documentTitle}</td>
                  <td className="py-3 px-4 uppercase font-bold text-slate-700">{t.sourceLanguage} → {t.targetLanguage}</td>
                  <td className="py-3 px-4 font-bold text-emerald-700">{Math.round(t.confidenceScore * 100)}%</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{t.dueDate}</td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      href={`/translator/editor/${t.id}`}
                      className="px-3 py-1 bg-gov-navy text-white hover:bg-gov-navy-800 rounded font-semibold text-xs inline-flex items-center gap-1 shadow-sm"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Review in Editor</span>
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
