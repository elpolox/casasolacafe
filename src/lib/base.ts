/**
 * Prefix a site path with Astro's `base` (`/` locally on a custom domain,
 * `/casasolacafe/` on GitHub Pages). Absolute URLs are left alone.
 * Safe to call twice.
 */
export function withBase(path: string): string {
  if (!path || /^[a-z][a-z0-9+.-]*:/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalized = base.endsWith('/') ? base : `${base}/`;
  if (path === normalized || path.startsWith(normalized)) return path;
  const bare = normalized.slice(0, -1);
  if (bare && (path === bare || path.startsWith(`${bare}/`) || path.startsWith(`${bare}#`))) return path;

  const hashAt = path.indexOf('#');
  const hash = hashAt >= 0 ? path.slice(hashAt) : '';
  const pathname = hashAt >= 0 ? path.slice(0, hashAt) : path;
  if (pathname === '' || pathname === '/') return `${normalized}${hash}`;
  const clean = pathname.startsWith('/') ? pathname.slice(1) : pathname;
  return `${normalized}${clean}${hash}`;
}
