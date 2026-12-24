<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [4. 🏠 Accueil du projet](04-accueil.md) · [6. ▤ Tableau](06-tableau.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [2.6 Explorer en graphe](fil-rouge-ife.md#26-explorer-en-graphe)

# 5. 🗺 Relation Map

Graphe centré sur un **élément de contexte**. Ses voisins sont affichés jusqu'à la **profondeur** choisie, en suivant les **relations Capella cochées** : allocations, échanges, réalisations, décompositions, chaînes…

Pour un modèle SysML v2, UML / SysML v1 ou ReqIF, les relations proposées sont celles du format, lues par le lecteur d'Arcature : contenance, typage, généralisation, satisfy, allocate, relations ReqIF…

Menu **🏗 Architecture › Explorer › 🗺 Relation Map**.

**❓ Aide ▾ › 🎯 Visite de cette vue** la présente pas à pas. S'il n'y a pas encore d'élément de contexte, la visite en choisit un, pour montrer un graphe.

![Relation Map — vue d'ensemble](img/10-rm-vue-ensemble.png)

L'écran comprend :

- la **2ᵉ barre** (commandes du graphe) ;
- la **barre d'onglets de vues** ;
- le **panneau gauche** (arborescence) ;
- le **graphe** ;
- la **légende** (en haut à droite) ;
- la **barre d'état** (en bas).

## 5.1 La 2ᵉ barre (commandes du graphe)

![Barre de la Relation Map](img/10-rm-barre2.png)

| Bouton | Nom | Description |
|---|---|---|
| ![](img/10-rm-btn-zi.png) | Zoom avant | Agrandit le graphe (aussi Ctrl + ou Ctrl + molette). |
| ![](img/10-rm-btn-zo.png) | Zoom arrière | Réduit le graphe (aussi Ctrl −). |
| ![](img/10-rm-btn-fit.png) | Ajuster | Ajuste le graphe à la fenêtre (aussi Ctrl+W). |
| ![](img/10-rm-btn-filtres.png) | Filtres | Ouvre le tiroir des **types d'éléments** et **critères de relation**, avec leurs compteurs « cochés / total ».<br>Voir [§ 5.3](#53-filtres--types-déléments-et-critères-de-relation). |
| ![](img/10-rm-btn-ea.png) | Ouvrir tout | Développe tous les nœuds du graphe. |
| ![](img/10-rm-btn-ca.png) | Fermer tout | Replie tous les nœuds. |
| ![](img/10-rm-btn-prof.png) | Profondeur | Profondeur de voisinage autour du contexte (1 à 10) : − / + ou saisie. |
| ![](img/10-rm-btn-lay.png) | Disposition ▾ | → LR (gauche → droite), ↓ TB (haut → bas), ← RL, ◉ radiale, ⚡ zigzag (lecture de séquences).<br>Le bouton affiche la disposition courante. |
| ![](img/10-rm-btn-num.png) | Numéros | Numérote les relations. |
| ![](img/10-rm-btn-leg.png) | Légende | Affiche / masque la légende : relations présentes dans le graphe, avec leur nombre.<br>Clic sur son titre pour la replier. |
| ![](img/10-rm-btn-rln.png) | Relations | Écrit le nom des relations sur les arêtes. |
| ![](img/10-rm-btn-cut.png) | Noms | Coupe les noms trop longs. |
| ![](img/10-rm-btn-single.png) | Unique | *Actif par défaut*. Chaque élément n'est déployé qu'une fois, à sa plus courte distance du contexte — voir ci-dessous. |
| ![](img/10-rm-btn-compact.png) | Compact | Nœuds réduits, pour les grands graphes. |
| ![](img/10-rm-btn-exp.png) | Export ▾ | Image **PNG**, **JPEG** ou **SVG** du graphe.<br>**▦ Arbre par niveaux…** (CSV).<br>**⇄ Relations affichées…** (CSV).<br>Voir [§ 5.9](#59-exports-de-la-relation-map). |
| ![](img/10-rm-btn-tabadd.png) | Nouvelle vue ▾ | Ajoute un onglet de vue, voir [§ 5.2](#52-onglets-de-vues--créer-une-nouvelle-page-relation-map). |
| ![](img/10-rm-btn-vsave.png) | Sauver vue | Enregistre la vue affichée dans un fichier `.json`.<br>Bouton à droite des onglets de vues. |
| ![](img/10-rm-btn-vload.png) | Charger vue | Ouvre une vue `.json` dans un nouvel onglet.<br>Bouton à droite des onglets de vues. |

**Unique** en détail :

- chaque élément n'est déployé qu'une fois, à sa plus courte distance du contexte ;
- ses autres occurrences restent grisées et repliées (↺) ;
- un clic sur une occurrence grisée sélectionne la première et centre la vue dessus ;
- plusieurs relations du même type vers le même élément forment une seule arête « ×n ».

| Menu Disposition | Menu Export |
|---|---|
| ![Disposition](img/10-rm-menu-disposition.png) | ![Export](img/10-rm-menu-export.png) |

## 5.2 Onglets de vues : créer une nouvelle page Relation Map

Sous la 2ᵉ barre, une rangée d'onglets **Vue 1 · Vue 2 · ＋ ▾**.

Chaque vue retient :

- l'élément de contexte ;
- la profondeur et la disposition ;
- les types et relations cochés ;
- les options d'affichage : # Nums, ⌁ Relations, ✂ Noms, ⊙ Unique, ⬡ Compact, légende ;
- les éléments masqués et les nœuds repliés à la main ;
- le zoom ;
- la chaîne affichée.

**Tout changement est enregistré automatiquement** dans la vue active. Il n'y a pas de bouton « Enregistrer ».

![Onglets de vues](img/10-rm-onglets.png)

<img src="img/10-rm-menu-nouvelle-vue.png" alt="Menu nouvelle vue" width="260" align="right">

**Créer une nouvelle page (vue)** :

1. cliquez sur **＋ ▾** à droite des onglets ;
2. choisissez :
   - **⧉ Copie de la vue affichée** — même contexte, mêmes filtres et options ;
   - **☐ Vue vide (réglages de départ)** — même contexte, réglages par défaut ;
   - un **préréglage** qui ne coche que certaines relations :
     - **🧱 Structure** : décompositions, déploiement ;
     - **ƒ Fonctionnel** : sous-fonctions, allocations, échanges fonctionnels, chaînes ;
     - **🔌 Interfaces** : échanges de composants, liens physiques, ports, éléments échangés ;
     - **🧬 Traçabilité** : réalisations entre couches, capacités ;
     - **⚡ Tout** : toutes les relations ;
3. le nouvel onglet s'ouvre ; choisissez un contexte (clic dans l'arborescence) et ajustez.

<br clear="right">

#### Les préréglages en images

Exemples sur le modèle IFE. Un préréglage garde le **contexte** de la vue affichée. Choisissez donc un élément qui porte ce genre de relations :

- pour 🧱 Structure, un composant *découpé* ;
- pour ƒ Fonctionnel, un composant qui a des **fonctions allouées** ;
- pour 🔌 Interfaces, un composant **câblé** ;
- pour 🧬 Traçabilité, une **capacité** ou une fonction réalisée.

Sur un contexte sans de telles relations, la vue ne montre que lui, et la légende indique « Aucune relation affichée ». Changez alors de contexte ou passez à ⚡ Tout.

<table>
<tr><td width="50%"><b>🧱 Structure</b> — sous-fonctions de <i>Manage Audio and Video Diffusion</i> (LA)<br><img src="img/10-rm-preset-struct.png" alt="Préréglage Structure"></td>
<td width="50%"><b>ƒ Fonctionnel</b> — fonctions réalisées par <i>Remote Control SW</i> (PA) et leurs échanges<br><img src="img/10-rm-preset-func.png" alt="Préréglage Fonctionnel"></td></tr>
<tr><td><b>🔌 Interfaces</b> — <i>Private Video Display Unit</i> (PA) : déploiement, échanges de composants, liens physiques<br><img src="img/10-rm-preset-itf.png" alt="Préréglage Interfaces"></td>
<td><b>🧬 Traçabilité</b> — capacité <i>Provide Access Management Control</i> : fonctions impliquées et fonctions qu'elles réalisent<br><img src="img/10-rm-preset-trace.png" alt="Préréglage Traçabilité"></td></tr>
</table>

#### Gérer les onglets

| Geste | Effet |
|---|---|
| **Clic** | Affiche la vue. |
| **Double-clic** | Renomme la vue.<br>Un nom vidé redevient automatique : nom du contexte et couche, ex. « Cabin Terminal (LA) ». |
| **✕** | Ferme la vue. |
| **Glisser** un onglet | Le déplace. |

Un **⚠** signale que l'élément de contexte n'existe pas dans le modèle chargé.

Les vues sont enregistrées :

- dans la 💾 page HTML ;
- dans le fichier ⚙ Interface et vues (partie « 🗺 Relation Map »).

Elles sont gardées quand on charge un autre modèle.

## 5.3 Filtres : types d'éléments et critères de relation

![Tiroir des filtres](img/10-rm-filtres.png)

Le bouton **⚙ Filtres** ouvre un tiroir au-dessus du graphe, en deux colonnes :

- **Types d'éléments** : couleur par couche ARCADIA, nombre d'éléments. Seuls les types présents dans l'arborescence sont listés.
- **Critères de relation** : les relations Capella à suivre (sous-composants, allocations, échanges, réalisations, capacités, chaînes…), avec leur nombre.

Dans chaque colonne :

- un champ de **recherche** ;
- **☑ / ☐** pour tout cocher / décocher ;
- des **groupes cochables en bloc** ;
- un compteur « cochés / total », repris sur le bouton.

**×** ou **Échap** referme le tiroir.

Les couleurs restent réglables. La Relation Map ne modifie pas le modèle.

## 5.4 Panneau gauche : arborescence

<img src="img/10-rm-panneau-gauche.png" alt="Panneau gauche" width="300" align="right">

- Éléments du modèle ayant au moins une relation, à leur place hiérarchique (chaînes comprises). Au chargement, les couches sont dépliées.
- **Filtrer l'arborescence…** : filtre texte avec surbrillance.
- **Clic** sur un élément : il devient le **contexte** du graphe.
- **Ctrl/Cmd + clic**, **Maj + clic** : sélection multiple (propre à chaque vue).
- **Clic droit** : 🔎 Détail, définir comme contexte.
- **⊞ / ⊟ ▾** : tout déplier / replier.
- **◀** (en haut) replie le panneau ; le bord droit se **glisse** pour l'élargir.
- **Clic sur une chaîne (⚡)** : affiche la chaîne dans le graphe ([§ 5.8](#58-vue-chaîne)).

<br clear="right">

## 5.5 Interactions dans le graphe

| Geste | Effet |
|---|---|
| **Clic** sur un nœud | Sélectionne l'élément.<br>Le panneau 🔎 Détail, s'il est ouvert, suit la sélection. |
| **Double-clic** sur un nœud | En fait le **nouveau contexte**. |
| **Clic droit** sur un nœud | Menu contextuel (ci-dessous). |
| **+ / −** dans le coin d'un nœud | Développe / replie ce nœud. |
| **Survol** d'un nœud | Infobulle (type, nom).<br>Les voisins directs restent en évidence, le reste s'estompe. |
| **Glisser le fond** | Déplace le graphe. |
| **Molette** | Zoom. |

| Menu contextuel | Survol d'un nœud |
|---|---|
| ![Menu contextuel](img/10-rm-menu-contextuel.png) | ![Survol](img/10-rm-survol.png) |

Menu contextuel :

- **🔎 Détail** : panneau à droite du graphe ;
- **⊙ Définir comme contexte** ;
- **↓ Développer** ;
- **↑ Réduire** ;
- **👁 Masquer l'élément** : les éléments masqués sont mémorisés dans la vue.

## 5.6 Panneau 🔎 Détail de la Relation Map

<img src="img/10-rm-detail.png" alt="Détail dans la Relation Map" width="320" align="right">

Ouvert par le clic droit › 🔎 Détail. Il montre :

- le type et la description du type ;
- les **attributs** ;
- les **références sortantes** et **entrantes** ;
- les exigences ;
- le propriétaire (owner) et les éléments possédés.

Tous les liens sont **cliquables**, pour naviguer de proche en proche. **×** ferme le panneau.

<br clear="right">

## 5.7 Légende et barre d'état

![Légende](img/10-rm-legende.png)

![Barre d'état](img/10-rm-barre-etat.png)

La **légende** ne liste que les relations présentes dans le graphe affiché, avec leur nombre.

La **barre d'état** rappelle le contexte, le nombre de nœuds, le nombre d'éléments uniques et la profondeur.

## 5.8 Vue chaîne

![Vue chaîne](img/10-rm-vue-chaine.png)

Deux façons d'afficher le **graphe complet d'une chaîne** :

- un clic sur une **chaîne (⚡)** dans l'arborescence ;
- le bouton **🗺 Ouvrir en vue Relation Map** d'une carte de ⚡ Chaînes.

Le graphe montre plusieurs entrées et sorties, les ramifications et les boucles. Il est disposé en couches selon la disposition choisie (→ LR, ↓ TB, ← RL).

- Liseré **bleu** = fonction portée par un acteur, **vert** = par le système, **gris** = non allouée.
- Badges **ENTRÉE** / **SORTIE** ; arêtes étiquetées par le nom de l'échange.
- Un **bandeau** résume la chaîne : fonctions, échanges, entrées, sorties.
- Pour revenir à la Relation Map : **✕ Quitter la chaîne**, un double-clic sur un nœud ou un clic dans l'arborescence.

## 5.9 Exports de la Relation Map

| Export | Contenu |
|---|---|
| **PNG / JPEG / SVG** | Image du graphe affiché. |
| **▦ Arbre par niveaux…** (CSV) | Graphe déplié de gauche à droite — voir ci-dessous. |
| **⇄ Relations affichées…** (CSV) | Une ligne par arête : source, relation, cible, nombre, profondeur, chemin depuis le contexte.<br>En vue chaîne : source, échange, cible. |

**▦ Arbre par niveaux…** en détail :

- le contexte est en 1ʳᵉ colonne ;
- puis une colonne par niveau et par relation (« N2 · Échange fonctionnel ») ;
- seuls les nœuds affichés sont exportés ;
- « ×n » = relations fusionnées, « ↺ » = occurrence déjà déployée.

Deux options :

- **Relation dans une colonne à part** : colonnes « Relation Nn » + « Nn », pour un nombre de colonnes fixe ;
- **Répéter les cellules des parents** : utile pour filtrer ou faire un tableau croisé.

Les exports CSV passent par la fenêtre **« Colonnes de l'export »** ([§ 9.8](09-flux-interfaces.md#98--csv-enrichi-colonnes-de-lexport)). Vous pouvez y ajouter ID, type, couche, owner, description… pour chaque colonne d'éléments.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [4. 🏠 Accueil du projet](04-accueil.md) · [6. ▤ Tableau](06-tableau.md) ▶</sub>
