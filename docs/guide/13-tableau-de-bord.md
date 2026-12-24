<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [12. 🔬 Analyses](12-analyses.md) · [14. 🔎 Panneau de détail](14-panneau-detail.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [4.3 Tableau de bord de jalon](fil-rouge-ife.md#43-tableau-de-bord-de-jalon) · [4.4 Les éléments derrière un chiffre](fil-rouge-ife.md#44-les-éléments-derrière-un-chiffre) · [5.5 Les indicateurs ont progressé](fil-rouge-ife.md#55-les-indicateurs-ont-progressé)

# 13. 📐 Tableau de bord

**💬 Revue & documents › 📐 Tableau de bord**.

Composez vos propres tableaux de bord à partir :

- de **tous les indicateurs calculés** (≈ 130 sur un modèle complet) ;
- d'images de diagrammes ;
- de vues.

Un tableau de bord d'exemple est créé au premier affichage. Les tableaux de bord sont conservés dans la 💾 Page HTML.

![Tableau de bord](img/80-dash-vue.png)

| Commande | Effet |
|---|---|
| **Onglets** de pages | Un onglet par tableau de bord.<br>**＋** ajoute une page vide.<br>Double-clic (ou **✎** sur l'onglet actif) : renommer. |
| **✏ Modifier / ✔ Terminer** | Passe en édition. |
| **A4 portrait / paysage** + **🖨 Imprimer** | Éléments redessinés à la taille de la page, couleurs claires, en-tête (nom, modèle, date).<br>Pour un PDF : « Enregistrer au format PDF » dans la fenêtre d'impression. |
| **🌐 HTML** | Page autonome, telle qu'affichée. |
| **⬇ Valeurs** | Valeurs de la page en CSV ou Excel — voir ci-dessous. |
| **⬇ JSON / ⬆ JSON** | Exporter / importer une disposition, pour la réutiliser sur un autre modèle. |

**⬇ Valeurs** en détail :

- une ligne par valeur : élément, groupe, indicateur, catégorie, valeur, unité, détail, objectif, niveau ;
- format CSV ou Excel, selon ⚙ Préférences › Exports ;
- en Excel, une seconde feuille **Tous les indicateurs** donne ceux de tout le modèle.

Les mêmes valeurs sont aussi disponibles :

- dans le bloc **✚ 📊 Indicateurs** des 📑 dossiers et 📘 rapports ([§ 4](04-accueil.md)) ;
- dans les scripts, par `await analysis.dashboard()` ([§ 23](23-scripts.md)) ;
- dans le serveur MCP, par l'outil `metrics`.

### 🎯 Portée d'une page

Dans la barre, chaque page a sa portée :

- **Tout le modèle** ;
- une **couche** ARCADIA (ou une famille pour SysML, UML, ReqIF) ;
- **◆ un élément**, par exemple un sous-système. La portée comprend alors :
  - l'élément lui-même et ce qu'il contient ;
  - pour un composant Capella, les fonctions allouées à lui, à ses sous-composants et aux composants déployés sur lui.

Ce que la portée change :

- les indicateurs qui connaissent leurs éléments (ceux qui ont le 🔎 détail au clic) sont **recomptés** sur la portée ;
- les autres restent calculés sur tout le modèle et portent la mention **⊘ tout le modèle** ;
- l'écart avec la version précédente n'est pas montré sous une portée (l'historique porte sur tout le modèle).

La portée est gardée avec la page. Elle est reprise par l'impression, par ⬇ Valeurs et par le bloc 📊 des dossiers.

### 🔎 Voir les éléments derrière une valeur

Hors modification :

- un clic sur un **diagramme** ou une **vue** du tableau de bord l'ouvre ;
- un clic (ou Tab puis Entrée) sur une **barre**, une **part d'anneau**, une **ligne** ou un **chiffre** montre les **éléments derrière la valeur**.

Le curseur en forme de main signale les valeurs qui ont ce détail : nombres et taux des fonctions, chaînes, échanges, liens, contrôles, complétude…

Dans la fenêtre qui s'ouvre :

- pour un taux, les éléments **hors critère** viennent d'abord, puis ceux **comptés** ;
- un champ filtre la liste ;
- un clic sur un élément l'ouvre dans le panneau de détail ;
- **▤ Ouvrir dans ▤ Tableau** crée un onglet à lignes données (colonnes, filtres, export) ;
- **📋 Copier** prépare la liste à coller dans un tableur.

## 13.1 Modifier un tableau de bord

![Mode édition](img/80-dash-edition.png)

En édition :

- **Ajouter un élément**, de trois façons :
  - **＋ Ajouter un élément** dans la barre ;
  - **＋** au survol d'un élément, pour en insérer un avant lui ;
  - la tuile **＋ Ajouter un élément** en fin de page.

  Un **panneau s'ouvre à gauche** ([§ 13.2](#132-catalogue-des-indicateurs)). Le nouvel élément est placé aussitôt **dans la grille**, en pointillé, et s'y dessine en direct pendant les réglages.
- **⚙** configure un élément existant (dans le même panneau), **⧉** le duplique, **✕** le retire.
- **Glisser un élément par son titre** le déplace.
- **Le coin inférieur droit** le redimensionne (aimanté à une grille de 3, 4 ou 6 colonnes).
- Dans la barre : nom de la page, nombre de colonnes de la grille (3, 4 ou 6), **⧉ Dupliquer**, **✨ Modèle de page…**, **🗑 Supprimer** la page.

La vue garde sa position de défilement pendant les modifications.

### ✨ Modèle de page…

Ajoute une page prête à l'emploi, adaptée au modèle ouvert, avec des 🎯 objectifs déjà réglés. Elle reste modifiable ensuite.

| Page type | Pour |
|---|---|
| **📊 Synthèse du modèle** | Tous les formats |
| **🏁 Revue de jalon — complétude** | Descriptions, présence sur les diagrammes, traçabilité, allocation, santé |
| **🎚 Modèle 150 % — variantes** | Capella |
| **🧩 Modèle SysML v2** | SysML v2 |
| **🧬 Modèle UML / SysML v1** | UML / SysML v1 |
| **📑 Exigences ReqIF** | ReqIF |
| **💬 Avancement de la revue** | Tous les formats : commentaires, check-lists, statut de revue, changements depuis la version comparée |

- Un type de page sans données pour l'instant est signalé.
- La première page créée à l'ouverture du tableau de bord est celle du format du modèle.

Le catalogue ne propose que les indicateurs qui ont un sens pour le format du modèle ouvert (ceux d'UML sur un modèle UML, ceux des moteurs de Capella sur un modèle Capella…).

## 13.2 Catalogue des indicateurs

![Catalogue](img/80-dash-catalogue.png)

Le panneau de gauche s'ouvre par **＋ Nouvel élément**, ou par ⚙ sur un élément.

**Largeur réglable** par la poignée entre le panneau et la grille :

- glisser pour élargir ou réduire ;
- double-clic : largeur par défaut ;
- ← → au clavier (avec Maj : par 100 px) ;
- largeur gardée avec la 💾 page.

### En haut : les réglages de l'élément

L'élément se redessine **dans la grille** à chaque réglage.

- **Titre**.
- **Représentation** :
  - indicateur chiffré ;
  - jauge (vert ≥ 90 %, orange ≥ 50 %, rouge sinon) ;
  - barres horizontales ou verticales, barres empilées ou groupées ;
  - anneau ;
  - tableau ;
  - texte ;
  - **📈 Évolution (versions)** : courbe des versions (voir ci-dessous).
- **Taille** : colonnes, lignes.
- **Nombre de catégories** affichées (le reste regroupé en « Autres ») et **tri**.
- **🎯 Objectif**, gardé avec l'élément et repris à l'impression :
  - pour un **taux** : seuils ✔ et ▲, « plus haut » ou « plus bas = mieux ». Les catégories d'une répartition en taux prennent alors la couleur de leur niveau ;
  - pour un **nombre** : une cible « au plus » ou « au moins », avec ✔ / ✖ sous la valeur.
- **📈 Évolution d'une version à l'autre** :
  - à chaque version du modèle ouverte dans le projet (même fichier, contenu différent), les nombres et les taux sont relevés ;
  - jusqu'à 12 versions sont gardées avec la 💾 page ;
  - un indicateur chiffré affiche l'écart avec la version précédente, par exemple « ▲ +2 pts depuis la version précédente », en vert ou en rouge selon l'objectif.

### En bas : le catalogue

**Chaque indicateur affiche sa valeur sur le modèle ouvert** :

- nombre, taux, plage de taux (« 36–100 % »), total (« Σ 181 ») ;
- maximum ou plage, quand un total n'aurait pas de sens ;
- calculée en arrière-plan à l'ouverture du panneau (⏳ pendant le calcul).

**Indicateurs sans données** dans ce modèle : **grisés**, ou retirés avec **☐ Masquer sans données** (réglage gardé avec la 💾 page).

**🔍 Rechercher un indicateur…** :

- sans accents ni majuscules, plusieurs mots dans n'importe quel ordre ;
- cherche aussi des **mots-clés cachés** (synonymes français et anglais, sigles, outils). Exemples :
  - « 150% », « product line » ou « pure::variants » trouvent les indicateurs de 🎚 Variantes ;
  - « requirements » trouve ceux des exigences ;
  - « non documentés » trouve les éléments décrits ;
- les mêmes indicateurs sortent dans la recherche **Ctrl+K** de la barre ([§ 3.2](03-interface.md#32-menus-des-vues-épingles-et-ctrlk)).

**Catégories repliables** (**⊞ Tout déplier / ⊟ Tout replier**) :

- en tête : « Mise en page » (texte libre) et « Diagrammes et vues » ;
- puis : Modèle, Fonctions, Chaînes, Component Exchanges, Physical Links, Ports, Traçabilité, Capacités, Modes & états, Contrôles, Exigences, Propriétés, Données & interfaces, Contraintes, Diagrammes, santé, statut de revue, variantes, Revue, Check-lists & plans de revue, Comparaison de versions…

**Indicateurs transverses** (module 109) :

- **Modèle** — complétude par catégorie :
  - éléments **décrits** ;
  - éléments **représentés sur un diagramme** (`.aird` chargé, ou diagrammes du fichier pour SysML / UML) ;
  - liste de ceux qui ne sont représentés **sur aucun** ;
  - Capella : éléments **visibles sur un diagramme** — comme ci-dessus, sans compter les diagrammes où l'élément est **masqué** (*Hide*) ou **filtré** : Capella les compte comme présents, mais aucun lecteur ne les voit — et liste des éléments **masqués sur tous leurs diagrammes** (avec ces diagrammes) ;
- **Revue** : commentaires par statut, par criticité, par catégorie, par responsable ; clos, en retard, à vérifier ;
- **Check-lists & plans de revue** : points cochés, avancement par document ;
- **Comparaison de versions** : éléments changés, par catégorie de changement, par famille, par couche — dès qu'une version est chargée dans ⚖ Comparaison.

Les indicateurs de revue, de check-lists et de comparaison suivent vos changements sans ↻ Recalculer.

### Valider

- **✔ Ajouter dans la grille** valide (**✔ Enregistrer** pour un élément existant).
- **Annuler** ferme sans rien changer.

### Diagrammes et vues

| Élément | Effet |
|---|---|
| **🔲 Diagramme Capella** | **🔍 Choisir un diagramme…** dans la liste du `.aird` ouvert.<br>Son image est enregistrée avec le tableau de bord (**↻ Mettre à jour** pour la reprendre). |
| **⇶ Liens entre couches** | Élément de départ (**🔍 Élément de départ…**) ou catégorie, redessiné sur le modèle chargé.<br>Aussi depuis la vue ⇶, bouton **📐 Au tableau de bord** ([§ 12.9](12-analyses.md#129--liens-entre-couches)). |

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [12. 🔬 Analyses](12-analyses.md) · [14. 🔎 Panneau de détail](14-panneau-detail.md) ▶</sub>
