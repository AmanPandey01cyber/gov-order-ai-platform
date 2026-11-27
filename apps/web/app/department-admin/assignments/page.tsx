"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_TRANSLATION_TASKS } from "@/lib/mock-data";
import { UserCheck, CheckCircle2 } from "lucide-react";

export default function TranslatorAssignmentPage() {
  const [tasks, setTasks] = useState(MOCK_TRANSLATION_TASKS);
  const [assignedSuccess, setAssignedSuccess] = useState(false);

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    setAssignedSuccess(true);
    setTimeout(() => setAssignedSuccess(false), 3000);
  };

  return (
    <DashboardLayout role={UserRole.DEPARTMENT_ADMIN}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Translator Task Assignment
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Dispatch newly ingested orders to certified regional linguists for Human-in-the-Loop review.
          </p>
        </div>

        {assignedSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Translation task successfully assigned and notification dispatched to linguist.</span>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
          <h2 className="text-sm font-bold font-heading text-slate-900 mb-4">Assign New Translation Task</h2>
          <form onSubmit={handleAssign} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Select Order</label>
              <select className="w-full px-3 py-2 border rounded-lg bg-slate-50">
                <option value="doc-101">MEITY/2026/AI-REG/042 (Ethical AI Framework)</option>
                <option value="doc-106">MEITY/2026/DRAFT-091 (Quantum Encryption)</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Target Language</label>
              <select className="w-full px-3 py-2 border rounded-lg bg-slate-50">
                <option value="hi">Hindi (हिन्दी)</option>
                <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
                <option value="bn">Bengali (বাংলা)</option>
                <option value="ta">Tamil (தமிழ்)</option>
                <option value="te">Telugu (తెలుగు)</option>
                <option value="mr">Marathi (मराठी)</option>
                <option value="gu">Gujarati (ગુજરાતી)</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Assign Linguist</label>
              <select className="w-full px-3 py-2 border rounded-lg bg-slate-50">
                <option value="harpreet">Harpreet Singh (Official Linguist)</option>
                <option value="meenakshi">Meenakshi Sundaram (Tamil Bureau)</option>
                <option value="rajeev">Rajeev Mishra (Hindi Cell)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2 bg-gov-navy text-white font-bold rounded-lg hover:bg-gov-navy-800 transition shadow"
              >
                Assign Task
              </button>
            </div>
          </form>
        </div>

        {/* Existing Tasks */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Task ID</th>
                <th className="py-3 px-4">Order Title</th>
                <th className="py-3 px-4">Language Pair</th>
                <th className="py-3 px-4">Assigned To</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tasks.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono font-bold text-gov-navy">{t.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{t.documentTitle}</td>
                  <td className="py-3 px-4 uppercase font-bold">{t.sourceLanguage} → {t.targetLanguage}</td>
                  <td className="py-3 px-4 text-slate-700">{t.assignedTo}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{t.dueDate}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                      {t.status}
                    </span>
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
