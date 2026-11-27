"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_AUDIT_LOGS } from "@/lib/mock-data";
import { Shield, Filter, Search, Download } from "lucide-react";

export default function AuditLogsPage() {
  const [logs, setLogs] = useState(MOCK_AUDIT_LOGS);
  const [search, setSearch] = useState("");

  const filteredLogs = logs.filter(
    (l) =>
      l.user.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.entity.toLowerCase().includes(search.toLowerCase()) ||
      l.ipAddress.includes(search)
  );

  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Security Audit Trails & Forensics
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Immutable logging of all publishing approvals, digital signatures, translation edits, and IP origins.
            </p>
          </div>
          <button className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5">
            <Download className="w-4 h-4" />
            <span>Export CSV Audit</span>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search audit trail by officer name, action (e.g. PUBLISHED_ORDER), or IP..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900 font-medium"
            />
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Authorized User</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Action</th>
                  <th className="py-3 px-4">Target Entity</th>
                  <th className="py-3 px-4">IP Address</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 text-slate-500">{log.timestamp}</td>
                    <td className="py-3 px-4 font-sans font-bold text-slate-900">{log.user}</td>
                    <td className="py-3 px-4">
                      <span className="font-sans font-bold text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {log.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-gov-navy">{log.action}</td>
                    <td className="py-3 px-4 text-slate-700">{log.entity}</td>
                    <td className="py-3 px-4 text-slate-500">{log.ipAddress}</td>
                    <td className="py-3 px-4 text-right font-sans">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          log.status === "SUCCESS"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {log.status}
                      </span>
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
