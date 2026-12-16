import type { ReactNode } from 'react';
import Image from 'next/image';
import BrandLink from '@/components/brand/BrandLink';

interface AccountLayoutProps {
  children: ReactNode;
  image: string;
  title: string;
  description: string;
}

export default function AccountLayout({ children, image, title, description }: AccountLayoutProps) {
  return (
    <main className="grid min-h-svh bg-background lg:grid-cols-2">
      <div className="mx-auto flex w-full max-w-[30rem] flex-col justify-center px-6 py-6 sm:py-10">
        <BrandLink priority className="-ml-3 mb-6 w-fit sm:mb-9" logoClassName="h-12" />
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl">{title}</h1>
        <p className="mb-6 mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
        {children}
      </div>
      <div className="relative my-6 mr-6 hidden overflow-hidden rounded-[3rem_9rem_3rem_3rem] lg:block">
        <Image src={image} alt="" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 0px" />
      </div>
    </main>
  );
}
