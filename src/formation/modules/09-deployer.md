<div data-schema="deployer"></div>

Entre la démo qui épate et l'outil utilisé trois mois plus tard, il y a un métier. C'est celui-là qu'on te paiera.

## Trois phases, trois questions

| Phase | Question | Durée type | On passe à la suite si |
|---|---|---|---|
| Preuve de concept | Est-ce **possible** ? | 1 à 2 semaines | Le résultat est correct sur un jeu de test réel |
| Pilote | Est-ce **utile** pour de vrais utilisateurs ? | 4 à 8 semaines | Usage régulier et gain mesuré |
| Déploiement | Est-ce **tenable** à grande échelle ? | En continu | Support, budget, responsable et mise à jour assurés |

Le cimetière de l'IA est plein de preuves de concept réussies. Elles répondaient à « est-ce possible ? » et tout le monde a cru que c'était « est-ce utile ? ».

## Évaluer : ce qui sépare l'amateur du professionnel

« Ça a l'air bien » n'est pas une mesure. Construis un **jeu d'évaluation** :

1. 20 à 50 cas réels, dont des cas limites et des cas pièges.
2. Pour chacun, la réponse attendue ou une grille de notation.
3. Un seuil décidé **avant** de regarder les résultats.
4. On relance le jeu à chaque changement : consigne, document, modèle.

Combien de tests faut-il ? Plus que tu ne crois. Zéro erreur sur 20 essais ne veut pas dire zéro erreur.

<div data-labo="evaluation"></div>

On peut faire noter les réponses par une autre IA, pour aller vite. À condition de vérifier à la main qu'elle note comme un humain sur un échantillon.

## Les indicateurs utiles

- **Adoption** : utilisateurs actifs chaque semaine, divisés par le nombre de licences. Pas le nombre de comptes créés.
- **Qualité** : taux d'erreurs trouvées à la relecture, taux de réponses corrigées.
- **Effet** : délai, volume traité, satisfaction. Comparés au point de départ.
- **Coût** : licences, consommation, temps de support.

Trois chiffres suivis valent mieux que douze oubliés.

## Le registre des risques

Une ligne par risque : description, probabilité, gravité, parade, responsable, date de revue. Commence par ceux-ci : données confidentielles dans un outil non autorisé, erreur non détectée envoyée à un client, dépendance à une personne, changement brutal de l'outil. Le retrait des GPTs personnalisés fin 2026 est un exemple parfait du dernier.

## Conduire le changement

Le modèle **ADKAR** (Prosci) décrit cinq étapes par personne. Il sert à diagnostiquer où ça bloque.

| Étape | Ce que tu entends quand ça bloque | Ce que tu fais |
|---|---|---|
| Conscience | « Pourquoi changer ? » | Expliquer le problème, pas l'outil |
| Désir | « C'est pour nous remplacer » | La direction répond clairement, toi tu ne promets rien à sa place |
| Connaissance | « Je ne sais pas comment » | Former |
| Capacité | « J'ai essayé, je n'ai pas le temps » | Accompagner sur le vrai travail |
| Renforcement | « On a arrêté après un mois » | Rituels, référents, réussites visibles |

La formation ne règle **qu'une ligne sur cinq**. Si le blocage est sur le désir, ajouter une formation ne sert à rien. Savoir le dire à un client te place au-dessus de la plupart des formateurs.

## Le rythme après la formation

- **Semaine 1** : une tâche par personne, avec un binôme.
- **Semaine 2** : permanence d'une heure, on débloque.
- **Semaine 4** : partage des réussites et des ratés, mise à jour de la bibliothèque de consignes.
- **Semaine 8** : mesure, décision d'étendre, de corriger ou d'arrêter.

Nomme des **référents** choisis parmi les curieux respectés, pas parmi les plus technophiles. Et donne-leur du temps officiel.

<section class="cas">

### Cas pratique : le pilote qui s'éteint

**Situation.** Six semaines après le lancement chez Arvenne : 45 licences, 38 comptes créés, 9 personnes actives chaque semaine. Un associé veut « refaire une journée de formation ».

**Livrable :** une réponse d'une page avec diagnostic, trois actions, un indicateur.

<details><summary>Corrigé commenté</summary>

- **Le vrai chiffre est 9 sur 45, soit 20 %.** Pas 38 sur 45.
- **Ne dis pas oui tout de suite à la journée.** Interroge d'abord 3 actifs, 3 qui ont arrêté, 3 qui n'ont jamais commencé. Place chacun sur ADKAR.
- **Actions probables :** retirer un irritant technique, intégrer l'outil à deux tâches précises du métier, donner deux heures par semaine à trois référents.
- **Indicateur :** utilisateurs actifs par semaine sur les deux tâches ciblées, revu dans quatre semaines.
- **Propose de réduire les licences** si l'usage ne décolle pas. Un conseil qui te rapporte moins à court terme te rend crédible à long terme.

</details>
</section>
