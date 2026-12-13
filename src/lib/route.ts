import { useCallback, useEffect, useState } from 'react';
import { isValidRootSlug } from './word-roots';

export type EtymaRoute =
  | { page: 'catalog'; slug: null }
  | { page: 'detail'; slug: string }
  | { page: 'review'; slug: null }
  | { page: 'not-found'; slug: null };

export function parseRoute(pathname: string): EtymaRoute {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/roots' || path === '/index.html')
    return { page: 'catalog', slug: null };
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

function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  if (!base.startsWith('/') || base === '/') return '';
  return base.replace(/\/+$/, '');
}

function useHashMode(): boolean {
  const base = import.meta.env.BASE_URL || '/';
  return !base.startsWith('/') || (typeof window !== 'undefined' && window.location.hash.startsWith('#/'));
}

function readLocationPath(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash.startsWith('#/')) {
    return window.location.hash.slice(1) || '/';
  }
  if (useHashMode()) {
    return '/';
  }
  const base = getBasePath();
  let path = window.location.pathname;
  if (base && (path === base || path.startsWith(base + '/'))) {
    path = path.slice(base.length) || '/';
  }
  return path;
}

export function routeHref(href: string): string {
  const normalized = href.startsWith('/') ? href : `/${href}`;
  if (useHashMode()) return `#${normalized}`;
  const base = getBasePath();
  return base ? `${base}${normalized === '/' ? '/' : normalized}` : normalized;
}

export function useRoute() {
  const [pathname, setPathname] = useState(() => readLocationPath());

  useEffect(() => {
    const sync = () => setPathname(readLocationPath());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const go = useCallback((href: string, replace = false) => {
    const normalized = href.startsWith('/') ? href : `/${href}`;
    if (useHashMode()) {
      const targetHash = `#${normalized}`;
      if (window.location.hash !== targetHash) {
        if (replace) {
          window.history.replaceState(null, '', targetHash);
        } else {
          window.location.hash = targetHash;
        }
      }
      setPathname(normalized);
      return;
    }
    const targetUrl = routeHref(normalized);
    if (window.location.pathname !== targetUrl) {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', targetUrl);
      setPathname(readLocationPath());
    }
  }, []);

  return { route: parseRoute(pathname), go };
}
