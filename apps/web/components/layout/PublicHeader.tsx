import React from "react";
import Link from "next/link";
import { Search, Globe, Shield, User, Bot, FileCheck } from "lucide-react";

export const PublicHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Government Tricolor Strip */}
      <div className="h-1 bg-gradient-to-r from-gov-saffron via-white to-emerald-600 w-full" />

      {/* Official Government Top Bar */}
      <div className="bg-gov-navy-950 text-white text-[11px] py-1.5 px-4 sm:px-8 flex justify-between items-center border-b border-gov-navy-900">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gov-saffron animate-pulse" />
          <span className="font-medium tracking-wide">
            GOVERNMENT OF INDIA • NATIONAL DIGITAL GAZETTE & ORDERS REPOSITORY
          </span>
        </div>
        <div className="flex items-center space-x-3 text-slate-300">
          <Link href="/verify" className="hover:text-white flex items-center gap-1 transition">
            <Shield className="w-3 h-3 text-emerald-400" />
            <span>Verify Document</span>
          </Link>
          <span>|</span>
          <Link href="/assistant" className="hover:text-white flex items-center gap-1 transition">
            <Bot className="w-3 h-3 text-gov-saffron" />
            <span>AI Assistant</span>
          </Link>
          <span>|</span>
          <div className="flex items-center gap-1 text-slate-300">
            <Globe className="w-3 h-3" />
            <select
              aria-label="Select Official Language"
              className="bg-transparent text-[11px] text-slate-200 outline-none cursor-pointer"
              defaultValue="en"
            >
              <option value="en" className="text-slate-900">English</option>
              <option value="hi" className="text-slate-900">हिन्दी (Hindi)</option>
              <option value="pa" className="text-slate-900">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="bn" className="text-slate-900">বাংলা (Bengali)</option>
              <option value="ta" className="text-slate-900">தமிழ் (Tamil)</option>
              <option value="te" className="text-slate-900">తెలుగు (Telugu)</option>
              <option value="mr" className="text-slate-900">मराठी (Marathi)</option>
              <option value="gu" className="text-slate-900">ગુજરાતી (Gujarati)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Primary Brand Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Emblems */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-lg bg-gov-navy text-white flex items-center justify-center font-bold text-xl shadow border border-gov-navy-700 group-hover:scale-105 transition-transform">
              🏛️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-xl text-gov-navy tracking-tight">
                  GOV-ORDER<span className="text-gov-saffron">.AI</span>
                </span>
                <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-gov-navy-100 text-gov-navy-800">
                  OFFICIAL
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-tight">
                Multilingual Order Publishing & Verification Platform
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-semibold text-slate-700">
            <Link href="/" className="hover:text-gov-navy transition">Home</Link>
            <Link href="/orders" className="hover:text-gov-navy transition">Published Orders</Link>
            <Link href="/departments" className="hover:text-gov-navy transition">Departments</Link>
            <Link href="/notifications" className="hover:text-gov-navy transition">Notifications</Link>
            <Link href="/search" className="hover:text-gov-navy transition flex items-center gap-1">
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </Link>
            <Link href="/how-it-works" className="hover:text-gov-navy transition">How It Works</Link>
          </nav>

          {/* Action Portals */}
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold text-gov-navy hover:text-gov-navy-700 hover:bg-slate-50 rounded-lg transition"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              <User className="w-4 h-4" />
              <span>Citizen Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
