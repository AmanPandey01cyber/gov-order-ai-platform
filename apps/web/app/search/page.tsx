"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MOCK_DOCUMENTS, MOCK_DEPARTMENTS } from "@/lib/mock-data";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";

export default function DocumentSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [semanticMode, setSemanticMode] = useState(false);

  const filteredDocs = MOCK_DOCUMENTS.filter((doc) => {
    const matchesQuery =
      searchQuery === "" ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.documentNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = selectedDept === "" || doc.departmentId === selectedDept;
    const matchesLang = selectedLanguage === "" || doc.languages.includes(selectedLanguage);

    return matchesQuery && matchesDept && matchesLang;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-gov-navy">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Document Search</span>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
            Advanced Document & Semantic Search
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Search across thousands of gazetted government orders using document numbers, keywords, or AI semantic search.
          </p>
        </div>

        {/* Search Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders (e.g. AI ethics, scholarship deadline, DA allowance)..."
                className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white font-medium transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => setSemanticMode(!semanticMode)}
              className={`px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 ${
                semanticMode
                  ? "bg-purple-100 text-purple-800 border border-purple-300"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Semantic Search (pgvector)</span>
            </button>
          </div>

          {/* Filter Row */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 text-xs">
            <span className="font-semibold text-slate-500">Filters:</span>

            <select
              aria-label="Filter by department"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg outline-none font-medium"
            >
              <option value="">All Ministries</option>
              {MOCK_DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>

            <select
              aria-label="Filter by language"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg outline-none font-medium"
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

            {(searchQuery || selectedDept || selectedLanguage) && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDept("");
                  setSelectedLanguage("");
                }}
                className="text-rose-600 hover:text-rose-700 font-semibold underline ml-auto"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
          <span>Found {filteredDocs.length} matching published orders</span>
          {semanticMode && (
            <span className="text-purple-600 font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Ranked by semantic vector cosine similarity
            </span>
          )}
        </div>

        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-500 text-sm">No orders found matching your search parameters.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedDept("");
                setSelectedLanguage("");
              }}
              className="mt-3 text-xs font-bold text-gov-navy hover:underline"
            >
              Clear all filters and search again
            </button>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
