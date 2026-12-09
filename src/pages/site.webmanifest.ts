import { withBase } from '../lib/base';

export function GET() {
  const base = import.meta.env.BASE_URL || '/';
  const body = {
    name: 'Casasola Café & Brunch',
    short_name: 'Casasola',
    description: 'Desayunos, brunch y café en Cabo San Lucas.',
    start_url: base,
    scope: base,
    display: 'standalone',
    background_color: '#f8efe0',
    theme_color: '#2a1a10',
    lang: 'es',
    icons: [
      {
        src: withBase('/favicon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
}
