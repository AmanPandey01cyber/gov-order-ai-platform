"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Save, CheckCircle, ShieldCheck, ArrowLeft, RefreshCw, Sparkles, AlertCircle } from "lucide-react";

export default function TranslationEditorPage({ params }: { params: { id: string } }) {
  const [originalText] = useState(
    `GOVERNMENT OF INDIA\nMINISTRY OF ELECTRONICS AND INFORMATION TECHNOLOGY\n\n` +
    `Notification No: MEITY/2026/AI-REG/042\nDated: 15th November 2026\n\n` +
    `SUBJECT: NATIONAL FRAMEWORK FOR ETHICAL AI DEPLOYMENT IN PUBLIC GOVERNANCE SYSTEMS\n\n` +
    `1. In exercise of powers conferred under the Information Technology Act, the Central Government hereby establishes mandatory directives for algorithmic accountability.\n` +
    `2. All autonomous institutions and affiliated departments deploying artificial intelligence or machine learning systems for public delivery must submit quarterly data sovereignty audits.\n` +
    `3. Compliance with these directives is mandatory and will take effect from December 1st, 2026.`
  );

  const [translatedText, setTranslatedText] = useState(
    `ਭਾਰਤ ਸਰਕਾਰ\nਇਲੈਕਟ੍ਰਾਨਿਕਸ ਅਤੇ ਸੂਚਨਾ ਤਕਨਾਲੋਜੀ ਮੰਤਰਾਲਾ\n\n` +
    `ਨੋਟੀਫਿਕੇਸ਼ਨ ਨੰਬਰ: MEITY/2026/AI-REG/042\nਮਿਤੀ: 15 ਨਵੰਬਰ 2026\n\n` +
    `ਵਿਸ਼ਾ: ਜਨਤਕ ਪ੍ਰਸ਼ਾਸਨ ਪ੍ਰਣਾਲੀਆਂ ਵਿੱਚ ਨੈਤਿਕ AI ਤੈਨਾਤੀ ਲਈ ਰਾਸ਼ਟਰੀ ਢਾਂਚਾ\n\n` +
    `1. ਸੂਚਨਾ ਤਕਨਾਲੋਜੀ ਐਕਟ ਦੇ ਅਧੀਨ ਪ੍ਰਦਾਨ ਕੀਤੀਆਂ ਸ਼ਕਤੀਆਂ ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹੋਏ, ਕੇਂਦਰ ਸਰਕਾਰ ਐਲਗੋਰਿਦਮਿਕ ਜਵਾਬਦੇਹੀ ਲਈ ਲਾਜ਼ਮੀ ਨਿਰਦੇਸ਼ ਸਥਾਪਤ ਕਰਦੀ ਹੈ।\n` +
    `2. ਜਨਤਕ ਸੇਵਾਵਾਂ ਲਈ ਆਰਟੀਫੀਸ਼ੀਅਲ ਇੰਟੈਲੀਜੈਂਸ ਜਾਂ ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਪ੍ਰਣਾਲੀਆਂ ਨੂੰ ਤਾਇਨਾਤ ਕਰਨ ਵਾਲੀਆਂ ਸਾਰੀਆਂ ਖੁਦਮੁਖਤਿਆਰ ਸੰਸਥਾਵਾਂ ਅਤੇ ਸਬੰਧਤ ਵਿਭਾਗਾਂ ਨੂੰ ਤਿਮਾਹੀ ਡੇਟਾ ਪ੍ਰਭੂਸੱਤਾ ਆਡਿਟ ਜਮ੍ਹਾਂ ਕਰਾਉਣੇ ਲਾਜ਼ਮੀ ਹਨ।\n` +
    `3. ਇਹਨਾਂ ਨਿਰਦੇਸ਼ਾਂ ਦੀ ਪਾਲਣਾ ਲਾਜ਼ਮੀ ਹੈ ਅਤੇ ਇਹ 1 ਦਸੰਬਰ 2026 ਤੋਂ ਲਾਗੂ ਹੋਵੇਗੀ।`
  );

  const [confidence, setConfidence] = useState(94.2);
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(false);
  const [certified, setCertified] = useState(false);

  const handleRegenerate = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: originalText,
          sourceLanguage: "en",
          targetLanguage: "pa",
          title: "National Framework for Ethical AI Deployment"
        })
      });

      const data = await res.json();
      if (data.success && data.data?.translated_text) {
        setTranslatedText(data.data.translated_text);
        setConfidence(Math.round(data.data.confidence_score * 100));
      }
    } catch {
      // Keep existing text on error
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCertify = () => {
    setCertified(true);
  };

  return (
    <DashboardLayout role={UserRole.TRANSLATOR}>
      <div className="space-y-6">
        {/* Editor Top Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <Link href="/translator/tasks" className="text-xs font-semibold text-slate-500 hover:text-gov-navy flex items-center gap-1 mb-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Tasks</span>
            </Link>
            <h1 className="text-xl font-extrabold font-heading text-slate-900 tracking-tight">
              Translation Certification Editor: Task #{params.id}
            </h1>
            <p className="text-xs text-slate-500">
              English (Original) → Punjabi (ਪੰਜਾਬੀ) • Document: MEITY/2026/AI-REG/042
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRegenerate}
              disabled={generating}
              className="px-3 py-2 bg-purple-50 text-purple-800 border border-purple-200 rounded-lg text-xs font-bold hover:bg-purple-100 flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>{generating ? "Translating with AI..." : "Re-translate with AI"}</span>
            </button>

            <button
              onClick={handleSave}
              className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saved ? "Saved Draft!" : "Save Draft"}</span>
            </button>

            <button
              onClick={handleCertify}
              disabled={certified}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow transition disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{certified ? "Certified & Submitted" : "Certify Translation"}</span>
            </button>
          </div>
        </div>

        {certified && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>This translation has been certified by Harpreet Singh (Linguist ID: LING-882) and queued for Department Admin publishing sign-off.</span>
          </div>
        )}

        {/* Side-by-Side Editor Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Original Text */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-500">
                Official Original Source (English)
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                Read-Only Official Order
              </span>
            </div>
            <textarea
              readOnly
              rows={16}
              value={originalText}
              className="w-full flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800 leading-relaxed outline-none resize-none"
            />
          </div>

          {/* Right: Certified Translation Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <span className="font-bold text-xs uppercase tracking-wider text-gov-navy">
                Certified Translation (ਪੰਜਾਬੀ - Punjabi)
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                AI Confidence: {confidence}%
              </span>
            </div>
            <textarea
              rows={16}
              value={translatedText}
              onChange={(e) => setTranslatedText(e.target.value)}
              className="w-full flex-1 p-3 bg-white border border-slate-300 rounded-xl font-mono text-xs text-slate-900 leading-relaxed outline-none focus:ring-2 focus:ring-gov-navy resize-none"
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
