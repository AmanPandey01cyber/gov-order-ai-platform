import { UserRole } from "@gov-order-ai/shared";
import "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    role: UserRole;
    departmentId?: string | null;
    departmentName?: string | null;
    languagePreference?: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: UserRole;
      departmentId?: string | null;
      departmentName?: string | null;
      languagePreference?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: UserRole;
    departmentId?: string | null;
    departmentName?: string | null;
    languagePreference?: string;
  }
}
