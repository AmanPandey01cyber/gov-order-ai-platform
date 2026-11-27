"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { Upload, PlusCircle, FileText, CheckCircle2, Clock } from "lucide-react";

export default function OfficerDashboardPage() {
  const officerDocs = MOCK_DOCUMENTS.slice(0, 4);

  return (
    <DashboardLayout
      role={UserRole.OFFICER}
      userName="Rajesh Kumar (Director)"
      departmentName="Ministry of Electronics & IT"
    >
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-gov-navy to-gov-navy-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 uppercase tracking-wider mb-2 inline-block">
              Government Officer Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              Officer Order Drafting & Submission
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Upload official orders, trigger OCR and AI translations, and track departmental approvals.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/officer/upload"
              className="px-4 py-2 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow flex items-center gap-1.5"
            >
              <Upload className="w-4 h-4" />
              <span>Upload PDF</span>
            </Link>
            <Link
              href="/officer/create"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition border border-white/20 flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Draft Order</span>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="My Uploaded Orders"
            value="18"
            change="+2 this week"
            isPositive={true}
            iconName="FileText"
            description="Created by Director Rajesh"
          />
          <StatCard
            title="Published & Verified"
            value="14"
            change="100% hash verified"
            isPositive={true}
            iconName="FileCheck"
            description="Live on public gazette"
          />
          <StatCard
            title="Under Translation Review"
            value="3"
            change="In 4 languages"
            isPositive={true}
            iconName="Languages"
            description="With certified linguists"
          />
          <StatCard
            title="Drafts in Progress"
            value="1"
            change="Unpublished"
            isPositive={false}
            iconName="Clock"
            description="Requires submission"
          />
        </div>

        {/* Recent Submissions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <h2 className="text-base font-bold font-heading text-slate-900">My Recent Government Orders</h2>
            <Link href="/officer/documents" className="text-xs font-bold text-gov-navy hover:underline">
              View All Documents
            </Link>
          </div>

          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Order Number</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Effective Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {officerDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{doc.documentNumber}</td>
                  <td className="py-3 px-4 font-bold text-slate-900 truncate max-w-sm">{doc.title}</td>
                  <td className="py-3 px-4"><StatusBadge status={doc.status} /></td>
                  <td className="py-3 px-4 font-mono text-slate-500">{doc.effectiveDate}</td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      href={`/orders/${doc.id}`}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded"
                    >
                      Details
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
