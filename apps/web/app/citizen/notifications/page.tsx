"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Bell,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Eye,
  EyeOff,
  FileText,
  AlertCircle,
  Loader2
} from "lucide-react";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type?: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationCenterPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState<string | null>(null);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    try {
      const url = showUnreadOnly ? "/api/notifications?unread=true" : "/api/notifications";
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        setNotifications(json.data || []);
      }
    } catch {
      // Fallback handled by API
    } finally {
      setLoading(false);
    }
  }, [showUnreadOnly]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const markAllRead = async () => {
    setMarking("all");
    try {
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true })
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {}
    setMarking(null);
  };

  const markSingleRead = async (id: string) => {
    setMarking(id);
    try {
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId: id })
      });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch {}
    setMarking(null);
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const typeColors: Record<string, string> = {
    GAZETTE_PUBLISHED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    TRANSLATION_COMPLETE: "bg-blue-50 text-blue-700 border-blue-200",
    DOCUMENT_APPROVED: "bg-gov-saffron-50 text-gov-saffron border-gov-saffron-200",
    SYSTEM: "bg-slate-100 text-slate-700 border-slate-200"
  };

  const formatTimeAgo = (dateStr: string): string => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <DashboardLayout role={UserRole.CITIZEN}>
      <div className="space-y-6 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Notification Center
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Alerts from subscribed ministries and published gazette orders.
              {unreadCount > 0 && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-gov-saffron-50 text-gov-saffron text-[10px] font-bold border border-gov-saffron-200">
                  {unreadCount} unread
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
              className="p-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition flex items-center gap-1.5 shadow-2xs"
              title={showUnreadOnly ? "Show all" : "Show unread only"}
            >
              {showUnreadOnly ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showUnreadOnly ? "All" : "Unread"}</span>
            </button>

            <button
              onClick={fetchNotifications}
              className="p-2 text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition shadow-2xs"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <button
              onClick={markAllRead}
              disabled={unreadCount === 0 || marking === "all"}
              className="text-xs font-bold text-gov-navy hover:underline disabled:opacity-50 disabled:cursor-default"
            >
              {marking === "all" ? "Marking..." : "Mark all read"}
            </button>
          </div>
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="flex items-center justify-center py-16 text-slate-400 text-xs">
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            <span>Loading notifications...</span>
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Bell className="w-10 h-10 mb-3 text-slate-300" />
            <span className="text-sm font-medium">No notifications yet</span>
            <span className="text-xs mt-1">Subscribe to departments to receive gazette alerts.</span>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-5 rounded-2xl border transition flex items-start sm:items-center justify-between gap-4 ${
                  n.isRead
                    ? "bg-slate-50/70 border-slate-200"
                    : "bg-white border-gov-navy-200 shadow-sm"
                }`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {!n.isRead && <span className="w-2 h-2 rounded-full bg-gov-saffron shrink-0" />}
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        typeColors[n.type || "SYSTEM"] || typeColors["SYSTEM"]
                      }`}
                    >
                      {(n.type || "SYSTEM").replace(/_/g, " ")}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {formatTimeAgo(n.createdAt)}
                    </span>
                  </div>

                  <h2 className="font-bold text-sm text-slate-900 truncate">{n.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{n.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!n.isRead && (
                    <button
                      onClick={() => markSingleRead(n.id)}
                      disabled={marking === n.id}
                      className="p-1.5 text-slate-400 hover:text-emerald-600 transition"
                      title="Mark as read"
                    >
                      {marking === n.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  {n.link && (
                    <Link
                      href={n.link}
                      className="px-3 py-1.5 bg-gov-navy text-white text-xs font-bold rounded-lg hover:bg-gov-navy-800 transition flex items-center gap-1 shadow-sm"
                    >
                      <FileText className="w-3 h-3" />
                      <span>View</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
