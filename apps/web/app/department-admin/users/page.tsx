"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_USERS } from "@/lib/mock-data";
import { UserPlus, Search } from "lucide-react";

export default function DepartmentUsersPage() {
  const officers = MOCK_USERS.filter((u) => u.departmentName?.includes("Electronics") || u.role === UserRole.OFFICER);

  return (
    <DashboardLayout role={UserRole.DEPARTMENT_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Department Officers & Staff
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage officers authorized to create, upload, and review circulars under MeitY.
            </p>
          </div>
          <button className="px-4 py-2 bg-gov-navy text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5">
            <UserPlus className="w-4 h-4" />
            <span>Add Department Officer</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Officer Name</th>
                <th className="py-3 px-4">Designation & Email</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Joined Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {officers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-bold text-slate-900">{u.name}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{u.email}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500">{u.joinedDate}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded">
                      Edit Permissions
                    </button>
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
