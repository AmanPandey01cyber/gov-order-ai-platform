import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import * as crypto from "crypto";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const verificationId = searchParams.get("id");
  const hash = searchParams.get("hash");

  if (!verificationId && !hash) {
    return apiError("Either verification ID or SHA-256 hash must be provided", 400);
  }

  try {
    const where: any = {};
    if (verificationId) where.verificationId = verificationId.trim();
    if (hash) where.sha256Hash = hash.trim().toLowerCase();

    const record = await prisma.verificationRecord.findFirst({
      where,
      include: {
        document: {
          select: {
            id: true,
            title: true,
            documentNumber: true,
            status: true,
            effectiveDate: true,
            department: { select: { id: true, name: true, code: true } }
          }
        },
        documentVersion: {
          select: {
            versionNumber: true,
            fileName: true,
            fileSize: true,
            createdAt: true
          }
        }
      }
    });

    if (record) {
      // Increment public verification counter
      await prisma.verificationRecord.update({
        where: { id: record.id },
        data: {
          verificationCount: { increment: 1 },
          lastVerifiedAt: new Date()
        }
      }).catch(() => {});

      return apiSuccess({
        verified: true,
        verificationId: record.verificationId,
        sha256Hash: record.sha256Hash,
        documentTitle: record.document.title,
        documentNumber: record.document.documentNumber,
        department: record.document.department.name,
        departmentCode: record.document.department.code,
        version: record.documentVersion.versionNumber,
        status: record.document.status,
        timestamp: new Date().toISOString()
      });
    }

    // Mock verification fallback
    const mockMatch = MOCK_DOCUMENTS.find(
      (d) =>
        d.verificationId.toLowerCase() === (verificationId || "").toLowerCase() ||
        d.sha256Hash === (hash || "").toLowerCase()
    );

    if (mockMatch) {
      return apiSuccess({
        verified: true,
        verificationId: mockMatch.verificationId,
        sha256Hash: mockMatch.sha256Hash,
        documentTitle: mockMatch.title,
        documentNumber: mockMatch.documentNumber,
        department: mockMatch.departmentName,
        departmentCode: "DEP-GAZETTE",
        version: 1,
        status: mockMatch.status,
        timestamp: new Date().toISOString()
      });
    }

    return apiError("No verified government order matching this identifier or hash was found.", 404);
  } catch (err: any) {
    const mockMatch = MOCK_DOCUMENTS.find((d) => d.verificationId === verificationId || d.sha256Hash === hash);
    if (mockMatch) {
      return apiSuccess({
        verified: true,
        verificationId: mockMatch.verificationId,
        sha256Hash: mockMatch.sha256Hash,
        documentTitle: mockMatch.title,
        documentNumber: mockMatch.documentNumber,
        department: mockMatch.departmentName,
        status: mockMatch.status
      });
    }
    return apiError("Verification lookup failed", 500);
  }
}
