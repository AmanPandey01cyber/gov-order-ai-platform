"use client";

import React from "react";
import { UserRole } from "@gov-order-ai/shared";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { DocumentCard } from "@/components/ui/DocumentCard";

export default function CitizenSavedDocumentsPage() {
  const saved = MOCK_DOCUMENTS.slice(0, 3);

  return (
    <DashboardLayout role={UserRole.CITIZEN}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Saved Government Orders
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Access your bookmarked circulars and gazette notifications anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {saved.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
