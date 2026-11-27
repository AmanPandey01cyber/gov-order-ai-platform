"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MOCK_DOCUMENTS, MOCK_AUDIT_LOGS, MOCK_DEPARTMENTS } from "@/lib/mock-data";
import { ArrowRight, PlusCircle, ShieldCheck, AlertCircle, FileText, CheckCircle2 } from "lucide-react";

export default function SuperAdminDashboardPage() {
  return (
    <DashboardLayout
      role={UserRole.SUPER_ADMIN}
      userName="Sanjay Verma (IAS)"
      departmentName="Prime Minister's Office & MeitY"
    >
      <div className="space-y-8">
        {/* Top Welcome Banner */}
        <div className="bg-gradient-to-r from-gov-navy to-gov-navy-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 text-slate-200 border border-white/20 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-gov-saffron" />
              <span>National System Administrator View</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              Central Order Administration Console
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Real-time monitoring across 42 ministries, automated OCR & translation pipelines, and gazette integrity audits.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/departments"
              className="px-4 py-2 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow"
            >
              Manage Ministries
            </Link>
          </div>
        </div>

        {/* Analytics Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Total Registered Users"
            value="14,280"
            change="+12.4% this month"
            isPositive={true}
            iconName="Users"
            description="Across 5 administrative tiers"
          />
          <StatCard
            title="Total Ministries / Depts"
            value="42"
            change="100% active"
            isPositive={true}
            iconName="Building2"
            description="Central and State bodies"
          />
          <StatCard
            title="Published Gazette Orders"
            value="10,854"
            change="+48 this week"
            isPositive={true}
            iconName="FileCheck"
            description="Cryptographically signed"
          />
          <StatCard
            title="Pending Approvals"
            value="19"
            change="Requires review"
            isPositive={false}
            iconName="Clock"
            description="Awaiting department heads"
          />
        </div>

        {/* Main Grid: Recent Orders & Audit Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders Table */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <h2 className="text-base font-bold font-heading text-slate-900">Recent Government Orders</h2>
                <p className="text-xs text-slate-500">Live feed of orders submitted or published across ministries</p>
              </div>
              <Link
                href="/admin/documents"
                className="text-xs font-bold text-gov-navy hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase font-semibold">
                    <th className="pb-3">Order Number</th>
                    <th className="pb-3">Title & Ministry</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {MOCK_DOCUMENTS.slice(0, 5).map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50 transition">
                      <td className="py-3 font-mono font-bold text-gov-navy">
                        {doc.documentNumber}
                      </td>
                      <td className="py-3 pr-2">
                        <p className="font-bold text-slate-900 truncate max-w-[280px]">{doc.title}</p>
                        <p className="text-[11px] text-slate-500">{doc.departmentName}</p>
                      </td>
                      <td className="py-3">
                        <StatusBadge status={doc.status} />
                      </td>
                      <td className="py-3 text-right">
                        <Link
                          href={`/orders/${doc.id}`}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700 transition"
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

          {/* Real-Time Security Audit Stream */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <h2 className="text-base font-bold font-heading text-slate-900">Security Audit Logs</h2>
                <p className="text-xs text-slate-500">Administrative activity & IP trails</p>
              </div>
              <Link
                href="/admin/audit-logs"
                className="text-xs font-bold text-gov-navy hover:underline"
              >
                Audit Log
              </Link>
            </div>

            <div className="space-y-3">
              {MOCK_AUDIT_LOGS.map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-800">{log.user}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        log.status === "SUCCESS"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>
                  <p className="text-slate-600 font-mono text-[11px]">{log.action}: {log.entity}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>IP: {log.ipAddress}</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
