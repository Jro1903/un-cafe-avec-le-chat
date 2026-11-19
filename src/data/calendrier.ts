/* Le calendrier du site. calendrier.json est réécrit par Jro Productions à chaque publication et une fois par jour. */
import calendrier from './calendrier.json';
export type Serie = 'immo' | 'ia' | 'histoire';

export interface Post {
  id: number;
  s: Serie;
  date: string; // AAAA-MM-JJ
  titre: string;
  mot: string;
  min: number;
  slug?: string; // présent quand l'article est rédigé
  ville?: string;
  profil?: string;
  budget?: number;
  niveau?: 1 | 2 | 3;
  type?: 'Tuto' | 'News';
  annee?: number;
  themes?: string[];
}

export const SERIES: Record<Serie, {nom: string; long: string; img: string; bg: string}> = {
  immo: {nom: 'Immo', long: 'Les pépites immo', img: '/images/perso/chat_immo.webp', bg: 'linear-gradient(150deg,#3576d6,#163e7d)'},
  ia: {nom: 'IA', long: 'Le chat expert IA', img: '/images/perso/chat_ia.webp', bg: 'linear-gradient(150deg,#2f7560,#12302A)'},
  histoire: {nom: 'Histoire', long: 'Les infos d’il y a cent ans', img: '/images/perso/chat_histoire.webp', bg: 'linear-gradient(150deg,#c0462f,#6B4226)'}
};

export const POSTS = calendrier.posts as Post[];
export const MAJ: string = calendrier.maj;

export const lienPost = (p: Post) => (p.slug ? `/articles/${p.slug}/` : null);
