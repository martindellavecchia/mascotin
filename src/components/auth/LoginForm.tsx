'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { CircleAlert } from 'lucide-react';
import PasswordInput from '@/components/auth/PasswordInput';
import ReturnLink from '@/components/auth/ReturnLink';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { sanitizeCallbackUrl } from '@/lib/callback-url';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (!result || result.error || result.ok === false) {
        if (result?.error === 'Configuration') {
          setError('El servidor de autenticación no está configurado. Intentá de nuevo más tarde.');
        } else {
          try {
            const res = await fetch('/api/auth/login-status', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: email.trim() }),
            });
            const data = await res.json();

            const messages: Record<string, string> = {
              blocked: 'Tu cuenta fue suspendida. Contactá a soporte para más información.',
              invalid_credentials: 'El email o la contraseña son incorrectos.',
            };
            setError(messages[data.reason] || messages.invalid_credentials);
          } catch {
            setError('El email o la contraseña son incorrectos.');
          }
        }
      } else {
        const callbackUrl = sanitizeCallbackUrl(new URLSearchParams(window.location.search).get('callbackUrl'));
        router.replace(callbackUrl);
        router.refresh();
      }
    } catch {
      setError('Ocurrió un error al iniciar sesión. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="email">Correo electrónico</label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="nombre@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="h-12 px-4 md:text-base"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="password">Contraseña</label>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            enterKeyHint="done"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
        {error && (
          <div role="alert" className="flex items-start gap-3 rounded-lg border border-destructive/25 bg-surface px-4 py-3 text-destructive">
            <CircleAlert className="size-5 shrink-0" aria-hidden="true" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}
        <Button type="submit" className="h-12 w-full text-base" disabled={loading}>
          {loading ? 'Iniciando sesión…' : 'Iniciar sesión'}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        ¿No tenés una cuenta?{' '}
        <ReturnLink href="/register" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">
          Registrate
        </ReturnLink>
      </p>
    </>
  );
}
