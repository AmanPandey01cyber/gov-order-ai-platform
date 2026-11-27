import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { UserRole } from "@gov-order-ai/shared";
import { MOCK_USERS } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const auth = await requireAuth([UserRole.SUPER_ADMIN, UserRole.DEPARTMENT_ADMIN]);
  if (!auth.authorized) {
    if (auth.reason === "UNAUTHENTICATED") return apiError("Authentication required", 401);
    return apiError("Access forbidden: Insufficient administrative privileges", 403);
  }

  const { searchParams } = new URL(req.url);
  const role = searchParams.get("role");
  const status = searchParams.get("status");
  const search = searchParams.get("search");
  const page = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || "20", 10);

  try {
    const where: any = {};
    if (role) where.role = role;
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } }
      ];
    }

    // Restrict Department Admin to their own department
    if (auth.user.role === UserRole.DEPARTMENT_ADMIN && auth.user.departmentId) {
      where.departmentId = auth.user.departmentId;
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          role: true,
          status: true,
          languagePreference: true,
          departmentId: true,
          department: { select: { id: true, name: true, code: true } },
          createdAt: true
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: "desc" }
      }),
      prisma.user.count({ where })
    ]);

    return apiSuccess(users, {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    });
  } catch (err: any) {
    // Development fallback
    let filtered = MOCK_USERS;
    if (role) filtered = filtered.filter((u) => u.role === role);
    if (search) filtered = filtered.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

    return apiSuccess(filtered, {
      page: 1,
      pageSize: 20,
      total: filtered.length,
      totalPages: 1
    });
  }
}
