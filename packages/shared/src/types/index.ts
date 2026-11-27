import { z } from 'zod';
import { UserRole } from '../constants/roles';
import { SupportedLanguage } from '../constants/languages';
import { DocumentStatus } from '../constants/document-status';

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  errors?: Record<string, string[]>;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  departmentId?: string | null;
  departmentName?: string | null;
}

export const LoginSchema = z.object({
  email: z.string().email('Please enter a valid official or citizen email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long')
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const RegisterSchema = z.object({
  name: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Valid email address is required'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  phone: z.string().optional(),
  role: z.nativeEnum(UserRole).default(UserRole.CITIZEN),
  departmentId: z.string().optional(),
  languagePreference: z.nativeEnum(SupportedLanguage).default(SupportedLanguage.ENGLISH)
});

export type RegisterInput = z.infer<typeof RegisterSchema>;

export const DocumentCreateSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  documentNumber: z.string().min(3, 'Official Order/Circular Number is required'),
  departmentId: z.string().min(1, 'Department is required'),
  categoryId: z.string().min(1, 'Category is required'),
  description: z.string().optional(),
  sourceLanguage: z.nativeEnum(SupportedLanguage).default(SupportedLanguage.ENGLISH),
  targetLanguages: z.array(z.nativeEnum(SupportedLanguage)).min(1, 'At least one target language is required'),
  effectiveDate: z.string().optional(),
  expiryDate: z.string().optional(),
  tags: z.array(z.string()).default([])
});

export type DocumentCreateInput = z.infer<typeof DocumentCreateSchema>;
