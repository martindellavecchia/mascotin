'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Plus } from 'lucide-react';
import IntentEntry from '@/components/home/IntentEntry';
import PendingActions from '@/components/home/PendingActions';
import { Button } from '@/components/ui/button';
import { getHomeTab } from '@/lib/home-navigation';

export default function NoPetsHome() {
  const params = useSearchParams();
  const isDiscover = getHomeTab(params.get('tab')) === 'explore';

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:py-10">
      <section className="relative overflow-hidden rounded-xl bg-primary p-5 text-primary-foreground sm:p-8">
        <div className="relative z-10 pr-20 sm:pr-52">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {isDiscover ? 'Presentá a tu mascota para empezar' : '¡Te damos la bienvenida a Huella!'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            {isDiscover
              ? 'Con el nombre y el tipo de mascota alcanza. Después volvés a Descubrir.'
              : 'Contanos cómo se llama tu mascota y qué animal es. La foto la podés sumar después.'}
          </p>
        </div>
        <Button asChild className="relative z-10 mt-5 rounded-full has-[>svg]:px-5">
          <Link href="/create-pet"><Plus className="size-5" aria-hidden="true" />Crear perfil de mascota</Link>
        </Button>
        <Image
          src="/images/circle-border-collie.png"
          alt=""
          width={180}
          height={180}
          sizes="(min-width: 640px) 180px, 100px"
          className="absolute -right-4 top-6 size-[100px] rotate-6 rounded-full border-4 border-accent sm:right-6 sm:top-1/2 sm:size-[180px] sm:-translate-y-1/2"
        />
      </section>
      {!isDiscover && <PendingActions />}
      {!isDiscover && <IntentEntry />}
    </main>
  );
}
