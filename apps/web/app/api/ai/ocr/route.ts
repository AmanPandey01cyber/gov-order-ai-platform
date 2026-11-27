import { NextRequest } from "next/server";
import { aiClient } from "@/services/ai-client";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { UserRole } from "@gov-order-ai/shared";

export async function POST(req: NextRequest) {
  const auth = await requireAuth([UserRole.OFFICER, UserRole.DEPARTMENT_ADMIN, UserRole.SUPER_ADMIN]);
  if (!auth.authorized) return apiError("Officer permissions required", 403);

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const language = (formData.get("language") as string) || "en";

    if (!file) {
      return apiError("File is required for OCR extraction", 400);
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const extractionResult = await aiClient.extractDocumentText(fileBuffer, file.name, language);

    return apiSuccess(extractionResult);
  } catch (err: any) {
    return apiError("OCR extraction processing failed", 500);
  }
}
