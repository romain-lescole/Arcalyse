<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [10. 🔲 Diagrammes](10-diagrammes.md) · [12. 🔬 Analyses](12-analyses.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [3.2 Fonctions non allouées](fil-rouge-ife.md#32-fonctions-non-allouées) · [3.3 Qualité des noms et descriptions](fil-rouge-ife.md#33-qualité-des-noms-et-descriptions) · [3.7 Liste à corriger dans Excel](fil-rouge-ife.md#37-liste-à-corriger-dans-excel)

# 11. ƒ Fonctions

**🏗 Architecture › ƒ Fonctions & échanges**, première vue de la famille. Barre de famille : **ƒ Fonctions · ƒ⇆ Échanges fonctionnels · 🟨 Activités OA**, voir [§ 9](09-flux-interfaces.md).

La vue montre les activités OA et les fonctions SA / LA / PA, **couche par couche**, avec leurs descriptions mises en avant.

- La **couche commune** choisie dans la barre de famille (OA, SA, LA, PA… ou Toutes) est reprise d'une famille à l'autre.
- À droite, la pastille **🩺 n contrôle(s) en défaut → 💚** ouvre 💚 Santé & contrôles filtrée sur la vue ([§ 12.10](12-analyses.md#1210--santé--contrôles)).

**Barre de la vue** :

- sous-vues **🌳 Hiérarchie · ▤ Tableau · ⛓ Traçabilité · 📊 Métriques · 🩺 Contrôles** ;
- couches **OA · SA · LA · PA · Toutes** ;
- **Nom ou description…** ;
- **Descriptions** : les afficher dans l'arbre ;
- **⊞ / ⊟** ;
- filtre **ALLOCATION** : 🧩 Système, 👤 Acteurs, ∅ Non allouées. Clic : afficher / masquer ; double-clic : uniquement celle-ci ;
- liste **Tous les allocataires** : un acteur, ou le système et ses sous-systèmes en arbre ;
- **⬇ CSV** ;
- **📄 Dossier fonctionnel**.

## 11.1 🌳 Hiérarchie

![Hiérarchie des fonctions](img/71-fn-tree.png)

Arbre numéroté (1, 1.1, 1.2…) avec des badges :

- allocation ;
- échanges ⇄ ;
- **réalise ⬆ / réalisée par ⬇** ;
- *sans description* ;
- *nom à revoir*.

Chaque fonction porte un liseré de la couleur de son allocation. Le liseré est double si la fonction est allouée au système et à un acteur.

**Clic sur une fonction** : sa **fiche** s'ouvre à droite. Elle montre :

- chemin, description, résumé ;
- sous-fonctions, allocation, ports ;
- échanges entrants et sortants ;
- chaînes, capacités, états ;
- arbre de traçabilité vers le haut et vers le bas.

Les liens de la fiche naviguent d'une fonction ou d'une couche à l'autre.

Le séparateur **⋮** se glisse pour ajuster les largeurs (double-clic : défaut).

![Fiche d'une fonction](img/71-fn-tree-fiche.png)

## 11.2 ▤ Tableau

![Tableau des fonctions](img/71-fn-table.png)

Une ligne par fonction, indentée (option **À plat**).

- Colonnes :
  - **redimensionnables** (bord de l'en-tête) ;
  - **triables** (clic) ;
  - **filtrables** par texte (champ sous l'en-tête) ;
  - **filtrables par valeurs comme dans Excel** (**▼** : tri, recherche, cases à cocher avec effectifs ; une colonne à plusieurs valeurs est éclatée) ;
  - **masquables** (**⊞ Colonnes**).
- Descriptions complètes en option, filtres rapides, nombre de fonctions affichées / total.
- Colonnes *Nature de l'allocation*, *Sous-système* (chemin des composants englobants), *Qualité du nom*.
- **Sélection de cellules** : clic-glisser, Ctrl+clic, Maj+clic, puis **📋 Copier** ou Ctrl+C.
- Exports **⬇ CSV** et **🌐 HTML**, avec les colonnes, largeurs, filtres et tri actuels.

![Filtre par valeurs](img/71-fn-table-filtre-valeurs.png)

## 11.3 ⛓ Traçabilité

![Traçabilité des fonctions](img/71-fn-trace.png)

Chemins **OA → SA → LA → PA** passant par la couche choisie, avec descriptions. **∅** = rupture de traçabilité.

Les en-têtes et la ligne de filtres restent visibles au défilement.

## 11.4 📊 Métriques

![Métriques](img/71-fn-metrics.png)

Comparatif des couches :

- nombre, feuilles, profondeur ;
- taux de description, d'allocation, d'échanges, de traçabilité ;
- taux de couverture par chaînes et capacités ;
- qualité des noms ;
- répartition par niveau ;
- fonctions les plus connectées.

**◂** réduit une couche (**▸** pour la déplier). Seules les couches dépliées sont exportées :

- **🌐 HTML** ;
- **🖼 PNG** haute définition ;
- **📋 copie de l'image**.

## 11.5 🩺 Contrôles et ✍ qualité des noms

![Contrôles des fonctions](img/71-fn-checks.png)

Points contrôlés :

- qualité des noms ;
- descriptions absentes ou trop courtes ;
- marqueurs TODO / TBD / NOT DONE ;
- doublons ;
- allocations manquantes, multiples ou sur une fonction mère ;
- feuilles sans échange ;
- échanges sur fonctions mères ;
- ports inutilisés ;
- ruptures de traçabilité.

**✍ Qualité des noms** (hors ligne) vérifie :

- le verbe en tête : infinitif en français, forme de base en anglais (environ 1 000 verbes intégrés) ;
- une forme en -ing ou un nom d'action en tête ;
- les verbes vagues ;
- la majuscule, les espaces, la ponctuation, la longueur ;
- la langue minoritaire dans la couche.

**⚙ Règles de nommage** : verbes métier acceptés et faux verbes. Elles sont conservées dans la 💾 page HTML.

## 11.6 📄 Dossier fonctionnel

Rapport HTML imprimable :

- un onglet par couche ;
- une section numérotée par fonction : description, allocation, entrées / sorties, réalisations, chaînes, capacités ;
- plus les métriques et les contrôles.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [10. 🔲 Diagrammes](10-diagrammes.md) · [12. 🔬 Analyses](12-analyses.md) ▶</sub>
