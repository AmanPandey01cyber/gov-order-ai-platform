"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Bell, ArrowRight } from "lucide-react";

export default function NotificationCenterPage() {
  const alerts = [
    {
      id: "alt-1",
      title: "New Gazette Notification in Electronics & IT",
      desc: "MeitY published Order MEITY/2026/AI-REG/042 regarding ethical AI standards.",
      time: "2 hours ago",
      link: "/orders/doc-101",
      isUnread: true
    },
    {
      id: "alt-2",
      title: "National Merit Scholarship Application Window",
      desc: "Ministry of Education announced scholarship verification dates for 2026-27.",
      time: "1 day ago",
      link: "/orders/doc-104",
      isUnread: true
    },
    {
      id: "alt-3",
      title: "Revision of Central Dearness Allowance (54%)",
      desc: "DoPT released official rates table for central civilian workforce.",
      time: "3 days ago",
      link: "/orders/doc-102",
      isUnread: false
    }
  ];

  return (
    <DashboardLayout role={UserRole.CITIZEN}>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Notification Center
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Alerts from subscribed ministries and saved document updates.
            </p>
          </div>
          <button className="text-xs font-bold text-gov-navy hover:underline">
            Mark all read
          </button>
        </div>

        <div className="space-y-3">
          {alerts.map((a) => (
            <div
              key={a.id}
              className={`p-5 rounded-2xl border transition flex items-center justify-between gap-4 ${
                a.isUnread
                  ? "bg-white border-gov-navy-200 shadow-sm"
                  : "bg-slate-50/70 border-slate-200 text-slate-600"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {a.isUnread && <span className="w-2 h-2 rounded-full bg-gov-saffron" />}
                  <h2 className="font-bold text-sm text-slate-900">{a.title}</h2>
                </div>
                <p className="text-xs text-slate-600">{a.desc}</p>
                <span className="text-[10px] text-slate-400 block">{a.time}</span>
              </div>
              <Link
                href={a.link}
                className="px-3 py-1.5 bg-gov-navy text-white text-xs font-bold rounded-lg hover:bg-gov-navy-800 transition shrink-0 flex items-center gap-1 shadow-sm"
              >
                <span>Read Order</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
