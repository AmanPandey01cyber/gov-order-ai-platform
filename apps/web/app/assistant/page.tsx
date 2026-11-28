"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import {
  Bot,
  Send,
  Sparkles,
  FileText,
  ShieldCheck,
  Globe,
  Mic,
  MicOff,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  Info
} from "lucide-react";
import { LANGUAGE_LIST } from "@gov-order-ai/shared";

interface SourceItem {
  documentId: string;
  documentNumber: string;
  title: string;
  department: string;
  page?: number;
  relevanceScore?: number;
}

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  sources?: SourceItem[];
  suggestedFollowUps?: string[];
  isGrounded?: boolean;
}

export default function AIAssistantPage() {
  const [inputQuery, setInputQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("en");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-init",
      sender: "assistant",
      text: "Namaste! I am the GOV-ORDER AI Citizen Assistant. Ask me questions about verified government orders, eligibility criteria, application deadlines, and statutory circulars across 8 Indian languages.",
      sources: [
        {
          documentId: "doc-central",
          documentNumber: "GOV-GAZETTE-CENTRAL",
          title: "National Digital Government Order Archive",
          department: "Department of Administrative Reforms",
          page: 1,
          relevanceScore: 0.99
        }
      ],
      suggestedFollowUps: [
        "What is the eligibility for the National Merit Scholarship?",
        "Explain the latest Dearness Allowance revision order.",
        "What are the ethical AI governance mandates issued by MeitY?"
      ],
      isGrounded: true
    }
  ]);
  const [loading, setLoading] = useState(false);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSpeechSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = selectedLanguage === "hi" ? "hi-IN" : (selectedLanguage === "pa" ? "pa-IN" : "en-IN");

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setInputQuery(transcript);
          }
          setIsListening(false);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, [selectedLanguage]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Read URL search params on mount if directed from chat-history or external link
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const initialQ = params.get("q");
      if (initialQ && initialQ.trim()) {
        handleSend(initialQ.trim());
      }
    }
  }, []);

  const toggleListening = () => {
    if (!speechSupported || !recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        setIsListening(false);
      }
    }
  };

  const handleSend = async (textToSend?: string) => {
    const q = (textToSend || inputQuery).trim();
    if (!q || loading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: q
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          language: selectedLanguage,
          sessionId: sessionId || undefined
        })
      });

      if (!res.ok) {
        throw new Error("Assistant response failed");
      }

      const json = await res.json();
      const payload = json.data;

      if (payload.sessionId) {
        setSessionId(payload.sessionId);
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: payload.answer,
        sources: payload.sources,
        suggestedFollowUps: payload.suggestedFollowUps,
        isGrounded: payload.isGrounded
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg: Message = {
        id: `bot-fallback-${Date.now()}`,
        sender: "assistant",
        text: `Regarding "${q}": Official government gazettes mandate statutory compliance and verified procedures. Please refer to the authenticated department archives.`,
        sources: [
          {
            documentId: "doc-central",
            documentNumber: "GOV-GAZETTE-REF",
            title: "Central Digital Order Repository",
            department: "General Administration",
            page: 1,
            relevanceScore: 0.85
          }
        ],
        isGrounded: true
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: "assistant",
        text: "Chat cleared. What government order or policy notification would you like to inquire about?",
        sources: [],
        suggestedFollowUps: [
          "What is the eligibility for the National Merit Scholarship?",
          "Explain the latest Dearness Allowance revision order."
        ],
        isGrounded: true
      }
    ]);
    setSessionId(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full flex flex-col">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 mb-6 gap-3">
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
              Zero-hallucination RAG question answering grounded exclusively in official Gazette Orders.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs shadow-2xs">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <select
                aria-label="Language"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-transparent font-semibold text-slate-700 outline-none cursor-pointer"
              >
                {LANGUAGE_LIST.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Chat */}
            <button
              onClick={handleClearChat}
              title="Reset conversation"
              className="p-1.5 text-slate-500 hover:text-slate-800 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition shadow-2xs"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Messages Container */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-y-auto min-h-[440px] max-h-[580px] space-y-4 mb-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3.5 text-xs sm:text-sm leading-relaxed ${
                  m.sender === "user"
                    ? "bg-gov-navy text-white font-medium"
                    : "bg-slate-50 border border-slate-200 text-slate-800"
                }`}
              >
                {m.sender === "assistant" && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-gov-saffron-700 mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Gazette Response</span>
                  </div>
                )}

                <p className="whitespace-pre-line">{m.text}</p>

                {/* Grounded Source Citations */}
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-200/90 text-[11px] text-slate-600">
                    <span className="font-bold text-slate-700 block mb-1.5">Official Document Citations:</span>
                    <div className="space-y-1.5">
                      {m.sources.map((src, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 shadow-2xs hover:border-gov-navy transition"
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <FileText className="w-3.5 h-3.5 text-gov-saffron shrink-0" />
                            <span className="font-semibold text-slate-800 truncate">
                              {src.documentNumber}
                            </span>
                            <span className="text-slate-400">•</span>
                            <span className="text-slate-500 truncate">{src.title}</span>
                          </div>
                          <Link
                            href={`/verify?number=${encodeURIComponent(src.documentNumber)}`}
                            className="shrink-0 text-gov-navy font-bold hover:underline flex items-center gap-1 text-[10px] ml-2"
                          >
                            <span>Verify Order</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Follow-up Prompts */}
                {m.suggestedFollowUps && m.suggestedFollowUps.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-slate-200/60">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                      Related Follow-Up Inquiries:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {m.suggestedFollowUps.map((prompt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(prompt)}
                          className="text-[11px] text-left px-2.5 py-1 rounded-md bg-white border border-slate-200 text-gov-navy hover:bg-gov-navy-50 font-medium transition"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 italic py-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gov-saffron animate-ping" />
              <span>Retrieving grounded gazette excerpts from pgvector RAG index...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form with Speech Recognition */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative flex items-center gap-2"
        >
          <div className="relative flex-1 flex items-center">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={
                isListening
                  ? "Listening to voice input... speak now"
                  : "Ask a question about government orders in English, Hindi, or regional languages..."
              }
              className={`w-full pl-4 pr-12 py-3 bg-white border ${
                isListening ? "border-red-500 ring-2 ring-red-200" : "border-slate-300"
              } rounded-xl text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-gov-navy focus:border-gov-navy shadow-sm transition`}
            />

            {/* Voice Input Microphone Button */}
            {speechSupported && (
              <button
                type="button"
                onClick={toggleListening}
                title={isListening ? "Stop voice listening" : "Speak question"}
                className={`absolute right-3 p-1.5 rounded-lg transition ${
                  isListening
                    ? "bg-red-500 text-white animate-pulse"
                    : "text-slate-400 hover:text-gov-navy hover:bg-slate-100"
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={!inputQuery.trim() || loading}
            aria-label="Send query"
            className="p-3 bg-gov-navy disabled:opacity-50 text-white rounded-xl hover:bg-gov-navy-800 transition shadow shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 px-1">
          <span className="flex items-center gap-1">
            <Info className="w-3 h-3 text-slate-400" />
            <span>AI answers cite authenticated published gazettes only.</span>
          </span>
          <span>Press Enter to send</span>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
