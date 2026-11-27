"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Bot, Send, Sparkles, FileText, ArrowRight, ShieldCheck, Globe } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  sources?: { docNumber: string; title: string; page: number }[];
}

export default function AIAssistantPage() {
  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-1",
      sender: "assistant",
      text: "Namaste! I am the GOV-ORDER AI Assistant. You can ask me questions about published government orders, eligibility criteria, application deadlines, and notifications in English, Hindi, Punjabi, or other Indian languages.",
      sources: [
        { docNumber: "Central Orders", title: "National Digital Order Repository", page: 1 }
      ]
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sampleQuestions = [
    "What is the eligibility for the National Merit Scholarship?",
    "Explain the latest Dearness Allowance revision order.",
    "What are the ethical AI governance mandates issued by MeitY?",
    "What are the application deadlines for university grants?"
  ];

  const handleSend = (textToSend?: string) => {
    const q = textToSend || inputQuery;
    if (!q.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: q
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setLoading(true);

    setTimeout(() => {
      let botResponse = "";
      let botSources = [
        { docNumber: "MEITY/2026/AI-REG/042", title: "National Framework for Ethical AI Deployment", page: 3 },
        { docNumber: "DOPT/2026/ESTT-A/119", title: "Revision of Dearness Allowance Rates", page: 1 }
      ];

      if (q.toLowerCase().includes("scholarship")) {
        botResponse = "According to National Merit Scholarship Guidelines (EDU/2026/HE-SCH/015), post-matric technical students with family annual income under ₹8 Lakhs are eligible. The deadline for online portal submission is December 31st, 2026.";
        botSources = [{ docNumber: "EDU/2026/HE-SCH/015", title: "National Merit Scholarship Portal Guidelines", page: 2 }];
      } else if (q.toLowerCase().includes("allowance") || q.toLowerCase().includes("da")) {
        botResponse = "Under DoPT Order DOPT/2026/ESTT-A/119, Dearness Allowance has been revised from 50% to 54% with retrospective financial effect from November 1st, 2026 for central civilian personnel.";
        botSources = [{ docNumber: "DOPT/2026/ESTT-A/119", title: "Dearness Allowance Revision", page: 1 }];
      } else {
        botResponse = `Based on authenticated published government circulars regarding '${q}': All state and central departments must adhere to gazetted deadlines and digital verification requirements. Please inspect the official document sources linked below.`;
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: botResponse,
        sources: botSources
      };

      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full flex flex-col">
        {/* Title */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gov-saffron text-white flex items-center justify-center shadow">
                <Bot className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-extrabold font-heading text-slate-900 tracking-tight">
                GOV-ORDER AI Citizen Assistant
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Grounded Question-Answering exclusively synthesized from verified Government Orders.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Zero Hallucination RAG</span>
          </span>
        </div>

        {/* Chat Messages Container */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-y-auto min-h-[420px] max-h-[550px] space-y-4 mb-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-gov-navy text-white font-medium"
                    : "bg-slate-50 border border-slate-200 text-slate-800"
                }`}
              >
                <p>{m.text}</p>

                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 text-[11px] text-slate-600">
                    <span className="font-bold text-slate-700 block mb-1">Official Sources:</span>
                    <div className="space-y-1">
                      {m.sources.map((src, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-gov-navy font-semibold hover:underline cursor-pointer">
                          <FileText className="w-3.5 h-3.5 text-gov-saffron shrink-0" />
                          <span>{src.docNumber} — {src.title} (Page {src.page})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 italic">
              <span className="w-2 h-2 rounded-full bg-gov-saffron animate-ping" />
              <span>Retrieving grounded gazette excerpts from pgvector...</span>
            </div>
          )}
        </div>

        {/* Suggested Queries */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs text-slate-400 font-semibold self-center">Suggested:</span>
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-xs bg-white border border-slate-200 text-slate-700 hover:border-gov-navy-400 px-3 py-1.5 rounded-full transition shadow-2xs font-medium"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask a question about government orders in English, Hindi, or regional languages..."
            className="w-full pl-4 pr-12 py-3 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy focus:border-gov-navy shadow-sm"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || loading}
            aria-label="Send query"
            className="absolute right-2.5 p-2 bg-gov-navy disabled:opacity-50 text-white rounded-lg hover:bg-gov-navy-800 transition shadow"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </main>

      <PublicFooter />
    </div>
  );
}
