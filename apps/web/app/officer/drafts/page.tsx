"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { FileClock, Plus } from "lucide-react";

export default function DraftDocumentsPage() {
  const drafts = [
    {
      id: "draft-1",
      number: "MEITY/2026/DRAFT-091",
      title: "Quantum Encryption Standards for Inter-Ministerial Classified Communications",
      savedDate: "2026-11-26 14:30"
    }
  ];

  return (
    <DashboardLayout role={UserRole.OFFICER}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Draft Government Orders
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Unpublished orders currently being drafted.
            </p>
          </div>
          <Link
            href="/officer/create"
            className="px-4 py-2 bg-gov-navy text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>New Draft</span>
          </Link>
        </div>

        <div className="space-y-3">
          {drafts.map((d) => (
            <div
              key={d.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center justify-between"
            >
              <div>
                <span className="font-mono text-xs font-bold text-gov-navy">{d.number}</span>
                <h2 className="font-bold text-sm text-slate-900 mt-1">{d.title}</h2>
                <p className="text-[11px] text-slate-400 mt-1">Last edited on {d.savedDate}</p>
              </div>
              <Link
                href="/officer/create"
                className="px-4 py-2 bg-gov-navy text-white rounded-lg text-xs font-bold"
              >
                Resume Editing
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
