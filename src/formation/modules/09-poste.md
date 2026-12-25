<div data-schema="web"></div>

Tu possèdes déjà un site en ligne. Si tu ne sais pas raconter ce trajet, tu ne le contrôles pas : tu espères. Ce module te rend les commandes.

## Trois lieux, une seule page

| Lieu | Ce qui s'y trouve | Si tu l'éteins |
|---|---|---|
| Ton PC | Ta copie de travail, dans un dossier | Le site reste en ligne |
| GitHub | L'historique complet du projet | Le site reste en ligne, mais tu ne peux plus le mettre à jour par là |
| L'hébergeur | La version que voient les visiteurs | Le site disparaît |

La plupart des « ça ne marche pas » viennent d'ici : la correction est dans un lieu, tu regardes dans un autre. **Première question à te poser : dans quel lieu est le problème ?**

## De quoi une page est faite

- **HTML** : la structure. Un titre, un paragraphe, un bouton.
- **CSS** : l'apparence. Couleurs, tailles, position.
- **JavaScript** : les actions. Ce qui se passe quand on clique.

Ces trois fichiers arrivent chez le visiteur, et c'est son navigateur qui les assemble. Conséquence à ne jamais oublier : **tout ce que tu mets dans une page peut être lu par n'importe qui**. Fais clic droit, « Inspecter », sur ton site préféré. Un mot de passe n'a rien à faire là.

## Le terminal, sans peur

Le terminal est une fenêtre où tu écris les ordres au lieu de cliquer. Tu en as besoin pour une raison : les outils de construction, et l'IA qui code, travaillent là. Si tu ne lis pas ses commandes, tu approuves sans savoir.

| Commande | Ce qu'elle fait | Équivalent à la souris |
|---|---|---|
| `pwd` | Dit dans quel dossier tu es | Regarder la barre d'adresse |
| `ls` | Liste le contenu | Ouvrir le dossier |
| `cd nom` | Entre dans un dossier | Double-clic |
| `cd ..` | Remonte d'un niveau | Flèche vers le haut |
| `mkdir nom` | Crée un dossier | Nouveau dossier |
| `ni nom` | Crée un fichier vide | Nouveau document |
| `cat nom` | Affiche un fichier | Ouvrir pour lire |
| `rm nom` | Supprime, **sans corbeille** | Suppression définitive |

Entraîne-toi ici d'abord. Ce terminal est faux, tu ne peux rien casser.

<div data-labo="terminal"></div>

**Le réflexe qui évite les catastrophes :** `pwd` avant tout `rm`. On ne supprime jamais sans savoir où l'on est.

## Ton poste sous Windows

Ouvre PowerShell (menu Démarrer, tape « PowerShell ») et lance ces commandes une par une.

```powershell
winget install Git.Git
winget install Microsoft.VisualStudioCode
winget install OpenJS.NodeJS.LTS
```

- **Git** garde l'historique de ton projet. C'est le module suivant.
- **VS Code** est l'éditeur où tu lis et modifies les fichiers.
- **Node.js** fait tourner les outils de construction web.

Ferme PowerShell, rouvre-le, puis vérifie :

```powershell
git --version
node --version
```

Deux numéros s'affichent ? Ton poste est prêt. Sinon, lis le message en entier avant de le donner à l'IA : il contient souvent la réponse.

**Règle de sécurité :** ne colle jamais dans un terminal une commande que tu ne sais pas expliquer, même proposée par une IA. Demande d'abord : « Explique cette commande morceau par morceau, et dis-moi ce qu'elle peut casser. »

<section class="cas">

### Cas pratique : la première page d'Arvenne

**Livrable :** une page ouverte dans ton navigateur, faite sans IA.

1. Dans PowerShell, crée un dossier `arvenne-site` et entre dedans.
2. Tape `code .` pour ouvrir ce dossier dans VS Code.
3. Crée `index.html` et recopie à la main : un titre, une phrase de présentation, les horaires.
4. Ouvre le fichier dans ton navigateur par un double-clic.
5. Change la couleur du titre avec une ligne de CSS.

**Tu as réussi si** tu expliques à voix haute pourquoi personne d'autre que toi ne peut voir cette page.

<details><summary>La page minimale, à comparer après ton essai</summary>

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Cabinet Arvenne</title>
  <style>
    h1 { color: darkgreen; }
  </style>
</head>
<body>
  <h1>Cabinet Arvenne</h1>
  <p>Expertise comptable pour artisans et commerçants.</p>
  <p>Ouvert du lundi au vendredi, de 9 h à 18 h.</p>
</body>
</html>
```

Personne ne la voit, car elle n'existe que dans ton PC : le premier lieu. Aucun hébergeur ne la distribue. L'adresse dans ton navigateur commence d'ailleurs par `file:`, pas par `https:`.

</details>
</section>
