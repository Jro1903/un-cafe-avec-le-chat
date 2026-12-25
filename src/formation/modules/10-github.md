<div data-schema="git"></div>

Aujourd'hui, si l'IA casse ton site, tu lui demandes de réparer et tu croises les doigts. Après ce module, tu reviens toi-même à la version d'hier en une commande.

## Git et GitHub, deux choses différentes

- **Git** est un logiciel sur ton PC. Il garde l'historique de ton projet.
- **GitHub** est un site qui héberge une copie de cet historique, et permet d'y travailler à plusieurs.

Git fonctionne sans GitHub. L'inverse n'a pas de sens. Un **dépôt** (*repository*, ou *repo*) est simplement un dossier suivi par Git.

## Les huit mots à savoir expliquer

| Mot | En clair | Commande |
|---|---|---|
| Commit | Une photo du projet, avec un message | `git commit -m "Ajoute les horaires"` |
| Add | Choisir ce qui entre dans la photo | `git add .` |
| Branche | Un chemin à part pour essayer | `git switch -c horaires` |
| Fusion (*merge*) | Ramener le travail d'une branche | `git merge horaires` |
| Push | Envoyer tes commits sur GitHub | `git push` |
| Pull | Récupérer ceux des autres | `git pull` |
| Pull request | Demander une relecture avant de fusionner | Sur le site de GitHub |
| Revert | Annuler un commit par un nouveau commit | `git revert <numéro>` |

Le mot *pull request* trompe tout le monde : ce n'est pas une commande Git, c'est une **page de discussion** sur GitHub. On y voit chaque ligne modifiée, on commente, puis on accepte ou non.

## Casse un dépôt, puis répare-le

Voici un vrai petit Git, réduit à un seul fichier. Suis les missions. Casse ce que tu veux : c'est fait pour.

<div data-labo="git"></div>

## Bien écrire un commit

Un message répond à : « Si j'applique ce commit, que fait-il ? »

- **Inutile :** « modifs », « test 2 », « ça marche ».
- **Utile :** « Corrige le numéro de téléphone en page d'accueil ».

**Un commit, une idée.** Si tu dois écrire « et » dans le message, il en fallait deux. Le jour où tu annules, tu n'annules que ce qui est cassé.

## Le conflit, sans panique

Deux branches modifient la même ligne. Git ne devine pas laquelle garder, il te montre les deux :

```text
<<<<<<< HEAD
Horaires : 9 h à 18 h
=======
Horaires : 8 h 30 à 17 h 30
>>>>>>> horaires
```

Tu gardes la bonne ligne, tu supprimes les trois repères, puis `git add` et `git commit`. Un conflit n'est pas une erreur, c'est une question.

## Ce qui ne doit jamais entrer dans un dépôt

- Une clé d'API, un mot de passe, un fichier `.env`.
- Le moindre document client.

Le fichier `.gitignore` liste ce que Git doit ignorer. Écris-le **avant** le premier commit.

**Tu as envoyé une clé par erreur ?** L'effacer dans un nouveau commit ne suffit pas : l'ancienne photo la contient encore. Considère-la comme volée. **Révoque-la d'abord**, crée-en une autre, nettoie ensuite.

## Relire ce que l'IA a fait

C'est l'usage le plus utile pour toi. Avant d'accepter une modification :

1. `git status` : quels fichiers ont bougé ? Un fichier inattendu est un signal d'alarme.
2. `git diff` : quelles lignes ? En rouge ce qui part, en vert ce qui arrive.
3. Une question à l'IA : « Pourquoi as-tu touché ce fichier ? »

<section class="cas">

### Cas pratique : casser et réparer le site d'Arvenne

**Livrable :** un dépôt public `arvenne-site` avec au moins cinq commits, une pull request fusionnée et un revert.

1. Crée un compte GitHub si besoin, puis un dépôt vide `arvenne-site`, sans aucune donnée réelle.
2. Dans ton dossier du module 9 : `git init -b main`, `git add .`, puis ton premier commit.
3. Relie-le avec les deux lignes que GitHub t'affiche (`git remote add` puis `git push`).
4. Crée une branche, ajoute une page « Contact », envoie-la, ouvre une pull request.
5. Relis chaque ligne sur GitHub, puis fusionne.
6. Supprime exprès la moitié de la page d'accueil, fais un commit, envoie. Puis répare avec `git revert`.

**Tu as réussi si** un inconnu comprend l'histoire du projet en lisant seulement tes messages de commit.

<details><summary>Les pièges les plus fréquents</summary>

- **Git demande qui tu es.** Règle `git config --global user.name` et `user.email`. GitHub propose une adresse masquée en `noreply` dans ses réglages : utilise-la, car l'adresse d'un commit public est visible par tous.
- **`git push` est refusé.** Quelqu'un, ou toi depuis le site, a modifié le dépôt entre-temps. Fais `git pull`, puis recommence.
- **L'IA propose `git push --force` ou `git reset --hard`.** Arrête-toi. Ces commandes peuvent effacer du travail. Demande une solution avec `revert`.

</details>
</section>
