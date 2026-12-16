import { buildPasswordResetEmail, buildVerificationEmail } from '@/lib/email';
import { SITE_URL } from '@/lib/site-url';

it.each([
  ['verify-email', buildVerificationEmail],
  ['reset-password', buildPasswordResetEmail],
] as const)('usa el dominio de Huella y trata el nombre como texto en %s', (path, build) => {
  const { html } = build('Sol & <Luna>', 'test+token');
  expect(html).toContain('Sol &amp; &lt;Luna&gt;');
  expect(html).toContain(`href="${SITE_URL}/${path}?token=test%2Btoken"`);
});
