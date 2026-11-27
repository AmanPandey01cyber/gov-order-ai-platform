"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CheckCircle2 } from "lucide-react";

export default function SubmittedDocumentsPage() {
  const submitted = [
    {
      id: "doc-106",
      number: "MEITY/2026/DRAFT-091",
      title: "Quantum Encryption Standards for Inter-Ministerial Classified Communications",
      submittedDate: "2026-11-20",
      status: "PENDING_APPROVAL"
    }
  ];

  return (
    <DashboardLayout role={UserRole.OFFICER}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Submitted Orders Under Review
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Orders submitted to Department Admin for approval or translation assignment.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Order Number</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Submitted Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {submitted.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{s.number}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{s.title}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{s.submittedDate}</td>
                  <td className="py-3 px-4"><StatusBadge status={s.status} /></td>
                  <td className="py-3 px-4 text-right">
                    <Link href={`/orders/${s.id}`} className="font-bold text-gov-navy hover:underline">
                      View Status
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
