# Site du chat : règles du projet

Site public d'« Un café avec le chat », vitrine du vibe coding de l'auteur. Le français est la seule langue.

## Règles qui ne se discutent pas
- **0 € de dépense.** Hébergement et services en niveau gratuit seulement (Cloudflare Pages, Supabase, Brevo). Aucun moyen de paiement.
- **Jamais d'API Claude payante**, ni de clé Anthropic, nulle part : ni dans le code, ni dans les agents, ni en CI. Pour un modèle, utiliser un modèle local ou gratuit (Ollama sur le VPS).
- **Aucun secret dans le dépôt.** Les clés vont dans les variables d'environnement de Cloudflare et de Supabase, jamais dans le code ni dans le chat. Le dépôt est public, et gitleaks bloque en CI.
- **Aucune fuite de données personnelles**, 0 cookie et 0 traceur. Le navigateur ne garde que des préférences locales (localStorage, préfixe `cafe.`).
- **Polices et bibliothèques servies par le site** (npm + fichiers locaux), jamais par un CDN tiers.
- C'est l'auteur qui crée les comptes (Cloudflare, Supabase, Brevo). On ne pousse et on ne déploie qu'avec son accord.

## Le chat
- Pâte à modeler 2D, tirée des images de `public/images/`. Jamais de chat en 3D, en SVG ou en CSS.
- On anime par remplacement d'images entières : une image par expression, toutes au même cadrage.
- Aucune dent visible. La main du spectateur est une vraie photo.
- Ton : expert taquin, il tutoie. Le quatrième mur passe par le navigateur (curseur, onglet, copie, défilement, « 0 cookie »). Pas de « monteur invisible », aucune pique sur l'IA qui l'a codé.
- **Le café ne parle que d'IA** depuis le 03/12/2026 (Immo et Histoire annulées ; anciens articles dans `archives/articles/`). Un sujet par jour en 1, 2 et 3 tasses (débutant, avancé, expert), plus les News. Chaque post a son propre mot-clé (PROMO…).
- Le chat du site est le chat expert IA : sweat noir cC, tête unique Gemini. Ses images sont dans `public/images/chat_ia/`, toutes au même cadrage, préparées par `../Un café avec/site/chat_ia_site.cjs` depuis les gestes de la vidéo. Les anciennes images (`chat/`, `perso/`) ne servent plus.

## Organisation
- `src/content/articles/*.json` : un article par post, écrit par l'usine. Le schéma est dans `src/content.config.ts` : un champ manquant bloque la construction.
- `src/data/calendrier.json` : le calendrier du site, **réécrit par Jro Productions** à chaque publication et une fois par jour (champ `maj`), ce qui reconstruit le site chaque jour. `calendrier.ts` le lit et définit les séries.
- `src/content/articles/*.json` : envoyés par Jro quand le post est publié (article écrit en session ou par l'usine, puis rangé avec `jro.mjs modifier N --article fichier.json`). Jro complète `id`, `date`, `suivant` et `video.youtube`. Une page d'article et son lien court n'existent qu'à partir de sa date.
- `src/data/jour.ts` : le jour de référence, fixé à la construction. Avant le 23/11/2026, la démo fait comme si on était le 27/11 (`JOUR_DEMO` pour forcer).
- `src/pages/` : l'accueil, `articles/[slug]`, les liens courts `t/[id]` pour les DM, et la page 404.
- `src/scripts/` : `commun.ts`, `accueil.ts`, `article.ts`, `poussiere.ts` (Three.js chargé à la demande, sur grand écran seulement).
- `src/styles/` : `cafe.css` (base et couleurs), `accueil.css`, `article.css`. Tailwind v4 est branché sans son preflight, et les couleurs du café sont disponibles en classes.
- Les maquettes validées sont dans `../Un café avec/site/maquettes/b3-v2/`.

## Commandes
- `npm run dev` : serveur local.
- `npm run build` : construction dans `dist/`, avec validation des articles.
