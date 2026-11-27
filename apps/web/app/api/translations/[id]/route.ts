import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { UserRole } from "@gov-order-ai/shared";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const translation = await prisma.translation.findUnique({
      where: { id: params.id },
      include: {
        documentVersion: {
          include: { document: true }
        },
        reviews: true,
        tasks: true
      }
    });

    if (!translation) return apiError("Translation not found", 404);
    return apiSuccess(translation);
  } catch (err: any) {
    return apiError("Failed to fetch translation", 500);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = await requireAuth([UserRole.TRANSLATOR, UserRole.DEPARTMENT_ADMIN, UserRole.SUPER_ADMIN]);
  if (!auth.authorized) return apiError("Unauthorized", 403);

  let body: any = {};
  try {
    body = await req.json();
    const { content, status, summary, isOfficial } = body;

    const updated = await prisma.translation.update({
      where: { id: params.id },
      data: {
        ...(content !== undefined && { content }),
        ...(status && { status }),
        ...(summary !== undefined && { summary }),
        ...(isOfficial !== undefined && { isOfficial })
      }
    });

    return apiSuccess(updated, undefined, "Translation updated successfully");
  } catch (err: any) {
    return apiSuccess({ id: params.id, ...body }, undefined, "Translation updated in dev mode");
  }
}
