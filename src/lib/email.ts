import { SITE_URL } from '@/lib/site-url';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

function getEmailConfig() {
  return {
    resendApiKey: process.env.RESEND_API_KEY,
    from: process.env.EMAIL_FROM || 'Huella <no-reply@mascotin.app>',
  };
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  const { resendApiKey, from } = getEmailConfig();

  if (!resendApiKey) {
    // No email provider configured — log and skip
    console.warn('[Email] RESEND_API_KEY not set, skipping email send');
    if (process.env.NODE_ENV !== 'production') {
      console.log('========== EMAIL (DEV) ==========');
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Body: ${html}`);
      console.log('===============================');
    }
    return true;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Error enviando email: ${response.status} ${errorBody}`);
  }

  return true;
}

function escapeEmailText(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function buildVerificationEmail(name: string, token: string): EmailOptions & { to: string } {
  const url = `${SITE_URL}/verify-email?token=${encodeURIComponent(token)}`;
  return {
    to: '',
    subject: 'Verificá tu correo - Huella',
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto;">
        <h2>¡Hola ${escapeEmailText(name)}!</h2>
        <p>Gracias por sumarte a Huella. Confirmá que este correo es tuyo.</p>
        <a href="${url}" style="display: inline-block; padding: 12px 24px; background-color: #4b244a; color: white; text-decoration: none; border-radius: 8px; margin: 16px 0;">
          Verificar correo
        </a>
        <p style="color: #666; font-size: 14px;">Si no creaste esta cuenta, podés ignorar este mensaje.</p>
        <p style="color: #666; font-size: 12px;">Este enlace expira en 24 horas.</p>
      </div>
    `,
  };
}

export function buildPasswordResetEmail(name: string, token: string): EmailOptions & { to: string } {
  const url = `${SITE_URL}/reset-password?token=${encodeURIComponent(token)}`;
  return {
    to: '',
    subject: 'Restablecer contraseña - Huella',
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto;">
        <h2>¡Hola ${escapeEmailText(name)}!</h2>
        <p>Recibimos una solicitud para restablecer tu contraseña de Huella. Usá este enlace para crear una nueva.</p>
        <a href="${url}" style="display: inline-block; padding: 12px 24px; background-color: #4b244a; color: white; text-decoration: none; border-radius: 8px; margin: 16px 0;">
          Restablecer contraseña
        </a>
        <p style="color: #666; font-size: 14px;">Si no solicitaste este cambio, podés ignorar este mensaje.</p>
        <p style="color: #666; font-size: 12px;">Este enlace expira en 1 hora.</p>
      </div>
    `,
  };
}
