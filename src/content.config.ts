/* Les articles arrivent de l'usine en JSON, un fichier par post. Le schéma bloque la construction si un champ manque. */
import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';

const lien = z.object({nom: z.string(), url: z.string().url()});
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

const immo = z.object({
  ...commun,
  serie: z.literal('immo'),
  pepites: z.array(z.object({
    type: z.string(), surface: z.string(), prix: z.string(), lieu: z.string(),
    details: z.array(z.tuple([z.string(), z.string()])),
    dpe: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G']).optional(),
    ges: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G']).optional(),
    atouts: z.array(z.string()).min(1),
    chat: z.string(),
    source: z.object({site: z.string(), vendeur: z.string().optional(), url: z.string().url()}),
    verifiee: z.string(),
    statut: z.enum(['en_ligne', 'partie'])
  })).min(1),
  conseil,
  checklist: z.object({titre: z.string(), items: z.array(z.string()).min(1)}).optional(),
  avertissement: z.string()
});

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

const histoire = z.object({
  ...commun,
  serie: z.literal('histoire'),
  annee: z.number().int(),
  infos: z.array(z.object({rang: z.string(), rubrique: z.string(), titre: z.string(), texte: z.string(), chat: z.string(), theme: z.string()})).length(3),
  sources: z.object({texte: z.string(), liens: z.array(lien).min(1)})
});

export const collections = {
  articles: defineCollection({
    loader: glob({pattern: '*.json', base: './src/content/articles'}),
    schema: z.discriminatedUnion('serie', [immo, ia, histoire])
  })
};
