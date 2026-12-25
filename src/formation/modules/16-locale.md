<div data-schema="locale"></div>

« On veut une IA chez nous, comme ça rien ne sort. » Tu entendras cette phrase souvent. Parfois elle est juste. Souvent, un bon contrat suffirait. Ce module te donne de quoi trancher, puis de quoi essayer sur ton PC.

## Trois endroits possibles

| | Où tourne le modèle | Pour | Contre |
|---|---|---|---|
| En ligne | Chez l'éditeur | Les meilleurs modèles, rien à entretenir | Les données sortent, dans le cadre d'un contrat |
| Sur ton PC | Ton processeur ou ta carte graphique | Marche sans Internet, rien ne sort | Limité par ta mémoire, une seule personne |
| Sur un serveur | Une machine louée ou au cabinet | Partagé, sous ton contrôle | Quelqu'un doit la protéger et la mettre à jour |

Deux précisions qui te distinguent :

- **Local ne veut pas dire conforme.** Le RGPD s'applique aussi sur ton disque : droits d'accès, durée de conservation, sécurité.
- **Local ne veut pas toujours dire local.** Ollama propose aussi des modèles dont le nom finit par `cloud` : ceux-là s'exécutent sur des serveurs distants. Lis le nom avant de promettre quoi que ce soit.

## Lire la fiche d'un modèle

- **8B, 12B, 20B** : milliards de paramètres. Plus il y en a, plus le modèle peut être capable, et plus il est lourd.
- **Q4, 4 bits** : la quantification. On stocke chaque nombre avec moins de précision pour alléger le fichier. Quatre bits est un bon point de départ.
- **Contexte** : la longueur de texte prise en compte. L'agrandir consomme aussi de la mémoire. Et si ton document dépasse, l'outil peut en couper une partie **sans te prévenir clairement**.
- **Licence** : ouvert ne veut pas dire sans condition. Gemma 4 de Google et gpt-oss d'OpenAI sont sous licence Apache 2.0, qui permet l'usage commercial. Vérifie toujours la fiche du modèle exact.

## Est-ce que ça tient dans ta machine ?

Une estimation utile : **taille en Go ≈ milliards de paramètres × bits ÷ 8**, plus une marge. À 4 bits, compte donc un peu plus de la moitié du nombre de milliards.

<div data-labo="memoire"></div>

Pour connaître ta mémoire sous Windows : `Ctrl + Maj + Échap`, onglet **Performance**, ligne **Mémoire**, puis **GPU** pour la carte graphique.

## Essayer en vingt minutes, gratuitement

1. Télécharge **Ollama** sur son site officiel, `ollama.com`, et installe-le.
2. Ouvre PowerShell et lance un petit modèle :

```powershell
ollama run gemma4:e2b
```

3. Le premier lancement télécharge entre 5 et 8 Go selon la version : la page du modèle, sur le site d'Ollama, donne le chiffre. Avec 8 Go de mémoire ou moins, prends plus petit. Ensuite, coupe le wifi et pose une question : ça répond.
4. `ollama ps` montre le modèle chargé et s'il utilise le processeur ou la carte graphique. `ollama rm` suivi du nom libère la place.

Le résultat sera plus lent et moins fin que ton assistant en ligne. C'est normal. La vraie question : **est-ce suffisant pour cette tâche ?** Classer, extraire, reformuler court : souvent oui. Raisonner sur un dossier complexe : rarement sur un PC ordinaire.

## Le serveur : la partie où l'on se fait avoir

Un serveur loué (VPS) est un ordinateur allumé jour et nuit, avec une adresse publique. Des robots testent ces adresses en continu.

Par défaut, Ollama n'écoute que ta propre machine. Beaucoup de tutoriels font changer ce réglage pour « y accéder de partout », et **Ollama seul ne demande alors aucun mot de passe**. En novembre 2026, l'entreprise de sécurité Rapid7 a étudié 7 675 serveurs Ollama ouverts à n'importe qui. Plus de la moitié portaient des traces d'usage par des tiers.

Ta liste minimale, à faire vérifier par un technicien :

1. **Aucun port de modèle ouvert** sur Internet.
2. **Accès par réseau privé** (VPN), ou par une page avec identification et HTTPS.
3. **Connexion au serveur par clé**, pas par mot de passe.
4. **Pare-feu** : seuls les ports nécessaires.
5. **Mises à jour** automatiques, et une personne nommée qui vérifie chaque mois.
6. **Sauvegarde** testée. Une sauvegarde jamais restaurée est un espoir.

Le coût réel d'un serveur n'est pas l'abonnement. C'est la ligne 5, chaque mois, pendant des années.

## Que conseiller à un client ?

Pose les questions dans cet ordre :

1. Qu'est-ce qui ne doit pas sortir, exactement ? Souvent, 5 % des documents.
2. Un contrat professionnel avec hébergement en Europe suffirait-il ?
3. Qui s'occupera de la machine dans deux ans ?
4. Le petit modèle est-il assez bon pour **cette** tâche ? On teste avant d'acheter.

Si personne ne répond à la question 3, la réponse est non.

<section class="cas">

### Cas pratique : le match à l'aveugle

**Situation.** L'associé informatique d'Arvenne veut acheter un serveur à 6 000 € « pour garder l'IA au cabinet ». Il n'a testé aucun modèle.

**Livrable :** un tableau de 10 tâches et une recommandation d'une demi-page.

1. Installe un modèle qui tient dans ta machine.
2. Prépare 10 tâches de cabinet avec des données inventées : 4 classements, 3 extractions, 3 rédactions.
3. Lance-les sur le modèle local et sur ton assistant en ligne. Note le temps.
4. Mélange les réponses et fais-les noter par quelqu'un qui ignore d'où elles viennent.
5. Écris ta recommandation : pour quelles tâches le local suffit, ce que coûte l'entretien, quoi faire d'abord.

**Tu as réussi si** ta recommandation contient au moins une tâche où le local suffit et une où il échoue.

<details><summary>Repères pour te corriger</summary>

- **Avant le serveur :** quels documents ne peuvent pas sortir, et que dit le contrat actuel de Microsoft 365 ?
- **Budget honnête :** la machine, l'électricité, et surtout quelques heures par mois d'une personne compétente.
- **Pilote possible :** un seul poste bien équipé, une tâche, quatre semaines. On achète ensuite, ou pas.
- **Arrêt :** si personne n'est nommé pour les mises à jour, on n'installe rien.

</details>
</section>
