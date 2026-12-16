'use client';

import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import PasswordInput from '@/components/auth/PasswordInput';
import ReturnLink from '@/components/auth/ReturnLink';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { sanitizeCallbackUrl } from '@/lib/callback-url';
import { registerSchema } from '@/lib/schemas';

const formSchema = registerSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

type FormValues = z.infer<typeof formSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  async function createAccount({ name, email, password }: FormValues) {
    let verificationSent = false;
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        const message = data.error || 'No pudimos crear tu cuenta. Intentá de nuevo.';
        if (data.code === 'EMAIL_TAKEN') {
          setError('email', { message }, { shouldFocus: true });
        } else {
          setError('root', { message });
        }
        return;
      }
      verificationSent = data.verificationSent;
    } catch {
      setError('root', { message: 'No pudimos conectar con Huella. Revisá tu conexión e intentá de nuevo.' });
      return;
    }

    const destination = sanitizeCallbackUrl(new URLSearchParams(window.location.search).get('callbackUrl'));
    const session = await signIn('credentials', { email, password, redirect: false }).catch(() => null);
    if (!session?.ok || session.error) {
      toast.success('Cuenta creada. Iniciá sesión para continuar.');
      router.replace(`/login?callbackUrl=${encodeURIComponent(destination)}`);
      return;
    }
    if (verificationSent) toast.success('Revisá tu correo para verificar tu cuenta.');
    router.replace(destination);
    router.refresh();
  }

  return (
    <>
      <form onSubmit={handleSubmit(createAccount)} noValidate className="space-y-4" aria-busy={isSubmitting}>
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="name">Nombre completo</label>
          <Input
            {...register('name')}
            id="name"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Ej. María Pérez"
            required
            readOnly={isSubmitting}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="h-12 px-4 md:text-base"
          />
          {errors.name && <p role="alert" id="name-error" className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="email">Correo electrónico</label>
          <Input
            {...register('email')}
            id="email"
            type="email"
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="nombre@ejemplo.com"
            required
            readOnly={isSubmitting}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="h-12 px-4 md:text-base"
          />
          {errors.email && <p role="alert" id="email-error" className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="password">Contraseña</label>
          <PasswordInput
            {...register('password', { deps: 'confirmPassword' })}
            id="password"
            autoComplete="new-password"
            enterKeyHint="next"
            required
            readOnly={isSubmitting}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'password-hint password-error' : 'password-hint'}
          />
          <p id="password-hint" className="text-sm leading-5 text-muted-foreground">
            Mínimo 8 caracteres, con mayúscula, minúscula y número.
          </p>
          {errors.password && <p role="alert" id="password-error" className="text-sm text-destructive">{errors.password.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium" htmlFor="confirmPassword">Confirmar contraseña</label>
          <PasswordInput
            {...register('confirmPassword')}
            id="confirmPassword"
            autoComplete="new-password"
            enterKeyHint="done"
            required
            readOnly={isSubmitting}
            aria-invalid={!!errors.confirmPassword}
            aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
          />
          {errors.confirmPassword && (
            <p role="alert" id="confirm-password-error" className="text-sm text-destructive">{errors.confirmPassword.message}</p>
          )}
        </div>
        {errors.root && <p role="alert" className="text-sm text-destructive">{errors.root.message}</p>}
        <Button type="submit" className="mt-2 h-12 w-full text-base" disabled={isSubmitting}>
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        ¿Ya tenés una cuenta?{' '}
        <ReturnLink href="/login" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">
          Iniciá sesión
        </ReturnLink>
      </p>
    </>
  );
}
