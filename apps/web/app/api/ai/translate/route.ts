import { NextRequest } from "next/server";
import { aiClient } from "@/services/ai-client";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth } from "@/lib/api-auth";
import { z } from "zod";

const TranslateRequestSchema = z.object({
  text: z.string().min(1, "Text to translate is required"),
  sourceLanguage: z.string().default("en"),
  targetLanguage: z.string(),
  title: z.string().optional()
});

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  try {
    const body = await req.json();
    const validation = TranslateRequestSchema.safeParse(body);

    if (!validation.success) {
      return apiError("Validation failed", 400, validation.error.flatten().fieldErrors);
    }

    const { text, sourceLanguage, targetLanguage, title } = validation.data;
    const translation = await aiClient.translateText(text, sourceLanguage, targetLanguage, title);

    return apiSuccess(translation);
  } catch (err: any) {
    return apiError("AI translation request failed", 500);
  }
}
