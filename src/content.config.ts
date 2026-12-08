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

/* Les rubriques de Cerbère, le rédacteur des articles (agent Hermès, 08/12/2026) : toutes facultatives,
   pour que les anciens articles restent valides. Le code de l'usine (usine/article_cerbere.py) vérifie le même format. */
const cerbere = {
  /* 1 à 3 mots-clés du titre mis en couleur sur l'image de partage ; sinon pris dans seo.mot_cle */
  mots_couleur: z.array(z.string()).max(3).optional(),
  seo: z.object({titre: z.string().max(70), description: z.string().max(170), mot_cle: z.string(), variantes: z.array(z.string()).default([])}).optional(),
  avant: z.object({outil: z.string(), cout: z.string(), temps: z.string(), materiel: z.string().optional()}).optional(),
  depannage: z.array(z.object({probleme: z.string(), solution: z.string()})).optional(),
  exercice: z.string().optional(),
  a_retenir: z.array(z.string()).optional(),
  faq: z.array(z.object({q: z.string(), r: z.string()})).optional(),
  sources: z.array(source).optional(),
  ecrit_par: z.string().optional(),
  /* le jour où l'article a été retouché (date de mise à jour pour Google et les IA) */
  maj: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  /* les intertitres (H2) propres à l'article, écrits par Cerbère : ils disent le sujet à Google et aux IA.
     Une rubrique sans intertitre garde son titre habituel (« Le problème »…). Le sommaire garde les titres courts. */
  intertitres: z.object({
    probleme: z.string(), avant: z.string(), methode: z.string(), prompt: z.string(), outils: z.string(),
    tests: z.string(), depannage: z.string(), conseil: z.string(), exercice: z.string(), faq: z.string()
  }).partial().optional(),
  /* le schéma « En un coup d'œil » en haut de l'article (Jairo, 08/12 : « beaucoup ne liront pas l'article complet ») :
     etapes = 2 à 5 cases reliées par des flèches ; avant_apres = avant, le geste, après */
  diagramme: z.object({
    titre: z.string(),
    type: z.enum(['etapes', 'avant_apres']),
    blocs: z.array(z.object({titre: z.string(), texte: z.string()})).min(2).max(5),
    chute: z.string().optional()
  }).optional()
};

const ia = z.object({
  ...commun,
  ...cerbere,
  serie: z.literal('ia'),
  niveau: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]), // 0 : une News
  probleme: z.string(),
  etapes: z.array(z.object({titre: z.string(), texte: z.string(), resultat: z.string().optional()})).min(1),
  prompt: z.string().optional(),
  outils: z.string().optional(),
  depot: z.object({nom: z.string(), url: z.string().url(), licence: z.string(), verifie: z.string()}).optional(),
  tests: z.object({
    date: z.string(), cas: z.string(),
    resume: z.string().optional(), // le résultat commun à toutes les IA, dit une seule fois sous le tableau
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
