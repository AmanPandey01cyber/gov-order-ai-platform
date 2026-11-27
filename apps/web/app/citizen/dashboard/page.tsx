"use client";

import React from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { Bookmark, Building2, Bell, Bot, ArrowRight, ShieldCheck } from "lucide-react";

export default function CitizenDashboardPage() {
  const saved = MOCK_DOCUMENTS.slice(0, 2);

  return (
    <DashboardLayout
      role={UserRole.CITIZEN}
      userName="Pooja Patel"
      departmentName="Citizen Portal (Gujarat)"
    >
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-gov-navy to-gov-navy-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-gov-saffron/20 text-gov-saffron border border-gov-saffron/30 uppercase tracking-wider mb-2 inline-block">
              Citizen Digital Services
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              Welcome back, Pooja!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Your personalized hub for tracked government orders, ministry subscriptions, and grounded AI assistance.
            </p>
          </div>
          <Link
            href="/assistant"
            className="px-4 py-2 bg-gov-saffron hover:bg-gov-saffron-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow shrink-0 flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4" />
            <span>Ask AI Assistant</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Saved Government Orders"
            value="4"
            change="Bookmarked"
            isPositive={true}
            iconName="Bookmark"
            description="Quick reference copies"
          />
          <StatCard
            title="Active Subscriptions"
            value="3 Ministries"
            change="Instant alerts"
            isPositive={true}
            iconName="Building2"
            description="MeitY, Education, Finance"
          />
          <StatCard
            title="Unread Gazette Alerts"
            value="2"
            change="New notifications"
            isPositive={false}
            iconName="Bell"
            description="Issued this week"
          />
          <StatCard
            title="Preferred Language"
            value="ગુજરાતી (gu)"
            change="Auto-translated"
            isPositive={true}
            iconName="Globe"
            description="Change in profile"
          />
        </div>

        {/* Saved Orders */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold font-heading text-slate-900">My Saved Government Orders</h2>
              <p className="text-xs text-slate-500">Orders bookmarked for offline download and compliance review</p>
            </div>
            <Link href="/citizen/saved" className="text-xs font-bold text-gov-navy hover:underline">
              View All Saved
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {saved.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
