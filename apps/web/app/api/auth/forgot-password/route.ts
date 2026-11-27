import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const ForgotPasswordSchema = z.object({
  email: z.string().email("A valid email address is required")
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = ForgotPasswordSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid registered email address." },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    // In production, an encrypted, time-limited token is generated and emailed
    return NextResponse.json({
      success: true,
      message: `If an account exists for ${email}, a password reset token has been dispatched.`
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to process password reset request." },
      { status: 500 }
    );
  }
}
