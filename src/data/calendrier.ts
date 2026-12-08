/* Le calendrier du site. calendrier.json est réécrit par Jro Productions à chaque publication et une fois par jour.
   Depuis le 03/12/2026, le café ne parle que d'IA : un sujet par jour en 1, 2 et 3 tasses, plus les News. */
import calendrier from './calendrier.json';
import fixe from './calendrier_fixe.json';
export type Serie = 'ia';

export interface Post {
  id: number;
  s: Serie;
  date: string; // AAAA-MM-JJ
  titre: string;
  mot: string;
  min: number;
  slug?: string; // présent quand l'article est rédigé
  niveau?: 1 | 2 | 3;
  type?: 'Tuto' | 'News';
  youtube?: string; // lien ou identifiant de la vidéo, quand elle est publiée
}

/* Les vidéos restent sur YouTube : le site ne fait qu'un lien (rien n'est chargé ici, aucun cookie). */
export const lienVideo = (y?: string) => !y ? null : /^https?:\/\//.test(y) ? y : `https://www.youtube.com/shorts/${encodeURIComponent(y)}`;
export const VIDEO_BIENTOT = 'La vidéo arrive bientôt sur YouTube. Le chat répète encore son texte.';

/* Le chat expert IA : sweat noir cC, tête unique (images dans /images/chat_ia/). */
export const CHAT = (nom: string) => `/images/chat_ia/${nom}.webp`;

export const SERIES: Record<Serie, {nom: string; long: string; img: string; bg: string}> = {
  ia: {nom: 'IA', long: 'Le chat expert IA', img: CHAT('repos'), bg: 'linear-gradient(150deg,#2f7560,#12302A)'}
};

/* Le niveau dit en clair : 1 tasse débutant, 2 tasses avancé, 3 tasses expert. */
export const NIVEAUX = {1: 'Débutant', 2: 'Avancé', 3: 'Expert'} as const;
export const estNews = (p: Post) => p.type === 'News';
export const etiquette = (p: Post) => (estNews(p) ? 'News' : p.niveau ? NIVEAUX[p.niveau] : 'IA');

/* Le calendrier de Jro, plus les posts écrits à la main (calendrier_fixe.json) qu'il ne connaît pas.
   Par sécurité, seuls les posts IA sont gardés si le calendrier en contient d'autres. */
const deJro = calendrier.posts as Post[];
export const POSTS = [...deJro, ...(fixe.posts as Post[]).filter(f => !deJro.some(p => p.id === f.id))].filter(p => p.s === 'ia');
export const MAJ: string = calendrier.maj;

export const lienPost = (p: Post) => (p.slug ? `/articles/${p.slug}/` : null);
