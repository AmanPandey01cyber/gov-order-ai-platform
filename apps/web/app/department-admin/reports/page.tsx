"use client";

import React from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Download, FileText } from "lucide-react";

export default function DepartmentReportsPage() {
  return (
    <DashboardLayout role={UserRole.DEPARTMENT_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Department Reports & Gazette Audit
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Monthly compliance reports, publication frequency, and multilingual completion metrics.
            </p>
          </div>
          <button className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5">
            <Download className="w-4 h-4" />
            <span>Export Department PDF Report</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard
            title="Total Monthly Gazettes"
            value="38"
            change="+4 vs last month"
            isPositive={true}
            iconName="FileCheck"
            description="November 2026 report"
          />
          <StatCard
            title="Average Translation Time"
            value="18.5 hrs"
            change="-2.1 hrs"
            isPositive={true}
            iconName="Clock"
            description="From draft to certified review"
          />
          <StatCard
            title="Public View Count"
            value="42,800"
            change="+18% engagement"
            isPositive={true}
            iconName="Users"
            description="Citizen readership"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
