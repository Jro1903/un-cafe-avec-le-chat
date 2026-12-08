# Un café avec le chat

Le site du chat expert IA en pâte à modeler : les articles des vidéos (conseils IA, du débutant à l'expert, en 1, 2 ou 3 tasses), les vidéos, le jeu « Grand Sieste Auto VI », le forum « Le comptoir » et « La newsletter du chat ».

Il est construit avec [Astro](https://astro.build) en site statique, et sera hébergé gratuitement sur Cloudflare Pages.

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/
```

- Les articles sont des fichiers JSON dans `src/content/articles/`, validés par un schéma.
- Les liens courts des messages privés sont de la forme `/t/<numéro du post>`.
- Les règles du projet sont dans `CLAUDE.md`.

Fait avec Claude Code. 0 €, 0 cookie, 0 traceur.
