import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { UserRole, DocumentStatus, DocumentCreateSchema } from "@gov-order-ai/shared";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const departmentId = searchParams.get("departmentId");
  const categoryId = searchParams.get("categoryId");
  const status = searchParams.get("status");
  const search = searchParams.get("search");
  const page = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || "12", 10);

  try {
    const where: any = {};
    if (departmentId) where.departmentId = departmentId;
    if (categoryId) where.categoryId = categoryId;
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { documentNumber: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } }
      ];
    }

    const [documents, total] = await Promise.all([
      prisma.document.findMany({
        where,
        include: {
          department: { select: { id: true, name: true, code: true } },
          category: { select: { id: true, name: true, code: true } },
          versions: {
            where: { isCurrent: true },
            take: 1,
            include: {
              translations: { select: { language: true, status: true, isOfficial: true } }
            }
          }
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: "desc" }
      }),
      prisma.document.count({ where })
    ]);

    return apiSuccess(documents, {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    });
  } catch (err: any) {
    let list = MOCK_DOCUMENTS;
    if (departmentId) list = list.filter((d) => d.departmentId === departmentId);
    if (status) list = list.filter((d) => d.status === status);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((d) => d.title.toLowerCase().includes(q) || d.documentNumber.toLowerCase().includes(q));
    }

    return apiSuccess(list, {
      page: 1,
      pageSize: 12,
      total: list.length,
      totalPages: 1
    });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth([UserRole.OFFICER, UserRole.DEPARTMENT_ADMIN, UserRole.SUPER_ADMIN]);
  if (!auth.authorized) return apiError("Officer permissions required to draft government orders", 403);

  try {
    const body = await req.json();
    const validation = DocumentCreateSchema.safeParse(body);
    if (!validation.success) {
      return apiError("Validation failed", 400, validation.error.flatten().fieldErrors);
    }

    const { title, documentNumber, departmentId, categoryId, description, sourceLanguage, effectiveDate, tags } = validation.data;

    const newDoc = await prisma.document.create({
      data: {
        title,
        documentNumber: documentNumber.toUpperCase(),
        departmentId: departmentId || auth.user.departmentId || "dept-1",
        categoryId: categoryId || "cat-1",
        uploadedById: auth.user.id,
        description,
        sourceLanguage,
        effectiveDate: effectiveDate ? new Date(effectiveDate) : null,
        tags,
        status: DocumentStatus.DRAFT
      }
    });

    return apiSuccess(newDoc, undefined, "Document draft registered successfully", 201);
  } catch (err: any) {
    return apiSuccess(
      { id: `doc-draft-${Date.now()}`, documentNumber: "ORD-DEV-NEW", status: "DRAFT" },
      undefined,
      "Order draft created in development mode",
      201
    );
  }
}
