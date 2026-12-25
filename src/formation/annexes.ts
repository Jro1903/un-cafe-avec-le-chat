/* Glossaire (cartes de révision), questions d'entretien, modèles à copier, parcours et sources. */
export const GLOSSAIRE: [string, string][] = [
  ['Token', 'Morceau de texte traité par un modèle. Sert d\'unité de mesure et de facturation.'],
  ['LLM', 'Grand modèle de langage : il prédit la suite d\'un texte, token après token.'],
  ['Inférence', 'Le moment où le modèle est utilisé pour répondre, par opposition à l\'entraînement.'],
  ['Fenêtre de contexte', 'Tout ce que le modèle peut prendre en compte au moment de répondre.'],
  ['Hallucination', 'Information fausse ou inventée, énoncée avec assurance.'],
  ['Température', 'Réglage de la part de hasard dans le choix des tokens.'],
  ['Multimodal', 'Capable de traiter plusieurs types de contenus : texte, image, son, vidéo.'],
  ['Frontière irrégulière', 'Limite inégale des capacités de l\'IA : deux tâches proches peuvent donner un succès et un échec.'],
  ['Prompt système', 'Consignes permanentes qui cadrent le comportement d\'un assistant.'],
  ['4D', 'Déléguer, Décrire, Discerner, Diligence. Cadre de compétences IA du cours AI Fluency.'],
  ['Skill', 'Dossier d\'instructions réutilisables, chargé par l\'assistant quand la tâche s\'y prête.'],
  ['Plugin', 'Paquet installable qui réunit par exemple des skills et des connexions à des applications.'],
  ['Projet', 'Espace qui réunit des documents, des consignes et des conversations sur un même sujet.'],
  ['RAG', 'Recherche de passages dans des documents, puis réponse à partir de ces passages.'],
  ['Embedding', 'Représentation d\'un texte par des nombres, pour comparer des sens proches.'],
  ['Fine-tuning', 'Entraînement complémentaire pour ajuster le comportement ou le style d\'un modèle.'],
  ['Agent', 'Système où le modèle choisit ses actions en boucle, avec des outils, pour atteindre un objectif.'],
  ['MCP', 'Standard ouvert pour relier un assistant à des outils et à des données.'],
  ['API', 'Porte d\'entrée qui permet à un logiciel d\'en utiliser un autre.'],
  ['Webhook', 'Message envoyé automatiquement par un logiciel quand un événement se produit.'],
  ['JSON', 'Format de texte structuré, courant pour échanger des données entre logiciels.'],
  ['Injection de prompt', 'Instruction malveillante cachée dans un contenu lu par l\'IA.'],
  ['Moindre privilège', 'Ne donner que les droits strictement nécessaires à la tâche.'],
  ['Shadow AI', 'Usage d\'outils d\'IA par les salariés sans cadre ni accord de l\'entreprise.'],
  ['Déployeur', 'Au sens de l\'AI Act, celui qui utilise un système d\'IA dans son activité professionnelle.'],
  ['Fournisseur', 'Au sens de l\'AI Act, celui qui développe un système d\'IA ou le met sur le marché sous son nom.'],
  ['Haut risque', 'Catégorie de l\'AI Act pour des usages sensibles : recrutement, crédit, éducation...'],
  ['Article 4', 'Article de l\'AI Act qui demande des mesures pour favoriser la maîtrise de l\'IA.'],
  ['Article 50', 'Article de l\'AI Act sur la transparence : chatbots, contenus générés, hypertrucages.'],
  ['AIPD', 'Analyse d\'impact relative à la protection des données, exigée pour les traitements à risque élevé.'],
  ['DPO', 'Délégué à la protection des données. À associer dès le cadrage.'],
  ['Pseudonymisation', 'Remplacement des identifiants. La personne reste retrouvable, le RGPD s\'applique toujours.'],
  ['Note de cadrage', 'Document court : problème, objectif, périmètre, risques, budget, critère d\'arrêt.'],
  ['RACI', 'Réalise, Approuve, Consulté, Informé. Un seul A par ligne.'],
  ['Critère d\'arrêt', 'Condition fixée à l\'avance qui met fin au projet ou à une phase.'],
  ['Preuve de concept', 'Essai court qui répond à : est-ce possible ?'],
  ['Pilote', 'Usage réel limité qui répond à : est-ce utile ?'],
  ['Jeu d\'évaluation', 'Ensemble de cas avec réponses attendues, relancé à chaque changement.'],
  ['Taux d\'adoption', 'Utilisateurs réellement actifs divisés par le nombre de personnes équipées.'],
  ['ADKAR', 'Conscience, Désir, Connaissance, Capacité, Renforcement. Diagnostic d\'un changement individuel.'],
  ['Conception à rebours', 'Partir du résultat visé, puis de la preuve, puis des activités.'],
  ['Bloom', 'Classement des objectifs : mémoriser, comprendre, appliquer, analyser, évaluer, créer.'],
  ['Kirkpatrick', 'Évaluation en quatre niveaux : réaction, apprentissage, comportement, résultats.'],
  ['Qualiopi', 'Certification du processus qualité des organismes de formation. 7 critères, 33 indicateurs depuis novembre 2026, le 33e étant réservé aux CFA.'],
  ['OPCO', 'Opérateur de compétences : organisme de branche qui peut financer la formation.'],
  ['Positionnement', 'Questionnaire ou échange qui situe le niveau et les besoins avant la formation.'],
  ['Diffusion', 'Méthode de génération d\'images qui part du bruit et l\'enlève peu à peu, guidée par ta demande.'],
  ['Hypertrucage', 'Image, son ou vidéo généré ou manipulé, qui passerait à tort pour authentique. À signaler.'],
  ['Médiane', 'Valeur du milieu quand tout est rangé. Un cas extrême la déplace à peine.'],
  ['Effectif (n)', 'Nombre de cas mesurés. Un pourcentage sans lui ne vaut rien.'],
  ['Valeur aberrante', 'Cas très éloigné des autres. On cherche sa cause avant de décider quoi en faire.'],
  ['Corrélation', 'Deux choses qui varient ensemble, sans que l\'une cause forcément l\'autre.'],
  ['Quantification', 'Compression d\'un modèle : ses nombres sont stockés avec moins de précision pour gagner de la mémoire.'],
  ['Modèle à poids ouverts', 'Modèle téléchargeable, utilisable sur ta machine selon les conditions de sa licence.'],
  ['VPS', 'Serveur loué, allumé en permanence, avec une adresse publique. À protéger et à entretenir.'],
  ['SPIN', 'Situation, Problème, Implication, Bénéfice. Ordre des questions en découverte client.'],
];

export const ENTRETIEN: [string, string][] = [
  ['Présente-toi en 90 secondes.', 'Trois idées, une preuve chiffrée, le lien avec le poste. Pas une chronologie.'],
  ['Explique un LLM à une assistante de direction.', 'Aucun mot inexpliqué, une image, une limite citée.'],
  ['Quelle est la différence entre un assistant et un agent ?', 'Qui décide des étapes. Un exemple où l\'agent est inutile.'],
  ['Un participant affirme : « Ça ne sert à rien, ça invente tout. » Que fais-tu ?', 'Tu reconnais le vrai, tu testes avec lui sur sa tâche, tu fixes la règle de vérification.'],
  ['Conçois à l\'oral une demi-journée pour des commerciaux.', 'Tu poses des questions avant. Objectif observable, pratique majoritaire, évaluation.'],
  ['Comment prouves-tu qu\'une formation a servi ?', 'Mesure avant, évaluation pendant, observation 4 à 8 semaines après.'],
  ['Raconte une formation ou un cours qui s\'est mal passé.', 'Un fait réel, ta part de responsabilité, le changement concret.'],
  ['Le client veut des agents partout. Que réponds-tu ?', 'Tu demandes à voir une tâche. Tu distingues étapes connues et chemin variable.'],
  ['Que dit l\'AI Act sur la formation des salariés ?', 'Article 4 dans sa version de juillet 2026. Des mesures, pas un niveau garanti. Pas de vente par la peur.'],
  ['Des salariés utilisent leur compte personnel. Que recommandes-tu ?', 'Comprendre pourquoi, proposer un outil autorisé, charte courte, DPO. Pas d\'interdiction seule.'],
  ['Comment assures-tu ta veille ?', 'Sources primaires, fréquence, test personnel, et un support que tu as modifié récemment.'],
  ['Quelle évolution récente change ta façon d\'enseigner ?', 'Le passage des GPTs et des Gems aux skills. Tu enseignes la procédure, pas le bouton.'],
  ['Un commercial a promis un gain de 30 %. Tu es devant le client.', 'Tu poses la condition : une tâche, une mesure avant et après. Tu débriefes ensuite en privé.'],
  ['Comment gères-tu un groupe avec trois niveaux ?', 'Un exercice, trois profondeurs. Une vraie mission pour les rapides.'],
  ['Le directeur assiste à la session et répond à la place de tout le monde.', 'Tu lui donnes un rôle précis, tu fais écrire avant de parler, tu lui parles à la pause.'],
  ['Comment accompagnes-tu un nouveau formateur ?', 'Observer, co-animer, animer. Un seul point à changer par débrief.'],
  ['Pourquoi toi plutôt qu\'un ingénieur ?', 'Ta capacité à faire progresser des non techniques, prouvée. Et ce que tu délègues à un technicien.'],
  ['Quelle est ta plus grande lacune pour ce poste ?', 'Une vraie lacune, ce que tu fais déjà pour la combler, une échéance.'],
  ['Copilot, ChatGPT, Claude ou Gemini pour une PME ?', 'Tu refuses de répondre sans contexte. Cinq questions, puis un test à l\'aveugle.'],
  ['Montre-moi comment tu évalues un assistant documentaire.', 'Jeu de cas, questions sans réponse, seuil fixé avant, relance à chaque changement.'],
  ['Un participant colle des données clients dans l\'outil en pleine séance.', 'Tu arrêtes calmement, sans exposer la personne. Suppression, signalement au référent, rappel de la règle.'],
  ['Tu dois former demain une équipe dont tu ignores le métier.', 'Un appel de 20 minutes avec une personne du terrain, une tâche, un exercice adapté.'],
  ['Quelles sont tes prétentions ?', 'Une fourchette cohérente avec l\'annonce, justifiée par des preuves. Tu demandes comment fonctionne la part variable.'],
  ['As-tu des questions ?', 'Oui, trois. Sur la mesure à huit semaines, la semaine type, l\'erreur fréquente des nouveaux.'],
];

export const MODELES: {id: string; titre: string; usage: string; texte: string}[] = [
  {id: 'decouverte', titre: 'Questionnaire de découverte client', usage: 'À envoyer avant un premier échange de 30 minutes. Ici pour un cabinet comptable, à adapter au métier', texte: `QUESTIONNAIRE DE DÉCOUVERTE (5 minutes)

Merci de ne citer aucun client et de ne joindre aucun document.

1. Combien êtes-vous au cabinet, et dans quels rôles ?
2. Quelles sont les trois tâches les plus répétitives de votre semaine ?
3. Pour la pire des trois : combien de fois par semaine, et combien de minutes à chaque fois ?
4. Que réclamez-vous le plus souvent à vos clients, et par quel moyen (mail, téléphone, portail) ?
5. Racontez la dernière fois qu'un dossier a pris du retard. Qu'est-ce qui a bloqué ?
6. Quels logiciels utilisez-vous chaque jour ?
7. L'équipe utilise-t-elle déjà l'IA ? Laquelle, pour quoi, avec quel compte ?
8. Qu'est-ce que vous ne confieriez jamais à une IA ?
9. Si un seul problème disparaissait lundi, lequel choisiriez-vous ?

ENSUITE, 30 MINUTES EN VISIO
« Montrez-moi la dernière fois que vous avez fait cette tâche. »
Chronométrer, noter les étapes, ne rien proposer pendant l'échange.`},
  {id: 'positionnement', titre: 'Questionnaire de positionnement', usage: 'À envoyer 10 jours avant une formation', texte: `QUESTIONNAIRE AVANT FORMATION (4 minutes)

1. Votre métier et votre équipe :
2. La tâche que vous répétez le plus souvent, et le temps qu'elle vous prend :
3. Votre usage actuel de l'IA : jamais / quelques essais / chaque semaine / chaque jour
4. Outil(s) utilisé(s), et avec quel compte (professionnel ou personnel) :
5. Ce que vous aimeriez savoir faire après la formation :
6. Ce qui vous inquiète ou vous agace dans l'IA :
7. Avez-vous besoin d'un aménagement (vue, audition, mobilité, rythme, autre) ? Réponse facultative, transmise au seul référent :

Merci de ne joindre aucun document confidentiel.`},
  {id: 'cadrage', titre: 'Note de cadrage', usage: 'Une page, signée par le responsable métier', texte: `NOTE DE CADRAGE
Projet :                         Date :            Version :

1. PROBLÈME (avec un chiffre de départ)
2. OBJECTIF (mesure, valeur cible, date)
3. PÉRIMÈTRE
   Inclus :
   Exclu :
4. UTILISATEURS (qui, combien)
   Responsable métier :
5. DONNÉES (types, sensibilité, lieu de traitement)
   Avis du DPO : demandé le ... / reçu le ...
   Consultation du CSE : nécessaire / non nécessaire, vérifié par ...
6. LIVRABLES ET CALENDRIER
   Preuve de concept :
   Pilote :
   Décision de déploiement :
7. RISQUES (risque, gravité, parade, responsable)
8. MESURE (indicateur, méthode, fréquence)
9. CRITÈRE D'ARRÊT
10. BUDGET (licences, temps interne, accompagnement, maintenance)`},
  {id: 'deroule', titre: 'Déroulé pédagogique', usage: 'Une ligne par séquence', texte: `DÉROULÉ PÉDAGOGIQUE
Titre :                 Durée :            Public et prérequis :
Contexte client et besoin recueilli :

OBJECTIFS (à la fin, le participant sera capable de...)
1.
2.
3.

SÉQUENCE | HORAIRE | OBJECTIF | LE FORMATEUR FAIT | LES PARTICIPANTS FONT | SUPPORT | PREUVE D'ACQUISITION
1        |         |          |                   |                       |         |
2        |         |          |                   |                       |         |

ÉVALUATION FINALE (mise en situation et grille) :
PLAN B SANS CONNEXION :
ADAPTATIONS ET ACCESSIBILITÉ :
SUIVI À 4 ET 8 SEMAINES :
RETOURS DE LA SESSION PRÉCÉDENTE INTÉGRÉS :`},
  {id: 'charte', titre: 'Charte IA d\'une page', usage: 'À faire valider par le DPO et la direction', texte: `NOTRE USAGE DE L'IA

OUTILS AUTORISÉS :
Uniquement avec le compte professionnel.

VERT, vous pouvez y aller
- Exemple du métier :
- Exemple du métier :

ORANGE, avec relecture et source vérifiée
- Exemple du métier :
- Exemple du métier :

ROUGE, jamais
- Exemple du métier :
- Exemple du métier :

VOUS RESTEZ RESPONSABLE de ce que vous envoyez, signez ou décidez.

UN DOUTE ? Contact :
UNE ERREUR OU UNE FUITE ? Prévenez tout de suite :            Vous serez aidé, pas sanctionné pour avoir signalé.

Version :            Prochaine révision :`},
  {id: 'evaluation', titre: 'Grille d\'évaluation d\'un outil IA', usage: '20 à 50 cas, seuil fixé avant', texte: `JEU D'ÉVALUATION
Outil et version :            Date :            Seuil décidé avant le test :

N° | DEMANDE | TYPE (courant / limite / piège / sans réponse) | RÉPONSE ATTENDUE | EXACT (0-2) | COMPLET (0-2) | SOURCE CITÉE (0-1) | ERREUR GRAVE (oui / non)
1  |
2  |

RÉSULTAT
Score moyen :
Nombre d'erreurs graves :            (une seule peut suffire à refuser)
Cas qui échouent toujours :
Décision : adopter / corriger puis relancer / abandonner`},
  {id: 'decouverte', titre: 'Trame de découverte client', usage: '45 minutes, tu parles moins d\'un tiers du temps', texte: `DÉCOUVERTE CLIENT

SITUATION
- Votre activité, vos équipes concernées ?
- Quels outils sont autorisés aujourd'hui ? Lesquels sont réellement utilisés ?
PROBLÈME
- Quelle tâche vous coûte le plus ? Pouvez-vous me montrer la dernière fois ?
- Qu'avez-vous déjà essayé, et pourquoi ça s'est arrêté ?
IMPLICATION
- Que se passe-t-il quand c'est en retard ou faux ?
- Qui est contre ce projet, et a-t-il raison sur un point ?
BÉNÉFICE
- Qu'est-ce qui doit être différent dans deux mois ?
- Comment le mesurerez-vous ?
CADRE
- Qui décide, qui paie, qui administre ?
- DPO, sécurité, CSE : où en êtes-vous ?

COMPTE RENDU EN CINQ LIGNES
Besoin réel :
Public :
Contraintes :
Risques :
Prochaine étape et date :`},
  {id: 'suivi', titre: 'Suivi à 8 semaines', usage: 'Pour mesurer autre chose que la satisfaction', texte: `SUIVI À 8 SEMAINES

1. Sur la tâche travaillée en formation, utilisez-vous la méthode ? jamais / parfois / chaque semaine / chaque jour
2. Montrez ou décrivez la dernière utilisation :
3. Temps avant :            Temps maintenant, vérification comprise :
4. Avez-vous repéré une erreur de l'IA ? Laquelle ?
5. Qu'est-ce qui vous empêche de l'utiliser davantage ?
6. Une chose à changer dans la formation :

SYNTHÈSE FORMATEUR
Personnes qui utilisent la méthode chaque semaine :      sur
Blocage principal (conscience, désir, connaissance, capacité, renforcement) :
Décision : étendre / corriger / arrêter`},
];

export const SPRINT: [string, string, string[]][] = [
  ['Jour 1', 'Candidature envoyée. Puis module 1 et test des deux minutes', ['modele']],
  ['Jour 2', 'Limites, puis la carte de ta frontière', ['limites']],
  ['Jour 3', 'Le brief et les outils, avec une première skill', ['demander', 'outils']],
  ['Jour 4', 'Concevoir : déroulé de 7 heures, version 1', ['concevoir']],
  ['Jour 5', 'Animer : vidéo de 10 minutes, trois prises', ['animer']],
  ['Jour 6', 'Droit : charte d\'une page', ['droit']],
  ['Jour 7', 'Cadrer : note et RACI', ['cadrer']],
  ['Jour 8', 'Atelier réel : une personne d\'abord, un groupe dès que possible', []],
  ['Jour 9', 'Découverte client, jeu de rôle', ['conseiller']],
  ['Jour 10', 'Étude de cas blanche et simulateur', ['preuve']],
];
export const COMPLET: [string, string, string[]][] = [
  ['Semaine 1', 'Les bases, et un poste de travail prêt', ['modele', 'limites', 'demander', 'poste']],
  ['Semaine 2', 'Les outils, les documents, et GitHub', ['outils', 'contexte', 'github']],
  ['Semaine 3', 'Images, données et droit', ['images', 'donnees', 'droit']],
  ['Semaine 4', 'Agents, IA locale et cadrage', ['agents', 'locale', 'cadrer']],
  ['Semaine 5', 'Déployer, concevoir, animer', ['deployer', 'concevoir', 'animer']],
  ['Semaine 6', 'Conseiller, prouver, compléter ton portfolio', ['conseiller', 'preuve']],
];

export const SOURCES: [string, [string, string][]][] = [
  ['Droit', [
    ['Règlement (UE) 2026/1744, qui modifie l\'AI Act', 'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX%3A32026R1744'],
    ['Commission européenne : règles de transparence de l\'AI Act', 'https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems'],
    ['CNIL : questions-réponses sur l\'IA générative', 'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative'],
    ['CMS Francis Lefebvre : quand le CSE stoppe le déploiement de l\'IA', 'https://cms.law/fr/fra/a-la-une/quand-le-cse-stoppe-le-deploiement-de-l-ia'],
    ['Certiforma : arrêté du 28 octobre 2026 et guide de lecture V10', 'https://certiforma.fr/guide-v10-arrete-28-octobre-2026-qualiopi/'],
    ['Légifrance : décret 2026-728, référentiel Qualiopi', 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054608509'],
  ]],
  ['Construire', [
    ['Git : le livre officiel, en français', 'https://git-scm.com/book/fr/v2'],
    ['GitHub : documentation en français', 'https://docs.github.com/fr/get-started'],
    ['MDN : apprendre le développement web, en français', 'https://developer.mozilla.org/fr/docs/Learn_web_development'],
    ['Claude Code : installation sous Windows', 'https://code.claude.com/docs/en/setup'],
  ]],
  ['Outils', [
    ['OpenAI : fin des GPTs personnalisés et migration', 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq'],
    ['Google : passage des Gems aux skills', 'https://support.google.com/gemini/answer/18560919?hl=en'],
    ['Google : NotebookLM devient Gemini Notebook', 'https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/'],
    ['Anthropic : Cowork et chat réunis', 'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude'],
    ['Microsoft : nouveautés de Copilot Cowork', 'https://learn.microsoft.com/en-us/copilot/cowork/whats-new'],
    ['n8n : choisir sa version', 'https://docs.n8n.io/choose-how-to-use-n8n'],
  ]],
  ['Images, voix et IA locale', [
    ['Commission européenne : icônes pour signaler un contenu généré', 'https://digital-strategy.ec.europa.eu/fr/policies/eu-icons-labelling-ai-generated-content'],
    ['Commission européenne : code de bonnes pratiques sur la transparence', 'https://digital-strategy.ec.europa.eu/en/faqs/code-practice-transparency-ai-generated-content'],
    ['CNIL : hypertrucages, se protéger et signaler', 'https://cnil.fr/fr/hypertrucage-deepfake'],
    ['Axios : OpenAI annonce la fin de Sora', 'https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app'],
    ['Google : Gemma 4 passe sous licence Apache 2.0', 'https://opensource.googleblog.com/2026/03/gemma-4-expanding-the-gemmaverse-with-apache-20.html'],
    ['Ollama : site officiel', 'https://ollama.com'],
    ['Rapid7 : serveurs d\'IA exposés sans authentification, novembre 2026', 'https://rapid7.com/blog/post/tr-self-hosted-ai-renting-compute-exposed-servers'],
  ]],
  ['Études et affaires', [
    ['Dell\'Acqua et al., la frontière irrégulière, Organization Science', 'https://pubsonline.informs.org/doi/full/10.1287/orsc.2025.21838'],
    ['METR : effet mesuré de l\'IA sur des développeurs expérimentés, début 2025', 'https://arxiv.org/abs/2507.09089'],
    ['Décision Moffatt contre Air Canada', 'https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do'],
    ['Fortune : remboursement partiel de Deloitte Australie', 'https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/'],
  ]],
  ['Pour aller plus loin, gratuit', [
    ['Claude Academy, le site de cours d\'Anthropic', 'https://academy.claude.com'],
    ['AI Fluency, le cadre des 4D', 'https://www.anthropic.com/ai-fluency'],
    ['Teaching AI Fluency, pour ceux qui enseignent', 'https://www.coursera.org/learn/teaching-ai-fluency'],
  ]],
];
