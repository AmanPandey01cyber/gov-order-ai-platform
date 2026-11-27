"use client";

import React, { useState } from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";
import { Bell, Check, Building2 } from "lucide-react";

export default function MySubscriptionsPage() {
  const [subscribedIds, setSubscribedIds] = useState(["dept-2", "dept-3", "dept-5"]);

  const toggleSub = (id: string) => {
    setSubscribedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <DashboardLayout role={UserRole.CITIZEN}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            My Ministry & Category Subscriptions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Receive in-app and email notifications immediately when subscribed ministries release gazette orders.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_DEPARTMENTS.map((dept) => {
            const isSubbed = subscribedIds.includes(dept.id);
            return (
              <div
                key={dept.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-gov-navy bg-gov-navy-50 px-2 py-0.5 rounded border">
                      {dept.code}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">{dept.orderCount} Orders</span>
                  </div>
                  <h2 className="font-bold text-sm text-slate-900 mb-1">{dept.name}</h2>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{dept.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4">
                  <button
                    onClick={() => toggleSub(dept.id)}
                    className={`w-full py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      isSubbed
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                        : "bg-gov-navy text-white hover:bg-gov-navy-800 shadow"
                    }`}
                  >
                    {isSubbed ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Subscribed</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5" />
                        <span>Subscribe for Alerts</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
