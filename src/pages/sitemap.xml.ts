import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

const FLAGSHIP_SLUGS = new Set([
  'not-out',
  'gamejachwi',
  'boss-cuisine',
  'trpg-platform',
  'room-0417',
  'project-velka',
]);

function normalizeUrl(path: string): string {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  return new URL(clean, SITE.siteUrl).toString();
}

export const GET: APIRoute = async () => {
  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const devlogs = (await getCollection('devlog')).sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );

  const today = new Date().toISOString().slice(0, 10);

  const staticRoutes: Array<{ path: string; priority: string; changefreq: string }> = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/boss-cuisine', priority: '0.9', changefreq: 'monthly' },
    { path: '/play/room-0417', priority: '0.85', changefreq: 'monthly' },
    { path: '/portfolio', priority: '0.85', changefreq: 'weekly' },
    { path: '/projects', priority: '0.85', changefreq: 'weekly' },
    { path: '/about', priority: '0.75', changefreq: 'monthly' },
    { path: '/skills', priority: '0.7', changefreq: 'monthly' },
    { path: '/experience', priority: '0.7', changefreq: 'monthly' },
    { path: '/devlog', priority: '0.75', changefreq: 'weekly' },
    { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  ];

  const entries: Array<{ loc: string; lastmod?: string; changefreq: string; priority: string }> = [
    ...staticRoutes.map((route) => ({
      loc: normalizeUrl(route.path),
      lastmod: today,
      changefreq: route.changefreq,
      priority: route.priority,
    })),
    ...projects.map((project) => ({
      loc: normalizeUrl(`/projects/${project.id}`),
      lastmod: today,
      changefreq: FLAGSHIP_SLUGS.has(project.id) ? 'weekly' : 'monthly',
      priority: FLAGSHIP_SLUGS.has(project.id) ? '0.9' : '0.7',
    })),
    ...devlogs.map((entry) => ({
      loc: normalizeUrl(`/devlog/${entry.id}`),
      lastmod: entry.data.date,
      changefreq: 'monthly',
      priority: '0.65',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ''}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
