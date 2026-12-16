import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Heart, House, PawPrint, Plus } from 'lucide-react';
import ShareHuella from '@/components/brand/ShareHuella';
import { Button } from '@/components/ui/button';
import { INTENT_OPTIONS } from '@/lib/product-intent';

export const dynamic = 'force-static';

const activities = [
  {
    icon: PawPrint,
    title: 'Paseos y encuentros',
    text: 'Presentá a tu mascota y encontrá compañía para el próximo paseo.',
    href: INTENT_OPTIONS.MEET.href,
  },
  {
    icon: Heart,
    title: 'Adopciones',
    text: 'Conocé perros y gatos que buscan una familia y postulate para adoptar.',
    href: INTENT_OPTIONS.ADOPT.href,
  },
  {
    icon: House,
    title: 'Hogares de tránsito',
    text: 'Ofrecé un lugar por unos días o sumate como voluntario en un rescate.',
    href: INTENT_OPTIONS.HELP.href,
  },
];

const questions = [
  {
    question: '¿Puedo sumarme si no tengo mascota?',
    answer: 'Sí. Podés participar en la comunidad, postularte para adoptar u ofrecer un hogar de tránsito sin crear un perfil de mascota.',
  },
  {
    question: '¿Qué necesito para crear un perfil?',
    answer: 'Para abrir tu cuenta necesitás tu nombre, un correo y una contraseña. Para presentar a tu mascota alcanza con su nombre y qué animal es. Podés sumar fotos y contar su historia después.',
  },
  {
    question: '¿Cómo organizo un paseo?',
    answer: 'En Descubrir, elegí las mascotas que te gustaría conocer. Si el interés es mutuo, se abre un chat para coordinar el encuentro.',
  },
  {
    question: '¿Para qué sirve el pasaporte de mi mascota?',
    answer: 'Te permite llevar un registro de su salud y generar un código QR para emergencias. Vos elegís si quien lo escanea puede ver tu teléfono y los datos de la veterinaria.',
  },
];

export default function GuestHomePage() {
  return (
    <>
      <main className="text-foreground">
        <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <h1 className="text-[clamp(2.875rem,12vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-primary lg:text-[clamp(4rem,6.1vw,5.5rem)]">
              El barrio de <br />
              <span className="relative inline-block">
                tu mascota.
                <svg aria-hidden="true" viewBox="0 0 360 22" className="absolute -bottom-[0.23em] left-0 w-full fill-accent">
                  <path d="M3 15C79 0 236 -7 354 12Q365 15 354 20C236 11 126 9 7 22Q-3 22 3 15Z" />
                </svg>
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:mt-10 sm:text-xl sm:leading-relaxed lg:mx-0 lg:max-w-lg">
              Conocé mascotas de tu zona, organizá paseos con tus vecinos y ayudá a que más animales encuentren un hogar.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:mt-8 lg:justify-start">
              <Button asChild size="lg" className="min-h-13 rounded-full text-base has-[>svg]:px-6">
                <Link href="/register">
                  Crear cuenta gratis
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </Button>
              <ShareHuella />
            </div>
          </div>

          <div className="relative mx-auto aspect-[1.55] w-full max-w-2xl lg:aspect-[1.23]">
            <Image
              src="/images/community-dog.webp"
              alt="Un gato y un perro descansan juntos en el pasto"
              fill
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 46vw, (min-width: 736px) 672px, calc(100vw - 40px)"
              className="rounded-[2rem_5rem_2rem_5rem] object-cover sm:rounded-[3rem_8rem_3rem_8rem]"
              priority
            />
            <svg aria-hidden="true" viewBox="0 0 84 68" className="absolute -right-1 -top-2 w-[15%] rotate-6 fill-none stroke-primary sm:-top-4">
              <path d="M8 33 12 5m17 37L52 13m-5 46 31-9" strokeLinecap="round" strokeWidth="8" />
            </svg>
            <div className="absolute -bottom-1 left-[3%] grid size-16 -rotate-12 place-items-center rounded-full bg-accent text-primary sm:size-24">
              <PawPrint className="size-[56%] fill-current" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section aria-label="Qué podés hacer en Huella" className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-7xl divide-y divide-primary-foreground/20 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-9">
            {activities.map(({ icon: Icon, title, text, href }) => (
              <Link
                key={title}
                href={'/register?callbackUrl=' + encodeURIComponent(href)}
                prefetch={false}
                className="group flex gap-4 py-6 outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent md:flex-col md:px-6 md:py-1 md:first:pl-0 md:last:pr-0 lg:px-10"
              >
                <Icon className="mt-1 size-7 shrink-0 text-accent md:mt-0 md:size-8" aria-hidden="true" />
                <div className="flex-1">
                  <h2 className="flex items-center justify-between gap-2 text-lg font-bold tracking-tight lg:text-xl">
                    {title}
                    <ArrowUpRight className="size-5 shrink-0 text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85 lg:text-base">{text}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-12 lg:gap-20 lg:py-20">
          <div className="relative order-last aspect-[16/10] overflow-hidden rounded-[2rem] md:order-first md:aspect-[4/3]">
            <Image
              src="/images/hero-dogs.webp"
              alt="Dos perros corriendo al aire libre"
              fill
              sizes="(min-width: 1280px) 568px, (min-width: 768px) 45vw, calc(100vw - 40px)"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="mb-5 text-3xl font-bold tracking-[-0.035em] text-primary sm:text-4xl">Antes de sumarte</h2>
            {questions.map(({ question, answer }) => (
              <details key={question} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold hover:text-primary [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus className="size-5 shrink-0 text-primary group-open:rotate-45 motion-safe:transition-transform" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-6 leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-5 py-5 text-sm text-muted-foreground sm:px-8">
          <p>© {new Date().getFullYear()} Huella</p>
          <Link href="/shop" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Servicios para mascotas</Link>
        </div>
      </footer>
    </>
  );
}
