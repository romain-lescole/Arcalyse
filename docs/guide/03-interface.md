<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [2. Démarrer : écran d'accueil et ouverture d'un modèle](02-demarrer.md) · [4. 🏠 Accueil du projet](04-accueil.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [1.4 Trouver un élément](fil-rouge-ife.md#14-trouver-un-élément)

# 3. L'interface : barre principale et menus

## 3.1 La barre principale

![Barre principale](img/01-barre-principale.png)

![Barre principale — repères](img/01-barre-principale-reperes.png)

| N° | Bouton | Rôle |
|---|---|---|
| ◀ ▶ | **Historique** | À droite de 🏠 Accueil.<br>Précédent / Suivant (Alt+← / Alt+→) : vues, éléments du détail et diagrammes ouverts ([§ 3.7](#37---historique-de-navigation)). |
| 1 | **🏠 Accueil** | Accueil du projet : fiche, contenu du modèle, check-lists et plans de revue ([§ 4](04-accueil.md)). |
| 2 | **🔲 Diagrammes** | Diagrammes du projet (`.aird`) dessinés comme dans Capella.<br>Pour un modèle UML / SysML v1 : diagrammes et tableaux du fichier.<br>Pour SysML v2 : vues calculées.<br>⇄ Avant / après d'un diagramme ([§ 10](10-diagrammes.md)). |
| 3 | **▤ Tableau** | Tous les éléments en tableau configurable ([§ 6](06-tableau.md)). |
| 3b | **▦ Matrice** | Éléments en lignes et en colonnes reliés par les relations choisies, comme la Dependency Matrix de Catia Magic ([§ 25](25-matrice.md)). |
| 4 | **🏗 Architecture ▾** | Comment le système est construit : fonctions et échanges, composants et interfaces, chaînes et scénarios, modes et états, capacités, données, déploiement.<br>Aussi 🗺 Relation Map et 🌳 arborescence ([§ 3.2](#32-menus-des-vues-épingles-et-ctrlk)). |
| 5 | **✅ Vérifier ▾** | Le modèle est-il juste et complet ?<br>Santé et contrôles, traçabilité, exigences, propriétés, contraintes, comparaison de versions, variantes (modèle 150 %), statut de revue. |
| 6 | **💬 Revue & documents ▾** | Commentaires de revue, check-lists et plans de revue, dossiers à faire relire, rapports automatiques, tableaux de bord.<br>Badge : commentaires non clos ; ⚠ n : à vérifier après une mise à jour. |
| 7 | **🔍** (Ctrl+K) | Recherche d'une vue, d'un élément du modèle ou d'un diagramme.<br>Sans texte : toutes les vues ([§ 3.2](#32-menus-des-vues-épingles-et-ctrlk)). |
| 8 | **Essentiel · Complet** | Niveau d'affichage des menus : les vues les plus utilisées (par défaut) ou toutes les vues ([§ 3.4](#34--préférences)). |
| 9 | **📁 Fichier ▾** | Ouvrir, mettre à jour, 🔄 suivre le fichier, enregistrer, classeur Excel, exporter les réglages ([§ 3.3](#33--fichier)). |
| 10 | **💾** | Enregistrement direct de la page (Ctrl+S ; Maj+clic : enregistrer sous). |
| 11 | **❓ Aide ▾** | Aide complète, visite guidée, 🎯 visite de la vue affichée, visites des panneaux, À propos ([§ 19](19-aide.md)). |
| 11b | **🌐 · 🎨 ▾** | Langue de l'interface (FR / EN, versions bilingues).<br>**Thème** : Sombre, Clair, Office 2007, Contraste, personnalisé ([§ 18](18-themes.md)). |
| 12 | **⚙** | Préférences : niveau des menus, barre en icônes seules, thème, enregistrement automatique, format des exports, 🩺 profil de contrôles ([§ 3.4](#34--préférences)). |

Sans modèle ouvert, la barre se réduit à 📁 Fichier, ❓ Aide, 🌐, 🎨 ▾ et ⚙.

Quand une nouvelle version du fichier du modèle est détectée (`.capella`, `.sysml`, `.uml`, `.xmi`, `.mdzip`, `.qea`, `.reqif`…), un bouton **🔄 Suivi** apparaît après 💾, avec un badge ([§ 16](16-suivi-fichier.md)).

> Refonte 3.0 : les anciens menus 🧭 Explorateur, 📡 Flux & interfaces et 🔬 Analyses sont remplacés par 🏗 Architecture, ✅ Vérifier et 💬 Revue & documents.
>
> Les boutons 🗺 Relation Map, 🔄 Suivi, 💬 Revue et 📜 Scripts ont quitté la barre :
>
> - Relation Map : 🏗 Architecture › Explorer ;
> - Suivi : 📁 Fichier ; le bouton ne revient qu'à la détection d'une nouvelle version ;
> - Revue et Scripts : 💬 Revue & documents.
>
> Le thème est au bouton 🎨 ▾ (à côté de 🌐) et dans ⚙.

## 3.2 Menus des vues, épingles et Ctrl+K

Les vues proches sont réunies en **familles**. Une famille n'a qu'une seule entrée de menu. Une fois ouverte, une **barre de famille** sous la barre principale permet de passer d'une vue de la famille à l'autre.

| 🏗 Architecture ▾ | ✅ Vérifier ▾ | 💬 Revue & documents ▾ |
|---|---|---|
| **ƒ Fonctions & échanges** : ƒ Fonctions, ƒ⇆ échanges fonctionnels, 🟨 activités OA | 💚 Santé & contrôles | 💬 Commentaires (panneau de revue) |
| **🧱 Composants & interfaces** : SA · System Component, LA · Logical Component, PA · Behavior Exchange, PA · Physical Link, 🧩 Ports | **🧬 Traçabilité entre couches** : tableau de traçabilité, ⇶ graphe des réalisations | ☑ Check-lists & plans de revue |
| **⚡ Chaînes & scénarios** : ⚡ Chaînes, 🎬 Scénarios | 🧾 Exigences, **🎛 Propriétés & contraintes** (propriétés PVMT, 🔒 contraintes) | 📑 Faire relire (dossiers de relecture) |
| 🚦 Modes & états, 🎯 Capacités & missions, 🗃 Données & interfaces, 🖧 Déploiement & EPBS | ⚖ Comparaison de versions, 🎚 Variantes (150 %), 🔖 Statut de revue | 📘 Rapports automatiques, 📐 Tableau de bord |
| *Explorer* : 🗺 Relation Map, 🌳 Arborescence ; *Complet* : 🃏 Cartes | *Avancé (Complet)* : 🏷 Catégories d'échanges, 📦 REC / RPL, 📚 Bibliothèques | *Complet* : 📜 Scripts |

### Menus selon le format du modèle

Hors Capella, 🏗 Architecture et ✅ Vérifier proposent d'autres vues à la place des vues ARCADIA :

- modèle **UML / SysML v1** : la famille **🧬 UML / SysML v1** et ses vues de vérification ([§ 24.4](24-sysml-uml.md#244--uml--sysml-v1)) ;
- modèle **SysML v2** : la vue **🧩 SysML v2** ([§ 24.3](24-sysml-uml.md#243--sysml-v2)) ;
- exigences **ReqIF** : la vue **📑 ReqIF** (document, exigences, relations, types, pièces jointes, contrôles).

### Vues sans données

Certaines vues n'ont pas de données dans le modèle ouvert (pas de scénario, d'exigence, de variante…). Elles sont traitées ainsi :

- en mode Essentiel, elles quittent les menus. Une ligne en bas du menu en donne le nombre ;
- en mode Complet et dans la recherche, elles restent, grisées, avec la mention « (absent de ce modèle) ».

Réglage : ⚙ Préférences › ☰ Affichage.

| 🏗 Architecture (mode Essentiel) | 💬 Revue & documents |
|---|---|
| ![](img/01-menu-architecture.png) | ![](img/01-menu-revue.png) |

### Familles et couche commune

Une famille s'ouvre sur la dernière vue utilisée.

**Couche commune** :

- 🧱 Composants & interfaces a une puce par couche (SA, LA, PA comportement, PA nœuds) ;
- ƒ Fonctions & échanges et ⚡ Chaînes & scénarios ont un sélecteur **Couche** (Toutes, OA, SA, LA, PA, EPBS).

La couche choisie est **mémorisée** (avec la page) et reprise d'une famille à l'autre. Par exemple, choisir LA dans 🧱 puis ouvrir ƒ Fonctions & échanges affiche les fonctions LA.

À droite de la barre de famille, la pastille 🩺 mène aux contrôles de la vue dans 💚 Santé & contrôles.

Chaque vue reste trouvable seule par la recherche 🔍 et peut être épinglée (📌).

### Mode Essentiel et épingles 📌

En mode **Essentiel**, les vues marquées *Complet* n'apparaissent pas dans les menus. Une ligne « ➕ n vue(s) avancée(s) en mode Complet » en bas du menu bascule en mode Complet. Ces vues restent accessibles par la recherche.

Dans chaque menu, l'icône **📌** à droite d'une vue l'**épingle** : elle devient un bouton direct de la barre. Un second clic la retire.

Par défaut, les boutons directs sont 🏠 Accueil, 🔲 Diagrammes, ▤ Tableau et ▦ Matrice.

### 🔍 Recherche

Ouvrir la recherche : champ de la barre, ou **Ctrl+K**.

**Utilisation** : tapez quelques lettres, choisissez avec les flèches ↑ ↓, puis **Entrée** pour ouvrir.

**Ce que la recherche trouve** :

- les **vues**. Chaque vue trouvée rappelle son menu ; une vue sans données porte « (absent de ce modèle) » ;
- les **éléments du modèle**, par nom, type, couche ou identifiant :
  - le type et le chemin de l'élément sont rappelés ;
  - Entrée l'affiche dans le panneau de détail ;
- les **diagrammes**, par nom, sigle, couche ou famille :
  - diagrammes du `.aird` chargé, du fichier UML / SysML v1, ou vues calculées SysML v2 ;
  - Entrée l'ouvre dans 🔲 Diagrammes.

La section la plus pertinente vient en tête. Au plus 8 éléments et 5 diagrammes sont proposés : précisez la recherche au besoin.

**📐 Indicateurs** du tableau de bord : la recherche les trouve aussi.

- 6 au plus sont proposés, les autres sont dans le catalogue.
- Chacun affiche sa **valeur** sur le modèle ouvert.
- Ceux sans données passent en dernier, grisés.
- **Entrée** sur un indicateur ouvre le 📐 Tableau de bord en modification. L'indicateur est placé en fin de page et choisi dans le panneau de gauche. **✔ Ajouter dans la grille** pour le garder ([§ 13.2](13-tableau-de-bord.md#132-catalogue-des-indicateurs)).

**Mots-clés cachés** : la recherche tient compte de synonymes français et anglais, de sigles et de noms d'outils. Exemples :

- « 150% », « product line » ou « pure::variants » trouvent la vue 🎚 Variantes et ses indicateurs ;
- « commentaires retard » trouve l'indicateur des commentaires en retard.

**Sans texte**, la liste montre :

- d'abord **🕘 Derniers ouverts** : éléments et diagrammes ouverts par la recherche ;
- puis **toutes les vues**, y compris celles du mode Complet, avec leurs **📌** :
  - les **boutons directs** d'abord ;
  - puis chaque menu (🏗 Architecture, ✅ Vérifier, 💬 Revue & documents), familles et vues membres comprises ;
  - la vue affichée est marquée ●.

En bas de la liste : **↺ Rétablir la barre par défaut**. **Échap** referme la liste.

| Recherche « fonc » | Sans texte : toutes les vues |
|---|---|
| ![](img/01-ctrl-k-recherche.png) | <img src="img/01-menu-toutes-vues.png" alt="Toutes les vues" width="300"> |

### Enregistrement de la barre

Le réglage de la barre est enregistré avec la 💾 page HTML et dans le fichier ⚙ Interface et vues.

Un réglage enregistré avant la 3.0 est converti à l'ouverture :

- Expert → Complet ;
- Simplifié ou Personnalisé → Essentiel ;
- les vues que vous aviez épinglées vous-même restent des boutons directs.

## 3.3 📁 Fichier

<img src="img/01-menu-fichier.png" alt="Menu Fichier" width="380" align="right">

| Entrée | Ce qu'elle fait |
|---|---|
| **📂 Ouvrir un modèle…** | Remplace le modèle affiché par un autre fichier modèle : Capella, SysML v2, UML / SysML v1, ReqIF.<br>Avertissement si un modèle est déjà ouvert.<br>Le sélecteur propose d'office le type **« Tous les modèles »** : pas besoin de changer de type de fichier pour passer d'un format à l'autre. |
| **📁 Ouvrir le dossier du projet…** | Charge tout un projet (Edge / Chrome) — détail sous le tableau. |
| **📄 Ouvrir un projet de travail (page HTML)…** | Reprend une page enregistrée par une version précédente d'Arcalyse.<br>Vous choisissez les parties à reprendre. |
| **🔄 Charger une mise à jour du modèle…** | Compare une nouvelle version du fichier modèle (Capella, SysML v2, UML / SysML v1, ReqIF) au modèle affiché, **montre le delta**, puis met à jour après validation ([§ 16](16-suivi-fichier.md)) — détail sous le tableau. |
| **🔄 Suivi du fichier…** | Pour tous les formats (`.capella`, `.sysml`, `.kpar`, `.uml`, `.xmi`, `.mdzip`, `.qea`, `.reqif`…) : vérifier maintenant, détection automatique, delta en attente, historique ([§ 16](16-suivi-fichier.md)).<br>Un badge signale les enregistrements en attente. |
| **💾 Enregistrer** (Ctrl+S) | Écrit la page complète (application + modèle + votre travail) dans un fichier choisi une fois.<br>L'écrase ensuite à chaque enregistrement. |
| **💾 Enregistrer sous…** (Ctrl+Maj+S) | Choisit un nouveau fichier. |
| **🌐 Télécharger la page HTML** | Télécharge la page complète (dossier Téléchargements). |
| **📗 Classeur Excel des analyses** | Un classeur `.xlsx`, une feuille par analyse ([§ 3.5](#35--exports-excel)). |
| **⚙ Enregistrer l'interface et les vues…** | Fichier `.json` des réglages **sans le modèle** (parties au choix, [§ 17](17-enregistrer.md)). |
| **⚙ Charger une interface et des vues…** | Réapplique un tel fichier, par exemple à un autre modèle. |

<br clear="right">

**📁 Ouvrir le dossier du projet…** en détail (Edge / Chrome). Le dossier peut contenir :

- le `.capella` avec ses `.aird`, ses bibliothèques et les images du projet ;
- les `.sysml` d'un projet ;
- un modèle UML et son `.notation` ;
- un projet Rhapsody (`.rpy` et son dossier `_rpy`) ;
- des `.reqif` et leurs images.

Si le dossier contient plusieurs modèles, une **fenêtre au centre de l'écran** demande lequel ouvrir :

- filtre, flèches, Entrée ;
- Échap la ferme, et « 📁 Choisir le modèle… » la rouvre.

**🔄 Charger une mise à jour du modèle…** en détail :

- une alerte prévient si les deux fichiers semblent être des projets différents ;
- Capella : le `.aird` est relu s'il a été ouvert avec un accès direct (dossier du projet). Sinon, il est demandé ;
- SysML, UML, ReqIF : le fichier est relu par son lecteur. Le `.notation` et les autres fichiers sont repris de l'ouverture.

## 3.4 ⚙ Préférences

<img src="img/01-menu-preferences.png" alt="Menu ⚙ Préférences" width="300" align="right">

La roue crantée **⚙** (à droite de ❓ Aide) ouvre un **menu rapide** :

- niveau des menus ;
- style de la barre ;
- 🎨 Thème… ;
- enregistrement automatique ;
- format des exports ;
- 🩺 profil de contrôles.

**⚙ Préférences…** ouvre la fenêtre complète, rubriques à gauche. **🎓** dans son en-tête en lance la visite guidée, rubrique par rubrique.

| Rubrique | Réglages |
|---|---|
| ☰ Affichage | Niveau des menus (Essentiel / Complet).<br>**Masquer les vues sans données** dans le modèle ouvert (coché par défaut).<br>Style de la barre. |
| 🎨 Thème | Sombre, Clair, Office 2007, Contraste (et 🎨 Personnalisé une fois créé), avec aperçu.<br>**🎨 Ajuster les couleurs…** ouvre l'éditeur de thème ([§ 18](18-themes.md)). |
| 🔄 Suivi du fichier | Détection automatique des nouvelles versions du fichier du modèle, quel que soit son format (10 s, 30 s, 1 min, 5 min).<br>Vérification au retour dans la fenêtre, fichier suivi et type d'accès.<br>Enregistré avec la page ([§ 16](16-suivi-fichier.md)).<br>Un dossier de `.sysml` ou de `.reqif` n'est pas suivi. |
| 💾 Enregistrement | Enregistrement automatique et fichier de secours (voir plus bas). |
| ⚙ Interface et vues | Parties du fichier `.json` de réglages, enregistrer / charger ([§ 17](17-enregistrer.md)). |
| 🩺 Contrôles et nommage | 🩺 Profil de contrôles ([§ 3.6](#36--profil-de-contrôles)).<br>✍ Règles de nommage : verbes acceptés, mots refusés (aussi dans ƒ Fonctions › 🩺 Contrôles). |
| ⬇ Exports | CSV, Excel (.xlsx) ou page HTML pour les boutons ⬇ CSV ; 📗 Classeur Excel des analyses ([§ 3.5](#35--exports-excel)). |

<br clear="right">

![Fenêtre ⚙ Préférences — Affichage](img/02-preferences.png)

**Menus** — deux niveaux, aussi par les boutons **Essentiel** / **Complet** de la barre :

| Niveau | Menus |
|---|---|
| **Essentiel** (par défaut) | Les vues les plus utilisées dans 🏗 Architecture, ✅ Vérifier et 💬 Revue & documents.<br>Les vues sans données dans le modèle ouvert sont retirées des menus. |
| **Complet** | Ajoute 🃏 Cartes, 🏷 Catégories d'échanges, 📦 REC / RPL, 📚 Bibliothèques et 📜 Scripts.<br>Les vues sans données restent, grisées. |

![Barre en mode Complet](img/02-barre-complet.png)

| Menu ✅ Vérifier en mode Complet | Barre en icônes seules |
|---|---|
| ![](img/01-menu-verifier.png) | ![](img/02-barre-icones.png) |

**Style de la barre** : *Icônes et textes*, *Icônes et textes raccourcis* ou *Icônes seules*.

- *Icônes seules* donne une barre compacte :
  - le nom s'affiche au survol ;
  - 🧱 est marqué **SA** / **LA** ;
  - les menus déroulants gardent leurs textes.
- *Icônes et textes raccourcis* : les textes longs sont coupés par « … » (« Architec… », « Revue & … ») ; le nom complet s'affiche au survol.
- Le style se combine avec chaque niveau.
- Quand la barre ne tient pas sur une ligne (fenêtre étroite), elle se réduit **automatiquement** : textes raccourcis d'abord, puis icônes seules. Elle retrouve ses textes quand la place revient ; le menu ⚙ l'indique.
- La barre ne clignote plus : réduire est immédiat, mais elle ne retrouve ses textes que si la place reste libre un court instant (un bouton ou un badge qui apparaît un instant pendant un changement de vue ou au retour sur la page ne la fait plus alterner entre icônes et textes).

**💾 Enregistrement automatique** (désactivé par défaut, Edge / Chrome) :

- toutes les 2 à 30 minutes, la page est écrite dans son fichier (celui de 💾 / Ctrl+S) ;
- seulement si elle a changé.

Option **Garder la version précédente** : avant chaque enregistrement (automatique ou 💾), l'ancien contenu est copié dans un fichier de secours. Par exemple `mon-projet.backup.html`, qui s'ouvre comme une page normale.

Le navigateur oublie les fichiers choisis quand la page est fermée. À la réouverture, un bandeau propose de les choisir à nouveau.

![Onglet 💾 Enregistrement](img/02-enregistrement-auto.png)

Tous ces réglages sont enregistrés avec la 💾 page HTML et dans la partie « ☰ Barre des vues et ⚙ préférences » du fichier ⚙ Interface et vues.

---

## 3.5 ⬇ Exports Excel

Le format des exports de tableaux se choisit **sur place** : petit **▾** à droite de chaque bouton **⬇ CSV** (le format choisi est retenu et l'export part aussitôt), boutons **Format** de la fenêtre « Colonnes de l'export », ou **⚙ › Exports des tableaux : CSV / Excel / HTML / Word**. En Excel, les boutons **⬇ CSV** des vues s'appellent alors **⬇ Excel** et produisent un classeur **.xlsx** :

- une feuille ;
- en-tête en gras figé ;
- filtres automatiques ;
- largeurs de colonnes ;
- nombres typés.

En **HTML**, ils s'appellent **⬇ Tableau HTML** et produisent une page autonome, à ouvrir dans un navigateur ou à joindre à un message :

- tri par clic sur l'en-tête d'une colonne (2ᵉ clic : sens inverse) ;
- largeur des colonnes réglable (poignée au bord droit de chaque en-tête) ;
- champ 🔍 qui filtre les lignes ;
- en-tête collant, impression.

En **Word**, ils s'appellent **⬇ Tableau Word** et produisent un document .docx : tableau à bordures, ligne d'en-tête répétée sur chaque page, page en paysage au-delà de 5 colonnes.

Deux exports restent toujours en CSV : celui d'une ⚡ chaîne et les tableaux de la 📜 console de scripts.

Le réglage est enregistré avec la barre.

**📁 Fichier › 📗 Classeur Excel des analyses** : un classeur, une feuille par analyse. Analyses reprises : éléments, fonctions, échanges fonctionnels, composants, Component Exchanges, Physical Links, chaînes, exigences, statuts de revue, contrôles, santé.

Le fichier est écrit par Arcalyse, sans bibliothèque.

## 3.6 🩺 Profil de contrôles

Pour l'ouvrir : **⚙ › 🩺 Profil de contrôles…**, ou le bouton **🩺 Profil** en tête de chaque onglet 🩺 Contrôles.

Il liste, vue par vue, tous les contrôles d'Arcalyse, avec le nombre de lignes qu'ils signalent sur le modèle chargé. Pour chacun :

![Profil de contrôles](img/03-profil-controles.png)

- **activé** ou non :
  - un contrôle désactivé disparaît des vues et des indicateurs du tableau de bord ;
  - il reste listé en bas de l'onglet 🩺 Contrôles pour être réactivé ;
- **gravité** :
  - ℹ information : compté à part, hors « points à vérifier » et hors score 💚 de santé ;
  - ⚠ à vérifier (défaut) ;
  - ✖ bloquant : signalé dans le total ;
- **seuils** : longueur minimale d'une description, nom trop long (caractères, mots), nombre de statuts pour qu'une couche soit « majoritairement validée ».

**En tête de la fenêtre** :

- filtre des contrôles ;
- **☑ Tout activer** / **☐ Tout désactiver** (contrôles affichés) ;
- modèle chargé, **⇅ Par coût** : tous les contrôles à plat, les plus coûteux pour le score 💚 d'abord. La colonne 💚 donne le coût et le gain de score.

**Poids du score 💚** : poids de chaque gravité dans le score de santé. 0 sort la gravité du score.

**↺ Rétablir** revient au profil par défaut.

**Modèle UML / SysML v1** : chaque **règle de validation** du lecteur se coche ou se décoche aussi directement dans 🧬 UML / SysML v1 › 🩺 Diagnostics › **Σ Répartition par règle** ([§ 24.4](24-sysml-uml.md#244--uml--sysml-v1)).

- Une règle décochée n'est plus comptée nulle part (🏠 Accueil, 💚 Santé, tableau de bord).
- Ce choix est gardé dans le profil.

**Enregistrement et partage** :

- le profil est enregistré avec la 💾 page, repris par 📄 Ouvrir un projet et par le fichier ⚙ Interface et vues ;
- **💾 Exporter .json / 📂 Importer .json** permettent de partager le profil d'une équipe ;
- les contrôles sont désignés par leur titre : un profil est propre à une langue de l'interface.

## 3.7 ◀ ▶ Historique de navigation

<img src="img/01-historique-liste.png" alt="Historique de navigation (clic droit sur ◀)" width="300" align="right">

Les boutons **◀ ▶** à droite de 🏠 Accueil reviennent sur les étapes précédentes, comme dans un navigateur. Raccourcis : **Alt+←** / **Alt+→**, ou les boutons latéraux de la souris.

Étapes retenues :

- vues ouvertes (analyses des menus 🏗 et ✅ comprises) ;
- éléments ouverts dans le panneau de détail ;
- diagrammes ouverts.

L'infobulle nomme l'étape visée.

**Clic droit** sur ◀ ou ▶ : liste des étapes, la plus récente en haut, l'étape courante marquée ●. Un clic y va directement.

Ouvrir une nouvelle vue après un retour oublie les étapes « suivantes », comme dans un navigateur.

L'historique est vidé à l'ouverture d'un autre modèle. Une mise à jour 🔄 du même modèle le conserve.

<br clear="right">

## 3.8 📚 Préréglages : partir d'une vue toute prête

Plusieurs vues proposent des **réglages tout prêts**. Un clic suffit pour obtenir une matrice, un graphe, un rapport ou une check-list utile, que l'on ajuste ensuite si besoin. C'est souvent le chemin le plus court pour une première réponse.

<img src="img/25-matrice-menu-prereglages.png" alt="📚 Préréglages de la ▦ Matrice" width="280" align="right">

| Où | Préréglages | Pour quoi faire |
|---|---|---|
| **▦ Matrice › 📚 Préréglages ▾** | 26 pour Capella, 7 pour SysML v2, 7 pour UML / SysML v1, 1 pour ReqIF — détail sous le tableau. | Croiser deux familles d'éléments : qui réalise quoi, qui échange avec qui, ce qui n'est pas alloué ou pas tracé ([§ 25.2](25-matrice.md#252--préréglages--des-matrices-toutes-prêtes)). |
| **🗺 Relation Map › ＋ ▾** (nouvel onglet) | 🧱 Structure · ƒ Fonctionnel · 🔌 Interfaces · 🧬 Traçabilité · ⚡ Tout | Ne garder dans le graphe que les relations d'un point de vue ([§ 5.2](05-relation-map.md#52-onglets-de-vues--créer-une-nouvelle-page-relation-map)). |
| **⚖ Comparaison de versions › Préréglage** | 📰 Notes de version · 🔍 Revue · 🛠 Audit | Mettre le rapport des changements au bon niveau de détail ([§ 12.4](12-analyses.md#124--comparaison-de-versions), pas à pas [§ 21.2](21-pas-a-pas.md#212-préparer-les-notes-de-version-entre-deux-livraisons)). |
| **☑ Check-lists & plans de revue › ☑ Nouvelle check-list** | ✔ Qualité du modèle · 🟦 Revue OA · 🟩 Revue SA · 🟨 Revue LA · 🟧 Revue PA (ou ☐ vide) | Démarrer une revue avec des points de contrôle déjà écrits ([§ 4.2](04-accueil.md#42--check-lists--plans-de-revue)). |
| **📘 Rapports automatiques** | 📘 STS (deux plans) · 📗 DCS · 📘 SSS · 📗 SSDD<br>Pour SysML : SSS / SSDD à adapter | Produire un dossier structuré, rempli depuis le modèle ([§ 4.4](04-accueil.md#44--dossiers-de-relecture-et--rapports)). |
| **📐 Tableau de bord** | Un tableau de bord d'exemple, créé au premier affichage | Voir d'emblée les indicateurs principaux ([chapitre 13](13-tableau-de-bord.md)). |
| **📜 Scripts › exemples** | Fonctions sans description, non allouées, matrice d'allocation, statistiques, santé, traçabilité… | Partir d'un script qui marche ([§ 23.1](23-scripts.md#231-lancer-un-script)). |
| **⚙ Préférences › niveau des menus** | Essentiel · Complet | Montrer les vues les plus utilisées ou toutes ([§ 3.4](#34--préférences)). |
| **🎨 Thème** | Sombre · Clair · Office 2007 · Contraste | Choisir l'apparence ([chapitre 18](18-themes.md)). |

**Préréglages de la ▦ Matrice** en détail :

- les 26 préréglages Capella couvrent : allocations, déploiement, échanges, liens physiques, capacités, missions, chaînes, réalisations entre couches, exigences, ✨ composants via fonctions ;
- à la première ouverture, le premier préréglage qui a des données s'affiche.

Tous ces réglages se modifient ensuite librement. Ce que vous en faites (onglets de matrice ou de Relation Map, check-lists, dossiers) s'enregistre avec la 💾 page.

<br clear="right">

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [2. Démarrer : écran d'accueil et ouverture d'un modèle](02-demarrer.md) · [4. 🏠 Accueil du projet](04-accueil.md) ▶</sub>
