import type { APIRoute } from 'astro';
import { SITE } from '@/site.config';
import { url } from '@/lib/url';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: `${SITE.name} — educazione finanziaria`,
      short_name: SITE.name,
      lang: 'it',
      start_url: url('/'),
      display: 'browser',
      background_color: '#ffffff',
      theme_color: '#7a1f3d',
      icons: [
        { src: url('/favicon.svg'), type: 'image/svg+xml', sizes: 'any' },
        { src: url('/apple-touch-icon.png'), type: 'image/png', sizes: '180x180' },
        { src: url('/icon-512.png'), type: 'image/png', sizes: '512x512' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
