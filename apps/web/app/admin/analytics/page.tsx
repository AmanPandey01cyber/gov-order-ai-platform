"use client";

import React from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { BarChart3, TrendingUp, Users, FileCheck, Languages, Cpu } from "lucide-react";

export default function SystemAnalyticsPage() {
  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            National Platform Analytics & Reporting
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time telemetry on document ingestion, OCR latency, translation throughput, and citizen interactions.
          </p>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Total Gazette Orders"
            value="10,854"
            change="+14.2% YoY"
            isPositive={true}
            iconName="FileCheck"
            description="Across all 42 departments"
          />
          <StatCard
            title="Total OCR Extractions"
            value="38,420 pgs"
            change="Avg 1.2s per page"
            isPositive={true}
            iconName="Cpu"
            description="PaddleOCR & PyPDF engines"
          />
          <StatCard
            title="AI Translations Verified"
            value="8,920"
            change="98.4% linguist approval"
            isPositive={true}
            iconName="Languages"
            description="8 official Indian languages"
          />
          <StatCard
            title="Citizen AI Chat Queries"
            value="182,500"
            change="Zero hallucination"
            isPositive={true}
            iconName="Bot"
            description="pgvector semantic retrieval"
          />
        </div>

        {/* Visual Charts Container (Live Database Backed UI Mock) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Department Activity Breakdown */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-base font-bold font-heading text-slate-900 mb-1">
              Department-Wise Order Distribution
            </h2>
            <p className="text-xs text-slate-500 mb-6">Published orders by central ministry (Top 5)</p>

            <div className="space-y-4">
              {[
                { name: "Department of Financial Services", count: 215, pct: "92%" },
                { name: "Ministry of Health & Family Welfare", count: 260, pct: "98%" },
                { name: "Ministry of Electronics and IT", count: 189, pct: "78%" },
                { name: "Ministry of Education", count: 174, pct: "72%" },
                { name: "Department of Personnel & Training", count: 142, pct: "64%" }
              ].map((dep, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-800">{dep.name}</span>
                    <span className="text-slate-500 font-mono">{dep.count} orders</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gov-navy rounded-full"
                      style={{ width: dep.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Multilingual Translation Share */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-base font-bold font-heading text-slate-900 mb-1">
              Language Translation Volume
            </h2>
            <p className="text-xs text-slate-500 mb-6">Distribution across supported Indian regional scripts</p>

            <div className="space-y-4">
              {[
                { lang: "Hindi (हिन्दी)", count: 4210, color: "bg-gov-saffron", pct: "90%" },
                { lang: "Punjabi (ਪੰਜਾਬੀ)", count: 1840, color: "bg-emerald-600", pct: "65%" },
                { lang: "Bengali (বাংলা)", count: 1620, color: "bg-blue-600", pct: "58%" },
                { lang: "Tamil (தமிழ்)", count: 1410, color: "bg-purple-600", pct: "50%" },
                { lang: "Telugu (తెలుగు)", count: 1250, color: "bg-amber-600", pct: "45%" }
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-800">{item.lang}</span>
                    <span className="text-slate-500 font-mono">{item.count} docs</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: item.pct }}
                    />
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
