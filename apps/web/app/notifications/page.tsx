import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Bell, Calendar, Building2, ArrowRight, AlertCircle, FileText } from "lucide-react";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

export default function NotificationsPage() {
  const notifications = [
    {
      id: "notif-1",
      title: "Statutory Gazette: AI Deployment Guidelines Issued",
      date: "2026-11-25",
      department: "Ministry of Electronics and IT",
      type: "URGENT",
      summary: "All central autonomous institutions must complete bias and data sovereignty auditing by Q1 2027.",
      docId: "doc-101"
    },
    {
      id: "notif-2",
      title: "Dearness Allowance Enhancement Notification",
      date: "2026-11-20",
      department: "Department of Personnel & Training",
      type: "PAYROLL",
      summary: "Revised 54% DA effective retrospectively from Nov 1st, 2026 for all central civilian employees.",
      docId: "doc-102"
    },
    {
      id: "notif-3",
      title: "National Merit Scholarship Portal Opening",
      date: "2026-11-15",
      department: "Ministry of Education",
      type: "SCHEMES",
      summary: "Applications open for technical and degree scholarship applicants. Submission window closes Dec 31st.",
      docId: "doc-104"
    },
    {
      id: "notif-4",
      title: "Cyclone Preparedness Standard Operating Procedure",
      date: "2026-11-10",
      department: "Ministry of Home Affairs",
      type: "SAFETY",
      summary: "Disaster management advisory for eastern and western coastal states regarding pre-monsoon squalls.",
      docId: "doc-105"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Government Notifications</span>
        </div>

        <div className="mb-8">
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

        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gov-navy-50 text-gov-navy border border-gov-navy-200">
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
                <span>Read Full Order</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
