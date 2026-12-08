/* Les articles arrivent de l'usine en JSON, un fichier par post. Le schéma bloque la construction si un champ manque.
   Depuis le 03/12/2026, seule la série IA existe (anciens articles Immo et Histoire : archives/articles/). */
import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';

/* la source d'un conseil peut être sans lien (« conseil de bon sens ») */
const source = z.object({nom: z.string(), url: z.string().url().optional()});
const conseil = z.object({
  titre: z.string(),
  texte: z.array(z.string()).min(1),
  chat: z.string(),
  source
});
const commun = {
  slug: z.string(),
  id: z.number().int(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  titre: z.string(),
  sous_titre: z.string(),
  minutes: z.number().int().positive(),
  mot_cle: z.string(),
  video: z.object({duree: z.string().default(''), decor: z.enum(['matin', 'jour', 'soir', 'nuit']).default('jour'), youtube: z.string().optional()}),
  chapo: z.string(),
  resume: z.array(z.tuple([z.string(), z.string()])).min(1),
  chat_intro: z.string(),
  phrase: z.string(),
  suivant: z.number().int().optional()
};

const ia = z.object({
  ...commun,
  serie: z.literal('ia'),
  niveau: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  probleme: z.string(),
  etapes: z.array(z.object({titre: z.string(), texte: z.string()})).min(1),
  prompt: z.string().optional(),
  outils: z.string().optional(),
  depot: z.object({nom: z.string(), url: z.string().url(), licence: z.string(), verifie: z.string()}).optional(),
  tests: z.object({
    date: z.string(), cas: z.string(),
    resultats: z.array(z.object({outil: z.string(), verdict: z.enum(['ok', 'non_teste', 'ko']), note: z.string()}))
  }).optional(),
  conseil
});

export const collections = {
  articles: defineCollection({
    loader: glob({pattern: '*.json', base: './src/content/articles'}),
    schema: ia
  })
};
