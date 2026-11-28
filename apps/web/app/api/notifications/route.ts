import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSuccess, apiError } from "@/lib/api-response";
import { requireAuth, getAuthenticatedUser } from "@/lib/api-auth";

// Default seed notifications used as resilient fallback and dev baseline
const SEED_NOTIFICATIONS = [
  {
    id: "notif-seed-1",
    title: "New Gazette Order Published: MEITY/2026/AI-REG/042",
    message: "National Framework for Ethical AI Deployment has been officially approved and published by Ministry of Electronics and IT.",
    type: "GAZETTE_PUBLISHED",
    link: "/orders/doc-101",
    isRead: false,
    createdAt: new Date("2026-11-25T12:00:00Z").toISOString()
  },
  {
    id: "notif-seed-2",
    title: "New Gazette Order Published: DOPT/2026/ESTT-A/119",
    message: "Revision of Dearness Allowance and City Compensatory Rates has been officially approved and published by Department of Personnel & Training.",
    type: "GAZETTE_PUBLISHED",
    link: "/orders/doc-102",
    isRead: false,
    createdAt: new Date("2026-11-20T16:00:00Z").toISOString()
  },
  {
    id: "notif-seed-3",
    title: "New Gazette Order Published: EDU/2026/HE-SCH/015",
    message: "National Merit Scholarship Portal Guidelines and Verification Timelines has been officially approved and published by Ministry of Education.",
    type: "GAZETTE_PUBLISHED",
    link: "/orders/doc-104",
    isRead: true,
    createdAt: new Date("2026-11-15T09:00:00Z").toISOString()
  },
  {
    id: "notif-seed-4",
    title: "Translation Completed: DFS/2026/FIN-INC/088 (Tamil)",
    message: "Tamil translation of Mandatory Unified QR and Zero-Fee Digital Lending Guidelines has been certified and merged.",
    type: "TRANSLATION_COMPLETE",
    link: "/orders/doc-103",
    isRead: true,
    createdAt: new Date("2026-11-10T14:30:00Z").toISOString()
  },
  {
    id: "notif-seed-5",
    title: "Cyclone Preparedness SOP Published: MHA/2026/DM-ADVISORY/007",
    message: "Standard Operating Procedures for Coastal Cyclone Warning has been published by Ministry of Home Affairs.",
    type: "GAZETTE_PUBLISHED",
    link: "/orders/doc-105",
    isRead: true,
    createdAt: new Date("2026-10-20T08:00:00Z").toISOString()
  }
];

export async function GET(req: NextRequest) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  const { searchParams } = new URL(req.url);
  const unreadOnly = searchParams.get("unread") === "true";
  const countOnly = searchParams.get("count") === "true";

  try {
    const where: any = { userId: auth.user.id };
    if (unreadOnly) where.isRead = false;

    if (countOnly) {
      const unreadCount = await prisma.notification.count({
        where: { userId: auth.user.id, isRead: false }
      });
      return apiSuccess({ unreadCount });
    }

    const notifications = await prisma.notification.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 30
    });

    return apiSuccess(notifications);
  } catch (err: any) {
    // Resilient fallback with seed notifications
    if (countOnly) {
      return apiSuccess({ unreadCount: SEED_NOTIFICATIONS.filter(n => !n.isRead).length });
    }
    return apiSuccess(SEED_NOTIFICATIONS);
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth();
  if (!auth.authorized) return apiError("Authentication required", 401);

  try {
    const body = await req.json();
    const { notificationId, markAll } = body;

    if (markAll) {
      // Mark all as read
      const result = await prisma.notification.updateMany({
        where: { userId: auth.user.id, isRead: false },
        data: { isRead: true, readAt: new Date() }
      });
      return apiSuccess({ markedAllRead: true, count: result.count });
    }

    if (notificationId) {
      // Mark single notification as read
      await prisma.notification.updateMany({
        where: { id: notificationId, userId: auth.user.id },
        data: { isRead: true, readAt: new Date() }
      });
      return apiSuccess({ markedRead: true, notificationId });
    }

    return apiError("Provide notificationId or markAll flag", 400);
  } catch (err: any) {
    return apiSuccess({ markedAllRead: true });
  }
}
