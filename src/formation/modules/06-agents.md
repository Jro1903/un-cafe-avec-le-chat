<div data-schema="agents"></div>

« Agent » est le mot le plus vendu et le moins expliqué du moment. Ta valeur : savoir dire quand un agent est inutile.

## Automatisation, assistant, agent

| | Qui décide des étapes ? | Exemple | Fiabilité |
|---|---|---|---|
| Automatisation | Toi, à l'avance | Chaque facture reçue est rangée dans un dossier | Très prévisible |
| Automatisation avec IA | Toi, sauf une étape confiée à l'IA | Même chose, mais l'IA lit le montant et le fournisseur | Prévisible, à contrôler sur un point |
| Agent | Le modèle, en boucle, avec des outils | « Prépare le dossier de ce client » | Variable, à encadrer |

Un **agent** suit une boucle : il observe, choisit une action, utilise un outil, regarde le résultat, recommence jusqu'à l'objectif.

**Règle de décision :** si tu peux dessiner les étapes sur un tableau, fais une automatisation. Garde l'agent pour les cas où le chemin change à chaque fois. Moins spectaculaire, beaucoup plus solide.

## MCP, la prise commune

Le **Model Context Protocol** est un standard ouvert lancé par Anthropic fin 2024, adopté depuis par les principaux éditeurs. Il définit comment un assistant se branche à un logiciel : agenda, CRM, fichiers. Avant, il fallait une intégration par couple outil et assistant. L'image de la prise universelle marche bien, avec une précision : **une prise ne dit pas si l'appareil est sûr**. Un connecteur donne un accès. On choisit lequel, et avec quels droits.

## La faille à montrer dans chaque formation

Un modèle lit au même endroit tes consignes et les contenus extérieurs. Il peut donc obéir à une phrase cachée dans un mail, une page web ou un PDF. C'est l'**injection de prompt**, en tête du classement OWASP des risques liés aux LLM. Il n'existe pas de protection parfaite. On limite donc ce que l'agent peut faire.

La combinaison dangereuse, à réciter par cœur : **accès à des données privées + lecture de contenus non fiables + possibilité d'envoyer vers l'extérieur**. Retire au moins un des trois.

<div data-labo="injection"></div>

## Les garde-fous qui comptent

- **Moindre privilège** : lecture seule par défaut. On ouvre un droit parce qu'on en a besoin, pas « au cas où ».
- **Validation humaine** avant tout ce qui est difficile à annuler : envoyer, payer, supprimer, publier.
- **Journal** : qui a demandé quoi, ce que l'agent a fait.
- **Limites** : nombre d'étapes, budget, liste de destinataires.
- **Bouton d'arrêt**, et une personne nommée qui sait s'en servir.

Attention à la validation humaine de façade. Si quelqu'un valide 200 actions par jour, il clique sans lire. Réserve la validation aux actions qui comptent.

## n8n, Make, Power Automate

Ces outils relient des applications avec un déclencheur puis des étapes. Tu dois en maîtriser **un**, pas trois.

- **n8n** : version communautaire gratuite si tu l'héberges toi-même, nœud agent IA et compatibilité MCP. Un bon choix pour apprendre en profondeur.
- **Make** : prise en main visuelle rapide, en ligne.
- **Power Automate** : souvent le choix naturel chez un client Microsoft.

Vocabulaire à tenir devant un technicien : **déclencheur**, **webhook** (un logiciel en prévient un autre), **API** (la porte d'entrée d'un logiciel), **JSON** (le format des données échangées), **gestion d'erreur** (que se passe-t-il quand ça casse à 3 h du matin ?).

<section class="cas">

### Cas pratique : le tri des demandes entrantes

**Livrable :** une automatisation qui tourne, avec son schéma et ses limites.

1. Un formulaire reçoit une demande client.
2. Une étape IA la classe : urgent, devis, question, réclamation. Elle renvoie aussi un résumé d'une phrase.
3. Le résultat part dans un tableau, et un brouillon de réponse est préparé. **Brouillon, pas envoi.**
4. Teste avec 20 demandes inventées, dont deux ambiguës et une qui contient une instruction piégée.
5. Note : taux de bon classement, ce qui casse, ce que tu ferais avant une mise en production.

**Tu as réussi si** tu peux montrer une exécution ratée et expliquer ta parade. Une démo qui ne rate jamais ne prouve rien.

N'utilise aucune donnée réelle de client ou d'ancien employeur.

</section>
