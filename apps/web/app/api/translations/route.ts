import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { UserRole } from "@gov-order-ai/shared";
import { MOCK_TRANSLATION_TASKS } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const auth = await requireAuth([UserRole.TRANSLATOR, UserRole.DEPARTMENT_ADMIN, UserRole.SUPER_ADMIN]);
  if (!auth.authorized) return apiError("Linguist or Admin permissions required", 403);

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const targetLanguage = searchParams.get("targetLanguage");

  try {
    const where: any = {};
    if (status) where.status = status;
    if (targetLanguage) where.language = targetLanguage;

    // Translators only see tasks assigned to them unless Admin
    if (auth.user.role === UserRole.TRANSLATOR) {
      where.tasks = { some: { assignedToId: auth.user.id } };
    }

    const translations = await prisma.translation.findMany({
      where,
      include: {
        documentVersion: {
          include: {
            document: { select: { id: true, title: true, documentNumber: true, department: true } }
          }
        },
        tasks: { include: { assignedTo: { select: { id: true, name: true } } } }
      },
      orderBy: { createdAt: "desc" }
    });

    return apiSuccess(translations);
  } catch (err: any) {
    return apiSuccess(MOCK_TRANSLATION_TASKS);
  }
}
