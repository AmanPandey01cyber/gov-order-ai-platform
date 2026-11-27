"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Lock, Mail, ArrowRight, AlertCircle, Shield } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "";
  const authError = searchParams.get("error");

  const [email, setEmail] = useState("superadmin@govorder.gov.in");
  const [password, setPassword] = useState("GovOrder@2026");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    authError === "UnauthorizedAccess" ? "Access Denied: You lack permissions for that portal." : ""
  );

  const handleQuickLogin = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword("GovOrder@2026");
    setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: email.trim(),
        password: password
      });

      if (res?.error) {
        setErrorMessage(res.error || "Authentication failed. Please verify credentials.");
        setLoading(false);
        return;
      }

      // Route to role-specific dashboard if no callbackUrl provided
      if (callbackUrl) {
        router.push(callbackUrl);
      } else if (email.includes("superadmin")) {
        router.push("/admin/dashboard");
      } else if (email.includes("deptadmin")) {
        router.push("/department-admin/dashboard");
      } else if (email.includes("officer")) {
        router.push("/officer/dashboard");
      } else if (email.includes("translator")) {
        router.push("/translator/dashboard");
      } else {
        router.push("/citizen/dashboard");
      }
    } catch (err: any) {
      setErrorMessage("An unexpected network or server error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 shadow-lg">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-xl bg-gov-navy text-white flex items-center justify-center font-bold text-2xl mx-auto mb-3 shadow">
          🏛️
        </div>
        <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
          Sign In to GOV-ORDER AI
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Government Official Portal & Citizen Single Sign-On
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Official or Citizen Email</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@govorder.gov.in"
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900 text-xs font-medium"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="font-bold text-slate-700">Password</label>
            <Link href="/forgot-password" className="text-gov-navy hover:underline font-semibold">
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••••••"
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white text-slate-900 text-xs font-medium"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-gov-navy hover:bg-gov-navy-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition shadow disabled:opacity-50 flex items-center justify-center gap-1.5"
        >
          <span>{loading ? "Verifying Credentials..." : "Sign In Securely"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Quick Role Demonstration Buttons */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2 text-center">
          Demonstration Quick Switch (5 Roles)
        </span>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <button
            type="button"
            onClick={() => handleQuickLogin("superadmin@govorder.gov.in")}
            className="p-1.5 bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold rounded border border-purple-200 text-left truncate transition"
          >
            👑 Super Admin
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin("deptadmin@govorder.gov.in")}
            className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold rounded border border-blue-200 text-left truncate transition"
          >
            🏢 Dept Admin
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin("officer@govorder.gov.in")}
            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded border border-emerald-200 text-left truncate transition"
          >
            ✍️ Govt Officer
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin("translator@govorder.gov.in")}
            className="p-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold rounded border border-amber-200 text-left truncate transition"
          >
            🌐 Translator
          </button>
        </div>
        <button
          type="button"
          onClick={() => handleQuickLogin("citizen@govorder.gov.in")}
          className="mt-2 w-full p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded border border-slate-300 text-center text-[11px] transition"
        >
          👤 Citizen Portal
        </button>
      </div>

      <div className="mt-6 text-center text-xs text-slate-500">
        <span>Don&apos;t have an account? </span>
        <Link href="/register" className="text-gov-navy font-bold hover:underline">
          Register as Citizen
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-8">
        <Suspense fallback={<div className="p-8 text-xs text-slate-500">Loading sign in portal...</div>}>
          <LoginForm />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}
