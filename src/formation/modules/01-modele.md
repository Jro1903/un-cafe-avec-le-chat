<div data-schema="modele"></div>

Un formateur IA se fait démasquer sur une question simple : « Mais concrètement, il fait quoi, ton ChatGPT ? » Si ta réponse contient « il comprend », « il cherche dans sa base » ou « c'est magique », la salle le sent. Ce module te donne une explication juste, tenable en deux minutes.

## L'explication en quatre phrases

1. Un grand modèle de langage (LLM) découpe ton texte en petits morceaux, les **tokens**.
2. Il calcule, pour la suite, une probabilité pour chaque token possible.
3. Il en choisit un, l'ajoute au texte, et recommence jusqu'à la fin.
4. Ces probabilités viennent d'un entraînement sur d'énormes volumes de textes, puis d'un réglage avec des retours humains et des exercices corrigés automatiquement.

C'est tout. Le reste (raisonnement, outils, agents) se construit au-dessus de cette mécanique.

<div data-labo="temperature"></div>

## Les six mots à maîtriser

| Mot | Ce que c'est | Ce que ça change pour un client |
|---|---|---|
| Token | Un morceau de mot. En français, compte grossièrement 1 token pour 3 à 4 caractères | Le prix d'une API et la taille des documents se comptent en tokens |
| Entraînement | La phase où le modèle apprend. Elle s'arrête à une date | Sans recherche web, il ignore ce qui s'est passé après |
| Inférence | Le moment où il te répond | Ta conversation ne modifie pas le modèle en direct |
| Fenêtre de contexte | Tout ce que le modèle a sous les yeux au moment de répondre | Ce qui n'y est pas n'existe pas pour lui |
| Température | Le réglage du hasard dans le choix du token | Deux réponses différentes à la même question, c'est normal |
| Multimodal | Capable de traiter aussi image, son, vidéo | On peut lui donner une photo de facture, pas seulement du texte |

## La confusion à ne jamais laisser passer

**Mémoire, contexte et entraînement sont trois choses différentes.** C'est la source d'une grande partie des peurs et des erreurs en entreprise.

- **Contexte** : ce qui est dans la conversation en cours. Disparaît avec elle.
- **Mémoire** : une fonction du produit, qui note des informations et les réinjecte dans le contexte plus tard. Le modèle n'a rien appris.
- **Entraînement** : la modification du modèle lui-même. Selon le contrat, tes données peuvent y servir ou non. C'est une question de conditions d'utilisation, jamais de magie.

Quand un participant demande « est-ce que l'IA va apprendre mes données ? », il pose en réalité trois questions. Sépare-les, puis réponds à chacune.

## Et les modèles qui « raisonnent » ?

Les modèles récents produisent d'abord un travail intermédiaire avant de répondre : ils décomposent, testent, se corrigent. Ils sont nettement meilleurs en logique, en calcul et en code. Ils restent faillibles, et ils peuvent se tromper avec un raisonnement très bien écrit. Formule utile en salle : **« il a plus de brouillon, il n'a pas plus de responsabilité »**.

## Le moteur et la voiture

Ne confonds pas le **modèle** (le moteur : une version de Claude, de GPT, de Gemini) et le **produit** (la voiture : l'application avec ses fichiers, sa recherche web, ses connecteurs, ses droits d'accès). La plupart des plaintes de clients visent la voiture : mauvais réglage, mauvais abonnement, fonction désactivée par la DSI. Un bon formateur diagnostique ça en trente secondes.

<section class="cas">

### Cas pratique : le test des deux minutes

**Livrable :** un enregistrement audio de deux minutes maximum où tu expliques un LLM à une comptable de 55 ans qui se méfie.

1. Écris trois idées, pas un texte.
2. Enregistre-toi au téléphone, d'une traite.
3. Réécoute et compte chaque mot que cette comptable ne connaîtrait pas.
4. Recommence jusqu'à zéro mot inexpliqué.

**Tu as réussi si** une personne de ton entourage, non technique, peut te réexpliquer l'idée le lendemain. Pas le jour même : le lendemain.

<details><summary>Exemple de réponse solide</summary>

« Tu connais la saisie automatique de ton téléphone ? Elle propose le mot suivant. ChatGPT fait la même chose, avec une version entraînée sur une quantité énorme de textes. À force, pour deviner la suite, il a dû capter la grammaire, le ton, beaucoup de connaissances. Mais il cherche la suite la plus plausible, pas la vérité. Donc il est excellent pour rédiger, reformuler, structurer. Et quand il te donne un chiffre ou un article de loi, tu vérifies, comme avec un stagiaire brillant qui n'ose pas dire qu'il ne sait pas. »

Limite à connaître : l'image de la saisie automatique est bonne pour démarrer, mais elle sous-estime les modèles actuels. Si on te le fait remarquer, dis oui, et parle du raisonnement et des outils.

</details>
</section>
