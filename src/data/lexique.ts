/* Le lexique de l'IA, sans jargon. Un mot = une définition simple + un exemple concret.
   niveau : 1 tasse (débutant), 2 tasses (avancé), 3 tasses (expert).
   autres : les autres façons d'écrire le mot, pour le retrouver dans les articles. */
export interface Mot {
  slug: string;
  mot: string;
  niveau: 1 | 2 | 3;
  def: string;
  exemple: string;
  autres?: string[];
  cherche?: string[]; // si présent : les seules formes cherchées dans les articles (mot trop courant sinon)
}

export const LEXIQUE: Mot[] = [
  /* ---------- 1 tasse ---------- */
  {slug: 'ia-generative', mot: 'IA générative', niveau: 1, autres: ['IA génératives'],
    def: 'Une IA qui fabrique quelque chose de nouveau à partir de ta demande : un texte, une image, du son, une vidéo ou du code.',
    exemple: 'Tu demandes « écris un mail pour décaler mon rendez-vous » et l’IA rédige le mail.'},
  {slug: 'assistant', mot: 'Assistant IA', niveau: 1, autres: ['chatbot', 'chatbots', 'assistants IA'],
    def: 'Le programme avec qui tu discutes, par écrit ou à l’oral. C’est la porte d’entrée la plus simple vers l’IA.',
    exemple: 'ChatGPT, Gemini, Claude ou Le Chat de Mistral sont des assistants IA.'},
  {slug: 'prompt', mot: 'Prompt', niveau: 1, autres: ['prompts'],
    def: 'Le message que tu écris à l’IA. Plus il dit clairement le contexte, le but et la forme attendue, meilleure est la réponse.',
    exemple: '« Résume ce texte en 5 puces, pour un collègue pressé » marche mieux que « résume ».'},
  {slug: 'modele', mot: 'Modèle', niveau: 1, autres: ['modèles', 'modèle de langage', 'LLM'], cherche: ['modèle de langage', 'modèles de langage', 'LLM', 'modèle d’IA', 'modèles d’IA', 'modèle IA', 'modèles IA'],
    def: 'Le « cerveau » qui se cache derrière l’assistant. Il a appris sur d’énormes quantités de textes à prédire la suite la plus probable.',
    exemple: 'GPT, Gemini et Claude sont des familles de modèles. Une même appli peut te laisser choisir entre plusieurs modèles.'},
  {slug: 'hallucination', mot: 'Hallucination', niveau: 1, autres: ['hallucinations', 'halluciner'],
    def: 'Quand l’IA invente une information fausse, avec beaucoup d’assurance : un chiffre, une citation, une source qui n’existe pas.',
    exemple: 'Elle te cite une loi avec un numéro précis… qui n’existe pas. D’où la règle : on vérifie ce qui compte.'},
  {slug: 'contexte', mot: 'Contexte', niveau: 1, autres: ['fenêtre de contexte'], cherche: ['fenêtre de contexte'],
    def: 'Tout ce que l’IA a « sous les yeux » pendant la conversation : tes messages, ses réponses et les documents joints. Au-delà d’une certaine longueur, elle oublie le début.',
    exemple: 'Dans une très longue discussion, elle ne se souvient plus de ce que tu as dit au premier message : mieux vaut en ouvrir une nouvelle.'},
  {slug: 'multimodal', mot: 'Multimodal', niveau: 1, autres: ['multimodale'],
    def: 'Une IA qui comprend plusieurs sortes d’entrées : du texte, mais aussi des images, du son ou de la vidéo.',
    exemple: 'Tu prends en photo une étiquette de vêtement et tu demandes comment le laver.'},
  {slug: 'memoire', mot: 'Mémoire', niveau: 1, cherche: ['mémoire de ChatGPT', 'mémoire de l’assistant', 'mémoire de l’IA'],
    def: 'Quand l’assistant retient des informations sur toi d’une conversation à l’autre. Elle se consulte et s’efface dans les paramètres.',
    exemple: 'Il se souvient que tu es végétarien quand tu lui demandes une recette, sans que tu le répètes.'},
  {slug: 'recherche-web', mot: 'Recherche web', niveau: 1, autres: ['recherche internet'],
    def: 'L’IA va lire des pages web récentes avant de répondre, et te donne ses sources. Sans elle, elle répond seulement avec ce qu’elle a appris.',
    exemple: 'Pour les horaires d’un musée cette semaine, il faut une réponse avec recherche web et un lien à cliquer.'},

  /* ---------- 2 tasses ---------- */
  {slug: 'token', mot: 'Token', niveau: 2, autres: ['tokens', 'jeton', 'jetons'],
    def: 'Le petit morceau de texte que le modèle lit et écrit : souvent un bout de mot. Les limites de longueur et les prix des IA se comptent en tokens.',
    exemple: 'Un mot courant fait souvent un ou deux tokens. Un long document peut en faire des dizaines de milliers.'},
  {slug: 'raisonnement', mot: 'Mode raisonnement', niveau: 2, autres: ['modèle de raisonnement', 'modèles de raisonnement'],
    def: 'Le modèle prend le temps de « réfléchir » par étapes avant de répondre. Plus lent, mais bien meilleur pour les maths, le code et les problèmes compliqués.',
    exemple: 'Pour planifier un budget sur 12 mois avec plusieurs contraintes, active le mode raisonnement.'},
  {slug: 'instructions', mot: 'Instructions personnalisées', niveau: 2, autres: ['prompt système'],
    def: 'Des consignes permanentes que l’IA applique à toutes ses réponses : ton, rôle, format, ce qu’elle doit éviter.',
    exemple: '« Réponds toujours en français simple, en 10 lignes maximum » : plus besoin de le répéter.'},
  {slug: 'projets', mot: 'Projets', niveau: 2, cherche: ['Projets ChatGPT', 'Projets Claude', 'projet ChatGPT', 'projet Claude'],
    def: 'Un dossier où tu ranges des instructions et des documents que l’IA garde sous la main à chaque nouvelle conversation de ce dossier.',
    exemple: 'Un projet « Mon mémoire » avec ton plan et tes sources : chaque nouvelle question part de là.'},
  {slug: 'recherche-approfondie', mot: 'Recherche approfondie', niveau: 2, autres: ['deep research'],
    def: 'L’IA mène une longue recherche toute seule, sur des dizaines de sources, et te rend un rapport structuré avec les liens.',
    exemple: 'Comparer les aides pour rénover un logement : elle lit les sites officiels et te fait une synthèse sourcée.'},
  {slug: 'agent', mot: 'Agent', niveau: 2, autres: ['agents', 'agent IA', 'agents IA'],
    def: 'Une IA qui ne se contente pas de répondre : elle enchaîne des actions seule (chercher, cliquer, remplir, envoyer) pour atteindre un but. Elle peut se tromper : on la surveille.',
    exemple: 'Tu lui demandes de trouver trois créneaux libres et de préparer l’invitation ; elle le fait, puis te demande de valider.'},
  {slug: 'connecteur', mot: 'Connecteur', niveau: 2, autres: ['connecteurs'],
    def: 'Un lien qui donne à l’IA accès à l’un de tes services (mail, agenda, documents) pour y lire ou y agir. Ne donne que les accès nécessaires.',
    exemple: 'Avec le connecteur de ton agenda, tu demandes « qu’est-ce que j’ai jeudi ? ».'},
  {slug: 'automatisation', mot: 'Automatisation', niveau: 2, autres: ['automatisations', 'workflow', 'workflows'],
    def: 'Une suite d’étapes qui s’enchaînent seules, déclenchées par un événement. L’IA peut être une de ces étapes.',
    exemple: '« Quand une facture arrive par mail, l’IA lit le montant et l’ajoute à mon tableau », avec un outil comme n8n.'},
  {slug: 'modele-ouvert', mot: 'Modèle ouvert', niveau: 2, autres: ['modèles ouverts', 'open source', 'open weights'],
    def: 'Un modèle que l’on peut télécharger et faire tourner soi-même, au lieu de passer par le site de l’entreprise qui l’a créé.',
    exemple: 'Certains modèles de Mistral, Llama de Meta, Qwen ou DeepSeek se téléchargent.'},

  /* ---------- 3 tasses ---------- */
  {slug: 'ia-locale', mot: 'IA locale', niveau: 3, autres: ['modèle local', 'modèles locaux', 'en local'],
    def: 'Faire tourner un modèle sur ton propre ordinateur ou serveur : tes données ne partent pas en ligne. Il faut assez de mémoire, et le modèle est souvent moins fort qu’en ligne.',
    exemple: 'Avec Ollama ou LM Studio, tu installes un petit modèle et tu lui fais résumer des documents confidentiels.'},
  {slug: 'parametres', mot: 'Paramètres', niveau: 3, cherche: ['milliards de paramètres', 'paramètres du modèle'],
    def: 'Les réglages internes appris par le modèle, comptés en milliards (7B = 7 milliards). En général, plus il y en a, plus il est capable, et plus il demande de mémoire.',
    exemple: 'Un modèle de 7 milliards de paramètres tient sur un bon ordinateur portable ; un modèle de plusieurs centaines de milliards, non.'},
  {slug: 'quantification', mot: 'Quantification', niveau: 3, autres: ['quantifié', 'quantization'],
    def: 'Compresser un modèle pour qu’il prenne moins de mémoire, en échange d’un peu de qualité.',
    exemple: 'Une version « 4 bits » d’un modèle prend environ quatre fois moins de place que l’original.'},
  {slug: 'vram', mot: 'Carte graphique et VRAM', niveau: 3, autres: ['GPU', 'VRAM', 'carte graphique'],
    def: 'La carte graphique fait tourner vite les modèles ; sa mémoire (la VRAM) limite la taille du modèle que tu peux charger.',
    exemple: 'Avec 8 Go de VRAM, tu vises un petit modèle quantifié ; au-delà, il tourne beaucoup plus lentement.'},
  {slug: 'api', mot: 'API', niveau: 3,
    def: 'Une porte d’entrée pour qu’un programme utilise un modèle directement, sans passer par l’appli. C’est souvent payé à l’usage, au token.',
    exemple: 'Ton site envoie une question au modèle par l’API et affiche la réponse. Attention à la facture.'},
  {slug: 'mcp', mot: 'MCP', niveau: 3, autres: ['Model Context Protocol'],
    def: 'Un standard ouvert, lancé par Anthropic fin 2024, pour brancher des outils et des données à une IA de la même façon partout.',
    exemple: 'Un « serveur MCP » de ton agenda peut servir à plusieurs assistants différents.'},
  {slug: 'rag', mot: 'RAG', niveau: 3,
    def: 'Une technique qui va chercher les passages utiles dans tes documents et les donne au modèle avant qu’il réponde : il s’appuie sur tes sources plutôt que sur sa mémoire.',
    exemple: 'Un assistant qui répond aux questions sur le règlement de ton entreprise, en citant le bon article.'},
  {slug: 'fine-tuning', mot: 'Fine-tuning', niveau: 3, autres: ['affinage'],
    def: 'Réentraîner un modèle existant sur tes propres exemples pour qu’il prenne un style ou maîtrise une tâche précise.',
    exemple: 'Lui montrer des centaines de tes réponses au service client pour qu’il écrive comme ton équipe.'},
  {slug: 'vibe-coding', mot: 'Vibe coding', niveau: 3,
    def: 'Décrire en français ce que tu veux, et laisser l’IA écrire le code. Il faut quand même tester et relire ce qu’elle produit.',
    exemple: 'Avec Claude Code ou Codex, tu demandes « fais-moi une page qui liste mes recettes » et tu ajustes au fur et à mesure.'}
];

/* Les mots du lexique présents dans un texte (pour les liens depuis les articles). */
export function motsDans(texte: string): Mot[] {
  const t = texte.toLowerCase().normalize('NFC');
  /* Vrai si le mot apparaît entier : ni lettre juste avant, ni lettre juste après. */
  const lettre = (c: string | undefined) => c !== undefined && /\p{L}/u.test(c);
  const present = (mot: string) => {
    const f = mot.toLowerCase();
    for (let i = t.indexOf(f); i !== -1; i = t.indexOf(f, i + 1)) if (!lettre(t[i - 1]) && !lettre(t[i + f.length])) return true;
    return false;
  };
  return LEXIQUE.filter(m => (m.cherche || [m.mot, ...(m.autres || [])]).some(present));
}
