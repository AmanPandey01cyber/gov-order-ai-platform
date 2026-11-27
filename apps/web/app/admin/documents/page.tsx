"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Search, Filter, ShieldCheck, Download, ExternalLink } from "lucide-react";

export default function DocumentManagementPage() {
  const [documents, setDocuments] = useState(MOCK_DOCUMENTS);
  const [search, setSearch] = useState("");

  const filteredDocs = documents.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.documentNumber.toLowerCase().includes(search.toLowerCase()) ||
      d.departmentName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Master Document & Order Registry
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Supervise gazette publishing status, cryptographic hashes, and translation workflows across India.
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-gov-navy-50 text-gov-navy rounded-full border border-gov-navy-200">
            Total {documents.length} Managed Records
          </span>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order number, title, or issuing ministry..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Order Number</th>
                  <th className="py-3 px-4">Title & Department</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Languages</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Verification & Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono font-bold text-gov-navy">
                      {doc.documentNumber}
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <div className="font-bold text-slate-900 truncate">{doc.title}</div>
                      <div className="text-[11px] text-slate-500">{doc.departmentName}</div>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={doc.status} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1 flex-wrap">
                        {doc.languages.map((l) => (
                          <span key={l} className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 text-[10px] uppercase font-bold">
                            {l}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500">{doc.publishDate}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <Link
                        href={`/verify?id=${doc.verificationId}&hash=${doc.sha256Hash}`}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded font-semibold text-xs transition inline-flex items-center gap-1"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Hash</span>
                      </Link>
                      <Link
                        href={`/orders/${doc.id}`}
                        className="px-2.5 py-1 bg-gov-navy text-white hover:bg-gov-navy-800 rounded font-semibold text-xs transition inline-flex items-center gap-1"
                      >
                        <span>View</span>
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
