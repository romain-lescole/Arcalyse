<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [12. 🔬 Analyses](12-analyses.md) · [14. 🔎 Panneau de détail](14-panneau-detail.md) ▶</sub>

# 13. 📐 Tableau de bord

**💬 Revue & documents › 📐 Tableau de bord**. Composez vos propres tableaux de bord à partir de **tous les indicateurs calculés** (≈ 130 sur un modèle complet), d'images de diagrammes et de vues. Un tableau de bord d'exemple est créé au premier affichage ; les tableaux de bord sont conservés dans la 💾 Page HTML.

![Tableau de bord](img/80-dash-vue.png)

| Commande | Effet |
|---|---|
| **Onglets** de pages | Un onglet par tableau de bord ; **＋** ajoute une page vide ; double-clic (ou **✎** sur l'onglet actif) pour renommer. |
| **✏ Modifier / ✔ Terminer** | Passe en édition. |
| **A4 portrait / paysage** + **🖨 Imprimer** | Éléments redessinés à la taille de la page, couleurs claires, en-tête (nom, modèle, date). « Enregistrer au format PDF » dans la fenêtre d'impression pour un PDF. |
| **🌐 HTML** | Page autonome, telle qu'affichée. |
| **⬇ Valeurs** | Valeurs de la page (une ligne par valeur : élément, groupe, indicateur, catégorie, valeur, unité, détail, objectif, niveau) en CSV ou Excel (⚙ Préférences › Exports) ; en Excel, seconde feuille **Tous les indicateurs** du modèle. Les mêmes valeurs : bloc **✚ 📊 Indicateurs** des 📑 dossiers et 📘 rapports ([§ 4](04-accueil.md)), `await analysis.dashboard()` des scripts ([§ 23](23-scripts.md)), outil `metrics` du serveur MCP. |
| **⬇ JSON / ⬆ JSON** | Exporter / importer une disposition pour la réutiliser sur un autre modèle. |

**🎯 Portée** (barre, chaque page) : **Tout le modèle**, une **couche** ARCADIA (ou une famille pour SysML, UML, ReqIF) ou **◆ un élément** — un sous-système, par exemple : lui, ce qu'il contient et, pour un composant Capella, les fonctions allouées à lui, à ses sous-composants et aux composants déployés sur lui. Les indicateurs qui connaissent leurs éléments (ceux qui ont le 🔎 détail au clic) sont recomptés sur la portée ; les autres restent calculés sur tout le modèle et portent **⊘ tout le modèle**. La portée est gardée avec la page, reprise par l'impression, ⬇ Valeurs et le bloc 📊 des dossiers ; l'écart avec la version précédente n'est pas montré sous une portée (historique de tout le modèle).

Hors modification, un clic sur un diagramme ou une vue du tableau de bord l'ouvre, et un clic (ou Tab puis Entrée) sur une **barre**, une **part d'anneau**, une **ligne** ou un **chiffre** montre les **éléments derrière la valeur** (🔎) : pour un taux, ceux **hors critère** puis ceux **comptés** ; filtre, clic sur un élément pour l'ouvrir dans le panneau de détail, **▤ Ouvrir dans ▤ Tableau** (onglet à lignes données : colonnes, filtres, export), **📋 Copier** (à coller dans un tableur). Le curseur en main signale les valeurs qui ont ce détail (nombres et taux des fonctions, chaînes, échanges, liens, contrôles, complétude…).

## 13.1 Modifier un tableau de bord

![Mode édition](img/80-dash-edition.png)

En édition :

- **＋ Ajouter un élément** (barre), **＋** au survol d'un élément pour en insérer un avant lui, ou tuile **＋ Ajouter un élément** en fin de page : un **panneau s'ouvre à gauche** ([§ 13.2](#132-catalogue-des-indicateurs)) et le nouvel élément est placé aussitôt **dans la grille**, en pointillé, où il se dessine en direct pendant les réglages ;
- **⚙** configurer un élément existant (dans le même panneau), **⧉** dupliquer, **✕** retirer ;
- **glisser un élément par son titre** pour le déplacer ; **coin inférieur droit** pour le redimensionner (aimanté à une grille de 3, 4 ou 6 colonnes) ;
- nom de la page et nombre de colonnes de la grille (3, 4 ou 6) dans la barre ; **⧉ Dupliquer**, **✨ Modèle de page…**, **🗑 Supprimer** la page.

**✨ Modèle de page…** ajoute une page prête à l'emploi, adaptée au modèle ouvert et modifiable ensuite (avec des 🎯 objectifs réglés) : **📊 Synthèse du modèle**, **🏁 Revue de jalon — complétude** (descriptions, présence sur les diagrammes, traçabilité, allocation, santé), **🎚 Modèle 150 % — variantes** (Capella) ; **🧩 Modèle SysML v2**, **🧬 Modèle UML / SysML v1**, **📑 Exigences ReqIF** selon le format ; **💬 Avancement de la revue** pour tous (commentaires, check-lists, statut de revue, changements depuis la version comparée). Un type sans données pour l'instant est signalé. La première page créée à l'ouverture du tableau de bord est celle du format du modèle.

Le catalogue ne propose que les indicateurs qui ont un sens pour le format du modèle ouvert (ceux d'UML sur un modèle UML, ceux des moteurs de Capella sur un modèle Capella…).

La vue garde sa position de défilement pendant les modifications.

## 13.2 Catalogue des indicateurs

![Catalogue](img/80-dash-catalogue.png)

Le panneau de gauche (**＋ Nouvel élément**, ou ⚙ d'un élément) — **réglable en largeur** par la poignée entre lui et la grille (glisser ; double-clic : largeur par défaut ; ← → au clavier, Maj : par 100 px ; largeur gardée avec la 💾 page) :

- en haut, les **réglages** de l'élément choisi : **Titre**, **📈 Évolution d'une version à l'autre** : à chaque version du modèle ouverte dans le projet (même fichier, contenu différent ; jusqu'à 12 versions gardées avec la 💾 page), les nombres et les taux sont relevés ; un indicateur chiffré affiche alors l'écart avec la version précédente (« ▲ +2 pts depuis la version précédente », en vert ou en rouge selon l'objectif), et la représentation **📈 Évolution (versions)** trace la courbe des versions. **🎯 Objectif** (taux : seuils ✔ et ▲, « plus haut » ou « plus bas = mieux » — les catégories d'une répartition en taux prennent alors la couleur de leur niveau ; nombre : « au plus » ou « au moins » une cible, ✔ / ✖ sous la valeur ; gardé avec l'élément, repris à l'impression), **Représentation** (indicateur chiffré, jauge — vert ≥ 90 %, orange ≥ 50 %, rouge sinon —, barres horizontales ou verticales, anneau, barres empilées ou groupées, tableau, texte), **Taille** (colonnes, lignes), nombre de catégories affichées (le reste en « Autres ») et tri ; l'élément se redessine **dans la grille** à chaque réglage ;
- en bas, le **catalogue**, où chaque indicateur affiche **sa valeur sur le modèle ouvert** (nombre, taux, plage de taux « 36–100 % », total « Σ 181 », maximum ou plage quand un total n'aurait pas de sens ; calculée en arrière-plan à l'ouverture du panneau, ⏳ pendant le calcul) ; les indicateurs **sans données** dans ce modèle sont **grisés**, ou retirés avec **☐ Masquer sans données** (réglage gardé avec la 💾 page) ; **🔍 Rechercher un indicateur…** (sans accents ni majuscules, plusieurs mots dans n'importe quel ordre ; cherche aussi des **mots-clés cachés** — synonymes français et anglais, sigles, outils : « 150% », « product line » ou « pure::variants » trouvent les indicateurs de 🎚 Variantes, « requirements » ceux des exigences, « non documentés » les éléments décrits… ; les mêmes indicateurs sortent dans la recherche **Ctrl+K** de la barre, [§ 3.2](03-interface.md#32-menus-des-vues-épingles-et-ctrlk)), **⊞ Tout déplier / ⊟ Tout replier**, catégories repliables — « Mise en page » (texte libre) et « Diagrammes et vues » en tête, puis Modèle, Fonctions, Chaînes, Component Exchanges, Physical Links, Ports, Traçabilité, Capacités, Modes & états, Contrôles, Exigences, Propriétés, Données & interfaces, Contraintes, Diagrammes, santé, statut de revue, variantes, Revue, Check-lists & plans de revue, Comparaison de versions… ;
- indicateurs transverses (module 109) : dans **Modèle**, la complétude par catégorie — éléments **décrits**, éléments **représentés sur un diagramme** (`.aird` chargé, ou diagrammes du fichier pour SysML / UML) et la liste de ceux qui ne le sont **sur aucun** ; **Revue** (commentaires par statut, par criticité, par catégorie, par responsable ; clos, en retard, à vérifier) ; **Check-lists & plans de revue** (points cochés, avancement par document) ; **Comparaison de versions** (éléments changés, par catégorie de changement, par famille, par couche — dès qu'une version est chargée dans ⚖ Comparaison). Ceux de revue, de check-lists et de comparaison suivent vos changements sans ↻ Recalculer ;
- **✔ Ajouter dans la grille** valide (**✔ Enregistrer** pour un élément existant), **Annuler** ferme sans rien changer.

**Diagrammes et vues** :

| Élément | Effet |
|---|---|
| **🔲 Diagramme Capella** | **🔍 Choisir un diagramme…** dans la liste du `.aird` ouvert ; son image est enregistrée avec le tableau de bord (**↻ Mettre à jour** pour la reprendre). |
| **⇶ Liens entre couches** | Élément de départ (**🔍 Élément de départ…**) ou catégorie, redessiné sur le modèle chargé ; aussi depuis la vue ⇶, bouton **📐 Au tableau de bord** ([§ 12.9](12-analyses.md#129--liens-entre-couches)). |

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [12. 🔬 Analyses](12-analyses.md) · [14. 🔎 Panneau de détail](14-panneau-detail.md) ▶</sub>
