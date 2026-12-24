<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [23. 📜 Scripts (macros)](23-scripts.md) · [25. ▦ Matrice](25-matrice.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [Épilogue — Les autres formats](fil-rouge-ife.md#les-autres-formats)

# 24. 🧩 SysML v2, 🧬 UML / SysML v1 et 📑 ReqIF

Arcalyse lit aussi trois autres familles de fichiers. Il le fait grâce aux **lecteurs autonomes d'Arcature**, le projet frère (Apache 2.0), embarqués dans le fichier.

Tout se passe sur le poste, **en lecture seule**. Le modèle est converti en éléments comme un `.capella` : les vues génériques fonctionnent de la même façon.

| Format | Fichiers | Lecteur | Livrable |
|---|---|---|---|
| **SysML v2** (notation textuelle) | `.sysml`<br>archive `.kpar`<br>dossier de `.sysml` (noms résolus d'un fichier à l'autre) | lecteur SysML v2 d'Arcature<br>Mode d'emploi technique : [`docs/SYSML-V2.md`](../SYSML-V2.md) | `arcalyse-sysml2.html`, `arcalyse-complet.html` |
| **UML 2.5.1**, **SysML v1**, **UAF 1.2** | `.uml` d'Eclipse UML2 / Papyrus (avec son `.notation`)<br>`.xmi` (OMG, Cameo, Papyrus, Enterprise Architect)<br>`.mdzip` (Cameo / CATIA Magic)<br>`.qea` (Enterprise Architect 16+)<br>projet **IBM Rhapsody** au format texte (`.rpy` et son dossier `_rpy`) | lecteur UML / SysML v1 d'Arcature<br>[`docs/UML.md`](../UML.md) | `arcalyse-uml.html`, `arcalyse-complet.html` |
| **ReqIF 1.0 à 1.2** (exigences) | archive `.reqifz` (avec les images des textes)<br>`.reqif`<br>dossier de `.reqif` et de leurs images | lecteur ReqIF d'Arcature<br>[`docs/REQIF.md`](../REQIF.md) | `arcalyse-reqif.html`, `arcalyse-complet.html` |

La version Capella (`arcalyse-capella.html`) ne contient aucun de ces lecteurs. Les cinq livrables sont bilingues (bascule 🌐).

## 24.1 Ouvrir

On ouvre ces fichiers comme un `.capella` ([§ 2](02-demarrer.md)) :

- glisser-déposer n'importe où dans la fenêtre ;
- bouton de la **carte du format** sur l'écran d'ouverture, ou le dossier :
  - **📂 Fichier .sysml / .kpar…** ;
  - **📂 Fichier modèle…** pour UML / SysML v1 ;
  - **📂 Fichier .reqif / .reqifz…** ;
- **📁 Fichier › 📂 Ouvrir un modèle…** (type « Tous les modèles ») ;
- **📁 Ouvrir le dossier du projet…**.

Cas particuliers :

- **Papyrus** : déposez ou choisissez **le `.uml` et son `.notation` ensemble** (ou le dossier du projet). Un `.notation` seul est refusé, avec une explication.
- **`.mdzip`** : l'archive est décompressée par le navigateur (Chrome / Edge 80+, Firefox 113+, Safari 16.4+).
- **Anciens projets d'Enterprise Architect** (`.eap`, `.eapx`, `.feap`) : ils ne sont pas lus. Enregistrez-les en `.qea` ou exportez-les en XMI.
- **Rhapsody** : ouvrez le **dossier du projet**, c'est-à-dire le `.rpy` et son dossier `_rpy` (un paquetage par fichier `.sbs`). Le modèle est lu ; ses diagrammes ne le sont pas encore.
- **ReqIF** : voir [§ 24.5](#245--reqif).

### 📎 Projet Papyrus sur plusieurs fichiers

Un projet Papyrus peut s'étendre sur plusieurs fichiers : bibliothèque de types `lib/Types.uml#…`, profil, sous-modèle contrôlé. Ouvrez alors le dossier du projet, ou déposez les fichiers ensemble.

Le modèle principal est celui qu'aucun autre ne référence. S'il y en a plusieurs, une fenêtre au centre de l'écran demande lequel ouvrir.

Le lecteur ne lit que ce modèle. Les références vers les autres fichiers sont **signalées** :

- ligne 📎 de l'en-tête de 🧬 UML / SysML v1 ;
- case « Fichiers référencés » de 🏠 Accueil ;
- contrôle 🩺 « Références vers d'autres fichiers non lus » ;
- indicateur du tableau de bord.

## 24.2 Ce qui fonctionne comme pour Capella

**Explorer** :

- 🌳 Arborescence ;
- 🃏 Cartes, groupées par **famille** au lieu des couches ARCADIA, avec les filtres de famille ([§ 7.3](07-explorateur.md#73-modèles-sysml-uml-et-reqif--familles)) :
  - SysML, UML : structure, comportement, exigences, organisation ;
  - ReqIF : spécifications, relations, types ;
- ▤ Tableau (colonnes des attributs et des références) ;
- ▦ Matrice (préréglages du format, [§ 25](25-matrice.md)) ;
- 🔍 Ctrl+K ;
- panneau de détail (références sortantes et entrantes, section propre au format) ;
- 🗺 Relation Map, avec les relations du format :
  - SysML v2 : typage, spécialisation, composition, connexions, satisfy, allocations… ;
  - UML / SysML v1 : généralisations, compositions, associations, satisfy, allocations… ;
  - ReqIF : relations ReqIF.

**Vérifier** :

- 💚 Santé & contrôles (diagnostics et contrôles du lecteur) ;
- 📐 tableau de bord (indicateurs du format) ;
- **⚖ Comparaison de versions** avec une autre version du même format ([§ 12.4](12-analyses.md#124--comparaison-de-versions)) :
  - onglet 🔷 Modèle ;
  - onglet 🔲 Diagrammes, qui compare les diagrammes ou vues des deux versions **sans `.aird`** ;
  - sous chaque version : l'outil, la version du modèle, le nombre d'éléments et de diagrammes.

**Suivre le fichier** : **🔄 Suivi du fichier** détecte une nouvelle version enregistrée par l'outil (Cameo, Papyrus, Enterprise Architect, éditeur SysML v2, outil d'exigences…). Il montre le delta et met à jour l'affichage après validation, en gardant la vue ([§ 16](16-suivi-fichier.md)). Les autres fichiers du projet (`.notation`, modèles référencés) sont repris de l'ouverture.

**Diagrammes** : **⇄ Avant / après** montre les écarts d'un diagramme (UML / SysML v1) ou d'une vue calculée (SysML v2) avec une version d'avant ([§ 10.6](10-diagrammes.md#106--avant--après)). Cette version d'avant est :

- gardée d'elle-même par le suivi ou une réouverture du même fichier ;
- ou choisie par **📂 Version d'avant…** ;
- ou celle de ⚖ Comparaison.

**Revue & documents** :

- 💬 Revue, y compris les notes sur les diagrammes et les vues ;
- 📑 dossiers ;
- 📘 Rapports ([§ 21.8](21-pas-a-pas.md#218-tutoriel--un-ssdd-sur-mesure-pour-un-modèle-sysml)) :
  - **🧩 Plans SysML à adapter** (SSS, SSDD) ;
  - modèles sur mesure par type, stéréotype, relation ou chemin ;
- 💾 page enregistrée.

**Accueil** : 🏠 Projet est adapté au format :

- cases **Fichiers du projet** : modèle, diagrammes ou vues, validation ; pour ReqIF : exigences, pièces jointes, lecture ;
- tâches de « Que voulez-vous faire ? » propres au format ;
- contenu par famille.

**Aide** :

- la visite guidée **🎯 de la vue affichée** et celle de ⚖ Comparaison adaptent leurs textes au format ;
- **🌐** change de langue sans perte (le fichier est relu dans l'autre langue).

Les vues propres à Capella n'ont pas de données : fonctions, échanges, chaînes, scénarios, analyses ARCADIA, 🎚 Variantes. Elles sont retirées des menus en Essentiel et grisées en Complet.

## 24.3 🧩 SysML v2

### 🏗 Architecture › 🧩 SysML v2

La vue a quatre onglets, chacun avec ⬇ CSV :

- **🧩 Éléments** : puces par famille (Structure / Comportement / Exigences & cas / Organisation), métaclasses, recherche ;
- **🔗 Liaisons** : par relation (source, cible, via) ;
- **🩺 Diagnostics** : erreurs et avertissements du lecteur (fichier, ligne, règle, message, élément) ;
- **📄 Fichiers** : texte de chaque fichier, avec les numéros de ligne.

![🧩 SysML v2 › 🧩 Éléments sur VehiculeDemo.sysml](img/24-sysml-elements.png)

### 🔲 Vues calculées

SysML v2 n'a pas de fichier de diagrammes. Le lecteur **calcule des vues** depuis le texte et les dispose automatiquement :

- **GV** vue générale ;
- **IV** interconnexion ;
- **STV** états ;
- **AFV** flux d'actions.

Elles s'ouvrent dans la vue 🔲 commune ([§ 10.5](10-diagrammes.md#105-modèles-sysml-v2-et-uml--sysml-v1)), avec :

- explorateur par genre ou 🌳 arborescence, recherche, thème ;
- ⧩ filtres, zoom, ▣ carte ;
- 📝 notes de revue, **≡ Texte** coloré ;
- exports (SVG, PNG, PNG ×2, Imprimer / PDF, texte), planches ;
- ⇄ Avant / après.

![Vue calculée d'interconnexion (IV) dans 🔲 Diagrammes : explorateur par genre, ☷ plan, ▣ carte](img/24-sysml-vue-calculee.png)

### Icônes SysML v2

Les icônes sont dessinées dans Arcature, une par métaclasse de la norme (part, port, action, état, exigence, paquet…) :

- définition : pleine, aux angles vifs ;
- usage : clair, arrondi ;
- usage de référence : en tirets ;
- direction, rôle, port conjugué ou import récursif : marqués dans un coin.

Chaque genre de vue a son icône, dans sa couleur, avec l'étiquette du cadre marquée **« S »**.

## 24.4 🧬 UML / SysML v1

### 🏗 Architecture › 🧬 UML / SysML v1 › 🧬 Modèle

La vue indique l'outil et la version reconnus. Elle a trois onglets, avec ⬇ CSV :

- **🧩 Éléments** : famille, type, métaclasse, nom qualifié, déclaration, ligne ;
- **🔗 Liaisons** : par relation ;
- **🩺 Diagnostics** : la validation d'Arcature selon les contraintes de la spécification UML 2.5.1 et des profils SysML 1.7 et UAF 1.2, sous leur nom.

### Comprendre les diagnostics

Toutes les contraintes de la norme sont vérifiées, alors que Cameo n'en active qu'une partie par défaut. Un grand modèle peut donc en compter des milliers, dus le plus souvent à quelques règles.

En tête de l'onglet 🩺 Diagnostics, **Σ Répartition par règle** les regroupe.

**Impact réel** : chaque règle reçoit un impact, à la place de la gravité de la norme (qui classe presque tout en « erreur ») :

- 🔴 **incohérence** : le modèle se contredit (flux sans connecteur, cycle, référence vers rien). À regarder en priorité.
- 🟡 **à vérifier** : oubli ou doublon probable (noms en double, contexte d'une relation, classe active).
- 🟢 **forme** : écart sans conséquence, souvent dû à l'enregistrement du fichier. Hors score de santé.

**Fiche** : un clic sur une règle déplie sa fiche :

- ce que dit la règle ;
- cause probable ;
- est-ce grave ;
- correction ;
- éléments concernés.

La fiche est aussi accessible depuis les diagnostics du panneau de détail d'un élément.

**Case ☑** : chaque règle a une case pour ne plus la compter. Elle disparaît alors de 🏠 Accueil, de 💚 Santé et du tableau de bord (choix gardé dans le 🩺 profil). La règle d'Arcature **ARC_UML_02** (éléments sans nom, surtout des connecteurs et extrémités d'associations) est désactivée par défaut.

Suivent ce classement :

- les contrôles 🩺 ;
- la case **Validation** de 🏠 Accueil (« 3 incohérence(s) · 2 à vérifier · 10 écart(s) de forme ») ;
- sa tâche (« Regarder N incohérence(s) »).

![🧬 Modèle › 🩺 Diagnostics : Σ Répartition par règle (impact réel, fiche, case à cocher), puis les diagnostics par impact — Satellite-sysml1.xmi](img/24-uml-modele.png)

### Type des éléments et panneau de détail

Le **type** d'un élément est son stéréotype SysML (Block, Requirement, PartProperty…), sinon sa métaclasse UML. Les propriétés des stéréotypes (texte et identifiant d'une exigence…) sont des colonnes du ▤ Tableau.

Le panneau de détail montre :

- type, métaclasse, stéréotypes ;
- déclaration, attributs écrits ;
- liaisons, diagnostics ;
- un extrait XMI.

### 🔲 Diagrammes du fichier

La vue 🔲 Diagrammes montre ([§ 10.5](10-diagrammes.md#105-modèles-sysml-v2-et-uml--sysml-v1)) :

- les **diagrammes et tableaux enregistrés dans le fichier**, dessinés tels qu'ils ont été mis en page dans l'outil :
  - Cameo et Enterprise Architect (bdd, ibd, act, stm, sd, uc, req, par, pkg) ;
  - Papyrus avec son `.notation` ;
- les **tableaux, matrices et Relation Map de Cameo**, recalculés d'après leur définition.

Il n'y a pas de vues calculées pour ces formats.

Chaque diagramme est dessiné à son ouverture : les plus chargés peuvent demander quelques secondes. **⇄ Avant / après** compare un diagramme à sa version d'avant. Les diagrammes de Rhapsody ne sont pas encore lus.

### Vues de la famille 🧬 UML / SysML v1

La **famille 🏗 Architecture › 🧬 UML / SysML v1** compte huit vues, avec une barre de famille sous la barre principale. S'y ajoutent des vues de **✅ Vérifier**. Chaque vue a ses présentations et ses 🩺 contrôles (repris par 💚 Santé).

| Vue | Menu | Présentations |
|---|---|---|
| 🧬 Modèle | 🏗 | 🧩 Éléments · 🔗 Liaisons · 🩺 Diagnostics |
| 🧱 Blocs & ports | 🏗 | ◧ Vue Blocs · ◎ Voisinage (un bloc et ses voisins) · ≡ Vue Ligne · ▦ Matrice · 🩺 Contrôles |
| 🗃 Interfaces (ICD) | 🏗 | 📋 Interfaces (FlowProperty, opérations, ports) · ▤ ICD (une ligne par connecteur entre ports, compatibilité) · 🩺 Contrôles |
| ƒ Activités & flux | 🏗 | ⇶ Couloirs (une activité en couloirs par porteur) · ◧ Vue Blocs · ≡ Vue Ligne · ▦ Matrice · 🩺 Contrôles |
| 🚦 Machines à états | 🏗 | 📋 Machines · 🔎 États & transitions · 🖼 Diagramme calculé · ▦ Matrice · 🩺 Contrôles |
| 🎬 Interactions | 🏗 | 📋 Interactions (clic sur la ligne : aperçu du diagramme de séquence calculé) · 🔎 Messages · 🖼 Diagramme calculé · ▦ Matrice · 🩺 Contrôles |
| 🎯 Cas d'utilisation | 🏗 | 📋 Cas d'utilisation · ▦ Matrice acteurs · 🩺 Contrôles |
| 📦 Paquetages & classes | 🏗 | 📦 Paquetages (métriques de Martin, cycles) · 🧮 Classes · 🖧 Déploiement · 🩺 Contrôles |
| ⇶ Traçabilité par niveaux | ✅ | 📊 Couverture · 📋 Chemins · ⇶ Graphe (exigences, cas d'utilisation, fonctionnel, logique, physique) · 🩺 Contrôles |
| ⚖ Budgets | ✅ | 🌳 Cumul sur l'arbre des parts (multiplicités comprises, limite) · 📋 Grandeurs · 🩺 Contrôles |
| 🔒 Paramétrique & contraintes | ✅ | 📋 Blocs de contrainte · 🔗 Liaisons · 🔒 Contraintes (par nature, voir ci-dessous) · 🩺 Contrôles |
| 🧾 Exigences SysML | ✅ | 📋 Liste · 🌳 Arbre · 📊 Couverture (satisfy, verify, directe ou indirecte) · ▦ Matrice · 🩺 Contrôles |

**🧱 Blocs & ports › ◧ Vue Blocs** en détail :

- blocs SysML dessinés comme les composants de Capella : ports en notation SysML, connecteurs, ItemFlow, allocations ;
- **▤ Détaillée** par défaut ou **▦ Compacte** ;
- cartes sur plusieurs colonnes, avec le nombre de liens de chaque port et des liens dépliables.

**ƒ Activités & flux › ◧ Vue Blocs** en détail :

- actions dessinées comme les fonctions de Capella : pins, flux à travers les nœuds de contrôle ;
- ▤ Détaillée ou ▦ Compacte.

**🚦 Machines à états** en détail :

- 📋 Machines : **clic sur la ligne** pour un aperçu du diagramme calculé, ajusté à la place disponible ; 🔎 pour le détail ;
- 🖼 Diagramme calculé : dessiné à partir du modèle, indépendamment des diagrammes du fichier (zoom, exports) ;
- 🩺 Contrôles : états inatteignables ou sans issue, signaux jamais émis…

**🔒 Paramétrique & contraintes › 🔒 Contraintes**, classées par nature :

- 📝 texte / OCL ;
- 🧩 expression structurée de Cameo (critère de légende, groupe d'éléments), résumée par ses opérandes, avec son XML repliable ;
- ∅ sans texte.

**Depuis le panneau de détail** d'un bloc, d'une machine, d'une interaction ou d'un cas, des boutons (◧, 🧾, 🚦, 🎬, 🎯, 🔲) ouvrent la vue correspondante sur l'élément.

**Filtres de 🧱 et ƒ** : les filtres **Type / Connecteurs** et **Genre / Flux** sont des menus déroulants :

- « Type : tous ▾ » ou « 6 / 7 » ;
- recherche, Tout / Aucun ;
- « seul » au survol.

**Exports** : ⬇ CSV, ⬇ HTML (vues en blocs).

Quelques vues sur le modèle d'essai `Satellite-sysml1.xmi` :

![🧱 Blocs & ports › ◧ Vue Blocs : ports en notation SysML, connecteurs et objets transportés, allocations](img/24-uml-blocs.png)

<table>
<tr><td width="50%"><b>🚦 Machines à états › 🖼 Diagramme calculé</b><br><img src="img/24-uml-etats.png" alt="Machine à états calculée"></td>
<td width="50%"><b>🎬 Interactions › 🖼 Diagramme calculé</b><br><img src="img/24-uml-interactions.png" alt="Diagramme de séquence calculé"></td></tr>
<tr><td><b>✅ › 🧾 Exigences SysML › 📋 Liste</b> : identifiant, texte, satisfaite par, vérifiée par, dérivations<br><img src="img/24-uml-exigences.png" alt="Exigences SysML"></td>
<td><b>✅ › ⇶ Traçabilité par niveaux › ⇶ Graphe</b> : exigences → cas d'utilisation → fonctionnel → logique → physique<br><img src="img/24-uml-tracabilite.png" alt="Traçabilité par niveaux"></td></tr>
<tr><td colspan="2"><b>✅ › ⚖ Budgets › 🌳 Cumul</b> : grandeur cumulée sur l'arbre des parts, multiplicités comprises<br><img src="img/24-uml-budgets.png" alt="Budgets"></td></tr>
</table>

### Icônes UML / SysML v1

Chaque élément a son icône, tirée du jeu d'Arcature, dessiné d'après la notation graphique des normes UML et SysML.

Pour les diagrammes :

- **une couleur par genre**, la même pour un genre d'UML et son semblable de SysML (classes et bdd, activité, états…) ;
- l'étiquette du cadre est **pleine, marquée « S »**, pour un diagramme SysML (d'après l'outil qui l'a produit) ;
- elle est **creuse** pour un diagramme UML.

## 24.5 📑 ReqIF

Arcalyse lit des **exigences ReqIF** (Requirements Interchange Format de l'OMG, versions 1.0 à 1.2), en lecture seule et hors ligne. La lecture passe par le lecteur ReqIF d'Arcature, présent dans la version ReqIF seule `arcalyse-reqif.html` et dans la version complète.

Mode d'emploi technique : [`docs/REQIF.md`](../REQIF.md).

### Ouvrir un fichier ReqIF

| Fichier | Produit par | Images des textes |
|---|---|---|
| archive **`.reqifz`** | DOORS, Polarion, Jama, codeBeamer… (un ou plusieurs `.reqif` et leurs pièces jointes) | oui |
| **`.reqif`** | Capella (Requirements Viewpoint), Enterprise Architect, ReqIF Studio… | non : choisir le `.reqif` **avec ses images**, ou ouvrir le dossier |
| **dossier** | un ou plusieurs `.reqif` et leurs images (📁 Dossier du projet, ou fichiers déposés ensemble) | oui |

Sur l'écran d'ouverture, la carte **ReqIF** propose **📂 Fichier .reqif / .reqifz…** et **Dossier (ReqIF et images)…**. Le glisser-déposer et 📁 Fichier fonctionnent aussi.

### Ce qui fonctionne avec ReqIF

Les spécifications, leurs objets (exigences et titres de chapitre), relations et types deviennent des éléments.

- **▤ Tableau** :
  - une colonne par attribut ReqIF (Statut, Priorité…) ;
  - l'identifiant ReqIF.ForeignID dans *Identifiant* ;
  - le type d'objet dans *Type ReqIF* ;
  - le numéro de chapitre dans *N°* ;
  - colonne Description en **🖼 Texte riche** par défaut.
- **▦ Matrice** : préréglage **Exigences × exigences (relations ReqIF)**.
- **Panneau de détail** : section **📑 ReqIF** (valeurs des attributs, relations, autres places, extrait du fichier).
- **💬 Revue**, **📑 dossiers**, **📘 Rapports** : familles *Exigences*, *Titres de chapitre*, *Spécifications* ; sélection par type ReqIF.
- **💚 Santé**, **🔄 Suivi du fichier**, **⚖ Comparaison de versions** (onglet 🔷 Modèle).
- **🏠 Accueil** :
  - pastille **ReqIF** ;
  - cases **Fichiers du projet** (exigences, pièces jointes, lecture) ;
  - tâches : lire les exigences, sortir un tableau Excel, vérifier les exigences, faire relire, croiser les exigences en matrice.

### 🏗 Architecture › 📑 ReqIF

| Onglet | Contenu |
|---|---|
| **📄 Document** | Le document de chaque spécification (ou de toutes, chacune sous son nom) — voir ci-dessous. |
| **▤ Exigences** | Un tableau (colonnes au choix).<br>**▤ Ouvrir dans ▤ Tableau** pour trier, filtrer et exporter en Excel, dans l'ordre du document. |
| **🔗 Relations** | Relations par type, avec leurs attributs. |
| **🧩 Types** | Types d'objets, de spécifications et de relations, et leurs attributs.<br>Avec leur **valeur par défaut** s'il y en a une (aussi dans le panneau de détail, « Valeurs par défaut »). |
| **🖼 Pièces jointes** | Vignettes, taille, objets qui les citent, pièces absentes. |
| **🩺 Contrôles** | Diagnostics du lecteur et contrôles d'Arcalyse — voir ci-dessous.<br>Repris par 💚 Santé, réglables par le 🩺 profil. |

**📄 Document** en détail :

- plan des chapitres à gauche ;
- objets numérotés (1, 1.1…) avec leur identifiant, leur texte mis en forme et ses images ;
- les valeurs de leurs attributs et leurs relations (cliquables) ;
- filtres par spécification, type et texte ;
- pages de 200 objets.

**🩺 Contrôles** en détail :

- diagnostics du lecteur :
  - référence vers un identifiant absent du fichier ;
  - identifiant en double ;
  - valeur hors de son type ;
  - objet dans aucune spécification ;
  - pièce jointe absente ;
- exigences sans texte, sans identifiant ;
- identifiants en double ;
- exigences sans relation ;
- titres de chapitre sans contenu ;
- spécifications vides.

⬇ CSV dans chaque onglet.

![📑 ReqIF › 📄 Document : plan des chapitres, exigences numérotées avec leurs textes, images et attributs](img/82-reqif.png)

| ▤ Exigences | 🔗 Relations |
|---|---|
| ![](img/82-reqif-tab.png) | ![](img/82-reqif-rel.png) |
| **🖼 Pièces jointes** | **🩺 Contrôles** |
| ![](img/82-reqif-pieces.png) | ![](img/82-reqif-chk.png) |

**Images des textes** : les images citées par un texte XHTML sont montrées à leur place :

- document ;
- panneau de détail ;
- ▤ Tableau en 🖼 Texte riche ;
- rapports exportés ;
- 💾 page enregistrée.

Les autres pièces jointes :

- un objet OLE de DOORS est remplacé par son image de repli ;
- une autre pièce jointe (PDF…) est citée par son nom (📎) ;
- une image absente de l'archive est citée par son nom (🖼) et signalée dans les contrôles.

**Plusieurs fichiers** : une archive ou un dossier qui contient plusieurs `.reqif` (un par module, par exemple) est lu en entier. Une relation peut relier des exigences de deux fichiers.

Particularités de lecture :

- l'encodage annoncé par chaque fichier (UTF-8, ISO-8859-1, windows-1252…) est respecté ;
- une exigence nommée par `ReqIF.ChapterName` (cas de Polarion) n'est prise pour un titre de chapitre que si elle n'a pas de texte ;
- une spécification sans nom est désignée par son identifiant.

ReqIF n'a pas de diagrammes : 🔲 Diagrammes et ⇄ Avant / après sont sans objet.

## 24.6 Limites

| | SysML v2 | UML / SysML v1 | ReqIF |
|---|---|---|---|
| Écriture | non (lecture seule) | non (lecture seule) | non (lecture seule) |
| Mise en page | vues disposées automatiquement à chaque calcul (⧩ filtres d'affichage) | diagrammes tels que dans l'outil, non modifiables | sans objet (pas de diagrammes) |
| 🔄 Suivi du fichier | `.sysml`, `.kpar`<br>Un dossier de `.sysml` n'est pas suivi. | `.uml` (son `.notation` repris de l'ouverture), `.xmi`, `.mdzip`, `.qea` | `.reqif`, `.reqifz`<br>Un dossier n'est pas suivi. |
| ⚖ Comparaison, ⇄ Avant / après | oui (vues calculées comparées) | oui (diagrammes du fichier comparés) | comparaison du modèle seulement |
| Non couvert | bibliothèque standard connue par ses noms seulement (`ISQ::mass`…) | éléments des autres fichiers d'un projet Papyrus (signalés)<br>critères de Relation Map faits d'un script de Cameo<br>anciens projets d'EA (`.eap`, `.eapx`, `.feap`)<br>diagrammes de Rhapsody | rapprochement avec un modèle Capella, SysML ou UML ouvert en même temps |
| 💾 Page enregistrée | Les éléments sont rouverts, mais pas la lecture.<br>Vue 🧩 et vues calculées vides : relire le `.sysml`. | Idem.<br>Vues 🧬 et diagrammes du fichier vides : relire le fichier. | Idem.<br>Éléments et images rouverts, vue 📑 ReqIF vide : relire le fichier. |
| Taille | lecteur ≈ 0,4 Mo par langue | lecteur ≈ 1,3 Mo par langue | lecteur ≈ 0,2 Mo par langue |

Les livrables étant bilingues, chaque lecteur y figure deux fois (français et anglais).

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [23. 📜 Scripts (macros)](23-scripts.md) · [25. ▦ Matrice](25-matrice.md) ▶</sub>
