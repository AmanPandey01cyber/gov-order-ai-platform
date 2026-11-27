import { NextRequest } from "next/server";
import { aiClient } from "@/services/ai-client";
import { apiSuccess, apiError } from "@/lib/api-response";
import { z } from "zod";

const SummarizeRequestSchema = z.object({
  text: z.string().min(10, "Document text is required"),
  language: z.string().default("en"),
  documentNumber: z.string().optional(),
  department: z.string().optional()
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = SummarizeRequestSchema.safeParse(body);

    if (!validation.success) {
      return apiError("Validation failed", 400, validation.error.flatten().fieldErrors);
    }

    const { text, language, documentNumber, department } = validation.data;
    const summary = await aiClient.summarizeDocument(text, language, documentNumber, department);

    return apiSuccess(summary);
  } catch (err: any) {
    return apiError("Document summarization failed", 500);
  }
}
