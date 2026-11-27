"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { User, Mail, Lock, Phone, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { UserRole, SupportedLanguage } from "@gov-order-ai/shared";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [language, setLanguage] = useState<SupportedLanguage>(SupportedLanguage.ENGLISH);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          phone: phone.trim() || undefined,
          role: UserRole.CITIZEN,
          languagePreference: language
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || "Registration failed. Please check your information.");
        setLoading(false);
        return;
      }

      // Automatically sign in the new citizen
      const loginRes = await signIn("credentials", {
        redirect: false,
        email: email.trim(),
        password: password
      });

      if (loginRes?.ok) {
        router.push("/citizen/dashboard");
      } else {
        router.push("/login");
      }
    } catch (err: any) {
      setErrorMessage("An unexpected network error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-8">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 shadow-lg">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-gov-saffron text-white flex items-center justify-center font-bold text-2xl mx-auto mb-3 shadow">
              👤
            </div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Create Citizen Account
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Subscribe to department notifications, save orders, and personalize your language
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Full Legal Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Roy"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91-9876543210"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Language</label>
                <select
                  aria-label="Preferred Language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-medium"
                >
                  <option value={SupportedLanguage.ENGLISH}>English</option>
                  <option value={SupportedLanguage.HINDI}>हिन्दी (Hindi)</option>
                  <option value={SupportedLanguage.PUNJABI}>ਪੰਜਾਬੀ (Punjabi)</option>
                  <option value={SupportedLanguage.BENGALI}>বাংলা (Bengali)</option>
                  <option value={SupportedLanguage.TAMIL}>தமிழ் (Tamil)</option>
                  <option value={SupportedLanguage.TELUGU}>తెలుగు (Telugu)</option>
                  <option value={SupportedLanguage.MARATHI}>मराठी (Marathi)</option>
                  <option value={SupportedLanguage.GUJARATI}>ગુજરાતી (Gujarati)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Password (min. 8 characters)</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gov-saffron hover:bg-gov-saffron-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition shadow disabled:opacity-50 flex items-center justify-center gap-1.5 mt-2"
            >
              <span>{loading ? "Registering Account..." : "Create Citizen Account"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-500">
            <span>Already have an account? </span>
            <Link href="/login" className="text-gov-navy font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
