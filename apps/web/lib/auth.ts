import { DefaultSession, NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import * as bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { UserRole } from "@gov-order-ai/shared";

// Development Fallback Users for offline/local demonstration
const DEV_USERS = [
  {
    id: "usr-dev-1",
    email: "superadmin@govorder.gov.in",
    name: "Sanjay Verma (IAS)",
    role: UserRole.SUPER_ADMIN,
    departmentName: "Central PMO & MeitY",
    languagePreference: "en",
    status: "ACTIVE"
  },
  {
    id: "usr-dev-2",
    email: "deptadmin@govorder.gov.in",
    name: "Dr. Ananya Sharma",
    role: UserRole.DEPARTMENT_ADMIN,
    departmentId: "dept-3",
    departmentName: "Ministry of Electronics and IT",
    languagePreference: "hi",
    status: "ACTIVE"
  },
  {
    id: "usr-dev-3",
    email: "officer@govorder.gov.in",
    name: "Rajesh Kumar (Director)",
    role: UserRole.OFFICER,
    departmentId: "dept-3",
    departmentName: "Ministry of Electronics and IT",
    languagePreference: "en",
    status: "ACTIVE"
  },
  {
    id: "usr-dev-4",
    email: "translator@govorder.gov.in",
    name: "Harpreet Singh (Official Linguist)",
    role: UserRole.TRANSLATOR,
    departmentName: "Official Language Bureau",
    languagePreference: "pa",
    status: "ACTIVE"
  },
  {
    id: "usr-dev-5",
    email: "citizen@govorder.gov.in",
    name: "Pooja Patel",
    role: UserRole.CITIZEN,
    languagePreference: "gu",
    status: "ACTIVE"
  }
];

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8-hour administrative session limit
  },
  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Government Single Sign-On",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "officer@govorder.gov.in" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required.");
        }

        const normalizedEmail = credentials.email.trim().toLowerCase();

        // 1. First attempt to query PostgreSQL database via Prisma
        try {
          const user = await prisma.user.findUnique({
            where: { email: normalizedEmail },
            include: { department: true }
          });

          if (user) {
            if (user.status !== "ACTIVE") {
              throw new Error("This account has been suspended or is pending administrative verification.");
            }

            const isValidPassword = await bcrypt.compare(credentials.password, user.passwordHash);
            if (!isValidPassword) {
              throw new Error("Invalid official email or password.");
            }

            // Log successful authentication event to AuditLog
            try {
              await prisma.auditLog.create({
                data: {
                  userId: user.id,
                  action: "AUTH_LOGIN_SUCCESS",
                  entityType: "User",
                  entityId: user.id,
                  ipAddress: (req?.headers?.["x-forwarded-for"] as string) || "127.0.0.1",
                  userAgent: (req?.headers?.["user-agent"] as string) || "Unknown",
                  details: { role: user.role }
                }
              });
            } catch {
              // Non-blocking log failure
            }

            return {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role as UserRole,
              departmentId: user.departmentId,
              departmentName: user.department?.name || null,
              languagePreference: user.languagePreference
            };
          }
        } catch (dbError: any) {
          console.warn("Database lookup failed or in local offline mode:", dbError?.message);
        }

        // 2. Safe development fallback for testing all 5 roles
        const devUser = DEV_USERS.find((u) => u.email === normalizedEmail);
        if (devUser && credentials.password === "GovOrder@2026") {
          return {
            id: devUser.id,
            email: devUser.email,
            name: devUser.name,
            role: devUser.role,
            departmentId: (devUser as any).departmentId || null,
            departmentName: devUser.departmentName || null,
            languagePreference: devUser.languagePreference
          };
        }

        throw new Error("Invalid official email or password.");
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.departmentId = (user as any).departmentId;
        token.departmentName = (user as any).departmentName;
        token.languagePreference = (user as any).languagePreference;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
        session.user.departmentId = token.departmentId as string | null;
        session.user.departmentName = token.departmentName as string | null;
        session.user.languagePreference = token.languagePreference as string;
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET || "gov-order-ai-development-super-secret-key-32chars-min"
};
