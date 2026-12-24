<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [6. ▤ Tableau](06-tableau.md) · [8. ⚡ Chaînes](08-chaines.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [2.1 Vue d'ensemble par couche](fil-rouge-ife.md#21-vue-densemble-par-couche)

# 7. 🧭 Explorateur : Arborescence et Cartes

L'Explorateur a deux onglets, en tête de la vue : **🌳 Arborescence** et **🃏 Cartes**.

- Accès : menu **🏗 Architecture › Explorer**.
- 🃏 Cartes n'apparaît qu'en mode Complet.

La barre latérale des types ([§ 6.2](06-tableau.md#62-types-déléments-barre-latérale)) n'est affichée que dans l'Explorateur et le ▤ Tableau.

La composition du modèle par type est aussi dans 🏠 Accueil › 🧩 Contenu du modèle.

Chaque onglet a sa visite : **❓ Aide ▾ › 🎯 Visite de cette vue**.

## 7.1 🌳 Arborescence

![Arborescence](img/30-explorateur-arborescence.png)

Arbre complet du modèle, limité aux types cochés dans la barre latérale :

- **🔍 recherche** par nom ou type (ici « Seat » : 61 résultats) ;
- deux présentations des résultats :
  - **🌳 Arbre** : résultats dans leurs conteneurs, grisés quand ils ne correspondent pas eux-mêmes ;
  - **☰ Liste** : à plat, triée par nom, avec le chemin, 300 lignes au plus ;
- **⊞ Tout déplier / ⊟ Tout réduire**, **Niveau 1 · 2 · 3** ;
- **⬇ JSON** : export de l'arbre ;
- **clic** sur un élément : panneau de détail.

## 7.2 🃏 Cartes

![Cartes](img/30-explorateur-cartes.png)

Les éléments sont groupés :

- par **couche ARCADIA** pour un modèle Capella ;
- par **famille** pour les autres formats ([§ 7.3](#73-modèles-sysml-uml-et-reqif--familles)).

Une carte par élément. Elle montre l'icône, le type, le nom, l'identifiant et, quand ils sont renseignés, `kind`, `nature`, `direction`, `visibility`.

Commandes :

- compteurs par couche en tête (total, OA, SA, LA, PA, EPBS, Shared) ;
- **Rechercher…** : nom, type, identifiant, couche, attributs ;
- filtres de couche **Tous · OA · SA · LA · PA · EPBS · Tranv.** ;
- **⬇ CSV** ;
- pagination par **500 cartes** (**⏮ ◀ Préc. · Suiv. ▶ ⏭**, en haut et en bas) ;
- **clic** sur une carte : panneau de détail.

## 7.3 Modèles SysML, UML et ReqIF : familles

Un modèle **SysML v2**, **UML / SysML v1** ou **ReqIF** n'a pas de couches ARCADIA. L'Explorateur range alors les éléments par **famille**, comme la ▦ Matrice ([§ 25](25-matrice.md)).

Ce regroupement s'applique à :

- la barre latérale des types ;
- les compteurs en tête de 🃏 Cartes ;
- les sections de cartes ;
- les boutons de filtre.

| Format | Familles (boutons de filtre) |
|---|---|
| SysML v2, UML / SysML v1 | **Tous · STR** (Structure) **· BEH** (Comportement) **· REQ** (Exigences & cas) **· ORG** (Organisation) **· Autres** |
| ReqIF | **Tous · SPEC** (spécifications) **· REL** (relations) **· TYPE** (types) **· Autres** |

![🃏 Cartes d'un modèle SysML v2 (VehiculeDemo) : familles STR, BEH, REQ, ORG](img/30-explorateur-cartes-sysml.png)

- « Autres » regroupe les éléments sans famille.
- Le survol d'un bouton donne le nom complet de la famille.

Voir aussi [§ 24](24-sysml-uml.md).

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [6. ▤ Tableau](06-tableau.md) · [8. ⚡ Chaînes](08-chaines.md) ▶</sub>
