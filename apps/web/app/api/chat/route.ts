import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { getAuthenticatedUser } from "@/lib/api-auth";
import { aiClient } from "@/services/ai-client";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, language = "en", sessionId, department } = body;

    if (!query || typeof query !== "string") {
      return apiError("Query string is required", 400);
    }

    const user = await getAuthenticatedUser();

    // Query grounded RAG engine
    const aiResponse = await aiClient.askChatbot(query, language, sessionId, department);

    // Format sources with camelCase for frontend consumers
    const formattedSources = aiResponse.sources.map((s) => ({
      documentId: s.document_id,
      documentNumber: s.document_number,
      title: s.title,
      department: s.department,
      page: s.page_number || 1,
      relevanceScore: s.relevance_score
    }));

    // Persist session and messages in database if authenticated and DB is responsive
    let activeSessionId = sessionId;
    if (user?.id) {
      try {
        if (!activeSessionId) {
          const newSession = await prisma.chatSession.create({
            data: {
              userId: user.id,
              title: query.slice(0, 50),
              language
            }
          });
          activeSessionId = newSession.id;
        }

        await prisma.chatMessage.createMany({
          data: [
            {
              sessionId: activeSessionId,
              role: "USER",
              content: query
            },
            {
              sessionId: activeSessionId,
              role: "ASSISTANT",
              content: aiResponse.answer,
              sources: formattedSources
            }
          ]
        });
      } catch {
        // Non-blocking in dev
      }
    }

    return apiSuccess({
      answer: aiResponse.answer,
      language: aiResponse.language,
      sources: formattedSources,
      suggestedFollowUps: aiResponse.suggested_follow_ups,
      sessionId: activeSessionId,
      isGrounded: aiResponse.is_grounded,
      disclaimer: aiResponse.disclaimer
    });
  } catch (error: any) {
    return apiError("Assistant query processing failed", 500);
  }
}
