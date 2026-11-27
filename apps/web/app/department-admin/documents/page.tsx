"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Search } from "lucide-react";

export default function DepartmentDocumentsPage() {
  const [search, setSearch] = useState("");
  const docs = MOCK_DOCUMENTS.filter((d) => d.departmentId === "dept-3");

  return (
    <DashboardLayout role={UserRole.DEPARTMENT_ADMIN}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Department Orders Archive
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            All drafts, translations, and published orders under Ministry of Electronics and IT.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Order Number</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Languages</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {docs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{doc.documentNumber}</td>
                  <td className="py-3 px-4 font-bold text-slate-900 max-w-sm truncate">{doc.title}</td>
                  <td className="py-3 px-4"><StatusBadge status={doc.status} /></td>
                  <td className="py-3 px-4">
                    <span className="font-mono text-slate-600 font-bold">{doc.languages.join(", ").toUpperCase()}</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      href={`/orders/${doc.id}`}
                      className="px-3 py-1 bg-gov-navy text-white hover:bg-gov-navy-800 rounded font-semibold text-xs"
                    >
                      View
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
