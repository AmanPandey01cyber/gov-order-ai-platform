import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MOCK_DOCUMENTS, MOCK_DEPARTMENTS } from "@/lib/mock-data";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { Search, Filter, SlidersHorizontal } from "lucide-react";

export default function PublishedOrdersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Published Orders</span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
              Published Government Orders & Circulars
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Browse, filter, and verify official notifications issued across central ministries.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 bg-gov-navy-50 text-gov-navy rounded-full border border-gov-navy-200">
            Showing {MOCK_DOCUMENTS.length} Verified Orders
          </span>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm mb-8 flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by order title, number, or keywords..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <select
              aria-label="Filter by department"
              className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-3 py-2 rounded-lg outline-none font-medium"
            >
              <option value="">All Departments</option>
              {MOCK_DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>

            <select
              aria-label="Filter by category"
              className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-3 py-2 rounded-lg outline-none font-medium"
            >
              <option value="">All Categories</option>
              <option value="executive">Executive Orders</option>
              <option value="circular">Official Circulars</option>
              <option value="notification">Public Notifications</option>
              <option value="policy">Policy Directives</option>
            </select>

            <select
              aria-label="Filter by language"
              className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-3 py-2 rounded-lg outline-none font-medium"
            >
              <option value="">All Languages</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
              <option value="bn">Bengali (বাংলা)</option>
              <option value="ta">Tamil (தமிழ்)</option>
              <option value="te">Telugu (తెలుగు)</option>
              <option value="mr">Marathi (मराठी)</option>
              <option value="gu">Gujarati (ગુજરાતી)</option>
            </select>
          </div>
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_DOCUMENTS.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
