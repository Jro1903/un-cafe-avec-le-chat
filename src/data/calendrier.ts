/* Extrait du calendrier de publication (Jro). Plus tard, l'usine régénère ce fichier à chaque post validé. */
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

export const POSTS: Post[] = [
  {id: 20, s: 'immo', date: '2026-11-23', titre: 'Paris : les meilleures notes énergétiques par tranche de prix', mot: 'Paris', ville: 'Paris', profil: 'Tous profils', min: 6},
  {id: 22, s: 'ia', date: '2026-11-24', titre: 'Avant le Black Friday : comparer deux offres et repérer une fausse promo', mot: 'PROMO', niveau: 1, type: 'Tuto', min: 5, slug: 'black-friday-fausse-promo'},
  {id: 24, s: 'histoire', date: '2026-11-25', titre: 'Infos du 25 novembre : des coiffeurs en colère et un record à 109 km/h', mot: '1901', annee: 1901, themes: ['Faits divers', 'Sciences et techniques', 'Société'], min: 4, slug: 'infos-25-novembre-1901'},
  {id: 25, s: 'ia', date: '2026-11-26', titre: 'Une tâche automatique qui chasse les bons plans chaque semaine', mot: 'BONS PLANS', niveau: 2, type: 'Tuto', min: 7},
  {id: 62, s: 'immo', date: '2026-11-27', titre: 'Lyon, spécial premier achat : 3 pépites à moins de 250 000 €', mot: 'Lyon', ville: 'Lyon', profil: 'Premier achat', budget: 250000, min: 6, slug: 'lyon-premier-achat'},
  {id: 26, s: 'ia', date: '2026-11-28', titre: 'Un agent qui trie tes mails commerciaux à ta place', mot: 'TRI', niveau: 3, type: 'Tuto', min: 9},
  {id: 27, s: 'immo', date: '2026-11-29', titre: 'Toulouse, spécial étudiants', mot: 'Toulouse', ville: 'Toulouse', profil: 'Étudiants', min: 6},
  {id: 28, s: 'ia', date: '2026-11-30', titre: 'Bien donner un document à l’IA', mot: 'DOCS', niveau: 1, type: 'Tuto', min: 5},
  {id: 29, s: 'histoire', date: '2026-12-01', titre: 'Infos du 1er décembre', mot: '1er déc.', themes: [], min: 4},
  {id: 30, s: 'ia', date: '2026-12-02', titre: 'Documents : Projets, Gems et NotebookLM', mot: 'PROJETS', niveau: 2, type: 'Tuto', min: 7},
  {id: 31, s: 'immo', date: '2026-12-03', titre: 'Bordeaux, spécial premier appart', mot: 'Bordeaux', ville: 'Bordeaux', profil: 'Premier achat', min: 6},
  {id: 32, s: 'ia', date: '2026-12-04', titre: 'Documents : Claude Code, Codex et IA locale', mot: 'LOCAL', niveau: 3, type: 'Tuto', min: 9},
  {id: 33, s: 'immo', date: '2026-12-05', titre: 'Nantes, spécial futurs parents', mot: 'Nantes', ville: 'Nantes', profil: 'Futurs parents', min: 6},
  {id: 34, s: 'ia', date: '2026-12-06', titre: 'Les news IA de la semaine', mot: 'NEWS', niveau: 1, type: 'News', min: 4},
  {id: 35, s: 'histoire', date: '2026-12-07', titre: 'Infos du 7 décembre', mot: '7 déc.', themes: [], min: 4},
  {id: 36, s: 'ia', date: '2026-12-08', titre: 'Repérer une arnaque par SMS ou par mail', mot: 'ARNAQUE', niveau: 1, type: 'Tuto', min: 5},
  {id: 37, s: 'immo', date: '2026-12-09', titre: 'Marseille, moins de 150 000 €', mot: 'Marseille', ville: 'Marseille', profil: 'Petit budget', budget: 150000, min: 6},
  {id: 39, s: 'immo', date: '2026-12-11', titre: 'Lille, spécial parents solos', mot: 'Lille', ville: 'Lille', profil: 'Parents solos', min: 6}
];

export const lienPost = (p: Post) => (p.slug ? `/articles/${p.slug}/` : null);
