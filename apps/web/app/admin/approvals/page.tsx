"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { CheckCircle, XCircle, FileText, AlertCircle, Shield } from "lucide-react";

export default function ApprovalManagementPage() {
  const [approvals, setApprovals] = useState(
    MOCK_DOCUMENTS.map((d) => ({
      ...d,
      approvalStatus: d.status === "PUBLISHED" ? "APPROVED" : "PENDING"
    }))
  );

  const handleAction = (id: string, action: "APPROVED" | "REJECTED") => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, approvalStatus: action } : item))
    );
  };

  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Central Executive Approval Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Supervise gazetted order approval workflows, digital officer sign-offs, and publication releases.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Order Number</th>
                  <th className="py-3 px-4">Title & Ministry</th>
                  <th className="py-3 px-4">Effective Date</th>
                  <th className="py-3 px-4">Approval State</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {approvals.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono font-bold text-gov-navy">{doc.documentNumber}</td>
                    <td className="py-3 px-4 max-w-sm">
                      <div className="font-bold text-slate-900 truncate">{doc.title}</div>
                      <div className="text-[11px] text-slate-500">{doc.departmentName}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500">{doc.effectiveDate}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          doc.approvalStatus === "APPROVED"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {doc.approvalStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      {doc.approvalStatus === "PENDING" && (
                        <>
                          <button
                            onClick={() => handleAction(doc.id, "APPROVED")}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-xs transition"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleAction(doc.id, "REJECTED")}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded text-xs transition"
                          >
                            Reject
                          </button>
                        </>
                      )}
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
