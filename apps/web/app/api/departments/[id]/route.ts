import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const department = await prisma.department.findUnique({
      where: { id: params.id },
      include: {
        documents: {
          where: { isPublic: true },
          take: 10,
          orderBy: { createdAt: "desc" }
        },
        _count: { select: { documents: true, users: true } }
      }
    });

    if (!department) {
      const mock = MOCK_DEPARTMENTS.find((d) => d.id === params.id || d.code === params.id);
      if (mock) return apiSuccess(mock);
      return apiError("Department not found", 404);
    }

    return apiSuccess(department);
  } catch (err: any) {
    const mock = MOCK_DEPARTMENTS.find((d) => d.id === params.id || d.code === params.id);
    if (mock) return apiSuccess(mock);
    return apiError("Department not found", 404);
  }
}
