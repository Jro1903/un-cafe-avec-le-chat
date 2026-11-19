/* Côté serveur seulement (lit l'environnement de construction). */
import {POSTS} from './calendrier';

/* Le jour de référence est fixé au moment de la construction du site (reconstruit chaque jour).
   Avant le lancement du 23/11, on fait comme si on était le 27/11, le jour de l'épisode de Lyon. */
/* La date du jour à Paris (la construction tourne en UTC chez Cloudflare). */
const aujourdhui = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Paris'}).format(new Date());
export const JOUR = process.env.JOUR_DEMO || (aujourdhui < '2026-11-23' ? '2026-11-27' : aujourdhui);
export const DEMO = JOUR !== aujourdhui;

export const publies = POSTS.filter(p => p.date <= JOUR).sort((a, b) => b.date.localeCompare(a.date));
export const aVenir = POSTS.filter(p => p.date > JOUR).sort((a, b) => a.date.localeCompare(b.date));
export const ordreArticles = [...publies, ...aVenir];
export const suggestion = publies.find(p => p.date === JOUR) || publies[0] || POSTS[0];
