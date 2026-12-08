/* Côté serveur seulement (lit l'environnement de construction). */
import {POSTS} from './calendrier';

/* Le jour de référence est fixé au moment de la construction du site (reconstruit chaque jour).
   JOUR_DEMO permet de forcer un autre jour (avant le lancement du 23/11, la démo prenait le 27/11). *
/* La date du jour à Paris (la construction tourne en UTC chez Cloudflare). */
const aujourdhui = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Paris'}).format(new Date());
export const JOUR = process.env.JOUR_DEMO || (aujourdhui < '2026-11-23' ? '2026-11-27' : aujourdhui);
export const DEMO = JOUR !== aujourdhui;

export const publies = POSTS.filter(p => p.date <= JOUR).sort((a, b) => b.date.localeCompare(a.date));
export const aVenir = POSTS.filter(p => p.date > JOUR).sort((a, b) => a.date.localeCompare(b.date));
export const ordreArticles = [...publies, ...aVenir];
export const suggestion = publies.find(p => p.date === JOUR) || publies[0] || POSTS[0];
