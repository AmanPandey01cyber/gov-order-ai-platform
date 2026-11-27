"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { CheckCircle2, Clock, Users, ArrowRight, UserCheck, FileText } from "lucide-react";

export default function DepartmentDashboardPage() {
  const deptDocs = MOCK_DOCUMENTS.filter((d) => d.departmentId === "dept-3");

  return (
    <DashboardLayout
      role={UserRole.DEPARTMENT_ADMIN}
      userName="Dr. Ananya Sharma"
      departmentName="Ministry of Electronics and IT"
    >
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-gov-navy to-gov-navy-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-200 border border-blue-400/30 uppercase tracking-wider mb-2 inline-block">
              Department Administration Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              Ministry of Electronics & IT (MeitY)
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Supervising officer drafts, assigning certified language translators, and publishing authenticated circulars.
            </p>
          </div>
          <Link
            href="/department-admin/assignments"
            className="px-4 py-2 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow shrink-0"
          >
            Assign Translators
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Department Orders"
            value="189"
            change="+6 this month"
            isPositive={true}
            iconName="FileText"
            description="Active gazetted documents"
          />
          <StatCard
            title="Department Officers"
            value="24"
            change="All active"
            isPositive={true}
            iconName="Users"
            description="Under MeitY jurisdiction"
          />
          <StatCard
            title="Pending Approvals"
            value="3"
            change="Action needed"
            isPositive={false}
            iconName="Clock"
            description="Submitted drafts awaiting review"
          />
          <StatCard
            title="Active Translations"
            value="8"
            change="In 5 Indian languages"
            isPositive={true}
            iconName="Languages"
            description="Being certified by linguists"
          />
        </div>

        {/* Department Documents */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <div>
              <h2 className="text-base font-bold font-heading text-slate-900">Department Orders & Circulars</h2>
              <p className="text-xs text-slate-500">Orders submitted by MeitY officers</p>
            </div>
            <Link
              href="/department-admin/documents"
              className="text-xs font-bold text-gov-navy hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Order Number</th>
                  <th className="py-3 px-4">Document Title</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Effective Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {deptDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono font-bold text-gov-navy">{doc.documentNumber}</td>
                    <td className="py-3 px-4 font-bold text-slate-900 max-w-sm truncate">{doc.title}</td>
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
      </div>
    </DashboardLayout>
  );
}
