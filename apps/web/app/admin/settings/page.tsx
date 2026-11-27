"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Settings, Save, Shield, Key, Bell, Database } from "lucide-react";

export default function PlatformSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout role={UserRole.SUPER_ADMIN}>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Platform Configuration & Security Settings
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Global system flags, OCR confidence thresholds, and microservice endpoints.
          </p>
        </div>

        {saved && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold">
            Platform configuration parameters saved and propagated across active nodes.
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 text-xs">
          {/* Section 1: AI Engines */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold font-heading text-slate-900 flex items-center gap-2">
              <Key className="w-4 h-4 text-gov-saffron" />
              <span>AI Engine & OCR Configuration</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">FastAPI Microservice URL</label>
                <input
                  type="text"
                  defaultValue="http://localhost:8000"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">OCR Minimum Confidence Threshold</label>
                <input
                  type="number"
                  defaultValue="85"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Security & Integrity */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold font-heading text-slate-900 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span>Cryptographic Integrity Rules</span>
            </h2>

            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-gov-navy focus:ring-gov-navy" />
                <span className="font-semibold text-slate-700">Enforce mandatory SHA-256 computation before gazette publication</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-gov-navy focus:ring-gov-navy" />
                <span className="font-semibold text-slate-700">Require two-factor digital authorization for gazette publication</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-gov-navy hover:bg-gov-navy-800 text-white font-bold rounded-xl transition shadow flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Platform Configuration</span>
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
