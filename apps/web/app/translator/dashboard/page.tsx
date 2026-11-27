"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { MOCK_TRANSLATION_TASKS } from "@/lib/mock-data";
import { ClipboardList, CheckCircle2, Clock, Edit3, ArrowRight } from "lucide-react";

export default function TranslatorDashboardPage() {
  const pendingTasks = MOCK_TRANSLATION_TASKS.filter((t) => t.status !== "APPROVED");

  return (
    <DashboardLayout
      role={UserRole.TRANSLATOR}
      userName="Harpreet Singh (Official Linguist)"
      departmentName="Official Language Cell (Punjabi & Hindi)"
    >
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-gov-navy to-gov-navy-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-400/30 uppercase tracking-wider mb-2 inline-block">
              Language Translator Bureau
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              Linguist Certification Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Verify AI-generated drafts, enforce legal terminology, and provide certified human sign-off.
            </p>
          </div>
          <Link
            href="/translator/tasks"
            className="px-4 py-2 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow shrink-0"
          >
            My Assigned Tasks
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Tasks In Progress"
            value="3"
            change="Due this week"
            isPositive={false}
            iconName="Clock"
            description="Punjabi & Hindi orders"
          />
          <StatCard
            title="Completed Certifications"
            value="142"
            change="100% verified"
            isPositive={true}
            iconName="CheckCircle2"
            description="Gazetted translations"
          />
          <StatCard
            title="Average AI Confidence"
            value="94.2%"
            change="+1.5% accuracy"
            isPositive={true}
            iconName="Sparkles"
            description="Model performance score"
          />
          <StatCard
            title="Terminology Compliance"
            value="99.8%"
            change="Zero legal mismatch"
            isPositive={true}
            iconName="ShieldCheck"
            description="Official glossary checks"
          />
        </div>

        {/* Pending Tasks */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <h2 className="text-base font-bold font-heading text-slate-900">Urgent Translation Tasks</h2>
            <Link href="/translator/tasks" className="text-xs font-bold text-gov-navy hover:underline">
              View All
            </Link>
          </div>

          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Task ID</th>
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Language Pair</th>
                <th className="py-3 px-4">AI Score</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pendingTasks.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{t.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{t.documentTitle}</td>
                  <td className="py-3 px-4 uppercase font-bold text-[11px]">{t.sourceLanguage} → {t.targetLanguage}</td>
                  <td className="py-3 px-4 font-bold text-emerald-700">{Math.round(t.confidenceScore * 100)}%</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{t.dueDate}</td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      href={`/translator/editor/${t.id}`}
                      className="px-3 py-1 bg-gov-navy text-white hover:bg-gov-navy-800 rounded font-semibold text-xs inline-flex items-center gap-1 shadow-sm"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Open Editor</span>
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
