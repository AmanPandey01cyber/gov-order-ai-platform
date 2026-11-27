import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess } from "@/lib/api-response";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const departmentId = searchParams.get("dept");
  const language = searchParams.get("lang");
  const page = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || "12", 10);

  try {
    const where: any = { isPublic: true };
    if (departmentId) where.departmentId = departmentId;
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { documentNumber: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } }
      ];
    }

    const [docs, total] = await Promise.all([
      prisma.document.findMany({
        where,
        include: {
          department: { select: { id: true, name: true, code: true } },
          category: { select: { id: true, name: true } },
          versions: {
            where: { isCurrent: true },
            take: 1,
            include: { translations: { select: { language: true } } }
          }
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: "desc" }
      }),
      prisma.document.count({ where })
    ]);

    return apiSuccess(docs, {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    });
  } catch (err: any) {
    let filtered = MOCK_DOCUMENTS;
    if (departmentId) filtered = filtered.filter((d) => d.departmentId === departmentId);
    if (language) filtered = filtered.filter((d) => d.languages.includes(language));
    if (q) {
      const query = q.toLowerCase();
      filtered = filtered.filter((d) => d.title.toLowerCase().includes(query) || d.documentNumber.toLowerCase().includes(query));
    }

    return apiSuccess(filtered, {
      page: 1,
      pageSize: 12,
      total: filtered.length,
      totalPages: 1
    });
  }
}
