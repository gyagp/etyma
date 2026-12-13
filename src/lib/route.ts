import { useCallback, useEffect, useState } from 'react';
import { isValidRootSlug } from './word-roots';

export type EtymaRoute =
  | { page: 'catalog'; slug: null }
  | { page: 'detail'; slug: string }
  | { page: 'review'; slug: null }
  | { page: 'not-found'; slug: null };

export function parseRoute(pathname: string): EtymaRoute {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/roots') return { page: 'catalog', slug: null };
  if (path === '/review') return { page: 'review', slug: null };
  const parts = path.split('/').slice(1);
  if (parts[0] === 'roots' && parts.length === 2 && isValidRootSlug(parts[1])) {
    return { page: 'detail', slug: parts[1] };
  }
  return { page: 'not-found', slug: null };
}

export function routePath(route: EtymaRoute): string | null {
  if (route.page === 'catalog') return '/';
  if (route.page === 'review') return '/review';
  if (route.page === 'detail') return `/roots/${route.slug}`;
  return null;
}

export function useRoute() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const go = useCallback((href: string, replace = false) => {
    if (window.location.pathname !== href) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', href);
      setPathname(window.location.pathname);
    }
  }, []);

  return { route: parseRoute(pathname), go };
}
