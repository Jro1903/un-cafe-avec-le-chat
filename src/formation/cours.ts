/* La formation IA : la fiche de chaque module (vidéos, quiz).
   Le texte des modules est dans modules/NN-*.md. Les identifiants servent à la progression gardée
   dans le navigateur : ne pas les renommer. Dans les quiz, `b` est l'indice de la bonne réponse
   (l'ordre est mélangé à l'affichage). */
export interface Video { id: string; titre: string; langue: 'FR' | 'EN'; pourquoi: string }
export interface Question { q: string; r: string[]; b: number; e: string }
export interface Module { id: string; n: number; fichier: string; titre: string; court: string; phase: number; duree: string; objectif: string; videos: Video[]; quiz: Question[] }

export const PHASES = ['Comprendre et utiliser', 'Construire', 'Transmettre'];

/* Modules prévus mais pas encore écrits : [numéro, partie, titre]. Les numéros sont définitifs. */
export const A_VENIR: [number, number, string][] = [
  [11, 1, 'Coder avec Claude : brief, relecture, tests'],
  [12, 1, 'Mettre un site en ligne'],
  [13, 1, 'Créer une application avec une base de données'],
  [14, 1, 'Relier des outils : API et automatisations'],
  [17, 1, 'Sécuriser son projet'],
];

export const MODULES: Module[] = [
  {
    id: 'modele', n: 1, fichier: '01-modele', phase: 0, duree: '2 h', court: 'Le modèle',
    titre: 'Ce que fait vraiment une IA générative',
    objectif: 'Expliquer un LLM en deux minutes à une personne non technique, sans dire une seule chose fausse.',
    videos: [
      {id: '7ell8KEbhJo', titre: 'Ce qui se cache derrière le fonctionnement de ChatGPT, ScienceEtonnante', langue: 'FR', pourquoi: 'La base scientifique, en français.'},
      {id: 'LPZh9BOjkQs', titre: 'Large Language Models explained briefly, 3Blue1Brown', langue: 'EN', pourquoi: 'Court et très visuel. Active les sous-titres.'},
      {id: 'EWvNQjAaOHw', titre: 'How I use LLMs, Andrej Karpathy', langue: 'EN', pourquoi: 'Long. Pour voir un expert travailler avec ces outils.'},
    ],
    quiz: [
      {q: 'Un participant te dit : « J\'ai corrigé ChatGPT hier, donc maintenant il sait. » Que réponds-tu ?', r: ['La correction vaut dans la conversation, ou via la mémoire du produit, mais le modèle n\'est pas modifié en direct', 'Oui, chaque conversation corrige le modèle, et tous les autres utilisateurs en profitent', 'Oui, mais seulement avec un abonnement payant, qui réserve un modèle à chaque client', 'Non, un modèle oublie toujours tout, même quand la mémoire du produit est activée'], b: 0, e: 'Contexte, mémoire et entraînement sont trois choses distinctes. La mémoire réinjecte des notes, elle ne modifie pas le modèle.'},
      {q: 'Que calcule un LLM à chaque étape ?', r: ['La réponse vraie la plus proche dans une base', 'La probabilité de chaque token pour la suite', 'La moyenne des pages web sur le sujet', 'Le nombre de sources d\'accord entre elles'], b: 1, e: 'Il prédit une suite plausible. Il n\'y a pas de base de réponses vraies à l\'intérieur.'},
      {q: 'Pourquoi deux réponses diffèrent-elles pour la même question ?', r: ['Le modèle a été mis à jour entre-temps', 'Il y a une part de tirage dans le choix des tokens', 'Il se lasse de répéter', 'La première réponse était forcément fausse'], b: 1, e: 'Le tirage dépend de réglages comme la température. C\'est normal, et ça ne dit rien de la justesse.'},
      {q: 'Le client dit : « GPT est nul, il ne sait pas ouvrir nos fichiers. » Quel est ton premier diagnostic ?', r: ['Passer au modèle le plus récent, plus puissant sur les fichiers', 'Entraîner un modèle sur mesure avec leurs propres fichiers', 'Reprendre la formation, car les demandes sont mal rédigées', 'Vérifier l\'offre, les réglages et les droits du produit'], b: 3, e: 'Moteur ou voiture ? Le modèle est rarement en cause quand une fonction manque.'},
      {q: 'Que change un modèle qui « raisonne » ?', r: ['Il calcule sans erreur, car il vérifie chaque étape avant de te répondre', 'Il comprend le sens du texte, là où les anciens modèles prédisaient seulement', 'Il produit un travail intermédiaire, est plus fort en logique, et reste faillible', 'Il consulte des sources en ligne à chaque étape, donc ses réponses sont vérifiées'], b: 2, e: 'Plus de brouillon, pas plus de responsabilité.'},
    ],
  },
  {
    id: 'limites', n: 2, fichier: '02-limites', phase: 0, duree: '2 h', court: 'Les limites',
    titre: 'Savoir où ça casse',
    objectif: 'Repérer une erreur d\'IA et fixer une règle de vérification proportionnée au risque.',
    videos: [
      {id: 'aS2pMKxs-mQ', titre: 'Hallucinations IA expliquées : pourquoi les LLM inventent', langue: 'FR', pourquoi: 'Pour consolider l\'explication.'},
      {id: 'O0sHAV4uRCA', titre: 'The Jagged Frontier of AI at Work, par Ethan Mollick', langue: 'EN', pourquoi: 'L\'idée de frontière irrégulière, par l\'un des auteurs de l\'étude.'},
    ],
    quiz: [
      {q: 'Quelle demande a le plus fort risque d\'hallucination ?', r: ['Reformuler un paragraphe de contrat dans un français plus simple et plus court', 'Donner cinq décisions de justice sur un point rare, avec leurs références', 'Proposer dix titres d\'article à partir d\'un texte que tu viens de coller', 'Résumer un compte rendu de trois pages, en gardant les décisions et les dates'], b: 1, e: 'Précis, rare et sans document fourni : les trois facteurs réunis.'},
      {q: 'Que montre l\'étude menée avec 758 consultants ?', r: ['L\'IA améliore la vitesse et la qualité sur toutes les tâches de conseil testées', 'L\'IA aide dans sa zone de compétence et peut dégrader les résultats en dehors', 'L\'IA aide surtout les meilleurs, et les moins expérimentés n\'y gagnent presque rien', 'L\'IA accélère le travail partout, mais la qualité baisse dans la plupart des cas'], b: 1, e: 'C\'est la frontière irrégulière. Hors zone, les utilisateurs d\'IA ont eu 19 points de bonnes réponses en moins.'},
      {q: 'L\'IA te donne une référence. Quelle vérification compte vraiment ?', r: ['Lui demander si elle est sûre', 'Lui demander de noter sa confiance sur 10', 'Ouvrir la source et retrouver le passage', 'Poser la même question à une autre IA'], b: 2, e: 'Les trois autres peuvent t\'alerter, jamais prouver. Seule la source prouve.'},
      {q: 'Quelle est la leçon de l\'affaire Air Canada ?', r: ['L\'entreprise répond des informations données par son chatbot', 'L\'éditeur du modèle répond des erreurs de ses clients', 'Le client doit vérifier sur le site avant d\'acheter', 'Une mention « réponse d\'IA » suffit à protéger l\'entreprise'], b: 0, e: 'Le tribunal a rejeté l\'idée que le chatbot serait une entité à part.'},
      {q: 'Quelle consigne de vérification sera réellement suivie ?', r: ['Relisez chaque réponse avec attention et esprit critique avant de vous en servir', 'Vérifiez toutes les affirmations de l\'IA, sans exception, avec deux sources', 'Demandez à l\'IA de contrôler sa propre réponse, puis de vous donner un niveau de confiance', 'Pour tout chiffre envoyé à un client, retrouvez-le dans la source et notez laquelle'], b: 3, e: 'Une règle utile dit quand, quoi et comment. Les autres sont des vœux.'},
    ],
  },
  {
    id: 'demander', n: 3, fichier: '03-demander', phase: 0, duree: '3 h', court: 'Le brief',
    titre: 'Écrire une demande comme un brief',
    objectif: 'Obtenir un résultat exploitable, puis expliquer à un débutant pourquoi il est meilleur.',
    videos: [
      {id: 'ysPbXH0LpIE', titre: 'Prompting 101, Code w/ Claude, Anthropic', langue: 'EN', pourquoi: 'Un prompt amélioré pas à pas par l\'équipe d\'Anthropic. Environ 24 minutes.'},
    ],
    quiz: [
      {q: 'Quel ajout améliore le plus souvent une demande floue ?', r: ['« Tu es un expert mondial avec 20 ans de métier »', '« C\'est très important pour ma carrière »', 'Un exemple de résultat réussi et le contexte', 'Une liste de tout ce qu\'il ne faut pas faire'], b: 2, e: 'L\'exemple montre ce que dix adjectifs n\'arrivent pas à dire.'},
      {q: 'Après trois corrections, la réponse reste mauvaise. Que fais-tu ?', r: ['Je corrige une quatrième fois, en listant tout ce qui ne va pas', 'Je demande au modèle d\'évaluer sa réponse et de recommencer', 'Je repars dans une nouvelle conversation avec un meilleur brief', 'J\'en conclus que cette tâche dépasse les capacités de l\'IA'], b: 2, e: 'Les essais ratés restent dans le contexte et polluent la suite.'},
      {q: 'Que couvre « Discerner » dans le cadre des 4D ?', r: ['Choisir ce qu\'on délègue', 'Rédiger la consigne', 'Évaluer de façon critique ce que l\'IA produit', 'Assumer la responsabilité de l\'usage'], b: 2, e: 'Déléguer, Décrire, Discerner, Diligence. La consigne n\'est qu\'un quart de la compétence.'},
      {q: 'Quel critère est exploitable ?', r: ['« Un ton professionnel, clair et adapté à un directeur financier »', '« Trois risques maximum, chacun relié à une clause du contrat »', '« Une synthèse percutante, qui va droit à l\'essentiel »', '« Ni trop long ni trop court, avec les points importants »'], b: 1, e: 'On peut vérifier s\'il est respecté. C\'est la définition d\'un critère.'},
      {q: 'Pourquoi expliquer la raison d\'une contrainte ?', r: ['Le modèle peut alors traiter des cas que tu n\'avais pas prévus', 'Le modèle consomme moins de tokens pour la respecter', 'Le modèle donne alors plus de poids à la politesse de la demande', 'Le modèle ne peut plus halluciner sur ce point précis'], b: 0, e: 'La raison généralise. « Lu à voix haute » entraîne phrases courtes, pas de sigles, pas de tableaux.'},
    ],
  },
  {
    id: 'outils', n: 4, fichier: '04-outils', phase: 0, duree: '3 h', court: 'Les outils',
    titre: 'Se repérer dans les outils de fin 2026',
    objectif: 'Recommander un outil à un client avec une méthode, et créer une skill réutilisable.',
    videos: [
      {id: 'nHXND_R4Jy8', titre: 'Claude IA : le tutoriel facile pour débutant', langue: 'FR', pourquoi: 'Projets, skills et automatisation. L\'interface a pu changer depuis.'},
      {id: 'fOxC44g8vig', titre: 'Claude Agent Skills Explained', langue: 'EN', pourquoi: 'Le principe d\'une skill en quelques minutes.'},
    ],
    quiz: [
      {q: 'Un client Enterprise veut une formation « créer ses GPTs personnalisés ». Quelle réponse est à jour ?', r: ['C\'est le bon choix : les GPTs restent la brique recommandée pour partager un savoir-faire en entreprise', 'C\'est trop tard : ChatGPT ne permet plus aucune personnalisation, mieux vaut changer d\'éditeur', 'C\'est possible, à condition de passer d\'abord par une formation au développement et à l\'API', 'OpenAI les retire au profit des plugins et des skills : formons plutôt à écrire une procédure réutilisable'], b: 3, e: 'Le retrait est engagé fin 2026, avec des reports possibles. Vérifie toujours la date propre à l\'espace du client.'},
      {q: 'Qu\'est-ce qui déclenche une skill au bon moment ?', r: ['Un nom court, facile à retenir et sans accent', 'Un grand nombre d\'exemples dans les fichiers', 'Une consigne ferme : « utilise toujours cette skill »', 'Une description claire de quand l\'utiliser'], b: 3, e: 'L\'assistant lit la description pour décider de la charger.'},
      {q: 'Quelle est la première question pour choisir un outil ?', r: ['Quel modèle est premier aux classements, et dans quelle catégorie ?', 'Quel budget par personne avez-vous, et pour combien de mois ?', 'Dans quel environnement travaillez-vous et quelles tâches comptent ?', 'Quel outil vos concurrents utilisent-ils, et depuis quand ?'], b: 2, e: 'Le meilleur outil est celui qui s\'insère dans le travail réel et les contraintes du client.'},
      {q: 'Avant de déployer Copilot, que faut-il vérifier en priorité ?', r: ['Le nombre de licences et leur répartition', 'Les droits d\'accès aux fichiers existants', 'Le niveau des salariés en rédaction de prompts', 'La version de Word installée sur les postes'], b: 1, e: 'Copilot respecte les droits de l\'utilisateur. S\'ils sont trop larges, il rend le problème visible.'},
      {q: 'Quelle différence compte le plus entre offre gratuite et offre professionnelle ?', r: ['Le contrat sur les données et l\'administration', 'La puissance du modèle et le nombre de messages', 'La qualité de l\'interface et l\'absence de publicité', 'L\'accès à la voix, aux images et à la vidéo'], b: 0, e: 'Réutilisation, conservation, gestion des comptes, journalisation : c\'est là que se joue le risque.'},
    ],
  },
  {
    id: 'contexte', n: 5, fichier: '05-contexte', phase: 0, duree: '3 h', court: 'Le contexte',
    titre: 'Donner à l\'IA le savoir de l\'entreprise',
    objectif: 'Choisir entre document joint, projet et RAG, et diagnostiquer un assistant qui répond mal.',
    videos: [
      {id: 'qUHEUXwr_J8', titre: 'Comprendre le RAG, adapter l\'IA à ses documents', langue: 'FR', pourquoi: 'Le mécanisme expliqué, à regarder après l\'atelier.'},
      {id: '13cC_eT23CQ', titre: 'Qu\'est-ce que le RAG (Retrieval Augmented Generation) ?', langue: 'FR', pourquoi: 'Une seconde explication, pour comparer deux façons d\'enseigner la même idée.'},
    ],
    quiz: [
      {q: 'Un client veut que l\'IA réponde selon 600 procédures mises à jour chaque mois. Que proposes-tu d\'abord ?', r: ['Un RAG, après tri des documents et des droits', 'Un fine-tuning, refait après chaque mise à jour', 'Un prompt très détaillé qui résume les procédures', 'Un projet où l\'on colle les 600 documents d\'un coup'], b: 0, e: 'Beaucoup de documents, des changements, des droits : c\'est le terrain du RAG. Le tri vient avant.'},
      {q: 'L\'assistant donne l\'ancien montant des frais. Quelle est la cause la plus probable ?', r: ['Le modèle a été entraîné avant le changement', 'La température est réglée trop haut', 'La question manque de contexte sur le salarié', 'L\'ancienne version est restée dans la base'], b: 3, e: 'Commence toujours par les documents.'},
      {q: 'Quelle image décrit le mieux un RAG ?', r: ['Un élève qui a appris le manuel par cœur', 'Un examen à livre ouvert', 'Un moteur de recherche sans IA', 'Une sauvegarde de documents'], b: 1, e: 'Il cherche la page, puis répond. Mauvaise page, mauvaise réponse.'},
      {q: 'Quel test est indispensable pour un assistant documentaire ?', r: ['Des questions très longues, avec plusieurs parties', 'Des questions posées dans une autre langue', 'Des questions sans réponse dans les documents', 'La même question vingt fois, pour voir la variation'], b: 2, e: 'Un bon assistant sait dire qu\'il ne trouve pas.'},
      {q: 'À quoi sert surtout un fine-tuning ?', r: ['À ajouter les nouveautés de la semaine', 'À stabiliser un comportement ou un style', 'À réduire les droits d\'accès', 'À citer les sources'], b: 1, e: 'Pour des connaissances qui changent, on donne des documents, on ne réentraîne pas.'},
    ],
  },
  {
    id: 'images', n: 6, fichier: '06-images', phase: 0, duree: '4 h', court: 'Les images',
    titre: 'Créer des images, des vidéos et des voix',
    objectif: 'Diriger une série de visuels cohérente et vérifier les droits avant de publier.',
    videos: [
      {id: 'tdelUss-5hY', titre: 'Comment ces IA inventent-elles des images ?, ScienceEtonnante', langue: 'FR', pourquoi: 'Le principe de la diffusion, expliqué avec rigueur.'},
      {id: 'k_nyfu3H4IU', titre: 'Créer des vidéos IA en 2026, guide complet, Antony Nonis', langue: 'FR', pourquoi: 'Pour voir une production du début à la fin. Garde la méthode, pas la liste d\'outils.'},
      {id: '1_GSFapOfGs', titre: 'Les fausses voix générées par l\'IA, arme des arnaqueurs, TF1 INFO', langue: 'FR', pourquoi: 'Trois minutes à montrer à un client qui sous-estime le risque.'},
    ],
    quiz: [
      {q: 'Quelle demande donnera l\'image la plus maîtrisée ?', r: ['« Photo ultra réaliste et professionnelle d\'un atelier, 8K, chef-d\'œuvre »', '« Plan moyen d\'un menuisier, contre-jour chaud, vide à gauche »', '« Magnifique artisan passionné, belle lumière, ambiance chaleureuse et moderne »', '« Une image qui donne envie de venir travailler chez nous, très qualitative »'], b: 1, e: 'Sujet, cadrage, lumière, composition. Les autres décrivent un jugement, pas une image.'},
      {q: 'Un client veut une fausse photo réaliste de son équipe pour sa page « Qui sommes-nous ». Que proposes-tu ?', r: ['De la publier avec des prénoms inventés, pour ne léser aucun salarié', 'De la publier sans mention, puisque aucune personne réelle n\'y figure', 'De vraies photos, et l\'IA pour les décors et les déclinaisons', 'De la rendre légèrement floue, pour que personne ne soit reconnaissable'], b: 2, e: 'Le visiteur croirait rencontrer ces gens. Une mention légaliserait peut-être l\'image, elle ne réparerait pas la confiance.'},
      {q: 'Que demande l\'article 50 de l\'AI Act à qui publie un hypertrucage ?', r: ['D\'obtenir une autorisation de la Commission européenne avant diffusion', 'De conserver la demande d\'origine pendant une durée de cinq ans', 'De n\'utiliser que des outils dont le siège est situé en Europe', 'De signaler que le contenu a été généré ou manipulé'], b: 3, e: 'Applicable depuis le 2 août 2026. L\'accord de la personne représentée est une autre obligation, qui s\'ajoute.'},
      {q: 'Comment garder une série de six images cohérente ?', r: ['Fixer lumière, palette et cadrage, puis varier le sujet', 'Demander les six images dans une même longue phrase', 'Choisir un seul artiste connu et demander son style', 'Générer cent images et retenir les six plus proches'], b: 0, e: 'Une série tient par ce qui ne change pas. Copier un artiste pose en plus un problème de droits.'},
      {q: 'Un appel urgent, avec la voix du dirigeant, demande un virement. Quelle est la bonne règle ?', r: ['Poser une question personnelle, à laquelle seule cette personne sait répondre', 'Raccrocher, puis rappeler sur le numéro déjà connu', 'Écouter attentivement les respirations et les fins de phrase', 'Demander un message écrit de confirmation, envoyé par l\'appelant'], b: 1, e: 'On change de canal, et c\'est toi qui appelles. Une réponse personnelle se trouve en ligne, un message se falsifie.'},
    ],
  },
  {
    id: 'donnees', n: 7, fichier: '07-donnees', phase: 0, duree: '4 h', court: 'Les données',
    titre: 'Analyser des données et mesurer un résultat',
    objectif: 'Annoncer un gain avec sa méthode, son nombre de cas et sa limite.',
    videos: [
      {id: 'ch1_DRXSSv0', titre: 'Moyenne et médiane : l\'exemple des salaires en France, La finance pour tous', langue: 'FR', pourquoi: 'Moins de deux minutes, et l\'exemple marche dans toutes les salles.'},
      {id: 'o_yns1jHS98', titre: 'J\'ai testé Claude dans Excel, Elliott Pierret', langue: 'FR', pourquoi: 'Pour voir l\'outil travailler. Refais toi-même un des calculs montrés.'},
    ],
    quiz: [
      {q: 'Neuf durées : huit sous 10 minutes, une de 58. Quel chiffre décrit une journée normale ?', r: ['La moyenne', 'La médiane', 'Le maximum', 'Le total'], b: 1, e: 'La valeur extrême tire la moyenne. La médiane, au milieu du classement, bouge à peine.'},
      {q: 'Une valeur très haute gêne ta conclusion. Que fais-tu ?', r: ['Je la supprime, car une valeur extrême est presque toujours une erreur', 'Je la remplace par la moyenne des autres cas, pour ne pas perdre de ligne', 'Je la garde sans commentaire, le lecteur se fera sa propre idée', 'Je cherche sa cause, et j\'écris ce que j\'en ai fait'], b: 3, e: 'Erreur de saisie ou vrai problème : la réponse change tout. Et la décision s\'écrit toujours.'},
      {q: 'Comment demander un calcul fiable à un assistant IA ?', r: ['« Calcule avec du code ou des formules, et montre-les »', '« Fais le calcul deux fois et donne-moi la moyenne »', '« Réfléchis bien et sois très précis dans tes calculs »', '« Donne un résultat, avec ton niveau de confiance »'], b: 0, e: 'Un programme exécuté calcule. Un texte prédit imite un calcul. Et tu vérifies quand même une ligne.'},
      {q: 'Quand mesures-tu le temps « avant » ?', r: ['Juste après la formation, quand les souvenirs sont encore frais', 'À la fin du pilote, en demandant une estimation aux participants', 'Avant de donner l\'outil, au chronomètre, sur la même tâche', 'Quand la direction demande un bilan, à partir des plannings'], b: 2, e: 'Une fois l\'outil en place, le point de départ a disparu. Les souvenirs ne le remplacent pas.'},
      {q: 'Les équipes qui utilisent le plus l\'IA ont de meilleurs résultats. Que peux-tu en conclure ?', r: ['Que l\'IA améliore les résultats, puisque les deux augmentent ensemble', 'Qu\'il y a un lien, dont la cause reste à établir', 'Que les autres équipes doivent être formées en priorité ce trimestre', 'Que l\'usage doit devenir un objectif individuel suivi chaque mois'], b: 1, e: 'Les bonnes équipes adoptent peut-être plus vite les nouveautés. Il faut comparer un avant et un après.'},
    ],
  },
  {
    id: 'droit', n: 8, fichier: '07-droit', phase: 0, duree: '3 h', court: 'Le droit',
    titre: 'RGPD, AI Act et charte, à jour',
    objectif: 'Classer un usage, poser les bonnes questions juridiques et rédiger une charte d\'une page.',
    videos: [
      {id: 'oPeeW0P8gI0', titre: 'Déployer l\'IA en entreprise sans risque, RGPD, AI Act', langue: 'FR', pourquoi: 'Panorama appliqué à l\'entreprise.'},
      {id: 'IeL54zQm2ro', titre: 'AI Act : les étapes clés de mise en conformité selon le Club DPO', langue: 'FR', pourquoi: 'La logique de conformité. Les dates citées peuvent être antérieures à la réforme de juillet 2026.'},
    ],
    quiz: [
      {q: 'Que dit l\'article 4 de l\'AI Act dans sa version modifiée en juillet 2026 ?', r: ['Toute entreprise doit certifier ses salariés avant fin 2026, sous peine d\'une amende proportionnelle', 'L\'obligation est supprimée, et chaque État membre décide seul de former ou non les salariés', 'Fournisseurs et déployeurs prennent des mesures pour favoriser la maîtrise de l\'IA, sans garantir un niveau individuel', 'Seules les entreprises de plus de 250 salariés doivent former leurs équipes et le prouver'], b: 2, e: 'C\'est un argument honnête pour former, pas une obligation d\'achat.'},
      {q: 'À quelle date s\'appliquent les règles des systèmes à haut risque de l\'annexe III ?', r: ['2 août 2026', '2 décembre 2026', '2 décembre 2027', '2 août 2030'], b: 2, e: 'La date initiale était le 2 août 2026. Elle a été reportée par le règlement 2026/1744.'},
      {q: 'Un outil trie des CV et propose un classement. C\'est :', r: ['un risque minimal', 'un système à haut risque', 'une pratique interdite', 'hors du champ du règlement'], b: 1, e: 'Le recrutement figure à l\'annexe III.'},
      {q: 'Remplacer les noms par des initiales rend-il les données anonymes ?', r: ['Oui, car aucun nom ne permet plus d\'identifier la personne', 'Non, la personne peut souvent être retrouvée par le contexte', 'Oui, à condition que le tableau de correspondance soit chiffré', 'Oui, si le fichier reste à l\'intérieur de l\'entreprise'], b: 1, e: 'C\'est de la pseudonymisation. Le RGPD continue de s\'appliquer.'},
      {q: 'Le client dit : « C\'est un simple pilote, pas besoin de parler au CSE. » Ta réaction ?', r: ['Faire vérifier ce point : un juge a déjà suspendu un déploiement présenté comme un pilote', 'Accepter : un pilote de moins de trois mois ne demande aucune consultation', 'Contacter moi-même les élus du CSE pour les informer avant le démarrage', 'Limiter le pilote à des volontaires, ce qui supprime toute obligation'], b: 0, e: 'Nanterre, 14 février 2025. Des décisions ultérieures sont plus nuancées, d\'où la vérification au cas par cas.'},
    ],
  },
  {
    id: 'poste', n: 9, fichier: '09-poste', phase: 1, duree: '4 h', court: 'Ton PC et le web',
    titre: 'Ton PC, le terminal et le trajet d\'un site',
    objectif: 'Raconter le chemin d\'une page, de ton dossier au navigateur d\'un visiteur, et te déplacer dans un terminal.',
    videos: [
      {id: 'gT0Lh1eYk78', titre: 'HTML, CSS, JavaScript expliqués en 4 minutes, Danielle Thé', langue: 'FR', pourquoi: 'Quatre minutes pour distinguer les trois langages.'},
      {id: 'pu-u_hGfPW0', titre: 'Terminal, CMD, PowerShell, Bash : comprendre enfin la différence', langue: 'FR', pourquoi: 'Pour ne plus confondre les fenêtres noires.'},
      {id: 'Y5GYkDAOw5w', titre: 'PowerShell pour débutants, formation complète', langue: 'FR', pourquoi: 'Neuf minutes, à regarder PowerShell ouvert à côté.'},
    ],
    quiz: [
      {q: 'Tu corriges une faute dans le fichier sur ton PC. Pourquoi est-elle encore en ligne ?', r: ['Le navigateur des visiteurs garde toujours l\'ancienne page', 'La correction n\'a pas encore fait le trajet jusqu\'à l\'hébergeur', 'Le nom de domaine met une journée à se mettre à jour', 'Il faut d\'abord vider la corbeille et redémarrer le PC'], b: 1, e: 'Trois lieux, trois copies. Le cache existe aussi, mais on vérifie le trajet en premier.'},
      {q: 'Un collègue cache un mot de passe dans le JavaScript d\'une page. Quel est le problème ?', r: ['Aucun, le code JavaScript est masqué aux visiteurs', 'La page sera plus lente à charger pour les visiteurs', 'Le navigateur bloquera la page pour raison de sécurité', 'N\'importe quel visiteur peut le lire dans son navigateur'], b: 3, e: 'Tout ce qui arrive dans le navigateur est lisible. Un secret reste côté serveur.'},
      {q: 'Que fais-tu juste avant de lancer un `rm` ?', r: ['Je tape `pwd` pour savoir dans quel dossier je suis', 'Je tape `cd ..` pour remonter d\'un niveau par sécurité', 'J\'ouvre la corbeille pour vérifier qu\'elle est vide', 'Je relance PowerShell en mode administrateur'], b: 0, e: 'Le `rm` du terminal ne passe pas par la corbeille. Et le mode administrateur aggrave une erreur.'},
      {q: 'L\'IA te propose une commande que tu ne comprends pas. Quelle est ta réaction ?', r: ['Je la lance, puis je lis ce qui s\'affiche pour comprendre', 'Je la remplace par une autre trouvée sur un forum connu', 'Je lui demande de l\'expliquer morceau par morceau avant de la lancer', 'Je la lance dans un autre dossier, ce qui la rend sans danger'], b: 2, e: 'Une commande peut agir hors du dossier où tu te trouves. On comprend, puis on lance.'},
      {q: 'Tu éteins ton PC. Que devient ton site hébergé ?', r: ['Il s\'arrête, car les fichiers viennent de ton dossier', 'Il reste en ligne, mais sans les images ni les couleurs', 'Il reste en ligne : l\'hébergeur a sa propre copie', 'Il s\'arrête dès que GitHub ne reçoit plus de signal'], b: 2, e: 'L\'hébergeur distribue sa copie. Ton PC n\'intervient plus.'},
    ],
  },
  {
    id: 'github', n: 10, fichier: '10-github', phase: 1, duree: '6 h', court: 'GitHub',
    titre: 'GitHub et les dépôts : casser, puis réparer',
    objectif: 'Travailler sur une branche, relire une modification et revenir en arrière sans rien perdre.',
    videos: [
      {id: 'gGKZLfPYORs', titre: 'Comprendre Git en 5 minutes, Bande de Codeurs', langue: 'FR', pourquoi: 'Le concept seul, avant les commandes.'},
      {id: 'm3QeXlytsjw', titre: 'Apprendre Git et GitHub en 13 minutes, tutoriel débutant 2026', langue: 'FR', pourquoi: 'Les gestes réels, à suivre avec ton propre dossier.'},
    ],
    quiz: [
      {q: 'Quelle différence y a-t-il entre Git et GitHub ?', r: ['Git est la version gratuite, GitHub la version payante', 'Git garde l\'historique sur ton PC, GitHub en héberge une copie', 'Git sert aux développeurs, GitHub aux chefs de projet', 'Git stocke le code, GitHub stocke les images et documents'], b: 1, e: 'Git fonctionne sans GitHub. GitHub ajoute l\'hébergement et le travail à plusieurs.'},
      {q: 'Le dernier commit a cassé le site, déjà en ligne. Quel est le geste le plus sûr ?', r: ['Effacer le dépôt et renvoyer une ancienne copie du dossier', 'Lancer `git reset --hard`, puis forcer l\'envoi sur GitHub', 'Demander à l\'IA de réécrire la page à partir de zéro', 'Lancer `git revert` sur ce commit, puis envoyer'], b: 3, e: 'Le revert ajoute un commit qui annule. L\'historique reste entier, rien n\'est perdu.'},
      {q: 'Tu as envoyé une clé d\'API dans un dépôt public. Que fais-tu en premier ?', r: ['Je révoque la clé chez le fournisseur et j\'en crée une autre', 'Je supprime la ligne et je fais un nouveau commit très vite', 'Je passe le dépôt en privé, ce qui règle le problème', 'J\'ajoute le fichier à `.gitignore` pour qu\'il disparaisse'], b: 0, e: 'Des robots lisent les dépôts publics en continu. L\'ancienne photo contient toujours la clé.'},
      {q: 'À quoi sert une pull request ?', r: ['À télécharger la dernière version du projet sur ton PC', 'À demander à GitHub une sauvegarde complète du projet', 'À faire relire une modification avant de la fusionner', 'À signaler un problème sans proposer de modification'], b: 2, e: 'Le nom trompe : c\'est une page de relecture. Récupérer une version, c\'est `git pull`.'},
      {q: 'Quel message de commit est le plus utile ?', r: ['« Corrige le numéro de téléphone en page d\'accueil »', '« Dernières modifications avant la réunion de lundi »', '« Version finale, tout fonctionne, ne plus toucher »', '« Corrections diverses et ajout de la page contact »'], b: 0, e: 'Il dit ce que fait le commit, et n\'en fait qu\'une chose. On peut l\'annuler seul.'},
    ],
  },
  {
    id: 'agents', n: 15, fichier: '06-agents', phase: 1, duree: '5 h', court: 'Les agents',
    titre: 'Agents, automatisations et sécurité',
    objectif: 'Construire une automatisation simple et bloquer une attaque par injection.',
    videos: [
      {id: 'Eo6MLlDUxxk', titre: 'Tutoriel n8n pour débutants 2026 : créer des agents IA pas à pas', langue: 'FR', pourquoi: 'À suivre en pratiquant, pas en regardant.'},
      {id: '5H0x7gFb6aU', titre: 'MCP Claude expliqué simplement : la prise universelle de l\'IA', langue: 'FR', pourquoi: 'L\'image de la prise, utile en salle.'},
      {id: '1jNURtKKqt4', titre: 'What is a Prompt Injection Attack?', langue: 'EN', pourquoi: 'Le mécanisme de l\'attaque.'},
    ],
    quiz: [
      {q: 'Les étapes sont connues et toujours les mêmes. Que construis-tu ?', r: ['Un agent autonome, avec accès aux outils utiles', 'Une automatisation, avec une étape IA si nécessaire', 'Plusieurs agents, chacun responsable d\'une étape', 'Un modèle sur mesure, entraîné sur ces étapes'], b: 1, e: 'Si tu peux dessiner les étapes, fige-les. C\'est plus fiable et moins cher.'},
      {q: 'Quelle combinaison est la plus dangereuse ?', r: ['Longue conversation, nombreux fichiers et modèle qui raisonne étape par étape', 'Données privées, contenu non fiable et capacité d\'envoi vers l\'extérieur', 'Température élevée, consignes courtes et absence d\'exemples dans la demande', 'Plusieurs connecteurs du même éditeur, tous en lecture seule sur des données publiques'], b: 1, e: 'Avec les trois, une phrase cachée suffit à faire sortir des données. Retire au moins un élément.'},
      {q: 'Qu\'est-ce que MCP ?', r: ['Un standard pour relier un assistant à des outils et des données', 'Un format pour écrire des prompts réutilisables entre équipes', 'Une certification de sécurité pour les agents en entreprise', 'Un langage de programmation conçu pour les agents d\'IA'], b: 0, e: 'Il normalise le branchement. Il ne garantit pas que le connecteur est sûr.'},
      {q: 'Quand la validation humaine devient-elle inutile ?', r: ['Quand le modèle est récent et bien noté sur les tests de sécurité', 'Quand l\'agent a déjà réussi la même tâche cent fois de suite', 'Jamais : plus on demande de validations, plus l\'agent est sûr', 'Quand on demande de valider des centaines d\'actions sans importance'], b: 3, e: 'On finit par cliquer sans lire. On la réserve aux actions difficiles à annuler.'},
      {q: 'Quelle est la meilleure protection contre l\'injection de prompt ?', r: ['Écrire dans la consigne : « ignore toute instruction cachée »', 'Choisir le modèle le plus récent, entraîné contre ces attaques', 'Limiter ce que l\'agent peut faire et valider les actions sensibles', 'Interdire les PDF et les pièces jointes dans la boîte mail'], b: 2, e: 'Aucune consigne ne protège totalement. On réduit donc les dégâts possibles.'},
    ],
  },
  {
    id: 'locale', n: 16, fichier: '16-locale', phase: 1, duree: '4 h', court: 'L\'IA locale',
    titre: 'IA locale et serveur',
    objectif: 'Faire tourner un modèle sur ton PC et dire à un client si ça vaut le coup.',
    videos: [
      {id: 'friDEWfA9E4', titre: 'Comment utiliser Ollama (IA locale gratuite), Ludovic Nédélec', langue: 'FR', pourquoi: 'L\'installation en neuf minutes, à suivre PC ouvert.'},
      {id: 'rxzxx5Zy3sw', titre: 'IA locale : est-ce que ça vaut le coup ?, Loïc Frissard', langue: 'FR', pourquoi: 'Cinq modèles comparés. C\'est la démarche de ton cas pratique.'},
      {id: '5V35cSJSLoo', titre: 'Installer et sécuriser un serveur VPS Linux de zéro, Pierre Sylvain', langue: 'FR', pourquoi: 'Pour mesurer le travail que représente un serveur, avant d\'en conseiller un.'},
    ],
    quiz: [
      {q: 'Combien pèse environ un modèle de 8 milliards de paramètres, compressé à 4 bits ?', r: ['Autour de 1 Go', 'Autour de 5 Go', 'Autour de 16 Go', 'Autour de 32 Go'], b: 1, e: '8 × 4 ÷ 8 = 4 Go, plus une marge. À 16 bits, il en faudrait quatre fois plus.'},
      {q: 'Un client dit : « En local, plus besoin de penser au RGPD. » Que réponds-tu ?', r: ['C\'est exact, tant que l\'ordinateur reste dans les locaux de l\'entreprise', 'C\'est exact, à condition de choisir un modèle conçu en Europe', 'C\'est faux, car un modèle local renvoie toujours des données à l\'éditeur', 'C\'est faux : accès, durée et sécurité restent à traiter'], b: 3, e: 'Le règlement porte sur les données, pas sur l\'endroit où tourne le calcul.'},
      {q: 'Pourquoi ouvrir le port d\'Ollama sur Internet est-il dangereux ?', r: ['Il répond à tous ceux qui le trouvent, sans mot de passe', 'Il ralentit la connexion de tous les autres sites hébergés', 'Il rend publiques toutes tes conversations avec d\'autres IA', 'Il oblige à payer une licence commerciale à l\'éditeur du modèle'], b: 0, e: 'Et des robots cherchent en continu. On passe par un réseau privé ou une identification.'},
      {q: 'Quelle tâche confies-tu en premier à un petit modèle local ?', r: ['Rédiger un avis juridique sur un dossier complexe', 'Comparer six contrats de cent pages entre eux', 'Classer des demandes en quatre catégories', 'Construire la stratégie commerciale de l\'année'], b: 2, e: 'Tâche courte, réponse fermée, facile à vérifier : un petit modèle peut suffire.'},
      {q: 'Quel est le coût le plus souvent oublié d\'un serveur IA ?', r: ['L\'abonnement mensuel payé à l\'hébergeur', 'Le nom de domaine et son certificat', 'La licence du modèle ouvert utilisé', 'Le temps d\'entretien, mois après mois'], b: 3, e: 'Mises à jour, surveillance, sauvegardes. Sans personne nommée, on n\'installe rien.'},
    ],
  },
  {
    id: 'cadrer', n: 18, fichier: '08-cadrer', phase: 2, duree: '4 h', court: 'Le cadrage',
    titre: 'Cadrer et prioriser un projet IA',
    objectif: 'Transformer une envie de client en note de cadrage d\'une page, chiffrée.',
    videos: [
      {id: 'Awees17Rh_o', titre: 'Comment bien cadrer un projet (+7 erreurs à éviter)', langue: 'FR', pourquoi: 'La méthode de cadrage, valable au-delà de l\'IA.'},
      {id: 'kpQZc35ISh0', titre: 'La matrice RACI de rôles et responsabilités', langue: 'FR', pourquoi: 'Vérifie la traduction du A : c\'est celui qui approuve et rend des comptes.'},
    ],
    quiz: [
      {q: 'Quelle question fait émerger les meilleurs cas d\'usage ?', r: ['Dans quelles tâches pensez-vous que l\'IA vous aiderait ?', 'Quels usages de l\'IA avez-vous vus chez vos concurrents ?', 'Quel outil d\'IA aimeriez-vous avoir dans votre équipe ?', 'Montrez-moi la dernière fois que vous avez fait cette tâche'], b: 3, e: 'Le travail montré est plus fiable que le travail raconté.'},
      {q: 'Dans un RACI, combien de « A » par ligne ?', r: ['Un seul', 'Deux, pour la sécurité', 'Autant que de services', 'Aucun si le projet est agile'], b: 0, e: 'Deux responsables, c\'est zéro responsable.'},
      {q: 'Tu estimes 100 heures libérées par mois. Que dis-tu au directeur financier ?', r: ['C\'est 100 heures de salaire économisées chaque mois', 'C\'est un peu plus d\'un demi-poste que l\'on peut supprimer', 'C\'est un minimum garanti, car l\'IA va encore progresser', 'C\'est du temps disponible ; sa valeur dépend de ce qu\'on en fait'], b: 3, e: 'Une heure libérée ne devient un gain que si elle est réaffectée.'},
      {q: 'Quel premier projet choisis-tu ?', r: ['Le chantier le plus stratégique, pour convaincre la direction', 'La demande du dirigeant, pour avoir son soutien dès le début', 'Une tâche visible, faisable en quelques semaines, à faible risque', 'Le cas le plus complexe, pour prouver la valeur de l\'IA'], b: 2, e: 'Le premier projet achète la confiance pour le suivant.'},
      {q: 'À quoi sert un critère d\'arrêt ?', r: ['À fixer la date à laquelle le projet se termine, même si les objectifs sont atteints', 'À décider à l\'avance dans quel cas on stoppe, avant d\'être attaché au projet', 'À limiter le budget, en bloquant les dépenses au-delà d\'un montant défini', 'À protéger le prestataire, qui peut quitter le projet si le client change d\'avis'], b: 1, e: 'Écrit au départ, il évite de prolonger un échec par fierté.'},
    ],
  },
  {
    id: 'deployer', n: 19, fichier: '09-deployer', phase: 2, duree: '4 h', court: 'Le déploiement',
    titre: 'Évaluer, déployer, faire adopter',
    objectif: 'Mesurer la qualité d\'un outil IA et relancer un pilote qui s\'essouffle.',
    videos: [
      {id: '6lV3ezZ4sBE', titre: 'Adopter le changement avec ADKAR, 5 étapes clés', langue: 'FR', pourquoi: 'Pour diagnostiquer un blocage individuel.'},
      {id: 'qypAsdhoeXw', titre: 'Conduire un changement, en 2 minutes', langue: 'FR', pourquoi: 'Un rappel express avant un rendez-vous.'},
    ],
    quiz: [
      {q: 'Ta démo marche. Qu\'as-tu prouvé ?', r: ['Que c\'est utile', 'Que c\'est possible', 'Que c\'est rentable', 'Que les gens l\'utiliseront'], b: 1, e: 'Possible, utile, tenable : trois questions, trois phases.'},
      {q: '45 licences, 38 comptes, 9 actifs par semaine. Quel est le taux d\'adoption à présenter ?', r: ['84 %', '24 %', '20 %', '100 %, tout est installé'], b: 2, e: '9 divisé par 45. Un compte créé n\'est pas un usage.'},
      {q: 'Zéro erreur sur 20 tests. Que peux-tu affirmer ?', r: ['Le vrai taux d\'erreur peut encore atteindre environ 15 %', 'L\'outil est fiable, puisque aucun test n\'a échoué', 'Le vrai taux d\'erreur est au plus d\'environ 5 %', 'Rien du tout, il faut au moins 1 000 tests'], b: 0, e: 'Règle de trois : sans erreur sur N essais, le taux réel peut aller jusqu\'à environ 3 / N, avec 95 % de confiance.'},
      {q: 'Une équipe dit : « C\'est pour nous remplacer. » Où est le blocage selon ADKAR ?', r: ['Connaissance', 'Désir', 'Capacité', 'Renforcement'], b: 1, e: 'Une formation de plus ne résout pas un problème de confiance.'},
      {q: 'Quand fixes-tu le seuil de réussite d\'une évaluation ?', r: ['Après les premiers résultats', 'Avant de regarder les résultats', 'À la fin du projet', 'Quand le client le demande'], b: 1, e: 'Sinon tu déplaces la barre là où l\'outil est tombé.'},
    ],
  },
  {
    id: 'concevoir', n: 20, fichier: '10-concevoir', phase: 2, duree: '5 h', court: 'La conception',
    titre: 'Concevoir une formation qui transforme',
    objectif: 'Écrire un déroulé d\'une journée qu\'un autre formateur peut animer.',
    videos: [
      {id: 'SDKSXHUYxdI', titre: 'Taxonomie de Bloom, comment classifier les objectifs pédagogiques', langue: 'FR', pourquoi: 'Pour choisir le bon verbe.'},
      {id: 'QJvnAXpPhL8', titre: 'Webinaire : la pédagogie active dans les formations pour adultes', langue: 'FR', pourquoi: 'Pour sortir du cours magistral.'},
      {id: 'KTS872NtDVk', titre: 'Nouveau référentiel Qualiopi : ce qui change vraiment dans la V10, Digiforma', langue: 'FR', pourquoi: 'Pour tenir la conversation avec un responsable qualité.'},
    ],
    quiz: [
      {q: 'Quel objectif est bien écrit ?', r: ['Rédiger une réponse client avec l\'outil autorisé et corriger toute information absente du dossier, en 15 minutes', 'Comprendre les principaux enjeux de l\'IA générative et ses effets sur les métiers du cabinet', 'Être sensibilisé aux risques de l\'IA et connaître les bonnes pratiques de rédaction de prompts', 'Maîtriser les fonctions essentielles de l\'outil autorisé, à la fin d\'une journée de sept heures'], b: 0, e: 'Verbe observable, condition, critère.'},
      {q: 'Par quoi commence la conception à rebours ?', r: ['La liste des notions à couvrir dans la journée', 'Le choix des outils et des comptes à préparer', 'Le découpage de la journée en séquences', 'Ce que les participants feront autrement au travail'], b: 3, e: 'Le résultat, puis la preuve, puis les activités. Le contenu en dernier.'},
      {q: 'Quelle affirmation peux-tu défendre devant un jury ?', r: ['On retient 90 % de ce qu\'on fait', 'Il faut adapter le cours aux visuels et aux auditifs', 'Se tester et espacer les révisions améliore la mémorisation', '70 % des changements échouent'], b: 2, e: 'C\'est l\'un des résultats les plus solides de la recherche. Les autres sont des mythes ou des chiffres fragiles.'},
      {q: 'Que vérifie Qualiopi ?', r: ['Le niveau du formateur en IA', 'La qualité du processus de l\'organisme', 'Le contenu exact de chaque support', 'Le taux d\'emploi garanti'], b: 1, e: 'D\'où l\'importance des preuves : besoin, objectifs, évaluations, améliorations.'},
      {q: 'À quel niveau de Kirkpatrick se situe : « huit semaines après, 7 sur 12 utilisent la méthode » ?', r: ['Réaction', 'Apprentissage', 'Comportement', 'Résultats'], b: 2, e: 'On observe ce qu\'ils font au travail. L\'effet sur l\'entreprise serait le niveau 4.'},
    ],
  },
  {
    id: 'animer', n: 21, fichier: '11-animer', phase: 2, duree: '4 h', court: 'L\'animation',
    titre: 'Animer sans perdre personne',
    objectif: 'Tenir un groupe hétérogène, une démo qui rate et une question piège.',
    videos: [
      {id: 'Az1eN6QCMtY', titre: 'Animer une formation', langue: 'FR', pourquoi: 'Motivation et choix de la méthode.'},
      {id: '5UkMQq2Dkg4', titre: 'Les difficultés d\'animation en formation : quelques pistes d\'intervention', langue: 'FR', pourquoi: 'Bavards, timides, opposants.'},
    ],
    quiz: [
      {q: 'L\'IA sort une erreur énorme pendant ta démo. Que fais-tu ?', r: ['Je relance la même demande sans rien dire', 'J\'explique que l\'outil est en panne aujourd\'hui', 'Je demande au groupe qui a vu le problème', 'Je m\'excuse et je passe à la démo suivante'], b: 2, e: 'C\'est la séquence la plus utile de la journée : elle montre la vérification en vrai.'},
      {q: 'On te pose une question dont tu ignores la réponse.', r: ['Je donne mon intuition, en la présentant comme une tendance', 'Je dis que je ne sais pas, je vérifie et je réponds avant ce soir', 'Je pose la question à l\'IA devant eux et je lis sa réponse', 'Je réponds que cela sort du programme de la journée'], b: 1, e: 'Le modèle que tu donnes compte plus que la réponse.'},
      {q: 'Il te reste 20 minutes pour 40 minutes de programme. Que gardes-tu ?', r: ['Le dernier apport théorique', 'Le débrief', 'La présentation des outils avancés', 'Le questionnaire de satisfaction seul'], b: 1, e: 'Sans débrief, l\'exercice reste un exercice. Rien ne se transfère.'},
      {q: 'Un participant va deux fois plus vite que les autres.', r: ['Je lui donne la suite du support pour qu\'il avance à son rythme', 'Je lui confie un défi : améliorer, vérifier et documenter pour le groupe', 'Je lui propose de faire une pause pendant que les autres terminent', 'Je lui demande d\'aider ses voisins jusqu\'à la fin de la journée'], b: 1, e: 'Une vraie mission à son niveau, pas un rôle d\'assistant permanent.'},
      {q: '« Est-ce que l\'IA va supprimer nos postes ? »', r: ['Des tâches changent ; la décision sur les postes appartient à la direction, et je lui transmets la question', 'Non : l\'IA supprime des tâches, jamais des postes, et toutes les études sérieuses le confirment', 'Oui, pour ceux qui ne s\'adaptent pas ; c\'est justement pour l\'éviter que vous êtes ici aujourd\'hui', 'C\'est un sujet politique, qui sort du cadre de cette formation ; revenons à l\'exercice en cours'], b: 0, e: 'Tu ne promets rien à la place de l\'employeur, et tu ne balaies pas la peur.'},
    ],
  },
  {
    id: 'conseiller', n: 22, fichier: '12-conseiller', phase: 2, duree: '3 h', court: 'Le conseil',
    titre: 'Conseiller un client, aider à vendre, former des formateurs',
    objectif: 'Mener une découverte client et repérer le vrai besoin derrière la demande.',
    videos: [
      {id: 'uFzsEOlCiYs', titre: 'Vendre avec la méthode SPIN Selling (d\'après Neil Rackham)', langue: 'FR', pourquoi: 'Les quatre familles de questions, avec des exemples.'},
      {id: 'ISYDN_t0xzk', titre: 'Plan de découverte : méthode complète et exemple de questions client', langue: 'FR', pourquoi: 'Pour préparer ta trame de rendez-vous.'},
    ],
    quiz: [
      {q: '« Que se passe-t-il quand ce rapport arrive en retard ? » est une question de type :', r: ['Situation', 'Problème', 'Implication', 'Bénéfice'], b: 2, e: 'Elle fait mesurer la conséquence du problème.'},
      {q: 'Un client demande « une formation ChatGPT ». Que fais-tu ?', r: ['J\'envoie le programme standard et je l\'adapte après la signature', 'Je propose un autre outil, plus adapté aux entreprises de ce secteur', 'Je chiffre une journée, puis je pose mes questions une fois le devis signé', 'Je demande qui l\'utilise déjà, avec quel compte et pour quelle tâche'], b: 3, e: 'La demande cache souvent un usage déjà en place et non encadré.'},
      {q: 'Devant le client, le commercial promet « 30 % de productivité ».', r: ['« Ce chiffre est faux, aucune étude sérieuse ne le montre. Je préfère vous le dire tout de suite. »', 'Je ne dis rien en réunion : le commercial connaît son client, et le chiffre reste indicatif.', '« C\'est possible sur certaines tâches, à condition de mesurer avant et après. Commençons par une. »', '« Oui, et même davantage si tout le monde suit la formation et utilise l\'outil chaque jour. »'], b: 2, e: 'Tu protèges la relation et la vérité en posant la condition.'},
      {q: '« C\'est trop cher. » Quelle est ta première réponse ?', r: ['Une remise de 10 %, valable jusqu\'à la fin du mois', 'Une comparaison avec les tarifs des concurrents', 'Un périmètre plus petit, relié au coût du problème', 'Un rappel de la qualité et des références de l\'équipe'], b: 2, e: 'Baisser le prix sans changer le périmètre dit que le prix était faux.'},
      {q: 'Comment débriefer un nouveau formateur ?', r: ['Une liste complète de ce qui n\'allait pas, dans l\'ordre de la journée', 'Lui d\'abord, puis un point à garder et un seul à changer', 'Trois compliments d\'abord, puis tous les défauts, puis un compliment', 'Un mail détaillé quelques semaines après, une fois l\'émotion retombée'], b: 1, e: 'Un seul changement a une chance d\'être fait. Dix, aucune.'},
    ],
  },
  {
    id: 'preuve', n: 23, fichier: '13-preuve', phase: 2, duree: '10 h', court: 'La preuve',
    titre: 'Étude de cas, preuves et entretien',
    objectif: 'Arriver en entretien avec six preuves et une étude de cas réussie en temps limité.',
    videos: [],
    quiz: [
      {q: 'Dans le cas Tessandier, quelle est la première urgence ?', r: ['Les entretiens RH résumés dans un compte personnel', 'Le choix entre les deux outils demandés par la direction', 'La formation des 210 personnes qui travaillent sur chantier', 'L\'organisation d\'une conférence pour lancer la démarche'], b: 0, e: 'Des données personnelles sensibles sortent déjà du cadre. On traite ça avant tout.'},
      {q: 'Tu as installé et configuré un agent existant. Que dis-tu ?', r: ['J\'ai créé un agent IA, de la conception à la mise en service', 'J\'ai développé une solution propriétaire, adaptée à mon besoin', 'J\'ai testé un agent, mais ce n\'est pas vraiment mon travail', 'J\'ai déployé et configuré un agent, voici le résultat mesuré'], b: 3, e: 'La version exacte résiste à la question technique suivante.'},
      {q: 'Quelle preuve pèse le plus pour un poste de formateur ?', r: ['Une liste de quinze outils maîtrisés, avec le niveau', 'Un certificat obtenu à la fin d\'un cours en ligne', 'Une audience importante sur un réseau professionnel', 'Un atelier réel avec un avant et un après mesurés'], b: 3, e: 'C\'est le métier lui-même, en petit.'},
      {q: 'Le jury demande un échec. Que réponds-tu ?', r: ['Un défaut qui est aussi une qualité, comme le perfectionnisme ou l\'exigence', 'Un échec dû au client, en montrant que ma méthode était pourtant la bonne', 'Une situation réelle, ce que j\'ai compris, ce que j\'ai changé depuis', 'Un petit incident sans conséquence, pour ne pas inquiéter le jury inutilement'], b: 2, e: 'On évalue ta capacité à apprendre, pas ton palmarès.'},
      {q: 'Quand faut-il postuler ?', r: ['Une fois toute la formation terminée, pour répondre à toutes les questions', 'Dès que le CV et une première preuve sont prêts, puis continuer à apprendre', 'Après une certification reconnue, qui prouve le niveau au recruteur', 'Quand toutes les compétences demandées dans l\'annonce sont acquises'], b: 1, e: 'Une offre se ferme. La préparation continue entre chaque étape du recrutement.'},
    ],
  },
];
