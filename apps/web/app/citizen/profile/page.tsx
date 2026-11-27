"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Save, User, Mail, Globe, Bell } from "lucide-react";

export default function CitizenProfilePage() {
  const [name, setName] = useState("Pooja Patel");
  const [email] = useState("citizen@govorder.gov.in");
  const [language, setLanguage] = useState("gu");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DashboardLayout role={UserRole.CITIZEN}>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Citizen Profile & Language Preferences
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure default order translation preferences and communication settings.
          </p>
        </div>

        {saved && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold">
            Profile & language preferences updated successfully.
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Legal Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-medium text-slate-900"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Registered Email (Read-Only)</label>
            <input
              type="email"
              readOnly
              value={email}
              className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg font-mono text-slate-500"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Default Document Language</label>
            <select
              aria-label="Default Document Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-medium"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-gov-navy text-white font-bold rounded-lg hover:bg-gov-navy-800 transition shadow flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Update Preferences</span>
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
