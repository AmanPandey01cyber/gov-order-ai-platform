"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import {
  Bell,
  Calendar,
  Building2,
  ArrowRight,
  FileText,
  Loader2,
  Filter,
  Search
} from "lucide-react";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

interface PublicNotification {
  id: string;
  title: string;
  date: string;
  department: string;
  type: string;
  summary: string;
  docId: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<PublicNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDept, setFilterDept] = useState<string>("");

  useEffect(() => {
    // Build public notifications from published documents
    const published = MOCK_DOCUMENTS.filter((d) => d.status === "PUBLISHED");

    const typeMap: Record<string, string> = {
      "Policy Directives": "POLICY",
      "Executive Orders": "PAYROLL",
      "Official Circulars": "REGULATORY",
      "Public Notifications": "SCHEMES",
      "Gazette Notifications": "SAFETY"
    };

    const notifs: PublicNotification[] = published.map((doc) => ({
      id: `notif-${doc.id}`,
      title: doc.title,
      date: doc.publishDate,
      department: doc.departmentName,
      type: typeMap[doc.category] || "GENERAL",
      summary: doc.description,
      docId: doc.id
    }));

    setNotifications(notifs);
    setLoading(false);
  }, []);

  const departments = Array.from(new Set(notifications.map((n) => n.department)));
  const filtered = filterDept
    ? notifications.filter((n) => n.department === filterDept)
    : notifications;

  const typeColors: Record<string, string> = {
    POLICY: "bg-blue-50 text-blue-700 border-blue-200",
    PAYROLL: "bg-gov-saffron-50 text-gov-saffron border-gov-saffron-200",
    REGULATORY: "bg-purple-50 text-purple-700 border-purple-200",
    SCHEMES: "bg-emerald-50 text-emerald-700 border-emerald-200",
    SAFETY: "bg-red-50 text-red-700 border-red-200",
    GENERAL: "bg-slate-100 text-slate-700 border-slate-200"
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Government Notifications</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gov-saffron-50 text-gov-saffron border border-gov-saffron-200 mb-2">
              <Bell className="w-3.5 h-3.5" />
              <span>Public Gazette Alerts</span>
            </div>
            <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
              Government Notifications & Gazettes
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Real-time public announcements, administrative advisories, and policy circulars.
            </p>
          </div>

          {/* Department Filter */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs shadow-2xs">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filterDept}
                onChange={(e) => setFilterDept(e.target.value)}
                className="bg-transparent font-semibold text-slate-700 outline-none cursor-pointer text-xs"
              >
                <option value="">All Departments</option>
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 text-slate-400 text-xs">
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            <span>Loading notifications...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Bell className="w-10 h-10 mb-3 text-slate-300" />
            <span className="text-sm font-medium">No notifications found</span>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((notif) => (
              <div
                key={notif.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        typeColors[notif.type] || typeColors["GENERAL"]
                      }`}
                    >
                      {notif.type}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {notif.date}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-slate-900 text-base">
                    {notif.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {notif.summary}
                  </p>

                  <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{notif.department}</span>
                  </div>
                </div>

                <Link
                  href={`/orders/${notif.docId}`}
                  className="px-4 py-2 bg-gov-navy text-white text-xs font-semibold rounded-lg hover:bg-gov-navy-800 transition shrink-0 flex items-center gap-1 shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Read Full Order</span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
