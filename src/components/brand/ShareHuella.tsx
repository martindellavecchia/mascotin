'use client';

import { useEffect, useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ShareHuella() {
  const [manualUrl, setManualUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = new URL('/', window.location.origin).href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Huella', text: '¡Sumate a Huella con tu mascota!', url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setManualUrl('');
      setCopied(true);
    } catch {
      setCopied(false);
      setManualUrl(url);
    }
  }

  return (
    <div className="min-w-0">
      <Button type="button" variant="ghost" size="lg" onClick={share} className="rounded-full text-base text-primary">
        {copied ? <Check className="size-5" aria-hidden="true" /> : <Share2 className="size-5" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Enlace copiado' : 'Compartir Huella'}</span>
      </Button>
      {manualUrl && (
        <p role="status" className="mt-2 text-sm text-muted-foreground">
          Copiá este enlace para compartirlo <span className="block select-all break-all text-primary">{manualUrl}</span>
        </p>
      )}
    </div>
  );
}
