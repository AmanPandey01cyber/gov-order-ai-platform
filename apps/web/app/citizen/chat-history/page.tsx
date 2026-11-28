"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MessageSquare, ArrowRight, Bot } from "lucide-react";

export default function ChatHistoryPage() {
  const sessions = [
    {
      id: "chat-101",
      topic: "National Merit Scholarship Eligibility & Deadlines",
      date: "2026-11-25 10:15",
      sources: "EDU/2026/HE-SCH/015"
    },
    {
      id: "chat-102",
      topic: "Dearness Allowance Effective Retroactive Schedule",
      date: "2026-11-20 16:40",
      sources: "DOPT/2026/ESTT-A/119"
    },
    {
      id: "chat-103",
      topic: "Guidelines on AI Accountability and Auditing in Government",
      date: "2026-11-18 11:22",
      sources: "MEITY/2026/AI-REG/042"
    }
  ];

  return (
    <DashboardLayout role={UserRole.CITIZEN}>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              AI Assistant Inquiry History
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Past questions and grounded answers synthesized from official gazettes.
            </p>
          </div>
          <Link
            href="/assistant"
            className="px-4 py-2 bg-gov-navy text-white rounded-xl text-xs font-bold hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4" />
            <span>New Inquiry</span>
          </Link>
        </div>

        <div className="space-y-3">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gov-navy-50 text-gov-navy flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-gov-navy" />
                </div>
                <div>
                  <h2 className="font-bold text-sm text-slate-900">{s.topic}</h2>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5 font-mono">
                    <span>{s.date}</span>
                    <span>•</span>
                    <span className="text-gov-navy font-semibold">Cited: {s.sources}</span>
                  </div>
                </div>
              </div>
              <Link
                href={`/assistant?q=${encodeURIComponent(s.topic)}`}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1"
              >
                <span>Resume</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
