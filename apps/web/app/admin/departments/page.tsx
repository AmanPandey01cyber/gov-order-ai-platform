"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";
import { Building2, Plus, Mail, Phone, ExternalLink, Edit2 } from "lucide-react";

export default function DepartmentManagementPage() {
  const [departments, setDepartments] = useState(MOCK_DEPARTMENTS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDeptCode, setNewDeptCode] = useState("");
  const [newDeptName, setNewDeptName] = useState("");

  const handleAddDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptCode || !newDeptName) return;

    setDepartments((prev) => [
      ...prev,
      {
        id: `dept-${Date.now()}`,
        code: newDeptCode,
        name: newDeptName,
        description: "Newly registered central department jurisdiction.",
        orderCount: 0,
        contactEmail: "admin@gov.in",
        contactPhone: "+91-11-23000000",
        websiteUrl: "https://india.gov.in",
        icon: "Building"
      }
    ]);

    setNewDeptCode("");
    setNewDeptName("");
    setShowAddModal(false);
  };

  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Government Department Management
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Configure ministerial jurisdictional codes, authorized administrative heads, and order limits.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-gov-navy text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Register New Ministry</span>
          </button>
        </div>

        {/* Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
              <h2 className="text-lg font-bold font-heading text-slate-900">Register New Government Department</h2>
              <form onSubmit={handleAddDept} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department Code</label>
                  <input
                    type="text"
                    required
                    value={newDeptCode}
                    onChange={(e) => setNewDeptCode(e.target.value)}
                    placeholder="e.g. DEP-AGRI"
                    className="w-full px-3 py-2 border rounded-lg uppercase"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Name</label>
                  <input
                    type="text"
                    required
                    value={newDeptName}
                    onChange={(e) => setNewDeptName(e.target.value)}
                    placeholder="e.g. Ministry of Agriculture and Farmers Welfare"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border rounded-lg text-slate-600 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gov-navy text-white rounded-lg font-bold"
                  >
                    Confirm Registration
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((d) => (
            <div
              key={d.id}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-gov-navy bg-gov-navy-50 px-2.5 py-0.5 rounded border border-gov-navy-200">
                    {d.code}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {d.orderCount} Orders Active
                  </span>
                </div>
                <h3 className="font-heading font-bold text-slate-900 text-base mb-2">{d.name}</h3>
                <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">{d.description}</p>
                <div className="text-xs text-slate-500 space-y-1 border-t pt-3 mb-4">
                  <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-slate-400" /> {d.contactEmail}</p>
                  <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-slate-400" /> {d.contactPhone}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t text-xs">
                <a href={d.websiteUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-800 flex items-center gap-1">
                  <span>Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 font-bold rounded text-slate-700">
                  Edit Config
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
