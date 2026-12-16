const AUTH_PAGE_PREFIXES = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
] as const;

const PUBLIC_FILE_PATTERN = /\.[^/]+$/;

export function isAuthPage(pathname: string) {
  return AUTH_PAGE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

const PUBLIC_PREFIXES = ['/p/', '/shop/'] as const;

export function isPublicPath(pathname: string) {
  return (
    pathname === '/' ||
    pathname === '/shop' ||
    pathname === '/verify-email' ||
    isAuthPage(pathname) ||
    PUBLIC_FILE_PATTERN.test(pathname) ||
    PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  );
}
