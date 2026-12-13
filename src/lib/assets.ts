export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(?:https?:|data:|blob:)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  if (base === '/' || base.startsWith('/')) {
    return `${base.replace(/\/+$/, '')}/${clean}`;
  }
  return `./${clean}`;
}
