<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [24. 🧩 SysML v2, 🧬 UML / SysML v1 et 📑 ReqIF](24-sysml-uml.md) · [Annexe A — Index des vues et de leurs clés](annexe-a-vues.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [3.6 Allocation en matrice](fil-rouge-ife.md#36-allocation-en-matrice)

# 25. ▦ Matrice

Éléments en **lignes** et en **colonnes**, reliés par les relations choisies :

- allocations, échanges, réalisations ;
- capacités, exigences ;
- liaisons SysML v2 et UML / SysML v1, relations ReqIF ;
- contenance ;
- ✨ relations par chemin.

Bouton direct **▦ Matrice** de la barre (à côté de ▤ Tableau), pour tous les formats. La vue est inspirée de la Dependency Matrix de Catia Magic, en lecture seule. **❓ Aide ▾ › 🎯 Visite de cette vue** la présente pas à pas.

> **Le plus rapide : partir d'un préréglage.**
>
> À la première ouverture, la matrice affiche déjà le premier **📚 préréglage** qui a des données dans le modèle (Capella : *Allocation des fonctions — SA*).
>
> Pour une autre question, cliquez sur **📚 Préréglages ▾** en haut à droite et choisissez. Par exemple :
>
> - « quel composant réalise quelle fonction ? » ;
> - « quelle capacité implique quelles fonctions ? » ;
> - « quelle exigence est satisfaite par quoi ? ».
>
> La matrice s'ouvre toute réglée dans un nouvel onglet ([§ 25.2](#252--préréglages--des-matrices-toutes-prêtes)).

## 25.1 Vue d'ensemble

![▦ Matrice — Allocation des fonctions LA sur IFE](img/25-matrice-vue.png)

![▦ Matrice — repères](img/25-matrice-reperes.png)

| N° | Zone | Rôle |
|---|---|---|
| 1 | **Onglets** | Une matrice par onglet.<br>Clic : afficher · double-clic : renommer · ✕ : fermer.<br>**+** : menu — **▦ Nouvelle matrice (vierge)**, **⧉ Copie** de l'onglet affiché (pour une variante), ou un **préréglage** du modèle (avec son nombre de liens). |
| 2 | **📚 Préréglages ▾ · 📂 Ouvrir · 💾 Enregistrer** | Matrices toutes prêtes pour le format du modèle ([§ 25.2](#252--préréglages--des-matrices-toutes-prêtes)).<br>Définition d'un onglet en `.json` ([§ 25.6](#256-onglets-enregistrement-exports)). |
| 3 | **▾ Critères** | Ce que montre la matrice : types des lignes et des colonnes, couches ou familles, portée, relations, sens, éléments affichés ([§ 25.3](#253-critères-zone-repliable--critères)).<br>Replié, il se résume en une ligne. |
| 4 | **⇄ Changer d'axes** | Les lignes deviennent les colonnes.<br>Le sens s'inverse ; tris, filtres et éléments masqués suivent. |
| 5 | **Barre d'affichage** | Grouper, ⇅ Tri, cellule en marques ou en nombre, taille des cellules.<br>🔍 filtres des lignes et des colonnes, 🎨 Marques, 🏷 Légende, exports ([§ 25.4](#254-grille)). |
| 6 | **Coin** | Dimensions (lignes × colonnes) et nom de l'onglet, types des lignes et des colonnes.<br>Ses bords se **glissent** pour élargir les noms des lignes ou la hauteur des en-têtes de colonnes. |
| 7 | **En-têtes de colonnes** | Noms verticaux avec l'icône du type, nombre de liens (Σ).<br>Bandes ▾ des groupes (clic : replier / déplier). |
| 8 | **Noms des lignes** | Icône, nom et Σ (liens de la ligne) ; lignes de groupe en gras (▾ / ▸).<br>Clic : panneau de détail ; clic droit : menu ([§ 25.4](#254-grille)). |
| 9 | **Grille** | Une marque par relation dans chaque cellule reliée (flèche de la source vers la cible).<br>Survol : croix et info-bulle ; clic : liste des liens. |
| 10 | **🏷 Légende** | Sens des flèches, formes, nombres, et la marque de chaque relation du critère.<br>Clic : la personnaliser. |
| 11 | **Statut** | Dimensions, nombre de liens et de cellules, éléments masqués.<br>Liens **tout afficher** et **voir les lignes sans relation**. |

## 25.2 📚 Préréglages : des matrices toutes prêtes

<img src="img/25-matrice-menu-prereglages.png" alt="Menu 📚 Préréglages d'un modèle Capella" width="330" align="right">

**📚 Préréglages ▾** (en haut à droite de la vue) propose les matrices les plus demandées pour le **format du modèle ouvert**.

Un clic ouvre le préréglage dans un **nouvel onglet**, avec ses types, sa ou ses relations, son sens et son regroupement. Il ne reste qu'à lire, filtrer ou exporter.

Les mêmes préréglages sont au bas du menu du bouton **+** des onglets, avec leur **nombre de liens** dans le modèle. Et une **matrice vierge** (+ › ▦ Nouvelle matrice) les présente en **cartes** dans la grille : nom, types des lignes et des colonnes, relation, nombre de liens trouvés (« ✨ calculé à l'ouverture » pour une relation par chemin ; les cartes sans lien sont estompées). Un clic sur une carte l'applique à l'onglet ; **🧩 Composer ma matrice** ouvre les critères (＋ Types des lignes) pour la construire soi-même ; les préréglages sans données dans ce modèle sont repliés en bas.

Tout se modifie ensuite comme dans n'importe quel onglet (critères, marques, tri…). L'onglet s'enregistre avec la 💾 page.

À savoir :

- les préréglages **grisés** (« rien dans ce modèle ») n'ont aucune donnée dans le modèle ouvert. Par exemple *Exigences × éléments liés* sur IFE, qui n'a pas d'exigence ;
- ceux marqués **✨** suivent plusieurs relations d'affilée (relation par chemin, [§ 25.5](#255--relation-par-chemin)). La relation est ajoutée d'elle-même à la bibliothèque de la page ;
- le **premier préréglage applicable** sert de matrice de départ quand la vue est ouverte pour la première fois ;
- un onglet ouvert depuis un préréglage alimente le 📐 Tableau de bord comme les autres (« lignes reliées », « lignes sans relation »).

<br clear="right">

### Capella

| Préréglage | Lignes × colonnes | Question à laquelle il répond |
|---|---|---|
| **Allocation des fonctions — SA · LA · PA** | Fonctions × composants (regroupées par propriétaire) | Quel composant réalise chaque fonction ?<br>Avec *Afficher : Lignes sans relation* : quelles fonctions ne sont allouées à rien ? |
| **Allocation des activités — OA** | Activités opérationnelles × entités et acteurs | Quelle entité réalise chaque activité ? |
| **Déploiement — nœuds × comportements (PA)** | Composants physiques nœuds × composants de comportement | Sur quel nœud est déployé chaque composant de comportement ? |
| **Échanges fonctionnels — SA · LA · PA** | Fonctions × fonctions (N²) | Quelles fonctions échangent entre elles, et dans quel sens ? |
| **Échanges de composants — SA · LA · PA** | Composants × composants (N²) | Quelles interfaces entre composants ? |
| **Liens physiques — PA** | Composants physiques × composants physiques | Quels composants sont câblés ensemble ? |
| **Capacités × fonctions** | Capacités (OA, SA, LA / PA) × fonctions et activités | Quelles fonctions chaque capacité implique-t-elle ? |
| **Capacités × systèmes / acteurs impliqués** | Capacités × système et acteurs | Qui participe à chaque capacité ? |
| **Capacités × chaînes fonctionnelles** | Capacités × chaînes | Quelles chaînes illustrent chaque capacité ? |
| **Missions × capacités** | Missions × capacités | Quelles capacités servent chaque mission ? |
| **Chaînes fonctionnelles × fonctions** | Chaînes × fonctions | Par quelles fonctions passe chaque chaîne ? |
| **Réalisations — fonctions SA → OA · LA → SA · PA → LA** | Fonctions d'une couche × celles de la couche supérieure | La traçabilité fonctionnelle entre couches est-elle complète ? |
| **Réalisations — composants LA → SA · PA → LA** | Composants × composants de la couche supérieure | Quel composant logique est réalisé par quel composant physique ? |
| **Exigences × éléments liés** | Exigences × éléments du modèle | Quelle exigence est tracée vers quel élément ? |
| **Composants PA × LA ✨ via fonctions** | Composants physiques × composants logiques | Quel composant physique réalise, par ses fonctions, un composant logique ? |
| **Composants LA × systèmes / acteurs ✨ via fonctions** | Composants logiques × système et acteurs | Même question une couche plus haut. |
| **Capacités × systèmes / acteurs ✨ via fonctions** | Capacités × système et acteurs | Qui porte les fonctions de chaque capacité ? |

Quelques préréglages sur le modèle d'exemple IFE (zone des critères repliée) :

<table>
<tr><td width="50%"><b>Allocation des fonctions — SA</b><br><img src="img/25-preset-alloc-sa.png" alt="Allocation des fonctions — SA"></td>
<td width="50%"><b>Déploiement — nœuds × comportements (PA)</b><br><img src="img/25-preset-deploy-pa.png" alt="Déploiement — nœuds × comportements"></td></tr>
<tr><td><b>Échanges de composants — LA</b><br><img src="img/25-preset-ce-la.png" alt="Échanges de composants — LA"></td>
<td><b>Liens physiques — PA</b><br><img src="img/25-preset-pl-pa.png" alt="Liens physiques — PA"></td></tr>
<tr><td><b>Réalisations — fonctions LA → SA</b><br><img src="img/25-preset-real-fn-la.png" alt="Réalisations — fonctions LA → SA"></td>
<td><b>Capacités × fonctions</b><br><img src="img/25-preset-cap-fn.png" alt="Capacités × fonctions"></td></tr>
<tr><td><b>Chaînes fonctionnelles × fonctions</b><br><img src="img/25-preset-fc-fn.png" alt="Chaînes fonctionnelles × fonctions"></td>
<td><b>Composants PA × LA ✨ via fonctions</b><br><img src="img/25-preset-ch-pc-lc.png" alt="Composants PA × LA via fonctions"></td></tr>
</table>

### SysML v2

<img src="img/25-matrice-menu-sysml2.png" alt="Menu 📚 Préréglages d'un modèle SysML v2" width="330" align="right">

| Préréglage | Question |
|---|---|
| **Usages × définitions (typage)** | De quelle définition chaque usage est-il le type ? |
| **Exigences × éléments (satisfy, verify, sujet)** | Quel élément satisfait ou vérifie chaque exigence ? |
| **Définitions × contenu (composition)** | Que contient chaque définition ? |
| **Parts × comportements (perform, exhibit)** | Quelle part réalise quelle action, présente quel état ? |
| **Allocations** | Que alloue-t-on à quoi ? |
| **Connexions (connexion, flux, liaison)** | Qui est relié à qui ? |
| **Définitions × ports ✨ composition puis typage** | Quels types de ports chaque définition expose-t-elle ? |

<br clear="right">

<table>
<tr><td width="50%"><b>Usages × définitions (typage)</b> — VehiculeDemo<br><img src="img/25-preset-sy-typ.png" alt="Usages × définitions"></td>
<td width="50%"><b>Exigences × éléments</b> — VehiculeDemo<br><img src="img/25-preset-sy-req.png" alt="Exigences × éléments"><br><br><b>Définitions × ports ✨</b><br><img src="img/25-preset-ch-def-port.png" alt="Définitions × ports"></td></tr>
</table>

### UML / SysML v1

<img src="img/25-matrice-menu-uml.png" alt="Menu 📚 Préréglages d'un modèle UML / SysML v1" width="330" align="right">

| Préréglage | Question |
|---|---|
| **Exigences × éléments (satisfy, verify, refine, trace)** | Quel bloc satisfait, quel cas de test vérifie chaque exigence ? |
| **Exigences × exigences (deriveReqt)** | Quelles exigences dérivent de quelles autres ? |
| **Blocs × blocs (composition, généralisation, association)** | Comment les blocs sont-ils liés entre eux ? |
| **Cas d'utilisation × acteurs (association, inclusion)** | Quel acteur participe à quel cas d'utilisation ? |
| **Propriétés × types (typage)** | Quel est le type de chaque propriété ? |
| **Allocations** | Que alloue-t-on à quoi («allocate») ? |
| **Blocs × types des parts ✨ contenance puis typage** | De quels blocs chaque bloc est-il composé ? |

<br clear="right">

<table>
<tr><td width="50%"><b>Exigences × éléments</b> — Satellite (SysML v1)<br><img src="img/25-preset-uml-req.png" alt="Exigences × éléments"></td>
<td width="50%"><b>Blocs × blocs</b><br><img src="img/25-preset-uml-blk.png" alt="Blocs × blocs"></td></tr>
<tr><td colspan="2"><b>Blocs × types des parts ✨</b><br><img src="img/25-preset-ch-bloc-parts.png" alt="Blocs × types des parts"></td></tr>
</table>

### 📑 ReqIF

<img src="img/25-preset-rq-rel.png" alt="Exigences × exigences (relations ReqIF)" width="420" align="right">

**Exigences × exigences (relations ReqIF)** :

- une relation par type de relation du fichier (satisfait, raffine, dépend de…) ;
- regroupées par chapitre.

Ci-contre sur l'archive d'essai `ExigencesImages.reqifz`.

Le menu annonce aussi, grisées, les **matrices des projets Cameo** (Dependency Matrix, Allocation Matrix… d'un `.mdzip`), à venir. En attendant, elles s'ouvrent depuis 🔲 Diagrammes ([§ 10.5](10-diagrammes.md#105-modèles-sysml-v2-et-uml--sysml-v1)).

<br clear="right">

## 25.3 Critères (zone repliable ▾ Critères)

![Zone des critères](img/25-matrice-criteres.png)

| Réglage | Effet |
|---|---|
| **Lignes · Colonnes** | Types, couches ARCADIA ou familles, 🎯 Portée — voir ci-dessous. |
| **⇄ Changer d'axes** | Les lignes deviennent les colonnes.<br>Le sens s'inverse ; tris, filtres et éléments masqués suivent. |
| **Critère** | Une ou plusieurs relations (＋ Relations…) — voir ci-dessous.<br>✕ sur une relation la retire. |
| **Sens** | → Ligne vers colonne, ← Colonne vers ligne, ⇄ Les deux. |
| **Afficher** | Avec relations (par défaut), Tous les éléments, Lignes sans relation (ex. fonctions non allouées), Colonnes sans relation. |

**Lignes · Colonnes** en détail :

- **Types** : ＋ Types… propose les types présents, par couche ou par famille. *Mêmes types que les lignes* donne une matrice N × N.
- **Couches ARCADIA ou familles** (comme dans [§ 7.3](07-explorateur.md#73-modèles-sysml-uml-et-reqif--familles)) :
  - SysML / UML : STR, BEH, REQ, ORG ;
  - ReqIF : SPEC, REL, TYPE ;
  - aucune cochée : toutes.
- **🎯 Portée** : contenu d'éléments choisis, à tous les niveaux ou directement.

**Critère** en détail, dans l'ordre de ＋ Relations… :

- en tête, celles qui relient les lignes et les colonnes choisies, avec leur nombre de liens ;
- puis les ✨ relations par chemin ;
- les autres relations ;
- et *Avancé* : références par attribut.

<table>
<tr><td width="50%"><b>＋ Types…</b> : types présents, regroupés par couche ou par famille, avec leur nombre ; <i>Montrer les types techniques</i> ajoute allocations, ports, Parts…<br><img src="img/25-matrice-types.png" alt="Choix des types"></td>
<td width="50%"><b>＋ Relations…</b> : d'abord celles qui relient les types choisis (nombre de liens), puis les ✨ relations par chemin (<b>＋ Nouvelle relation par chemin…</b>), les autres et les références par attribut<br><img src="img/25-matrice-relations.png" alt="Choix des relations"></td></tr>
</table>

## 25.4 Grille

![Barre d'affichage](img/25-matrice-barre.png)

- **Grouper** : aucun, par **propriétaire** ou par **couche / famille**. Les groupes se replient (▾ / ▸) ; un groupe replié montre le total de ses liens.
- **⇅ Tri** des lignes et des colonnes : nom, nombre de liens, propriétaire, type.
  - ▲ croissant ou ▼ décroissant ;
  - avec des groupes, le tri se fait dans chaque groupe.
- **Cellule** :
  - *↗ Marques* : diagonale fléchée de la source vers la cible, nombre de liens en petit ; une marque par relation ;
  - *＃ Nombre* : nombre de liens sur un fond coloré.
- **− 22px +** : taille des cellules.
- **🔍 Filtrer les lignes… / les colonnes…** par nom ; **Σ** par ligne et par colonne.
- Grandes matrices : seules les cellules visibles sont dessinées ; des milliers d'éléments restent fluides.

<img src="img/25-matrice-nombre-groupes.png" alt="Cellules en nombre, groupées par propriétaire" width="100%">

*Échanges fonctionnels — PA* en **＃ Nombre**, groupé par propriétaire : chaque bloc vert donne le nombre d'échanges entre deux fonctions.

**Survol** d'une cellule : la ligne et la colonne sont surlignées (croix). Une info-bulle nomme les deux éléments et les relations.

**Clic** sur une cellule : la fenêtre des liens s'ouvre.

- Elle montre la relation, source → cible, l'élément porteur et les éléments intermédiaires d'une ✨ relation par chemin.
- Chaque nom est cliquable vers le panneau de détail.
- Boutons **🔍 Ligne · 🔍 Colonne · 💬 Commenter**.

<table>
<tr><td width="62%"><b>Survol</b><br><img src="img/25-matrice-survol.png" alt="Survol d'une cellule"></td>
<td><b>Clic sur une cellule</b><br><img src="img/25-matrice-liens.png" alt="Liens d'une cellule"><br><br><b>Clic droit sur un nom</b><br><img src="img/25-matrice-menu-entete.png" alt="Menu d'un nom de ligne"></td></tr>
</table>

**Clic droit** sur un nom de ligne ou de colonne :

- 🔍 détail ;
- 💬 commenter ;
- 🎯 portée « contenu du propriétaire » ;
- 🙈 masquer. Le statut compte les éléments masqués ; *tout afficher* les rend.

**Clavier** (la grille a le focus après un clic) :

- flèches, Page préc. / suiv. ;
- Entrée ou Espace : liens de la cellule ;
- Échap : ferme la fenêtre.

<table>
<tr><td width="50%"><b>🎨 Marques</b> : couleur, forme (flèche, tirets, épaisse, point, carré, losange, coche, croix, texte) et texte de chaque relation ; ↺ marque par défaut ; <i>Appliquer à tous les onglets</i><br><img src="img/25-matrice-marques.png" alt="Marques des relations"></td>
<td width="50%"><b>⇅ Tri</b> des lignes et des colonnes<br><img src="img/25-matrice-tri.png" alt="Tri"></td></tr>
</table>

## 25.5 ✨ Relation par chemin

Une **✨ relation par chemin** suit plusieurs relations d'affilée. Par exemple : *composant physique → fonction physique → fonction logique réalisée → composant logique*.

Chaque couple (départ, arrivée) compte un lien dans la cellule. Les éléments intermédiaires apparaissent dans la fenêtre des liens.

Créez-la par **＋ Relations… › ＋ Nouvelle relation par chemin…**. Trois préréglages Capella, un SysML v2 et un UML en apportent une toute faite.

![Éditeur d'une relation par chemin](img/25-matrice-chemin.png)

C'est le même éditeur que la ✨ colonne par chemin du ▤ Tableau ([§ 6.5](06-tableau.md#65--colonne-par-chemin-metachain)) :

- **Nom** ;
- **Reprendre** une colonne par chemin du ▤ Tableau ;
- **Étapes** : le type de chaque étape est imposé par la précédente ;
- nombre de liens dans le modèle, et contrôle du départ et de l'arrivée par rapport aux types de l'onglet ;
- **👁 Aperçu en direct** sur un élément d'exemple.

**💾 Enregistrer** l'ajoute à la bibliothèque de la page et la coche dans l'onglet.

## 25.6 Onglets, enregistrement, exports

- **Onglets** : comme le ▤ Tableau (double-clic : renommer, + : copie).
  - Enregistrés avec la 💾 page et dans ⚙ Interface et vues.
  - Cherchables par Ctrl+K.
- **💾 Enregistrer · 📂 Ouvrir** la définition d'un onglet en `.json`.
  - Contenu : types, relations, sens, affichage, ✨ relations par chemin utilisées.
  - Usage : partager une matrice avec l'équipe, ou la rejouer sur une autre version du modèle.
- **⬇ Exporter ▾** : la matrice (noms × noms, marques) ou la liste des liens (une ligne par lien), chacune en **CSV**, **Excel**, **page HTML** ou **Word** — le format est celui de la ligne choisie dans le menu ; **📗 Classeur Excel** : les deux, en feuilles « Matrice » et « Liens ». Word refuse une matrice de plus de 63 colonnes (limite de Word) : exportez-la alors en HTML ou en Excel.
  - la **page HTML** de la matrice la présente comme la vue : lignes de groupe (▾ / ▸ et total d'un groupe replié), bandes des groupes de colonnes aux couleurs de la couche ou de la famille, noms de colonnes verticaux avec leurs icônes, marques de chaque relation, Σ et légende ; en-têtes collants, croix de survol, infobulle des liens d'une cellule, champs « Filtrer les lignes » / « Filtrer les colonnes », 🖨 Imprimer ; tous les groupes y sont : un clic sur ▾ / ▸ replie ou déplie les lignes d'un groupe ou les colonnes d'une bande (remplacées par leur total), dans l'état de la vue au départ ; **Cases − / +** règle la taille des cases, les poignées du coin (bord droit, bord bas) la largeur des noms et la hauteur des en-têtes ;
  - **🖼 Image de la matrice** : la matrice entière (pas seulement la partie visible) au même dessin, sur fond blanc, avec titre, critères et légende — **PNG**, **SVG** (vectoriel, texte cherchable) ou **📋 Copier l'image** (à coller dans Word, PowerPoint…). Très grande matrice : le PNG est réduit, le SVG garde tout.
- **📋 Copier** : pour Excel ou Word.
- **📐 Tableau de bord** : « lignes reliées » et « lignes sans relation » de chaque onglet.
- **📜 Scripts** : `await analysis.matrix()`.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [24. 🧩 SysML v2, 🧬 UML / SysML v1 et 📑 ReqIF](24-sysml-uml.md) · [Annexe A — Index des vues et de leurs clés](annexe-a-vues.md) ▶</sub>
