import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import crypto from 'crypto';
import { getClientIp } from '@/lib/client-ip';
import { rateLimit, RATE_LIMITS } from '@/lib/rate-limit';
import { sendEmail, buildPasswordResetEmail } from '@/lib/email';
import { hashToken } from '@/lib/token-hash';

export async function POST(request: Request) {
  try {
    // Rate limit by IP
    const limit = await rateLimit(`forgot-password:${getClientIp(request.headers)}`, RATE_LIMITS.auth);
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Demasiados intentos. Intentá de nuevo más tarde.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { email } = body;

    if (typeof email !== 'string' || !email.trim()) {
      return NextResponse.json(
        { success: false, error: 'Email requerido' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const emailLimit = await rateLimit(
      `forgot-password-email:${hashToken(normalizedEmail)}`,
      RATE_LIMITS.passwordResetEmail
    );
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Demasiados intentos. Intentá de nuevo más tarde.' },
        { status: 429 }
      );
    }

    if (process.env.NODE_ENV === 'production' && !process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'La recuperación por correo no está disponible en este momento. Intentá más tarde.' },
        { status: 503 }
      );
    }

    const user = await db.user.findFirst({
      where: { email: { equals: normalizedEmail, mode: 'insensitive' } },
      select: { id: true, name: true, email: true },
    });

    if (user) {
      // Delete any existing reset tokens for this user
      await db.verificationToken.deleteMany({
        where: {
          identifier: `reset:${user.email}`,
        },
      });

      // Create new reset token (expires in 1 hour)
      // Store hashed token in DB; send raw token to user via email
      const token = crypto.randomBytes(32).toString('hex');
      await db.verificationToken.create({
        data: {
          identifier: `reset:${user.email}`,
          token: hashToken(token),
          expires: new Date(Date.now() + 3600000), // 1 hour
        },
      });

      // Send email
      const emailData = buildPasswordResetEmail(user.name || 'Usuario', token);
      await sendEmail({
        to: user.email,
        subject: emailData.subject,
        html: emailData.html,
      });
    }

    // Always return success (prevent enumeration)
    return NextResponse.json({
      success: true,
      message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.',
    });
  } catch (error) {
    console.error('Error in forgot-password:', error);
    return NextResponse.json(
      { success: false, error: 'Error al procesar solicitud' },
      { status: 500 }
    );
  }
}
