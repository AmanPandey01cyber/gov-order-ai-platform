import { NextResponse } from "next/server";

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export function apiSuccess<T>(data: T, meta?: PaginationMeta, message?: string, status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
      meta
    },
    { status }
  );
}

export function apiError(error: string, status = 400, errors?: Record<string, string[]>) {
  return NextResponse.json(
    {
      success: false,
      error,
      errors
    },
    { status }
  );
}
