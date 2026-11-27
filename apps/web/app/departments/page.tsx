import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";
import { Building2, Mail, Phone, ExternalLink, ChevronRight, Search } from "lucide-react";

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Government Departments</span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
              Government Ministries & Departments
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Browse gazetted orders, policy directives, and notifications cataloged by administrative authority.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search departments..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy"
            />
          </div>
        </div>

        {/* Department Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-gov-navy-300 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-gov-navy bg-gov-navy-50 px-2.5 py-0.5 rounded border border-gov-navy-200">
                    {dept.code}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {dept.orderCount} Orders Active
                  </span>
                </div>

                <h3 className="font-heading font-bold text-slate-900 text-lg mb-2">
                  {dept.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {dept.description}
                </p>

                <div className="text-xs text-slate-500 space-y-1.5 border-t border-slate-100 pt-3 mb-4">
                  <p className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{dept.contactEmail}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{dept.contactPhone}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold">
                <a
                  href={dept.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-500 hover:text-slate-800 flex items-center gap-1 transition"
                >
                  <span>Official Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <Link
                  href={`/orders?dept=${dept.id}`}
                  className="px-3 py-1.5 bg-gov-navy text-white rounded-md hover:bg-gov-navy-800 transition shadow-sm flex items-center gap-1"
                >
                  <span>View Orders</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
