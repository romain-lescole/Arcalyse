<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [13. 📐 Tableau de bord](13-tableau-de-bord.md) · [15. 💬 Revue](15-revue.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [2.3 Du dessin à la fiche](fil-rouge-ife.md#23-du-dessin-à-la-fiche) · [2.4 Qui parle à qui ?](fil-rouge-ife.md#24-qui-parle-à-qui-)

# 14. 🔎 Panneau de détail

Un **clic sur un nom** ouvre le panneau de détail à droite. Cela marche presque partout : cartes, tableaux, blocs, listes, diagrammes.

![Panneau de détail](img/90-detail.png)

<img src="img/90-detail-panneau.png" alt="Détail" width="320" align="right">

Le panneau montre :

- le type technique et le **Human Type**, la description du type ;
- le nom de l'élément, avec son **icône** : celle de Capella, ou celle du lecteur d'Arcature pour un modèle SysML v2 ou UML / SysML v1 ;
- **💬 Commenter**, **💬 le nom**, **💬 la description** (revue) ;
- la **description**, mise en forme comme dans Capella :
  - bouton **‹/› HTML** : code d'origine ;
  - les liens vers d'autres éléments sont cliquables ;
- les **attributs** (un 💬 apparaît au survol de chacun) ;
- les **Diagrammes** où l'élément est représenté (clic : ouvert et centré sur lui) ;
- les **références sortantes** et **entrantes** (« qui pointe vers cet élément ? ») ;
- exigences liées, propriétés, contraintes, statut de revue, variantes, catégories, bibliothèques, REC / RPL, déploiement ;
- pour un modèle SysML v2, UML / SysML v1 ou ReqIF, la fiche du lecteur d'Arcature ;
- les **💬 Commentaires de revue** sur l'élément ;
- l'**owner (parent)** et les **owned elements**.

Tout est **cliquable** pour naviguer de proche en proche. **×** ferme le panneau.

#### 🗂 Onglets

Les sections sont réparties en onglets :

| Onglet | Contenu |
|---|---|
| **📝 Description** | La description seule, mise en forme, sur toute la hauteur du panneau. |
| **📋 Fiche** | Description, attributs. |
| **🔗 Liens** | Références, owner, éléments contenus. |
| **🧭 Sémantique** | Navigateur sémantique (ci-dessous). |
| **🔲 Diagrammes** | Diagrammes de l'élément (ci-dessous). |
| **🔬 Analyses** | Exigences, propriétés, contraintes, scénarios, statut de revue, variantes, catégories, bibliothèques, REC / RPL, déploiement. |
| **💬 Revue** | Commentaires de revue. |
| **≡ Tout** (par défaut) | Toutes les sections à la suite, sauf 🧭 Sémantique et 📝 Description (déjà dans 📋 Fiche). |

- Chaque onglet indique son nombre de sections.
- Un onglet vide pour l'élément n'est pas proposé.
- L'onglet choisi est gardé d'un élément à l'autre et enregistré avec la 💾 page.

Les boutons **◀ ▶** de la barre ([§ 3.7](03-interface.md#37---historique-de-navigation)) reviennent sur les éléments ouverts précédemment.

| ≡ Tout (par défaut) et 📋 Fiche | 🔗 Liens |
|---|---|
| ![Onglets du panneau de détail](img/90-detail-onglets.png) | ![Onglet Liens](img/90-detail-onglet-liens.png) |

#### 🧭 Navigateur sémantique

**🧭 Sémantique** : navigateur sémantique comme le *Semantic Browser* de Capella, en trois colonnes :

- **← Éléments référençants** : fonctions ou composants réalisants, composants allouant, chaînes et capacités qui l'impliquent, Parts, diagrammes… ;
- **Élément courant** : attributs et éléments contenus, par type ;
- **Éléments référencés →** : parent, fonctions allouées, éléments réalisés, échanges, attributs de référence…

Commandes :

- un clic sur un élément en fait l'élément courant (◀ ▶ pour revenir) ;
- le filtre s'applique aux trois colonnes ;
- **⤢** élargit le panneau.

#### 🔲 Diagrammes de l'élément

**🔲 Diagrammes** liste :

- les diagrammes dont l'élément est la cible ;
- ceux où il est dessiné ;
- les vues calculées sur lui (SysML v2).

Un diagramme Capella où l'élément est **masqué** (*Hide*) ou **filtré** porte la mention **masqué** : il y est enregistré (Capella le compte) mais invisible sur le dessin ; le titre le rappelle, par exemple « Diagrammes (7, dont 1 où il est masqué) ».

Un clic ouvre le diagramme **centré sur l'élément** ([§ 10](10-diagrammes.md)).

#### ⧉ Fenêtre séparée

Bouton en haut du panneau, à côté de ×. Tout le panneau, avec ses onglets, s'ouvre dans une fenêtre séparée et laisse toute la place aux vues.

- Pratique sur un autre écran ; autoriser les fenêtres surgissantes.
- La fenêtre suit l'élément choisi dans la page.
- Un clic dans la fenêtre (lien, 🧭, onglet) y navigue.
- **⧈**, ou la fermeture de la fenêtre, ramène le panneau dans la page.

#### 🎓 Visite guidée du panneau

**🎓** (en haut du panneau, à côté de ⧉) lance la **visite guidée** du panneau. Elle passe par :

- l'en-tête, 💬 commenter, les onglets ;
- 📋 Fiche, 🔗 Liens, 🧭 Sémantique, 🔲 Diagrammes, 🔬 Analyses ;
- ⧉ fenêtre séparée, ◀ ▶ historique.

Aussi par **❓ Aide ▾ › 🔎 Visite du panneau de détail**.

#### 💬 Avec le panneau Revue

**Avec le panneau 💬 Revue**, les deux panneaux partagent la colonne de droite :

- des onglets **🔎 Propriétés / 💬 Revue** passent de l'un à l'autre ;
- ouvrir le détail d'un élément affiche 🔎 Propriétés ;
- ils ont la **même largeur**, réglable en glissant leur bord gauche (double-clic : largeur par défaut) ;
- cette largeur est enregistrée avec la page ([§ 15](15-revue.md)).

<br clear="right">

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [13. 📐 Tableau de bord](13-tableau-de-bord.md) · [15. 💬 Revue](15-revue.md) ▶</sub>
