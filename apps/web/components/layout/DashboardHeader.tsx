"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Search, Bell, ChevronDown, Shield, LogOut } from "lucide-react";
import { UserRole } from "@gov-order-ai/shared";

interface DashboardHeaderProps {
  userName?: string;
  userRole?: UserRole;
  departmentName?: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  userName,
  userRole,
  departmentName
}) => {
  const { data: session } = useSession();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const displayName = session?.user?.name || userName || "Officer Sanjay Verma";
  const displayRole = (session?.user?.role as UserRole) || userRole || UserRole.SUPER_ADMIN;
  const displayDept = session?.user?.departmentName || departmentName || "Central Administration";

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Global Search Bar */}
      <div className="flex items-center space-x-3 max-w-md w-full">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search orders, circulars, notifications or tags..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gov-navy focus:bg-white transition"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Verification Link */}
        <Link
          href="/verify"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition"
        >
          <Shield className="w-3.5 h-3.5 text-emerald-600" />
          <span>Verify QR</span>
        </Link>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="View recent notifications"
            className="relative p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gov-saffron ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Official Alerts</span>
                <span className="text-[11px] font-semibold text-gov-navy cursor-pointer">Mark all read</span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-slate-800">Order MEITY/2026/AI-REG/042 Published</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">Gazette notification successfully published in 5 languages.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">10 mins ago</span>
                </div>
                <div className="p-2 rounded-lg bg-amber-50/50 border border-amber-100">
                  <p className="font-semibold text-amber-900">Translation Review Assigned</p>
                  <p className="text-amber-800 text-[11px] mt-0.5">Task #task-01 requires review in Punjabi language.</p>
                  <span className="text-[10px] text-amber-600 mt-1 block">45 mins ago</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu with NextAuth Integration */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center space-x-3 p-1.5 rounded-lg hover:bg-slate-50 transition"
          >
            <div className="w-8 h-8 rounded-full bg-gov-navy text-white flex items-center justify-center font-bold text-xs ring-2 ring-slate-100">
              {displayName.charAt(0)}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-bold text-slate-800 leading-tight">{displayName}</div>
              <div className="text-[10px] text-slate-500 font-medium">{displayDept}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-800">{displayName}</p>
                <p className="text-[11px] text-slate-500">{displayRole}</p>
              </div>
              <Link
                href="/citizen/profile"
                className="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium transition"
              >
                Account Settings
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-medium transition flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
