'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Heart, House, PawPrint, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  INTENT_OPTIONS,
  PRODUCT_INTENTS,
  isProductIntent,
  type ProductIntent,
} from '@/lib/product-intent';

const intentIcons = { MEET: PawPrint, ADOPT: Heart, HELP: House, SERVICES: Store };

export default function IntentEntry({ navigate = true }: { navigate?: boolean }) {
  const router = useRouter();
  const [intent, setIntent] = useState<ProductIntent | null>(null);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const choiceStarted = useRef(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/settings', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('No pudimos cargar tu preferencia.');
        const data = await response.json();
        if (!choiceStarted.current && isProductIntent(data.settings?.entryIntent))
          setIntent(data.settings.entryIntent);
      })
      .catch((error: Error) => {
        if (error.name !== 'AbortError')
          setError('No pudimos cargar tu preferencia. Podés elegirla de nuevo.');
      });
    return () => controller.abort();
  }, []);
  async function choose(next: ProductIntent) {
    choiceStarted.current = true;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entryIntent: next }),
      });
      if (!response.ok) throw new Error('No pudimos guardar tu elección. Intentá nuevamente.');
      setIntent(next);
      setEditing(false);
      if (navigate) router.push(INTENT_OPTIONS[next].href);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'No pudimos guardar tu elección.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section
      aria-label="Tu intención en Huella"
      className="space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="text-lg font-semibold text-foreground">
          {intent ? 'Tu acceso rápido' : '¿Qué te gustaría hacer?'}
        </h2>
        {intent && (
          <Button variant="ghost" size="sm" className="-mr-2 text-primary" onClick={() => setEditing(!editing)} disabled={busy}>
            {editing ? 'Cerrar opciones' : 'Cambiar opción'}
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        {(intent && !editing ? [intent] : [...PRODUCT_INTENTS]).map((value) => {
          const Icon = intentIcons[value];
          return (
            <Button
              key={value}
              variant="outline"
              disabled={busy}
              onClick={() => void choose(value)}
              className="h-auto gap-3 whitespace-normal border-border py-3 text-left has-[>svg]:px-4"
            >
              <Icon className="size-5" aria-hidden="true" />
              <span className="flex-1">
                <span className="block font-semibold text-foreground">{INTENT_OPTIONS[value].title}</span>
                <span className="mt-0.5 block font-normal text-muted-foreground">
                  {INTENT_OPTIONS[value].description}
                </span>
              </span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          );
        })}
      </div>
    </section>
  );
}
