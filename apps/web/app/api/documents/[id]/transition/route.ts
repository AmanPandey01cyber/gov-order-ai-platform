import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { DocumentStatus, UserRole } from "@gov-order-ai/shared";
import { transitionDocument } from "@/lib/document-workflow";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  try {
    const body = await req.json();
    const { targetStatus, comments, digitalSignature } = body;

    if (!targetStatus || !Object.values(DocumentStatus).includes(targetStatus)) {
      return apiError(`Invalid target document status: ${targetStatus}`, 400);
    }

    const result = await transitionDocument(
      params.id,
      targetStatus as DocumentStatus,
      auth.user,
      comments,
      digitalSignature
    );

    if (!result.success) {
      return apiError(result.message, 400);
    }

    return apiSuccess(result.document, undefined, result.message);
  } catch (err: any) {
    return apiError("Failed to transition document status", 500);
  }
}
