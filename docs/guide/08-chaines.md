<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [7. 🧭 Explorateur : Arborescence et Cartes](07-explorateur.md) · [9. 📡 Flux & interfaces](09-flux-interfaces.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [2.7 Suivre un scénario métier](fil-rouge-ife.md#27-suivre-un-scénario-métier) · [3.4 Chaînes vides](fil-rouge-ife.md#34-chaînes-vides)

# 8. ⚡ Chaînes

**FunctionalChain**, **OperationalProcess** et **PhysicalPath** sont reconstruits sous forme de **graphe**. Sont conservés :

- les entrées et sorties multiples ;
- les ramifications (⑂ ramifiée) ;
- les boucles.

![Chaînes](img/40-chaines-vue.png)

⚡ Chaînes est dans la famille **⚡ Chaînes & scénarios** du menu 🏗 Architecture (barre de famille : ⚡ Chaînes · 🎬 Scénarios).

**❓ Aide ▾ › 🎯 Visite de cette vue** la présente pas à pas.

## 8.1 Filtres et sous-vues

![Barre de ⚡ Chaînes](img/40-chaines-barre.png)

| Commande | Effet |
|---|---|
| **Tous types · Chaîne fonctionnelle · Processus opérationnel · Chemin physique** | Filtre par type, avec les effectifs.<br>À côté, le nombre de chaînes affichées (« 12 / 39 chaîne(s) » quand un filtre est actif). |
| **Toutes catégories · OA · SA · LA · PA** | Filtre par couche. Seules les couches qui ont des chaînes sont proposées.<br>Voir aussi le sélecteur **Couche** ci-dessous. |
| **Contenu : Toutes · Non vides · Vides** | Une chaîne vide n'implique aucune fonction ni aucun échange. |
| **Tri : Ordre du modèle · Fonctions ↓ · Fonctions ↑** | Ordre des cartes. |
| **▦ Diagrammes** | Une carte par chaîne (vue par défaut). |
| **🗺 Vue Relation Map** | Graphe interactif de la chaîne choisie, et envoi vers la Relation Map principale.<br>Dispositions LR / TB / RL / radiale / zigzag, ⬡ Compact, ✂ Noms. |

Le sélecteur **Couche** de la barre de famille (Toutes · OA · SA · LA · PA · EPBS) règle le filtre par couche. Il le garde d'une famille à l'autre ([§ 3.2](03-interface.md#32-menus-des-vues-épingles-et-ctrlk)).

## 8.2 Contenu d'une carte

Sous la barre, une **légende** rappelle :

- les couleurs : porté par un acteur, par le système, non alloué, activité opérationnelle ;
- le sens des flèches.

Cliquez sur l'en-tête d'une carte (▶) pour l'ouvrir. L'en-tête donne le nombre de fonctions, d'échanges, d'entrées et de sorties. Il porte **⑂ ramifiée** si la chaîne se divise.

![Carte de chaîne ouverte](img/40-chaines-carte.png)

Une carte ouverte contient :

- un **diagramme** de haut en bas, style Capella :
  - **bleu** = porté par un acteur, **vert** = par le système, **gris** = non alloué ;
  - bordure épaisse = **entrée** ou **sortie** ;
  - processus opérationnels (OA) aux couleurs de Capella : activités jaunes, flèches brunes ;
- les **Entrées / Sorties**, cliquables ;
- les **Fonctions impliquées** : ordre du flux, type, allocation, rôle entrée / sortie, nombre d'échanges entrants / sortants ;
- les **Functional Exchanges impliqués** : source → cible numérotées, Exchange Items, Component Exchange porteur. Pour un chemin physique : composants, Physical Links et CE alloués ;
- les boutons **🖼 PNG · 📐 SVG · 📋 Copier** (coller dans Word / PowerPoint) **· ⬇ CSV · ℹ Infos · 💬 Commenter · 🗺 Ouvrir en vue Relation Map**.

L'en-tête d'une carte se **glisse** vers une check-list ouverte en fenêtre séparée ([§ 4.3](04-accueil.md#43--fenêtres-séparées-et-glisser-déposer-depuis-les-vues)).

#### 💬 Commentaires de revue

Pour commenter la chaîne :

- **💬 Commenter**, dans la carte dépliée, la barre de la vue Relation Map ou ℹ Infos ;
- ou **clic droit sur l'en-tête** d'une carte.

Un clic droit sur une **fonction** du diagramme ou du graphe lie le commentaire à la fonction et à la chaîne. Sinon, choisir « 💬 Commenter la chaîne seule ».

Dans la fenêtre du commentaire, **⚡ Lier à des fonctions de « … »** propose les fonctions de la chaîne, à ajouter en un clic (＋).

Une chaîne commentée porte 💬 dans son en-tête ([§ 15](15-revue.md)).

<img src="img/40-chaines-infos.png" alt="Infos de chaîne" width="300" align="right">

#### ℹ Infos d'une chaîne

**ℹ Infos** (carte dépliée, ou barre de la vue Relation Map) affiche dans le panneau de détail les informations de la chaîne :

- type, couche ;
- nombre de fonctions (ou composants) et d'échanges ;
- entrées, sorties, porteurs ;
- capacités qui l'impliquent ;
- description, fonctions.

Boutons :

- **🔎 Détail complet de l'élément** ouvre le détail Capella ;
- **🗺 Vue Relation Map** ouvre le graphe ;
- **💬 Commenter** ajoute un commentaire de revue ;
- **⇶ Liens entre couches** montre les chaînes des autres couches liées à celle-ci, avec leurs fonctions (🔬 Analyses › ⇶ Liens entre couches, [§ 12.9](12-analyses.md#129--liens-entre-couches)).

<br clear="right">

![Vue Relation Map des chaînes](img/40-chaines-vue-rm.png)

## 8.3 Export groupé

1. Cochez les cartes à exporter (case à gauche de chaque carte, ou **☐ Tout**). Sans sélection, **toutes les chaînes affichées** sont exportées.
2. Réglez les options :
   - **Cadre** : cadre et onglet [FC], [OP] ou [PP] + nom, bande à la couleur de la couche ;
   - **Cartouche** : projet, diagramme, type, couche, contenu, date et fichier, numéro de planche ;
   - **Légende** ;
   - **Description** : description Capella ;
   - **Annexes** : en PDF, planches d'annexe paginées ; en ZIP, un CSV par chaîne ;
   - résolution **×1 · ×2 · ×3**.
3. Cliquez sur le format :
   - **📄 PDF** : sommaire, une planche A4 par chaîne orientée automatiquement, signets ;
   - **🗜 ZIP PNG** ;
   - **🗜 ZIP SVG** ;
   - **🌐 HTML** : rapport autonome à onglets avec recherche.

---

## 8.4 🩺 Contrôles

Troisième présentation de ⚡ Chaînes, à côté de ▦ Diagrammes et 🗺 Vue Relation Map. Elle est filtrée par la catégorie ARCADIA choisie.

Chaînes signalées :

- chaînes **vides** ;
- chaînes **discontinues** : étapes en plusieurs morceaux non reliés ;
- **implications vers un élément introuvable** : fonction, composant ou échange supprimé ou dans une bibliothèque ;
- **échanges dont une extrémité n'est pas dans la chaîne** ;
- **références** vers une chaîne introuvable ou **cycliques** ;
- chaînes **non réalisées à la couche inférieure** ou **ne réalisant rien à la couche supérieure** — seulement là où des réalisations existent déjà ;
- chaînes **hors capacité** — seulement si d'autres chaînes de la couche en ont une ;
- chaînes **sans description** ;
- chaînes **en double** ;
- **étapes portées par des fonctions non allouées** ;
- **composants isolés** dans un chemin physique.

Chaque ligne ouvre le détail de la chaîne ou sa vue 🗺.

Ces contrôles sont :

- soumis au 🩺 profil de contrôles ([§ 3.6](03-interface.md#36--profil-de-contrôles)) ;
- repris par l'indicateur « Contrôles des chaînes » du 📐 Tableau de bord ;
- pris en compte par la 💚 santé du modèle, y compris par couche.

![Contrôles des chaînes](img/40-chaines-controles.png)

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [7. 🧭 Explorateur : Arborescence et Cartes](07-explorateur.md) · [9. 📡 Flux & interfaces](09-flux-interfaces.md) ▶</sub>
