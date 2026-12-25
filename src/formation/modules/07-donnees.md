<div data-schema="donnees"></div>

« On gagne 40 % de temps. » Un directeur financier te demandera : sur quoi, sur combien de personnes, mesuré comment ? Ce module t'apprend à répondre sans rougir. Aucune formule difficile : de la méthode, et une addition.

## La question avant le tableau

Mauvais départ : « Analyse ce fichier. » L'IA te rend dix graphiques, dont neuf inutiles.

Bon départ, en une phrase : **« Je dois décider si..., donc je veux savoir si... »**

Exemple : « Je dois décider si on étend l'outil de relance à toute l'équipe, donc je veux savoir s'il fait gagner du temps, vérification comprise. »

## Les six mots qui suffisent

| Mot | En clair | Le piège |
|---|---|---|
| Moyenne | On additionne, on divise | Un seul cas énorme la déplace |
| Médiane | La valeur du milieu, une fois tout rangé | Elle cache les cas extrêmes |
| Effectif (n) | Le nombre de cas | Souvent absent, justement quand il est petit |
| Écart | La différence entre avant et après | « 50 % de plus » que quoi ? |
| Valeur aberrante | Un cas très loin des autres | Ce n'est pas toujours une erreur |
| Corrélation | Deux choses bougent ensemble | L'une n'est pas forcément la cause de l'autre |

Règle simple : **donne la médiane, la moyenne et le nombre de cas**. Si la médiane et la moyenne sont loin l'une de l'autre, cherche pourquoi avant de conclure.

## Nettoyer, l'étape que personne ne montre

Un tableau réel contient des doublons, des cases vides, des unités mélangées et des cas à part. Ils changent le résultat, parfois du tout au tout.

Voici 16 relances chronométrées chez Arvenne. Les données sont fictives, les calculs sont réels. Regarde le gain annoncé changer à chaque nettoyage.

<div data-labo="nettoyage"></div>

**La règle d'honnêteté :** chaque ligne retirée ou modifiée est écrite dans le document, avec la raison. Un cas gênant se met de côté **à voix haute**.

## Mesurer un avant et un après

1. **Choisis une seule tâche**, avec un début et une fin clairs.
2. **Mesure avant** de donner l'outil. Après, il sera trop tard.
3. **Même type de cas** avant et après. Comparer des dossiers simples à des dossiers difficiles ne prouve rien.
4. **Chronomètre**, ne demande pas une impression.
5. **Inclus la vérification** dans le temps « après ».
6. **Compte les erreurs**, pas seulement les minutes. Plus vite et plus faux n'est pas un gain.

Et avec peu de cas ? Dis-le : « Sur 7 cas, c'est encourageant, on confirme sur 30. » Cette phrase te rend plus crédible qu'un pourcentage.

## Faire analyser par une IA, sans se faire piéger

Un modèle de langage prédit du texte. Il peut se tromper dans une addition écrite « de tête ». Les assistants récents savent **écrire et exécuter un petit programme** ou une formule : là, le calcul est fiable, si la consigne est bonne.

- Demande : « Calcule avec du code ou des formules, et montre-les. »
- Demande d'abord un **état des lieux** : lignes, colonnes, vides, doublons, unités. Pas de conclusion à cette étape.
- Fais **valider le nettoyage** avant l'analyse.
- **Recalcule un chiffre toi-même** dans le tableur. Un seul, choisi au hasard.
- Demande : « Quelle autre explication rendrait ce résultat faux ? »

Avant tout ça : enlève les noms, les numéros de client et toute donnée dont le calcul n'a pas besoin. Un numéro de ligne suffit.

## Un graphique, une phrase

Choisis selon la question :

- **Comparer** des catégories : des barres.
- **Suivre** dans le temps : une ligne.
- **Montrer la dispersion** : des points, un par cas.

Le titre dit la conclusion, pas le sujet. « Relances : temps médian divisé par deux sur 7 cas » plutôt que « Évolution du temps de relance ». L'axe des barres part de zéro, sinon tu exagères l'écart.

<section class="cas">

### Cas pratique : la note au directeur financier

**Livrable :** une note d'une page et le tableau nettoyé.

1. Choisis une tâche à toi, faite au moins 10 fois. Chronomètre 5 cas sans IA, puis 5 avec, vérification comprise.
2. Fais dresser l'état des lieux par l'IA, puis nettoie en notant chaque décision.
3. Calcule médiane, moyenne et nombre de cas. Vérifie un chiffre à la main.
4. Écris la note : question, résultat, limite, décision proposée.
5. Un seul graphique, avec la conclusion en titre.

**Tu as réussi si** une personne méfiante lit ta note et ne trouve aucune question à laquelle tu n'as pas déjà répondu.

<details><summary>La phrase de conclusion, à comparer après ton essai</summary>

« Sur 10 cas, le temps médian passe de 30 à 15 minutes, vérification comprise, sans erreur supplémentaire relevée. L'échantillon est petit et une seule personne a été mesurée. Je propose de confirmer sur 30 cas avec trois collaborateurs avant d'étendre. »

Elle donne le chiffre, sa fragilité et la suite. C'est tout ce qu'un décideur attend.

</details>
</section>
