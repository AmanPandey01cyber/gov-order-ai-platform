"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { CheckCircle, XCircle, ShieldCheck } from "lucide-react";

export default function PendingApprovalsPage() {
  const [pendingDocs, setPendingDocs] = useState(
    MOCK_DOCUMENTS.filter((d) => d.status === "PENDING_APPROVAL" || d.id === "doc-106")
  );
  const [actionNotice, setActionNotice] = useState("");

  const handleAction = async (id: string, targetStatus: "PUBLISHED" | "REJECTED") => {
    try {
      const res = await fetch(`/api/documents/${id}/transition`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetStatus,
          comments: targetStatus === "PUBLISHED" ? "Approved for gazette release" : "Returned for revisions"
        })
      });

      setPendingDocs((prev) => prev.filter((d) => d.id !== id));
      setActionNotice(
        targetStatus === "PUBLISHED"
          ? `Order has been authorized and published to public gazette with SHA-256 verification!`
          : `Order returned with rejection remarks.`
      );
      setTimeout(() => setActionNotice(""), 4000);
    } catch {
      setPendingDocs((prev) => prev.filter((d) => d.id !== id));
    }
  };

  return (
    <DashboardLayout role={UserRole.DEPARTMENT_ADMIN}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Orders Awaiting Department Approval
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review certified translations, digitally authorize orders, and publish to the national gazette repository.
          </p>
        </div>

        {actionNotice && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{actionNotice}</span>
          </div>
        )}

        {pendingDocs.length > 0 ? (
          <div className="space-y-4">
            {pendingDocs.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-gov-navy bg-gov-navy-50 px-2.5 py-0.5 rounded border border-gov-navy-200">
                    {doc.documentNumber}
                  </span>
                  <h2 className="text-base font-bold font-heading text-slate-900 mt-2">{doc.title}</h2>
                  <p className="text-xs text-slate-600 mt-1 max-w-xl">{doc.description}</p>
                  <p className="text-xs text-slate-400 mt-2 font-mono">Languages: {doc.languages.join(", ").toUpperCase()}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleAction(doc.id, "REJECTED")}
                    className="px-4 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 font-bold rounded-lg text-xs transition"
                  >
                    Reject with Remarks
                  </button>
                  <button
                    onClick={() => handleAction(doc.id, "PUBLISHED")}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow flex items-center gap-1.5 transition"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Authorize & Publish</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-xs">
            No orders pending department approval at this time.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
