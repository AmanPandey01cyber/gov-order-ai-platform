import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { UserRole } from "@gov-order-ai/shared";

export async function getAuthenticatedUser() {
  const session = await getServerSession(authOptions);
  return session?.user || null;
}

export async function requireAuth(allowedRoles?: UserRole[]) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return { authorized: false, user: null, reason: "UNAUTHENTICATED" as const };
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return { authorized: false, user, reason: "FORBIDDEN" as const };
  }

  return { authorized: true, user, reason: null };
}
