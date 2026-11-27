import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { UserRole } from "@gov-order-ai/shared";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protected route paths
  const isAdminRoute = pathname.startsWith("/admin");
  const isDeptAdminRoute = pathname.startsWith("/department-admin");
  const isOfficerRoute = pathname.startsWith("/officer");
  const isTranslatorRoute = pathname.startsWith("/translator");
  const isCitizenRoute = pathname.startsWith("/citizen");

  const isProtectedRoute =
    isAdminRoute || isDeptAdminRoute || isOfficerRoute || isTranslatorRoute || isCitizenRoute;

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET || "gov-order-ai-development-super-secret-key-32chars-min"
  });

  // 1. If not authenticated, redirect to /login with callbackUrl
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const userRole = token.role as UserRole;

  // 2. Super Admin Authorization
  if (isAdminRoute && userRole !== UserRole.SUPER_ADMIN) {
    return NextResponse.redirect(new URL("/login?error=UnauthorizedAccess", req.url));
  }

  // 3. Department Admin Authorization
  if (
    isDeptAdminRoute &&
    userRole !== UserRole.DEPARTMENT_ADMIN &&
    userRole !== UserRole.SUPER_ADMIN
  ) {
    return NextResponse.redirect(new URL("/login?error=UnauthorizedAccess", req.url));
  }

  // 4. Officer Authorization
  if (
    isOfficerRoute &&
    userRole !== UserRole.OFFICER &&
    userRole !== UserRole.DEPARTMENT_ADMIN &&
    userRole !== UserRole.SUPER_ADMIN
  ) {
    return NextResponse.redirect(new URL("/login?error=UnauthorizedAccess", req.url));
  }

  // 5. Translator Authorization
  if (
    isTranslatorRoute &&
    userRole !== UserRole.TRANSLATOR &&
    userRole !== UserRole.SUPER_ADMIN
  ) {
    return NextResponse.redirect(new URL("/login?error=UnauthorizedAccess", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/department-admin/:path*",
    "/officer/:path*",
    "/translator/:path*",
    "/citizen/:path*",
  ]
};
