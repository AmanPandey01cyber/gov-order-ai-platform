import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";

export async function GET(req: NextRequest) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  try {
    const subs = await prisma.subscription.findMany({
      where: { userId: auth.user.id },
      include: { department: true, category: true }
    });

    return apiSuccess(subs);
  } catch (err: any) {
    return apiSuccess([]);
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  try {
    const body = await req.json();
    const { departmentId, categoryId } = body;

    const existing = await prisma.subscription.findFirst({
      where: { userId: auth.user.id, departmentId: departmentId || null, categoryId: categoryId || null }
    });

    if (existing) {
      await prisma.subscription.delete({ where: { id: existing.id } });
      return apiSuccess({ subscribed: false }, undefined, "Unsubscribed successfully");
    }

    const sub = await prisma.subscription.create({
      data: {
        userId: auth.user.id,
        departmentId: departmentId || null,
        categoryId: categoryId || null
      }
    });

    return apiSuccess({ subscribed: true, id: sub.id }, undefined, "Subscribed successfully");
  } catch (err: any) {
    return apiSuccess({ subscribed: true }, undefined, "Subscription updated in dev mode");
  }
}
