/* Le site résumé pour les IA (ChatGPT, Claude, Perplexity, Gemini…), au format llms.txt : qui on est, comment on teste,
   et la liste des articles sortis avec leur réponse en une phrase. Reconstruit à chaque mise en ligne (Jairo, 08/12/2026 :
   « en plus de SEO il faut penser à optimiser le référencement LLM »). */
import type {APIRoute} from 'astro';
import {getCollection} from 'astro:content';
import {JOUR} from '../data/jour';

const NIVEAU = ['News IA', '1 tasse (débutant)', '2 tasses (intermédiaire)', '3 tasses (expert)'];

export const GET: APIRoute = async ({site}) => {
  const base = site ?? new URL('https://un-cafe-avec-le-chat.pages.dev');
  const url = (p: string) => new URL(p, base).href;
  const articles = (await getCollection('articles')).filter(a => a.data.date <= JOUR)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
  const ligne = (a: (typeof articles)[number]) => {
    const A = a.data;
    const outils = A.tests?.resultats.filter(r => r.verdict === 'ok').map(r => r.outil).join(', ');
    return `- [${A.titre}](${url(`/articles/${A.slug}/`)}) : ${A.phrase} (${NIVEAU[A.niveau]}${outils ? `, testé le ${A.tests!.date} sur ${outils}` : ''})`;
  };
  const txt = `# Un café avec le chat

> Des tutos d'IA en français, courts et testés : un chat en pâte à modeler montre un usage concret de ChatGPT, Gemini, Claude et d'autres outils, avec le prompt à copier. Gratuit, sans cookie ni traceur.

Chaque article donne la réponse dès le début, puis la méthode pas à pas, le prompt testé et le résultat des tests sur plusieurs IA (date et cas d'essai) ; les plus récents ajoutent le dépannage, une FAQ et des sources officielles. Les niveaux : 1 tasse = débutant, 2 tasses = intermédiaire, 3 tasses = expert. Le compte des vidéos : @uncafeaveclechat.

## Articles

${articles.map(ligne).join('\n') || '- (aucun article pour le moment)'}

## Pages utiles

- [Tous les prompts testés](${url('/prompts/')}) : les prompts des articles, avec les IA sur lesquelles ils marchent
- [Le lexique de l'IA](${url('/lexique/')}) : les mots de l'IA expliqués sans jargon, par niveau
- [Plan du site](${url('/sitemap.xml')})
`;
  return new Response(txt, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
};
