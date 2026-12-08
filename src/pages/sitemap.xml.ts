/* Le plan du site pour Google et Bing (sitemap.xml) : l'accueil, les pages fixes et les articles déjà sortis.
   Pas de /t/ (liens des DM), ni de 404, ni de page privée. Annoncé dans public/robots.txt. */
import type {APIRoute} from 'astro';
import {getCollection} from 'astro:content';
import {JOUR} from '../data/jour';

export const GET: APIRoute = async ({site}) => {
  const base = site ?? new URL('https://un-cafe-avec-le-chat.pages.dev');
  const articles = (await getCollection('articles')).filter(a => a.data.date <= JOUR);
  const pages: [string, string?][] = [
    ['/', JOUR], ['/prompts/'], ['/lexique/'],
    ...articles.map(a => [`/articles/${a.data.slug}/`, a.data.maj || a.data.date] as [string, string])
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, d]) => `  <url><loc>${new URL(p, base).href}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
};
