export const PRODUCT_INTENTS = ['MEET', 'ADOPT', 'HELP', 'SERVICES'] as const;
export type ProductIntent = (typeof PRODUCT_INTENTS)[number];
export const INTENT_OPTIONS: Record<
  ProductIntent,
  { title: string; description: string; href: string }
> = {
  MEET: {
    title: 'Conocer mascotas',
    description: 'Buscá compañía para pasear.',
    href: '/inicio?tab=explore',
  },
  ADOPT: {
    title: 'Quiero adoptar',
    description: 'Conocé mascotas en adopción.',
    href: '/adoptions',
  },
  HELP: {
    title: 'Hogares de tránsito',
    description: 'Ofrecé tu casa o ayudá en un rescate.',
    href: '/hogares-de-transito',
  },
  SERVICES: {
    title: 'Buscar servicios',
    description: 'Explorá el directorio del barrio.',
    href: '/shop',
  },
};
export function isProductIntent(value: unknown): value is ProductIntent {
  return typeof value === 'string' && PRODUCT_INTENTS.some((intent) => intent === value);
}
