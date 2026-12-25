<div data-schema="contexte"></div>

Le premier reproche d'un client : « Elle ne connaît pas notre entreprise. » Normal. Une IA ne sait que ce qu'elle a sous les yeux. Le métier consiste à lui donner la bonne page, au bon moment, sans lui donner toute l'armoire.

## Trois façons de donner du savoir

| Méthode | Principe | Quand | Limite |
|---|---|---|---|
| Coller ou joindre | Le document entier est dans la conversation | Un ou quelques documents | À refaire à chaque fois |
| Projet | Documents et consignes permanentes, partagés ou non | Un client, un dossier, une équipe | Quelqu'un doit tenir la base à jour |
| RAG | On cherche les passages utiles, puis on les donne au modèle | Des centaines de documents, des droits d'accès | Il faut un vrai projet : qualité, droits, évaluation |

Et l'**entraînement sur mesure** (fine-tuning) ? Il sert à changer un comportement ou un style de façon stable. C'est rarement la bonne réponse à « connaître nos documents », parce qu'il faut recommencer à chaque mise à jour. Beaucoup de clients demandent un fine-tuning alors qu'ils ont besoin d'un RAG, ou d'un simple projet bien rangé.

## Le RAG, sans jargon

RAG signifie génération augmentée par la recherche. Quatre étapes :

1. **Découper** les documents en passages.
2. **Indexer** ces passages pour les retrouver par le sens ou par les mots.
3. **Chercher** les plus proches de la question.
4. **Répondre** à partir de ces passages, en citant la source.

L'image à utiliser en salle : c'est un examen **à livre ouvert**. L'élève n'a pas appris le livre, il sait trouver la page. S'il ouvre la mauvaise page, il répond faux avec aplomb.

Essaie le mécanisme ci-dessous. Le moteur de recherche est réel, il tourne dans ton navigateur. Les documents du cabinet Arvenne sont fictifs.

<div data-labo="rag"></div>

## Pourquoi un RAG échoue

Presque jamais à cause du modèle. Cherche dans cet ordre :

1. **Les documents** : périmés, contradictoires, scannés de travers, en trois versions.
2. **Le découpage** : un tableau coupé en deux, un titre séparé de son contenu.
3. **La recherche** : le vocabulaire du salarié n'est pas celui du document. Il dit « congé paternité », le texte dit « congé de paternité et d'accueil de l'enfant ».
4. **Les droits** : l'outil répond avec un document que la personne ne devrait pas voir.
5. **La consigne** : personne n'a dit au modèle de répondre « je ne trouve pas ».

Phrase à garder : **un RAG ne répare pas une documentation en désordre, il l'expose.**

## Préparer une base documentaire

- Un propriétaire par document, avec une date de révision.
- Une seule version en vigueur. Les anciennes sortent de la base.
- Des titres explicites et des textes sélectionnables.
- Une liste de 20 vraies questions d'utilisateurs, avec la réponse attendue. C'est ton jeu de test, tu le réutilises au module 19.

<section class="cas">

### Cas pratique : l'assistant du cabinet Arvenne

**Fil rouge.** Arvenne est un cabinet d'expertise comptable fictif : 45 collaborateurs, 3 sites, Microsoft 365. Les associés veulent « une IA qui répond aux questions internes ».

**Livrable :** un projet monté dans l'outil de ton choix, et une page de résultats.

1. Écris 6 documents courts (congés, frais, clôture, accueil client, télétravail, charte). Glisse volontairement deux versions contradictoires du même document.
2. Crée un projet avec ces documents et une consigne : citer le document, dire quand l'information manque.
3. Pose 15 questions : 10 dont la réponse existe, 3 sans réponse, 2 sur la contradiction.
4. Note chaque réponse : juste, fausse, ou « ne sait pas » à raison.

**Tu as réussi si** l'assistant avoue son ignorance sur les 3 questions sans réponse **et** signale la contradiction. S'il échoue, corrige d'abord les documents, ensuite la consigne.

</section>
