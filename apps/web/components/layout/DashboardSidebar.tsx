"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  FileText,
  Languages,
  CheckCircle2,
  BarChart3,
  Shield,
  Settings,
  Upload,
  PlusCircle,
  FileClock,
  History,
  Bookmark,
  Bell,
  MessageSquare,
  UserCheck,
  ClipboardList,
  LogOut,
  ChevronLeft
} from "lucide-react";
import { UserRole } from "@gov-order-ai/shared";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

interface DashboardSidebarProps {
  role: UserRole;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  role,
  collapsed = false,
  onToggleCollapse
}) => {
  const pathname = usePathname();

  const getNavItems = (): NavItem[] => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return [
          { name: "Global Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
          { name: "User Management", href: "/admin/users", icon: Users },
          { name: "Department Management", href: "/admin/departments", icon: Building2 },
          { name: "Document Management", href: "/admin/documents", icon: FileText },
          { name: "Translation Central", href: "/admin/translations", icon: Languages },
          { name: "Approval Workflows", href: "/admin/approvals", icon: CheckCircle2 },
          { name: "System Analytics", href: "/admin/analytics", icon: BarChart3 },
          { name: "Security Audit Logs", href: "/admin/audit-logs", icon: Shield },
          { name: "Platform Settings", href: "/admin/settings", icon: Settings },
        ];
      case UserRole.DEPARTMENT_ADMIN:
        return [
          { name: "Department Dashboard", href: "/department-admin/dashboard", icon: LayoutDashboard },
          { name: "Department Officers", href: "/department-admin/users", icon: Users },
          { name: "Department Orders", href: "/department-admin/documents", icon: FileText },
          { name: "Pending Approvals", href: "/department-admin/approvals", icon: CheckCircle2 },
          { name: "Translator Assignment", href: "/department-admin/assignments", icon: UserCheck },
          { name: "Department Reports", href: "/department-admin/reports", icon: BarChart3 },
        ];
      case UserRole.OFFICER:
        return [
          { name: "Officer Dashboard", href: "/officer/dashboard", icon: LayoutDashboard },
          { name: "Upload Document", href: "/officer/upload", icon: Upload },
          { name: "Create Document", href: "/officer/create", icon: PlusCircle },
          { name: "My Documents", href: "/officer/documents", icon: FileText },
          { name: "Draft Orders", href: "/officer/drafts", icon: FileClock },
          { name: "Submitted Orders", href: "/officer/submitted", icon: CheckCircle2 },
          { name: "Document History", href: "/officer/history", icon: History },
        ];
      case UserRole.TRANSLATOR:
        return [
          { name: "Translator Dashboard", href: "/translator/dashboard", icon: LayoutDashboard },
          { name: "Assigned Tasks", href: "/translator/tasks", icon: ClipboardList },
          { name: "Review History", href: "/translator/history", icon: History },
          { name: "Completed Translations", href: "/translator/completed", icon: CheckCircle2 },
        ];
      case UserRole.CITIZEN:
      default:
        return [
          { name: "Citizen Dashboard", href: "/citizen/dashboard", icon: LayoutDashboard },
          { name: "Saved Orders", href: "/citizen/saved", icon: Bookmark },
          { name: "My Subscriptions", href: "/citizen/subscriptions", icon: Building2 },
          { name: "Notifications", href: "/citizen/notifications", icon: Bell },
          { name: "Assistant Chat History", href: "/citizen/chat-history", icon: MessageSquare },
          { name: "Citizen Profile", href: "/citizen/profile", icon: Settings },
        ];
    }
  };

  const navItems = getNavItems();

  const getRoleBadge = () => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return { label: "SUPER ADMIN", color: "bg-purple-100 text-purple-800 border-purple-200" };
      case UserRole.DEPARTMENT_ADMIN:
        return { label: "DEPT ADMIN", color: "bg-blue-100 text-blue-800 border-blue-200" };
      case UserRole.OFFICER:
        return { label: "GOVT OFFICER", color: "bg-emerald-100 text-emerald-800 border-emerald-200" };
      case UserRole.TRANSLATOR:
        return { label: "TRANSLATOR", color: "bg-amber-100 text-amber-800 border-amber-200" };
      case UserRole.CITIZEN:
      default:
        return { label: "CITIZEN", color: "bg-slate-100 text-slate-800 border-slate-200" };
    }
  };

  const badge = getRoleBadge();

  return (
    <aside
      className={`bg-gov-navy text-slate-200 flex flex-col justify-between transition-all duration-300 border-r border-gov-navy-800 h-screen sticky top-0 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div>
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gov-navy-800">
          {!collapsed ? (
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gov-saffron text-white flex items-center justify-center font-bold text-base shadow">
                🏛️
              </div>
              <div>
                <span className="font-heading font-bold text-white text-base tracking-tight">
                  GOV-ORDER<span className="text-gov-saffron">.AI</span>
                </span>
                <span
                  className={`block text-[9px] font-bold px-1.5 py-0.2 rounded border w-fit mt-0.5 ${badge.color}`}
                >
                  {badge.label}
                </span>
              </div>
            </Link>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-gov-saffron text-white flex items-center justify-center font-bold text-base mx-auto">
              🏛️
            </div>
          )}

          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              aria-label="Toggle Navigation Collapse"
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-gov-navy-800 transition"
            >
              <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition ${
                  isActive
                    ? "bg-gov-saffron text-white shadow-sm"
                    : "text-slate-300 hover:bg-gov-navy-800 hover:text-white"
                } ${collapsed ? "justify-center px-0" : ""}`}
                title={collapsed ? item.name : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Navigation (Logout / Exit Portal) */}
      <div className="p-3 border-t border-gov-navy-800 space-y-1">
        <Link
          href="/"
          className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:bg-gov-navy-800 hover:text-white transition ${
            collapsed ? "justify-center px-0" : ""
          }`}
          title={collapsed ? "Public Portal" : undefined}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Public Portal</span>}
        </Link>
      </div>
    </aside>
  );
};
