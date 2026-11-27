import React from "react";
import { DocumentStatus } from "@gov-order-ai/shared";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = "" }) => {
  const getBadgeStyle = (st: string) => {
    switch (st) {
      case "PUBLISHED":
      case "APPROVED":
      case "SUCCESS":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/10";
      case "PENDING_APPROVAL":
      case "PENDING_REVIEW":
      case "SUBMITTED":
        return "bg-purple-50 text-purple-700 border-purple-200 ring-purple-500/10";
      case "TRANSLATION_IN_PROGRESS":
      case "IN_PROGRESS":
        return "bg-blue-50 text-blue-700 border-blue-200 ring-blue-500/10";
      case "TRANSLATION_PENDING":
      case "PENDING":
        return "bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/10";
      case "DRAFT":
        return "bg-slate-50 text-slate-700 border-slate-200 ring-slate-500/10";
      case "REJECTED":
      case "BLOCKED":
        return "bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/10";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 ring-gray-500/10";
    }
  };

  const formatText = (st: string) => {
    return st.replace(/_/g, " ");
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ring-1 ring-inset ${getBadgeStyle(
        status
      )} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {formatText(status)}
    </span>
  );
};
