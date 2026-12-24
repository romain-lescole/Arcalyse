<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [9. 📡 Flux & interfaces](09-flux-interfaces.md) · [11. ƒ Fonctions](11-fonctions.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [2.2 Ouvrir un diagramme](fil-rouge-ife.md#22-ouvrir-un-diagramme) · [5.3 Ce qui a bougé sur le dessin](fil-rouge-ife.md#53-ce-qui-a-bougé-sur-le-dessin)

# 10. 🔲 Diagrammes

Bouton direct **🔲 Diagrammes** de la barre (épinglé par défaut).

La vue montre les diagrammes du projet : fichier `.aird`, à côté du `.capella`. Ils sont dessinés **comme dans Capella** par la visionneuse d'Arcature. Lecture seule.

La vue est **commune à tous les formats**. Un modèle SysML v2 (vues calculées) ou UML / SysML v1 (diagrammes et tableaux du fichier) a le même explorateur, la même ▣ carte, les mêmes ℹ Infos, planches, ⧉ comparaison et ⇄ avant / après. Voir [§ 10.5](#105-modèles-sysml-v2-et-uml--sysml-v1).

## 10.1 Charger les diagrammes

- **📂 Ouvrir le .aird…** (le sélecteur s'ouvre dans le dossier du `.capella` sous Edge / Chrome) ;
- **📁 Dossier du projet…** sur l'écran d'accueil (`.capella` et `.aird` chargés ensemble) ;
- ou **glisser-déposer** le `.aird` (seul ou avec le `.capella`) sur la fenêtre.

**Images du projet** : un élément peut avoir pour style une image du projet (« Set Style to Workspace Image » de Capella, par exemple `images/avion.png`).

- Quand le projet est ouvert par **📁 Dossier du projet…**, l'élément est dessiné avec cette image.
- Sans le dossier, un pictogramme d'image la remplace.

![Liste des diagrammes](img/60-diag-liste.png)

## 10.2 L'explorateur de diagrammes (à gauche)

<img src="img/60-diag-classement.png" alt="Classement" width="340" align="right">

- **Filtrer (nom, type, sigle, couche)…** ;
- **classement** :
  - *Couche* (défaut) ;
  - *Couche › type* (OA › OAB…) ;
  - *Type de diagramme* ;
  - *Nom* ;
  - **🌳 Arborescence** : chaque diagramme sous l'élément qu'il représente, dans l'arbre du modèle. L'explorateur est compact ; déplier un nœud garde la position dans la liste ;
- groupes repliables (**⊞ / ⊟**) ;
- **largeur réglable** en glissant le séparateur (double-clic : largeur d'origine) ;
- **ℹ** au survol d'un diagramme : ses informations dans le panneau de détail ;
- **☷ Plan** sous la liste et **▣ Carte** sous l'explorateur : voir ci-dessous.

#### ☷ Plan

<img src="img/60-diag-plan.png" alt="☷ Plan du diagramme" width="300" align="right">

Le **☷ Plan**, sous la liste, est l'« Outline » de Capella. Il liste les éléments du modèle présents dans le diagramme ouvert, tel qu'il est affiché, filtres compris.

Présentations :

- **🧩 Composition** (par défaut) : chaque élément sous celui qui le contient dans le dessin (composant › sous-composant, fonction › ports et pins) ; liens et échanges en fin de liste ;
- par **type** ;
- par **couche** ;
- de **A à Z** ;
- **🌳 Arborescence** du modèle : éléments absents du diagramme grisés.

Commandes :

- filtre par nom ou type ;
- **clic** : l'élément est centré dans le dessin et son détail s'ouvre ;
- copie, export CSV / Excel des éléments de ce diagramme, de la sélection ou de tous les diagrammes ;
- **⧉** ouvre le plan dans une fenêtre séparée.

#### ▣ Carte

La **▣ Carte** est sous l'explorateur :

- ▾ pour la replier ;
- **⇲** pour la remettre dans le diagramme, **⇱** pour la ramener ;
- le **séparateur ↕** entre la liste et la carte règle la hauteur de la carte (double-clic : hauteur d'origine).

Comme le Zoom de Cameo, quand on dézoome, le **cadre bleu peut déborder le dessin**. La carte montre alors le dessin et le cadre entier, le reste en gris. On peut toujours glisser le cadre et le redimensionner par ses coins.

<br clear="right">

## 10.3 Un diagramme ouvert

![Diagramme ouvert](img/60-diag-ouvert.png)

Au-dessus du diagramme, **deux lignes** qui ne bougent pas d'un diagramme à l'autre :

![Barres du diagramme](img/60-diag-barres.png)

| Ligne | Commandes |
|---|---|
| **Identité** | Sigle et nom du diagramme.<br>**Chercher dans le diagramme** (Ctrl+F ; **Entrée** : suivant, **Maj+Entrée** : précédent).<br>**#** grille ; **◐** thème ; **📋 Copier / exporter ▾** (copie dans le presse-papiers, SVG / PNG / JPEG / impression) ; **✕** fermer.<br>L'élément représenté est dans **ℹ Infos**. |
| **Outils** | **📝 Note de revue** et **💬 Calque** ([§ 15.3](15-revue.md#153-notes-de-revue-sur-les-diagrammes)).<br>Chaînes et chemins : ceux dessinés dans le diagramme ; la chaîne mise en évidence est propre à chaque diagramme.<br>**⧩ Filtres** (ports, étiquettes, catégories d'échanges) ; zoom ; **▣ Carte**. |

Molette : zoom ; glisser : déplacement ; infobulles au survol ; mini-carte.

**Clic sur un élément** du diagramme : son **panneau de détail** s'ouvre.

Inversement, dans le panneau de détail d'un élément, la section **Diagrammes** ouvre un diagramme où il est représenté, **centré et mis en évidence**.

![Clic sur un élément → détail](img/60-diag-clic-detail.png)

**Barre de la vue** (au-dessus de l'explorateur) :

| Commande | Effet |
|---|---|
| **📂 Ouvrir le .aird…** | Charge ou remplace le `.aird` (Capella). |
| **ℹ Infos** | Fiche du diagramme ouvert dans le panneau de détail (ci-dessous).<br>Un second clic la referme. |
| **⧉ Comparer** | Le diagramme ouvert dans la fenêtre de comparaison (ci-dessous). |
| **⇄ Liens** | Capella seulement : liens entre les composants affichés dans le diagramme ouvert — voir ci-dessous. |
| **⇄ Avant / après** | Écarts du diagramme ouvert avec une version d'avant ([§ 10.6](#106--avant--après)). |
| **⬇ Exporter…** | Export en planches ([§ 10.4](#104--exporter-planches)) ; les diagrammes se choisissent dans la fenêtre. Le petit bouton **☑** de l'explorateur (à côté de ⊞ ⊟) affiche les mêmes cases dans la liste. Pour le seul diagramme ouvert : menu **📋 Copier / exporter ▾** de sa barre (ci-dessous). |

**⇄ Liens** en détail :

- montre les liens entre les composants affichés dans le diagramme ouvert, avec leurs ports ;
- les ouvre dans la vue de liens de sa couche, filtrée sur ce diagramme ([§ 9](09-flux-interfaces.md)) :
  - SA : 🧱 System Component ;
  - LA : 🧱 Logical Component ;
  - PA : petit menu **🔌 Physical Links** (entre les nœuds) ou **🔀 Component Exchanges (Behavior)** ;
- diagrammes des couches SA, LA et PA seulement ;
- ⬇ CSV de la liste dans la vue.

![⇄ Liens sur un diagramme PA : 🔌 Physical Links ou 🔀 Component Exchanges](img/60-diag-liens-menu.png)

À droite de la barre : le fichier chargé et le nombre de diagrammes.

**ℹ Infos** : le panneau de détail présente le diagramme :

- type, couche, nature ;
- nombre d'éléments ;
- date de dernière modification ;
- description ;
- élément représenté et éléments affichés, groupés par type et cliquables.

![Infos du diagramme](img/60-diag-infos.png)

#### ⧉ Comparer : la fenêtre de comparaison

**⧉ Comparer** (barre de la vue) ouvre le diagramme affiché dans la **fenêtre de comparaison**.

C'est une fenêtre séparée, une seule, réutilisée. Placez-la par exemple sur un autre écran (autoriser les fenêtres surgissantes).

Dans cette fenêtre :

- sa propre liste de diagrammes ;
- molette : zoom ; glisser : déplacer ;
- **⤢ Ajuster**, **ℹ** informations, **🔲 Ouvrir ici** ;
- un clic sur un élément ouvre son détail dans la page ;
- **🎓** lance la visite guidée de la fenêtre (aussi **❓ Aide ▾ › ⧉ Visite de la fenêtre de comparaison**).

**Clic droit** sur un diagramme de l'explorateur (ou dans le diagramme ouvert) › **⧉ Afficher dans la fenêtre de comparaison** : ce diagramme s'y affiche, celui de la page ne change pas.

### 📋 Copier / exporter le diagramme ouvert

Le bouton **📋 Copier / exporter ▾** de la barre du diagramme (à droite, avant ✕) agit sur le **seul diagramme ouvert**, pour tous les formats. Son menu a deux rubriques :

- **📋 Copier dans le presse-papiers**, à coller dans Word, PowerPoint, Outlook, Teams… :
  - **Image PNG** (haute définition) ;
  - **Image JPEG** (plus légère, contenu HTML : Word, Outlook, Teams ; un logiciel d'image reçoit la version PNG) ;
  - **Image SVG (vectorielle)** : nette à tout zoom dans PowerPoint et Word de Microsoft 365, Inkscape, Figma (navigateur récent ; sinon, une image PNG est copiée à la place) ;
  - **Code SVG (texte)** : pour une page web, un wiki, un éditeur ;
  - **Éléments représentés (tableau)** : élément, type, couche, ID, à coller dans Excel ou Word ;
- **⬇ Télécharger** : **SVG**, **PNG** (taille réelle ou ×2), **JPEG (×2)**, **Imprimer / PDF** (texte pour SysML / UML).

Pour un tableau Capella, le bouton devient **⬇ CSV ▾**.

## 10.4 ⬇ Exporter… (planches)

![Export des diagrammes](img/60-diag-export.png)

1. **⬇ Exporter…** ouvre la fenêtre. Les tableaux sont exclus.
2. **Choisir les diagrammes** (colonne de gauche) : liste à cocher par couche puis type, avec recherche (nom, sigle, type, couche), cases de groupe (une couche, un type), **Tout cocher**, **Aucun**, **+ Ouvert** (le diagramme affiché). Ce sont les mêmes cases que celles de l'explorateur (bouton **☑**).
3. Dans la fenêtre :
   - **Diagrammes exportés** : diagramme ouvert, cochés dans la liste, affichés (filtre en cours), tous — avec leur nombre ; cocher un diagramme choisit « Cochés » ;
   - **Mise en page** : Cadre et en-tête, Cartouche, Description, Annexes, Sommaire, Résolution ;
   - **Format** : **📄 PDF**, **🗜 ZIP PNG**, **🗜 ZIP SVG**, **🌐 HTML**.
4. L'**aperçu de la planche** montre le résultat :
   - cadre et en-tête : couche, sigle, nom, type ; élément représenté ;
   - cartouche : projet, type, couche, contenu, sources, date, planche.
5. **⬇ Exporter**. Selon le format :
   - PDF : sommaire, signets, annexes (alerte si le PDF risque de dépasser 40 Mo) ;
   - ZIP : un dossier par couche et un CSV d'annexe par diagramme ;
   - HTML : planches repliables par couche et type, **intégrées en SVG** : le texte des diagrammes se cherche (Ctrl+F, ou le champ 🔍 du rapport, qui surligne les libellés trouvés et déplie les diagrammes qui les contiennent).


## 10.5 Modèles SysML v2 et UML / SysML v1

Pour un modèle lu par un lecteur d'Arcature, l'explorateur, la ▣ carte, ℹ Infos, les planches et ⧉ Comparer fonctionnent comme ci-dessus. Seul le dessin change.

#### Ce qui change

- **Classement** : *Genre › origine* (défaut), *Genre*, *Origine* (Cameo, Enterprise Architect, Papyrus, vue calculée), *Nom* ou **🌳 Arborescence**.
- **SysML v2** : le texte n'a pas de diagrammes. Le lecteur **calcule des vues** (GV, IV, STV, AFV).
- **UML / SysML v1** : seuls les diagrammes et tableaux **enregistrés dans le fichier** sont montrés.
  - Un `.xmi` exporté de Cameo n'a pas de diagrammes : ouvrir le `.mdzip`.
  - Papyrus : ouvrir le `.uml` avec son `.notation`.
- Pas de **⇄ Liens** (propre à Capella). **⇄ Avant / après** fonctionne ([§ 10.6](#106--avant--après)).

#### Les deux lignes au-dessus de la vue

- **Identité** :
  - nom, origine ;
  - 🔍 Ctrl+F (Entrée : suivant) ;
  - ◐ thème Auto / Clair / Sombre ;
  - ⬇ ▾ SVG, PNG, impression ou PDF, texte ;
  - ✕.
- **Outils** :
  - 📝 Note et 💬 Calque ;
  - ⧩ filtres : étiquettes des liens, compartiments, liens par genre ;
  - zoom − % +, ⤢ tout voir, 1:1, ⌖ centrer sur l'élément choisi (touche **F**) ;
  - **?** : souris et clavier dans le dessin (clic, sélection par cadre, molette, Ctrl + molette, déplacement, double-clic) ;
  - ▣ ;
  - **🖼 Visuel** ou **≡ Texte** coloré.
- **#** grille (touche **G**), comme pour Capella.

#### Dans le dessin

**🎨 Style Cameo** : le dessin comme dans l'outil (couleurs, dégradés, polices et symboles), au lieu du dessin d'Arcalyse.

- Pour les diagrammes de Cameo / CATIA Magic et d'Enterprise Architect seulement.
- Désactivé par défaut. Le bouton clignote légèrement à sa première apparition pour le signaler.
- Un clic change le choix pour toutes ces vues. Il est gardé avec la page.
- Exports, planches, ⧉ Comparer et ⇄ Avant / après suivent le style affiché.

**Clic sur un élément** du dessin : son panneau de détail. Glisser déplace la vue sans ouvrir le détail.

**Liens vers un autre diagramme** (Cameo / CATIA Magic et Enterprise Architect, comme dans l'outil). Ouvre le diagramme cible :

- un **clic** sur une forme de diagramme (page et nom du diagramme, ou aperçu) ;
- un **double-clic** sur :
  - un élément à l'hyperlien actif vers un diagramme ;
  - une référence de diagramme, un hyperlien ou un élément composite d'EA.

Ces formes portent une petite marque ↗ en haut à droite ; l'infobulle nomme le diagramme. **◀** (Alt+←) ramène au précédent.

**🎚 Variante** (barre du dessin) : proposée quand le modèle porte des variantes (add-on Filtering, PVMT, pure::variants, ligne de produits de CATIA Magic). Elle surligne une variante comme le fait CATIA Magic :

- **vert** : présent (élément variable) ;
- **rouge estompé** : absent ;
- **jaune** : modifié par un point de variation de valeur.

#### ▦ Tableaux, matrices et Relation Map de Cameo

Pour un `.mdzip`, Cameo n'enregistre que la définition des tableaux, matrices et Relation Map. Arcalyse les recalcule et les liste avec les diagrammes (genres Tableau, Matrice, Relation Map).

| Genre | Ce qu'on peut faire |
|---|---|
| **Tableau** (Requirement Table, Generic Table, ICD, Instance Table) | Tri par clic sur l'en-tête (▲ / ▼ / sans tri), filtre.<br>Clic sur un élément → détail.<br>**▤ Tableau** ouvre ses lignes dans un onglet du ▤ Tableau : colonnes ramenées à celles d'Arcalyse, les autres en lecture seule 🔒 ; 📋 pour retirer les lignes données. |
| **Matrice** (Dependency Matrix, Allocation, Refine / Satisfy / Verify…) | En-têtes verticaux, propriétaires groupés comme dans Cameo.<br>**Éléments reliés seulement**.<br>Cellule = sens des relations (↗ ↙ ⤢). |
| **Relation Map** (et cartes de décomposition) | Arbre dessiné comme la disposition « Tree » de Cameo, liens colorés par critère et légende.<br>**⊕ / ⊖** déplie ou replie un nœud, **↺ Dépliage enregistré**.<br>Clic sur un diagramme membre : il s'ouvre.<br>**🗺 Relation Map** l'ouvre dans un onglet de la 🗺 Relation Map d'Arcalyse. |

Pour tous : ⬇ CSV (ou Excel), ≡ Texte, **ℹ Infos** (définition, critères, colonnes, remarques).

Non évalué, et signalé : portée d'un Smart Package ou d'une requête de Cameo, critères faits d'un script.

## 10.6 ⇄ Avant / après

**⇄ Avant / après** (barre de la vue) montre les **écarts du diagramme ouvert avec une version d'avant** du modèle.

- Pour Capella, UML / SysML v1 et SysML v2 (pas pour les tableaux et matrices).
- Un second clic, ou **✕**, referme l'affichage.

![⇄ Avant / après en ◐ Fondu : écarts en surbrillance et liste à droite](img/62-avap-fondu.png)

**La version d'avant** :

- **gardée d'elle-même** quand le modèle ou le `.aird` est remplacé par une version plus récente du même fichier : 🔄 mise à jour ([§ 16](16-suivi-fichier.md)), réouverture, 📁 dossier du projet ;
- ou choisie par **📂 Version d'avant…** : `.capella` **et** `.aird`, `.sysml` / `.kpar`, fichiers UML / SysML v1 ;
- ou celle chargée dans **⚖ Comparaison de versions** (marquée ⚖ dans la barre, [§ 12.4](12-analyses.md#124--comparaison-de-versions)). Si le modèle affiché est l'ancienne version (⇄ des deux versions), la version comparée est montrée comme version **d'après**.

| Commande | Effet |
|---|---|
| **◐ Fondu** | Le dessin d'après, dont seuls les écarts bougent avec le curseur **Avant ⟷ Après** — voir ci-dessous.<br>**▶** anime l'aller-retour. |
| **◧ Volet** | Les deux dessins entiers, avant à gauche de la barre, après à droite (glisser la barre ou le curseur). |
| **Surbrillance** | Vert : ajouté.<br>Rouge : retiré.<br>Orange : déplacé ou redimensionné (ancienne place en pointillé).<br>Bleu : renommé.<br>Violet : lien retracé. |
| **◀ n / N ▶** | D'un écart à l'autre. |
| **⤢** | Tout le diagramme. Molette : zoom ; glisser : déplacer. |
| **🔎 Diagrammes modifiés** | Liste les diagrammes qui diffèrent de la version d'avant (clic : l'ouvrir). |

**◐ Fondu** en détail, quand on déplace le curseur :

- les éléments ajoutés apparaissent ;
- les éléments retirés s'effacent ;
- les éléments déplacés ou redimensionnés glissent de leur ancienne place à la nouvelle ;
- les liens retracés et les éléments renommés passent en fondu enchaîné.

| ◧ Volet | 🔎 Diagrammes modifiés |
|---|---|
| ![](img/62-avap-volet.png) | ![](img/62-avap-modifies.png) |

À droite, la **liste des écarts** par genre : ajoutés, retirés, déplacés, redimensionnés, renommés, liens retracés.

- Les éléments entraînés par un conteneur sont comptés sous lui.
- **Clic** : centrer et faire clignoter ; **double-clic** : panneau de détail.
- Un diagramme absent de la version d'avant est signalé.

**Depuis ⚖ Comparaison de versions › 🔲 Diagrammes** :

- chaque diagramme a **🔲 Ouvrir** et **⇄ Avant / après** ;
- **⇄ Passer en revue** ouvre le premier de la liste ;
- **⏮ ⏭** passent ensuite d'un diagramme de la liste à l'autre (« Diagramme n / N ») ;
- **↩ Comparaison** y ramène.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [9. 📡 Flux & interfaces](09-flux-interfaces.md) · [11. ƒ Fonctions](11-fonctions.md) ▶</sub>
