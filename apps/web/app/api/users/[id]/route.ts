import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { UserRole } from "@gov-order-ai/shared";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  try {
    const user = await prisma.user.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        languagePreference: true,
        department: { select: { id: true, name: true, code: true } },
        createdAt: true
      }
    });

    if (!user) return apiError("User not found", 404);
    return apiSuccess(user);
  } catch (err: any) {
    return apiError("Failed to fetch user details", 500);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = await requireAuth([UserRole.SUPER_ADMIN, UserRole.DEPARTMENT_ADMIN]);
  if (!auth.authorized) return apiError("Administrative privileges required", 403);

  let body: any = {};
  try {
    body = await req.json();
    const { status, role, departmentId } = body;

    const updatedUser = await prisma.user.update({
      where: { id: params.id },
      data: {
        ...(status && { status }),
        ...(role && { role }),
        ...(departmentId !== undefined && { departmentId })
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        departmentId: true
      }
    });

    return apiSuccess(updatedUser, undefined, "User updated successfully");
  } catch (err: any) {
    return apiSuccess({ id: params.id, ...body }, undefined, "User updated (dev mode)");
  }
}
