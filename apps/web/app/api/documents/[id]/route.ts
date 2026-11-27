import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const document = await prisma.document.findUnique({
      where: { id: params.id },
      include: {
        department: true,
        category: true,
        versions: {
          include: {
            translations: true,
            verifications: true
          },
          orderBy: { versionNumber: "desc" }
        }
      }
    });

    if (!document) {
      const mock = MOCK_DOCUMENTS.find((d) => d.id === params.id || d.documentNumber === params.id);
      if (mock) return apiSuccess(mock);
      return apiError("Document not found", 404);
    }

    // Increment view counter
    await prisma.document.update({
      where: { id: params.id },
      data: { viewCount: { increment: 1 } }
    }).catch(() => {});

    return apiSuccess(document);
  } catch (err: any) {
    const mock = MOCK_DOCUMENTS.find((d) => d.id === params.id || d.documentNumber === params.id);
    if (mock) return apiSuccess(mock);
    return apiError("Document not found", 404);
  }
}
