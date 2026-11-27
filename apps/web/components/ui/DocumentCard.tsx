import React from "react";
import Link from "next/link";
import { Download, ExternalLink, ShieldCheck, Calendar, Building2 } from "lucide-react";
import { MockDocument } from "@/lib/mock-data";
import { StatusBadge } from "./StatusBadge";

interface DocumentCardProps {
  doc: MockDocument;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ doc }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-gov-navy-300 hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <span className="text-xs font-mono font-semibold text-gov-navy bg-gov-navy-50 px-2 py-0.5 rounded border border-gov-navy-200">
            {doc.documentNumber}
          </span>
          <StatusBadge status={doc.status} />
        </div>

        <Link href={`/orders/${doc.id}`} className="group">
          <h3 className="font-heading font-bold text-slate-900 group-hover:text-gov-navy text-base leading-snug line-clamp-2 mb-2 transition">
            {doc.title}
          </h3>
        </Link>

        <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
          {doc.description}
        </p>

        <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-slate-500 mb-4 border-t border-slate-100 pt-3">
          <span className="flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate max-w-[180px]">{doc.departmentName}</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{doc.publishDate}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap mb-4">
          <span className="text-[11px] font-medium text-slate-400 mr-1">Languages:</span>
          {doc.languages.map((lang) => (
            <span
              key={lang}
              className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold uppercase tracking-wider"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
        <Link
          href={`/verify?id=${doc.verificationId}&hash=${doc.sha256Hash}`}
          className="inline-flex items-center gap-1 text-slate-600 hover:text-gov-saffron font-medium transition"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Verify Integrity</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href={`/orders/${doc.id}`}
            className="px-3 py-1.5 bg-gov-navy text-white rounded-md font-medium text-xs hover:bg-gov-navy-800 transition shadow-sm inline-flex items-center gap-1"
          >
            <span>View Order</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};
