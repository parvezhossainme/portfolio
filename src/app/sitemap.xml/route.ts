import { siteConfig } from '@/config/site.config';

const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/projects', priority: 0.9 },
  { path: '/posts', priority: 0.9 },
  { path: '/about', priority: 0.8 },
  { path: '/resume', priority: 0.7 },
  { path: '/contact', priority: 0.7 },
  { path: '/avro-pad', priority: 0.6 },
  { path: '/chat', priority: 0.5 },
  { path: '/privacy-policy', priority: 0.3 },
  { path: '/terms-of-service', priority: 0.3 },
  { path: '/refund-policy', priority: 0.3 },
];

function buildUrl(host: string, path: string) {
  // ensure host has no trailing slash
  const domain = host.replace(/\/$/, '');
  return `https://${domain}${path}`;
}

export async function GET() {
  const host = siteConfig.domain || 'localhost';
  const lastmod = new Date().toISOString();

  const urls = STATIC_PAGES.map(({ path, priority }) => {
    return `  <url>\n    <loc>${buildUrl(host, path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
