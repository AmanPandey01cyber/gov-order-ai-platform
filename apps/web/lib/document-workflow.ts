import { prisma } from "./prisma";
import { DocumentStatus, ALLOWED_STATUS_TRANSITIONS, UserRole } from "@gov-order-ai/shared";
import * as crypto from "crypto";
import QRCode from "qrcode";

export interface TransitionResult {
  success: boolean;
  message: string;
  document?: any;
  verificationRecord?: any;
  error?: string;
}

export function isValidTransition(current: DocumentStatus, target: DocumentStatus): boolean {
  const allowed = ALLOWED_STATUS_TRANSITIONS[current] || [];
  return allowed.includes(target);
}

export function generateVerificationId(departmentCode: string): string {
  const year = new Date().getFullYear();
  const hex = crypto.randomBytes(4).toString("hex").toUpperCase();
  const cleanDept = (departmentCode || "GEN").replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 5);
  return `GOV-ORD-${year}-${cleanDept}-${hex}`;
}

export async function generateQRCodeDataUrl(verificationUrl: string): Promise<string> {
  try {
    return await QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 256,
      color: {
        dark: "#0B2545",
        light: "#FFFFFF"
      }
    });
  } catch (err) {
    return "";
  }
}

export async function transitionDocument(
  documentId: string,
  targetStatus: DocumentStatus,
  user: { id: string; role: UserRole; name: string },
  comments?: string,
  digitalSignature?: string
): Promise<TransitionResult> {
  try {
    const doc = await prisma.document.findUnique({
      where: { id: documentId },
      include: {
        department: true,
        versions: { where: { isCurrent: true }, take: 1 }
      }
    });

    if (!doc) {
      return { success: false, message: "Document not found." };
    }

    const currentStatus = doc.status as DocumentStatus;

    // Check transition validity
    if (!isValidTransition(currentStatus, targetStatus)) {
      return {
        success: false,
        message: `Invalid state transition from ${currentStatus} to ${targetStatus}.`
      };
    }

    // Role permission checks
    if (targetStatus === DocumentStatus.APPROVED || targetStatus === DocumentStatus.PUBLISHED) {
      if (user.role !== UserRole.DEPARTMENT_ADMIN && user.role !== UserRole.SUPER_ADMIN) {
        return {
          success: false,
          message: "Only Department Administrators and Super Admins can authorize approvals and publishing."
        };
      }
    }

    const currentVersion = doc.versions[0];
    let createdVerification: any = null;

    // Execute state update inside transaction
    const updated = await prisma.$transaction(async (tx) => {
      // 1. If transitioning to PUBLISHED, ensure verification record & QR code exist
      if (targetStatus === DocumentStatus.PUBLISHED && currentVersion) {
        const verificationId = currentVersion.verificationId || generateVerificationId(doc.department?.code || "GOV");
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
        const publicVerifyUrl = `${appUrl}/verify?id=${verificationId}&hash=${currentVersion.sha256Hash}`;
        const qrCodeUrl = await generateQRCodeDataUrl(publicVerifyUrl);

        createdVerification = await tx.verificationRecord.upsert({
          where: { verificationId },
          update: {
            sha256Hash: currentVersion.sha256Hash,
            qrCodeUrl
          },
          create: {
            documentId: doc.id,
            documentVersionId: currentVersion.id,
            verificationId,
            sha256Hash: currentVersion.sha256Hash,
            qrCodeUrl
          }
        });
      }

      // 2. Record approval entry if approved or rejected
      if (targetStatus === DocumentStatus.APPROVED || targetStatus === DocumentStatus.REJECTED) {
        if (currentVersion) {
          await tx.approval.create({
            data: {
              documentId: doc.id,
              documentVersionId: currentVersion.id,
              officerId: user.id,
              status: targetStatus === DocumentStatus.APPROVED ? "APPROVED" : "REJECTED",
              comments: comments || undefined,
              digitalSignature: digitalSignature || `SIG-${user.name.toUpperCase()}-${Date.now()}`,
              approvedAt: targetStatus === DocumentStatus.APPROVED ? new Date() : null
            }
          });
        }
      }

      // 3. Update document state
      const docUpdated = await tx.document.update({
        where: { id: doc.id },
        data: {
          status: targetStatus as any,
          isPublic: targetStatus === DocumentStatus.PUBLISHED
        }
      });

      // 4. Record audit log
      await tx.auditLog.create({
        data: {
          userId: user.id,
          action: `DOCUMENT_TRANSITION_${targetStatus}`,
          entityType: "Document",
          entityId: doc.id,
          details: {
            previousStatus: currentStatus,
            newStatus: targetStatus,
            comments: comments || null
          }
        }
      });

      // 5. If published, dispatch notifications to subscribed citizens
      if (targetStatus === DocumentStatus.PUBLISHED) {
        const subscriptions = await tx.subscription.findMany({
          where: {
            OR: [
              { departmentId: doc.departmentId },
              { categoryId: doc.categoryId }
            ]
          },
          select: { userId: true }
        });

        if (subscriptions.length > 0) {
          await tx.notification.createMany({
            data: subscriptions.map((s) => ({
              userId: s.userId,
              title: `New Gazette Order Published: ${doc.documentNumber}`,
              message: `${doc.title} has been officially approved and published by ${doc.department?.name}.`,
              type: "GAZETTE_PUBLISHED",
              link: `/orders/${doc.id}`
            }))
          });
        }
      }

      return docUpdated;
    });

    return {
      success: true,
      message: `Document status transitioned to ${targetStatus} successfully.`,
      document: updated,
      verificationRecord: createdVerification
    };
  } catch (error: any) {
    console.error("Document transition error:", error);
    return {
      success: false,
      message: error?.message || "Failed to update document status."
    };
  }
}
