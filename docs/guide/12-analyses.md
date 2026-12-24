<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [11. ƒ Fonctions](11-fonctions.md) · [13. 📐 Tableau de bord](13-tableau-de-bord.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [1.2 Lire l'accueil](fil-rouge-ife.md#12-lire-laccueil) · [3.1 Où sont les problèmes ?](fil-rouge-ife.md#31-où-sont-les-problèmes-) · [3.5 Traçabilité entre couches](fil-rouge-ife.md#35-traçabilité-entre-couches) · [3.8 Ce que l'équipe a déjà noté](fil-rouge-ife.md#38-ce-que-léquipe-a-déjà-noté) · [5.2 Les notes de version](fil-rouge-ife.md#52-les-notes-de-version)

# 12. 🔬 Analyses

Les analyses n'ont plus de rangée d'onglets commune. Chacune s'ouvre :

- depuis les menus de la barre ;
- ou par la recherche 🔍 Ctrl+K.

Chacune peut être épinglée ([§ 3.2](03-interface.md#32-menus-des-vues-épingles-et-ctrlk)).

| Menu | Analyses |
|---|---|
| **🏗 Architecture** | 🚦 Modes & états<br>🎯 Capacités & missions<br>🗃 Données & interfaces<br>🖧 Déploiement & EPBS<br>(ƒ Fonctions : [§ 11](11-fonctions.md)) |
| **✅ Vérifier** | 💚 Santé & contrôles<br>**🧬 Traçabilité entre couches** (famille : 🧬 Tableau de traçabilité, ⇶ Graphe des réalisations)<br>🧾 Exigences<br>**🎛 Propriétés & contraintes** (famille : 🎛 Propriétés (PVMT), 🔒 Contraintes)<br>⚖ Comparaison de versions<br>🎚 Variantes (150 %)<br>🔖 Statut de revue<br>*Avancé* (mode Complet) : 🏷 Catégories d'échanges, 📦 REC / RPL, 📚 Bibliothèques |

Les vues propres aux modèles SysML v2, UML / SysML v1 et ReqIF sont décrites au [§ 24](24-sysml-uml.md).

Une vue sans données pour le modèle chargé est retirée des menus en mode Essentiel. En mode Complet, elle est grisée.

### Calcul des résultats

- Les résultats sont **gardés en mémoire**.
- **↻ Recalculer** (en haut à droite de chaque analyse) les rafraîchit.
- Les contrôles ne sont calculés qu'à l'ouverture de l'onglet 🩺 Contrôles.
- Une rubrique absente du modèle est simplement signalée comme vide.

### Tableaux longs et pagination

**Tableaux et listes longs** : ils sont affichés par **pages de 200 lignes**. C'est le cas :

- des tableaux des analyses ;
- de 🧩 Ports ;
- de 🧬 Traçabilité ;
- des listes du panneau de détail.

La barre ‹ ›, en tête et en pied, permet :

- d'aller à la page précédente ou suivante ;
- de choisir la page ;
- de tout voir avec **Tout afficher**.

Un filtre par colonne actif affiche toutes les lignes, pour porter sur l'ensemble. Les exports CSV / Excel contiennent toujours tout.

![Barre de pagination](img/04-pagination.png)

**🎯 Visite de cette vue** (❓ Aide ▾) : visite guidée propre à l'analyse affichée, nommée d'après elle.

**Tableaux des analyses** :

- sous chaque en-tête, un champ **Filtrer…** :
  - plusieurs mots : tous requis ;
  - **!mot** : exclure ;
- le nombre de lignes affichées est indiqué au-dessus, avec **✕** pour effacer ;
- glisser le bord droit d'un en-tête règle la largeur (double-clic : automatique) ;
- un tableau plus large que la vue a une barre de défilement horizontal collée en bas de l'écran (aussi **Maj + molette**).

## 12.1 🧬 Traçabilité inter-couches

**✅ Vérifier › 🧬 Traçabilité entre couches**, puce **🧬 Tableau de traçabilité**. L'autre puce, ⇶ Graphe des réalisations, est décrite au [§ 12.9](#129--liens-entre-couches).

![Traçabilité — couverture](img/70-ana-trace.png)

La vue exploite tous les liens *…Realization* :

- fonctions, composants, échanges, ports ;
- capacités, chaînes, scénarios, états ;
- données, éléments de configuration.

En option, elle exploite aussi les **TransfoLink**.

| Sous-vue | Contenu |
|---|---|
| **▦ Couverture** | Par catégorie et passage OA→SA→LA→PA→EPBS, en % avec code couleur :<br>**▼ réalisés** : éléments du haut réalisés par le bas ;<br>**▲ réalisants** : éléments du bas qui réalisent le haut.<br>**Clic sur une cellule** : éléments non tracés. |
| **⛓ Chemins de traçabilité** | Une ligne par chemin, une colonne par couche. |
| **🔗 Liens** | Liste filtrable de tous les liens de réalisation. |
| Options | **Fonctions feuilles** (ignore les fonctions mères).<br>**Inclure les TransfoLink**.<br>**⬇ CSV**. |

| ⛓ Chemins | 🔗 Liens |
|---|---|
| ![](img/70-ana-trace-chemins-de-tracabili.png) | ![](img/70-ana-trace-liens.png) |

## 12.2 🎯 Capacités & missions

![Capacités — cartes](img/70-ana-caps.png)

La vue couvre :

- les capacités opérationnelles ;
- les capacités système ;
- les Capability Realizations (LA / PA) ;
- les missions.

Pour chacune, elle montre :

- les fonctions et les chaînes ;
- les acteurs / composants impliqués ;
- les scénarios ;
- les inclusions ;
- les missions qui les exploitent ;
- les réalisations entre couches.

Un filtre de couche est proposé.

| Sous-vue | Contenu |
|---|---|
| **▣ Cartes** | Une carte par capacité ou mission, groupées par couche. |
| **▦ Matrice** | Capacités × acteurs / composants, × fonctions, × chaînes, ou missions × capacités. |
| **🩺 Contrôles** | Voir ci-dessous. |

**🩺 Contrôles** en détail :

- capacités sans fonction ni chaîne ;
- capacités sans acteur ;
- capacités sans scénario ;
- capacités non réalisées plus bas ;
- capacités non exploitées par une mission ;
- missions vides ;
- fonctions feuilles hors de toute capacité.

| ▦ Matrice | 🩺 Contrôles |
|---|---|
| ![](img/70-ana-caps-matrice.png) | ![](img/70-ana-caps-controles.png) |

## 12.3 🚦 Modes & états

![Machines à états](img/70-ana-states.png)

| Sous-vue | Contenu |
|---|---|
| **◈ Machines à états** | Par composant : un diagramme, la table des états et celle des transitions (voir ci-dessous). |
| **▦ Fonctions × états** | Disponibilité des fonctions dans chaque état ou mode (*availableInStates*). |
| **🩺 Contrôles** | Voir ci-dessous. |

**◈ Machines à états** en détail, par composant :

- le diagramme :
  - états bleus, modes jaunes ;
  - ● initial, ◉ final, ◆ choix ;
  - transitions *déclencheur [garde] / effet* ;
- la table des états : entry / do / exit, fonctions disponibles ;
- la table des transitions.

**🩺 Contrôles** en détail :

- régions sans état initial ;
- états inatteignables ;
- états sans issue ;
- transitions sans déclencheur ni garde ;
- fonctions jamais disponibles.

| ▦ Fonctions × états | 🩺 Contrôles |
|---|---|
| ![](img/70-ana-states-fonctions-etats.png) | ![](img/70-ana-states-controles.png) |

## 12.4 ⚖ Comparaison de versions

![Comparaison de versions](img/72-diff-rapport.png)

**✅ Vérifier › ⚖ Comparaison de versions**, pour **tous les formats**. L'autre version peut être :

- un `.capella` ;
- un `.sysml` / `.kpar` ;
- un `.uml` / `.xmi` / `.mdzip` / `.qea` ;
- ou un `.reqif` / `.reqifz`.

Elle doit être du **même format** que le modèle affiché. Sinon, un message la refuse.

Pour UML, le `.notation` et les autres fichiers du projet sont repris de l'ouverture.

**Comparer deux versions** :

1. ouvrez ⚖ Comparaison de versions ;
2. cliquez sur **📂 Charger une autre version…** (ensuite : **📂 Changer la version à comparer…**) :
   - elle est considérée par défaut comme l'**ancienne** version (référence) ;
   - **⇄** inverse ;
3. les éléments sont appariés par identifiant et les changements classés en **8 catégories** :
   - ➕ Création ;
   - ➖ Suppression (avec les éléments contenus) ;
   - ✏ Renommage ;
   - 📝 Description ;
   - ⚙ Propriétés ;
   - 🔗 Liens (+ / −) ;
   - ↪ Déplacement ;
   - 🔁 Type.

![Avant le chargement d'une autre version](img/70-ana-diff.png)

### En-tête des versions

Sous *Ancienne version (référence)* et *Nouvelle version*, on trouve :

- le nom du fichier ;
- l'outil et sa version (Capella, Cameo, Papyrus, Enterprise Architect, outil d'exigences…) ;
- la version du modèle ;
- le nombre d'éléments et de diagrammes ;
- la date du fichier.

Dessous : la durée entre les deux fichiers et le nombre d'éléments communs.

Puis des **alertes** :

- version « ancienne » modifiée après la « nouvelle » (⇄ pour inverser) ;
- projets racines différents ;
- outils ou versions d'outil différents (une migration peut expliquer une partie des changements) ;
- moins de 30 % d'éléments communs.

**Comparer le modèle affiché avec** propose les versions connues :

- celles du 🔄 suivi du fichier : sur le disque non appliquée, avant la dernière mise à jour, version d'ouverture ;
- les fichiers déjà chargés pendant la session.

Ces informations sont reprises en tête du rapport copié ou exporté.

**🎓** (à droite) lance la visite guidée de la comparaison.

Deux onglets : **🔷 Modèle** (le rapport ci-dessous) et **🔲 Diagrammes**.

### Réglages du rapport

![Réglages du rapport](img/72-diff-barre.png)

| Réglage | Choix |
|---|---|
| **Niveau** | Synthèse (compteurs)<br>Simple (une phrase par changement)<br>Détaillé (chaque propriété avant → après)<br>Complet (+ identifiant, type technique, chemin) |
| **Préréglage** | 📰 Notes de version (Simple)<br>🔍 Revue (Détaillé)<br>🛠 Audit (Complet, éléments techniques non regroupés) |
| **Catégories, couches, familles, recherche** | Filtres.<br>**Regrouper par** catégorie, couche, famille ou élément parent. |
| **Rattacher le technique à son élément** | Coché par défaut.<br>Allocations, réalisations, implications apparaissent comme 🔗 liens de l'élément concerné. |
| **Exclure une ligne** | Décochez-la : elle reste visible (barrée).<br>Mais elle disparaît de la copie et des exports. |
| **📋 Copier** | Exactement ce qui est affiché, au **Format** choisi :<br>mis en forme (Word, Outlook, Teams, OneNote), texte brut, tableau Excel ou Markdown. |
| **Exports** | ⬇ CSV, ⬇ HTML autonome, 🖨 Imprimer (ou PDF). |

### Onglet 🔲 Diagrammes de la comparaison

L'onglet **🔲 Diagrammes** :

- **Capella** : compare le `.aird` chargé à un `.aird` de référence. Cette référence est :
  - gardée automatiquement quand le `.aird` est relu ou remplacé après une 🔄 mise à jour ;
  - ou choisie par **📂 Charger un .aird de référence…** ;
  - **✕** pour ne plus comparer.
- **SysML v2, UML / SysML v1** : compare, **sans .aird**, les diagrammes des deux versions du modèle.
  - Ils sont lus dans le fichier : Cameo, Papyrus, Enterprise Architect ; vues calculées en SysML v2.
  - La version d'avant gardée par le 🔄 suivi du fichier ou une mise à jour est reprise d'elle-même.
- États :
  - ➕ nouveaux, ➖ supprimés, ✎ renommés ;
  - 🧩 contenu modifié (éléments ajoutés au diagramme ou retirés) ;
  - 🎨 mise en page / style seulement ;
  - même sans référence : ⚠ éléments absents du modèle et 🔷 touchés par le modèle (changements de l'onglet 🔷 Modèle).
- Commandes :
  - filtres, ▸ détail, ⬇ CSV ;
  - sur chaque diagramme, **🔲 Ouvrir** et **⇄ Avant / après** ;
  - **⇄ Passer en revue** ouvre le premier diagramme de la liste en avant / après, puis ⏮ ⏭ passent aux suivants ([§ 10.6](10-diagrammes.md#106--avant--après)).

Indicateurs « Diagrammes — … » au 📐 Tableau de bord.

Ouvrir un autre modèle efface la référence.

## 12.5 🧾 Exigences

![Exigences](img/70-ana-reqs.png)

La vue couvre deux sortes d'exigences :

- les exigences du **Requirements Viewpoint** : identifiant, texte, attributs, relations entrantes / sortantes et relations entre exigences ;
- les exigences Capella de base (*SystemUserRequirement*…, traces *RequirementsTrace*).

Filtres :

- recherche ;
- famille ;
- type ;
- valeur d'attribut ;
- liées ou non au modèle.

| Sous-vue | Contenu |
|---|---|
| **📋 Liste** | ID, nom, dossier, texte, attributs.<br>Éléments liés (avec leur couche), exigences liées. |
| **▦ Couverture** | Nombre d'éléments liés à chaque exigence, par couche. |
| **🩺 Contrôles** | Voir ci-dessous. |

**🩺 Contrôles** en détail :

- exigences liées à aucun élément ;
- exigences sans texte ;
- exigences sans identifiant ;
- identifiants en double ;
- relations vers un élément introuvable ;
- fonctions feuilles et composants sans exigence.

| ▦ Couverture | 🩺 Contrôles |
|---|---|
| ![](img/70-ana-reqs-couverture.png) | ![](img/70-ana-reqs-controles.png) |

## 12.6 🎛 Propriétés (PVMT)

![Propriétés](img/70-ana-pvmt.png)

La vue montre :

- les propriétés des extensions **PVMT** : domaines, groupes, propriétés et unités ;
- les propriétés simples posées sur les éléments.

**○** = valeur par défaut jamais saisie.

| Sous-vue | Contenu |
|---|---|
| **▦ Grille par groupe** | Une ligne par élément, une colonne par propriété du groupe.<br>Total des propriétés numériques. |
| **Σ Synthèse** | Par propriété : somme, minimum, maximum, moyenne, ou répartition des valeurs. |
| **📖 Définitions** | Groupes définis.<br>Classes et architectures auxquelles ils s'appliquent.<br>Éléments renseignés et manquants. |
| **🩺 Contrôles** | Éléments concernés par un groupe mais non renseignés.<br>Valeurs restées par défaut.<br>Groupes sans lien vers leur définition. |

| Σ Synthèse | 📖 Définitions | 🩺 Contrôles |
|---|---|---|
| ![](img/70-ana-pvmt-synthese.png) | ![](img/70-ana-pvmt-definitions.png) | ![](img/70-ana-pvmt-controles.png) |

## 12.7 🗃 Données & interfaces

![Exchange Items](img/70-ana-data.png)

| Sous-vue | Contenu |
|---|---|
| **📦 Exchange Items** | Mécanisme.<br>Éléments (nom : type [cardinalité]).<br>Functional / Component Exchanges qui les portent.<br>Interfaces qui les allouent. |
| **🔌 Interfaces** | Exchange Items alloués.<br>Ports qui les fournissent ou les requièrent.<br>Composants qui les utilisent ou les implémentent. |
| **🧱 Classes & types** | Classes (propriétés typées), énumérations (littéraux), grandeurs physiques (unité).<br>Héritage et usages.<br>Types prédéfinis en option. |
| **🩺 Contrôles** | Voir ci-dessous. |

**🩺 Contrôles** en détail :

- Exchange Items non portés ou sans contenu ;
- FE sans Exchange Item ;
- interfaces vides ou inutilisées ;
- incohérences FE / interfaces des ports du CE porteur ;
- types jamais utilisés.

| 🔌 Interfaces | 🧱 Classes & types | 🩺 Contrôles |
|---|---|---|
| ![](img/70-ana-data-interfaces.png) | ![](img/70-ana-data-classes-types.png) | ![](img/70-ana-data-controles.png) |

## 12.8 🔒 Contraintes

![Contraintes](img/70-ana-cts.png)

Toutes les contraintes, avec :

- leur rôle (garde, pré / post-condition) ;
- leur expression (liens de texte remplacés par le nom de l'élément cité) ;
- leur langage ;
- les éléments contraints ;
- leur propriétaire.

**🩺 Contrôles** :

- contraintes vides ou sans expression ;
- éléments cités introuvables ;
- contraintes sans élément contraint ;
- doublons.

![Contraintes — contrôles](img/70-ana-cts-controles.png)

---

## 12.9 ⇶ Liens entre couches

![⇶ Liens entre couches](img/70-ana-xlay.png)

**✅ Vérifier › 🧬 Traçabilité entre couches**, puce **⇶ Graphe des réalisations**.

C'est une vue **graphique** des réalisations entre couches :

- une colonne par couche (OA → SA → LA → PA → EPBS) ;
- une flèche par lien de réalisation.

Deux modes :

- **élément** : partir d'un élément (fonction, chaîne, capacité, composant…) et suivre ses réalisations vers le haut, le bas ou les deux ;
- **catégorie** : toutes les réalisations d'une catégorie.

Les chaînes sont groupées avec leurs fonctions. L'ordre limite les croisements.

Ouverture aussi :

- par clic droit sur un élément ;
- par **ℹ Infos** d'une chaîne.

Exports :

- **SVG**, **PNG**, **CSV** ;
- bloc ⇶ d'un 📑 dossier ;
- **📐 Au tableau de bord**.

Épinglée, la vue devient le bouton direct **⇶ Couches**.

## 12.10 💚 Santé & contrôles

**Porte d'entrée unique des contrôles** (✅ Vérifier › 💚 Santé & contrôles).

On y arrive aussi depuis chaque vue. La liste est alors filtrée sur cette vue. Deux accès :

- la pastille **🩺 n contrôle(s) en défaut → 💚** à droite des barres de famille (fonctions, composants, chaînes et scénarios, propriétés) ;
- le bouton **💚 Santé & contrôles** en tête de chaque onglet 🩺 Contrôles, à côté de 🩺 Profil.

Dans l'onglet 📋 Contrôles × couches :

- puces **Vue** : Toutes, ou une vue avec son nombre de contrôles en défaut ;
- case **En défaut seulement**, cochée par défaut : les contrôles qui ont des lignes, les plus fréquents d'abord ;
- sur chaque ligne, **Ouvrir ↗** : la vue s'ouvre sur son onglet 🩺 Contrôles, section du contrôle dépliée et mise en évidence.

### Calcul du score

Un **score de 0 à 100** est bâti sur **tous les contrôles 🩺** de toutes les vues. Il tient compte du 🩺 profil de contrôles ([§ 3.6](03-interface.md#36--profil-de-contrôles)) :

- les contrôles désactivés sont ignorés ;
- les gravités pèsent ℹ 0, ⚠ 1, ✖ 3 ;
- le score vaut 100 × e^−(Σ poids × lignes ÷ nombre d'éléments nommés) ;
- exemples : 0,1 anomalie par élément ≈ 90, 0,36 ≈ 70.

Niveaux :

- **Bon** (≥ 90) ;
- **À surveiller** (≥ 70) ;
- **À reprendre**.

Un score **par couche** ARCADIA est calculé pour les contrôles qui le permettent : fonctions, échanges fonctionnels, composants.

| 🏠 Carte de l'accueil | 📋 Contrôles × couches |
|---|---|
| ![Carte Santé](img/05-home-sante.png) | ![Santé — contrôles × couches](img/70-ana-sante.png) |

#### 🏠 Carte de l'accueil

La carte montre :

- le score et le niveau ;
- les points à vérifier et les bloquants ;
- des barres par couche ;
- l'écart avec la version précédente et la courbe des dernières versions ;
- les boutons 📊 Détail et 🩺 Profil.

Au-delà de 30 000 éléments, le calcul attend un clic.

**✕ Masquer** retire la carte de l'accueil. Pour la réafficher : ⚙ Disposer › Masquées.

Dans la sous-vue, l'onglet ▦ Par vue permet de **masquer les contrôles d'une vue** du score (case « Comptée », réglage conservé avec le projet).

**Décocher une couche** l'exclut du score global :

- la case se trouve devant OA, SA, LA, PA, EPBS, aussi dans la sous-vue ;
- ses lignes de contrôles par couche et ses éléments ne comptent plus ;
- utile par exemple pour une couche non encore travaillée ;
- le réglage est conservé avec le projet et noté dans l'historique.

#### Onglets de la sous-vue

- **📋 Contrôles × couches** : chaque contrôle avec :
  - sa vue, sa gravité ;
  - son nombre de lignes global et par couche ;
  - **Ouvrir ↗** ;
  - ⬇ CSV.
- **▦ Par vue** : contrôles, contrôles sans anomalie, points et bloquants de chaque vue. Case **Comptée** pour retirer une vue du score.
- **📈 Historique** : une ligne par version du modèle ouverte dans le projet.
  - Même fichier : l'entrée est mise à jour.
  - Il est conservé avec la 💾 page.

Indicateurs « Santé du modèle — … » au 📐 Tableau de bord : score, points, bloquants, par couche, par vue, historique.

| ▦ Par vue | 📈 Historique |
|---|---|
| ![Santé — par vue](img/70-ana-sante-par-vue.png) | ![Santé — historique](img/70-ana-sante-historique.png) |

## 12.11 🖧 Déploiement & EPBS

![Déploiement](img/70-ana-deploy.png)

- **🖧 Déploiement** : chaque nœud physique (PhysicalComponent de nature NODE), avec :
  - les comportements (nature BEHAVIOR) qu'il héberge par PartDeploymentLink ;
  - le nombre de fonctions portées ;
  - ses liens physiques.

  Les comportements non déployés sont en bas. ⬇ CSV.
- **🧰 EPBS** :
  - arbre des Configuration Items (COTS, logiciel, matériel, interface, NDI, système…) ;
  - composants ou liens physiques qu'ils réalisent (PhysicalArtifactRealization) ;
  - répartition par nature.
- **🩺 Contrôles** :
  - comportements non déployés ;
  - nœuds sans comportement (seulement si le modèle pratique le déploiement) ;
  - **échanges entre comportements déployés sur des nœuds qu'aucun lien physique ne relie** ;
  - déploiements multiples ;
  - nœuds non réalisés par un Configuration Item ;
  - Configuration Items vides ;
  - réalisations vers un élément introuvable ;
  - éléments réalisés par plusieurs articles ;
  - articles sans nature.

| 🧰 EPBS | 🩺 Contrôles |
|---|---|
| ![EPBS](img/70-ana-deploy-epbs.png) | ![Déploiement — contrôles](img/70-ana-deploy-controles.png) |

Le panneau de détail d'un composant physique indique :

- où il est déployé ;
- ce qu'il héberge ;
- le Configuration Item qui le réalise.

⚡ Chaînes › 🩺 contrôle aussi la **continuité des chemins physiques** : lien impliqué dont les extrémités ne sont pas sur les composants voisins.

## 12.12 📦 REC / RPL

Les **éléments réutilisables** de Capella :

- un **REC** est un gabarit (ensemble d'éléments du modèle) ;
- une **RPL** est une réplique instanciée de ce REC, avec un suffixe et une conformité (BLACK_BOX / CONSTRAINT_REUSE / INHERITANCY_REUSE).

Chaque élément d'une réplique garde un lien vers son origine dans le REC.

![REC / RPL — répliques](img/70-ana-rec.png)

- **🧬 Répliques** : chaque RPL avec son REC, son suffixe, sa conformité, le nombre d'éléments et les écarts :
  - manquants (éléments du REC sans équivalent) ;
  - ajoutés (sans origine dans le REC) ;
  - types différents ;
  - renommés hors règle « nom du REC + suffixe » ;
  - cibles introuvables.

  Filtre par REC. ⬇ CSV.
- **📦 REC** : chaque gabarit avec sa conformité par défaut, ses éléments et ses répliques (✔ conforme ou nombre d'écarts).
- **⇄ Comparaison** : une réplique face à son REC, élément par élément.
  - État de chacun : ✔, manquant, ajouté, type différent, renommé.
  - Accessible aussi par ⇄ dans les tableaux et le panneau de détail.
- **🩺 Contrôles** :
  - répliques incomplètes, enrichies ;
  - types différents ;
  - noms hors règle ;
  - liens vers un élément introuvable ;
  - REC introuvable, REC sans réplique, REC en double ;
  - éléments appartenant à plusieurs répliques.

Le panneau de détail d'un élément indique le REC ou la réplique dont il fait partie. Celui d'un élément de catalogue montre son contenu.

Indicateurs « REC / RPL — … » au 📐 Tableau de bord.

## 12.13 📚 Bibliothèques

Un modèle peut référencer des éléments d'un autre fichier .capella : une **bibliothèque** Capella.

- La référence s'écrit `platform:/resource/Projet/Fichier.capella#id`.
- Les bibliothèques utilisées sont déclarées (LibraryReference).

Arcalyse ne lit qu'un fichier. Sans la bibliothèque, ces cibles sont « introuvables ».

- **📚 Bibliothèques** : chaque bibliothèque référencée, avec :
  - son projet ;
  - déclarée ou non ;
  - le nombre de références et d'éléments visés ;
  - chargée ou non.

  Pour la charger :
  - **📂 Charger…** ouvre le fichier .capella de la bibliothèque (plusieurs à la fois) ;
  - avec **📁 Dossier du projet** ouvert sur le dossier parent (modèle et bibliothèques côte à côte), les bibliothèques référencées sont chargées d'elles-mêmes.

  Une bibliothèque chargée n'est pas enregistrée dans la page : rechargez-la à la réouverture.
- **🔗 Références** :
  - élément source, attribut, bibliothèque ;
  - cible (📚 nom et type de l'élément visé si la bibliothèque est chargée) ;
  - ⬇ CSV.

  Même affichage dans le panneau de détail (attributs et section « Références externes »).
- **🩺 Contrôles** :
  - références vers une bibliothèque non chargée ;
  - cibles introuvables dans une bibliothèque chargée (version différente) ;
  - bibliothèques déclarées sans référence ;
  - références vers une bibliothèque non déclarée.

## 12.14 🏷 Catégories d'échanges

Les catégories que Capella permet de poser sur les échanges :

- **ExchangeCategory** (Functional Exchanges) ;
- **ComponentExchangeCategory** (Component Exchanges) ;
- **PhysicalLinkCategory** (Physical Links).

![Catégories d'échanges](img/70-ana-cats.png)

- **🏷 Catégories** : couche, nature, nombre et liste des échanges de chaque catégorie. **▸** ouvre la vue de flux filtrée sur la catégorie.
- **⇆ Échanges** :
  - taux d'échanges catégorisés par nature et par couche ;
  - puis chaque échange avec ses catégories (filtre catégorisés / sans catégorie) ;
  - ⬇ CSV.
- **🩺 Contrôles** :
  - échanges sans catégorie (seulement dans les natures et couches où des catégories sont déjà utilisées) ;
  - catégories vides, référençant un échange introuvable, en double ;
  - échanges dans plusieurs catégories.

| ⇆ Échanges | 🩺 Contrôles |
|---|---|
| ![Catégories — échanges](img/70-ana-cats-echanges.png) | ![Catégories — contrôles](img/70-ana-cats-controles.png) |

Les vues ƒ⇆ Functional Exchange, 🔀 Behavior Exchange et 🔌 Physical Link gagnent une liste **🏷 Toutes catégories**. Elle n'est affichée que si le modèle a des catégories.

Le panneau de détail d'un échange liste ses catégories. Celui d'une catégorie liste ses échanges.

Indicateurs « Catégories d'échanges — … » au 📐 Tableau de bord.

## 12.15 🔖 Statut de revue

Les champs natifs de revue de Capella, portés par n'importe quel élément :

- **Status** : littéral de l'énumération *ProgressStatus* du projet (DRAFT, TO BE REVIEWED, TO BE DISCUSSED, REWORK NECESSARY, REVIEWED…) ;
- **Review** : texte libre.

Les statuts sont rangés en **classes** d'après leur nom : brouillon, en attente, validé, à retravailler.

![Statut de revue](img/70-ana-status.png)

- **📋 Liste** : éléments ayant un statut ou un commentaire Capella, avec couche, type, statut et commentaire.
  - Filtres : par couche, statut ou classe, type, présence d'un commentaire, recherche.
  - ⬇ CSV.
  - Le bouton **💬** crée un commentaire de 💬 Revue sur l'élément. Le nombre de commentaires existants est affiché.
- **▦ Répartition** : nombre d'éléments par statut et par couche, puis par type d'élément et classe.
- **🩺 Contrôles** :
  - éléments à retravailler ;
  - en attente de revue ;
  - brouillons dans une couche majoritairement validée ;
  - commentaire Capella sans statut ;
  - à retravailler sans commentaire dans 💬 Revue ;
  - statut référencé introuvable.

| ▦ Répartition | 🩺 Contrôles |
|---|---|
| ![Statut — répartition](img/70-ana-status-repartition.png) | ![Statut — contrôles](img/70-ana-status-controles.png) |

Le panneau de détail d'un élément affiche son statut et son commentaire. 🔖 *voir tous* ouvre la liste filtrée sur ce statut.

La colonne *status* du ▤ Tableau montre le nom du littéral.

Indicateurs « Statut de revue — … » dans le catalogue du 📐 Tableau de bord.

## 12.16 🎚 Variantes (modèle 150 %)

**✅ Vérifier › 🎚 Variantes (150 %)**.

Un modèle « 150 % » réunit toutes les variantes d'une ligne de produits. Les éléments propres à certaines variantes portent une **marque**.

La vue lit quatre façons de marquer. Quand le modèle en a plusieurs, la liste **Source** de la barre choisit celle qui est affichée.

| Source | Ce qui est lu |
|---|---|
| **🧩 Add-on Filtering de Capella** | Lu directement dans le `.capella`.<br>Critères de filtrage (*FilteringCriterion*, rangés ou non dans des paquets) posés sur les éléments.<br>Résultats de filtrage (variantes) simples ou composés (union, intersection, exclusion). |
| **🎛 Propriétés PVMT** | Propriétés dont le nom, le groupe ou le domaine évoque une variante (Variante, Configuration, Produit, Option, Applicabilité, Restriction…).<br>Réglables dans 🏷 Critères & variantes.<br>Détail ci-dessous. |
| **🟦 pure::variants** | Fichiers du projet `.xfm`, `.ccfm` / `.xml`, `.vdm`.<br>Détail ci-dessous. |
| **🧭 Ligne de produits CATIA Magic (MBPLE)** | Modèle UML / SysML v1 de Cameo ou CATIA Magic (`.mdzip`, `.xmi`) qui porte le profil MBPLE.<br>Détail ci-dessous. |

**🎛 Propriétés PVMT** en détail. Une propriété peut marquer un élément par :

- un littéral d'énumération ;
- un texte « A ; B » ;
- un booléen nommé comme la variante ;
- ou une restriction « Diesel OR Hybride ».

« Tous », « * » ou « All » = élément commun.

**🟦 pure::variants** en détail :

- les fichiers sont chargés par **📂 Charger des fichiers pure::variants…**, lus avec le 📁 dossier du projet, ou déposés sur la page ;
- `.xfm` : caractéristiques ;
- `.ccfm` / `.xml` : correspondances et restrictions des éléments qui citent un identifiant Capella ;
- `.vdm` : variantes ;
- lecture tolérante, à valider sur vos fichiers ;
- les fichiers sont gardés avec le projet de travail.

**🧭 Ligne de produits CATIA Magic (MBPLE)** en détail :

- modèle de caractéristiques (*RootFeatureGroup*, *FeatureGroup*, *Feature*) :
  - booléennes : un critère ;
  - énumérations : un critère par littéral ;
  - nombres et textes : valeurs ;
- **configurations** (instances du groupe racine) : lues comme variantes ;
- **points de variation de présence** (*ExistenceVariationPoint*) : lus comme marques. Leur condition est :
  - une expression JavaScript ;
  - une recherche 3DEXPERIENCE Effectivity ;
  - ou une condition déduite des caractéristiques qui l'impactent ;
- onglets propres :
  - **🌳 Modèle de caractéristiques** : arbre × configurations, contraintes OCL évaluées ;
  - **◇ Points de variation** : présence, valeur ou élément d'une propriété ou d'une étiquette, résultat par configuration ;
- les onglets fondés sur les couches ARCADIA (🧱, 📊, ✅) ne sont proposés que pour un `.capella`.

### Présence d'un élément dans une variante

Un élément est **présent dans une variante** si trois conditions sont réunies :

- son conteneur l'est ;
- ses propres marques le retiennent :
  - aucune marque = élément commun ;
  - une restriction vraie suffit ;
- ses extrémités le sont (échange, lien, allocation, réalisation, part et son type).

Les restrictions comprennent AND, OR, NOT, XOR, IMPLIES, &&, ||, !, ->, les parenthèses et hasFeature('X').

### Sous-vues des variantes

| Sous-vue | Contenu |
|---|---|
| **🔀 Critères → variantes** | Arbre des critères relié aux variantes qui les retiennent.<br>Détail ci-dessous. |
| **🧱 Blocs 150 %** | Onglet par défaut.<br>Composants d'une couche avec leurs fonctions et échanges, marqués selon leur présence.<br>Détail ci-dessous. |
| **📈 Vue d'ensemble** | Chiffres clés, barre empilée par variante, combinaisons de variantes.<br>Détail ci-dessous. |
| **📊 Avancement** | Une ligne par variante (et le 150 %), une barre par mesure.<br>Détail ci-dessous. |
| **✅ Reste à faire** | Pour une variante et une mesure : les éléments qui manquent et **pourquoi**.<br>Détail ci-dessous. |
| **▦ Éléments × variantes** | Présence de chaque élément dans chaque variante.<br>Détail ci-dessous. |
| **🏷 Critères & variantes** | Sources lues, critères, variantes.<br>Détail ci-dessous. |
| **🩺 Contrôles** | Détail ci-dessous. |

#### 🔀 Critères → variantes en détail

**Le graphe** :

- l'arbre des critères (groupés par paquet), avec le nombre d'éléments que chacun marque ;
- des liens colorés le relient aux variantes qui retiennent chaque critère ;
- les variantes composées sont reliées à leurs membres par un lien de la couleur de l'opérateur, étiqueté :
  - **∪ union** (OU) ;
  - **∩ intersection** (ET) ;
  - **∖ sauf** (exclusion) ;
- dans chaque variante, sa formule « = … » ;
- anomalies signalées : critère qui ne marque rien, jamais retenu, variante sans critère.

**Survol et clic** :

- survol d'un critère ou d'une variante : ses liens en évidence (beaucoup de variantes : liens atténués) ;
- clic sur un critère : ses éléments ;
- clic sur une variante : ses blocs (🧱).

**Volets** :

- **🗺 Graphe** ;
- **📐 Définitions des variantes** : formule et lecture en clair ;
- **▦ Éléments × critères** :
  - critères de chaque élément, par sa marque ou celle de son conteneur ↳ ;
  - filtre **Marquage** et conditions sur les critères, comme pour les variantes ;
- **🧩 Combinaisons de critères** : éléments selon les critères exacts qu'ils portent.

Un élément qui porte plusieurs critères est retenu par toute variante qui en retient au moins un.

**Restrictions en expressions** (pure::variants, propriété PVMT « Diesel AND NOT GPS ») :

- un critère peut faire entrer l'élément (✔) ;
- il peut être nié (« non … » barré, ✖) : NON, ou à gauche d'une implication ;
- ou les deux (±, XOR) ;
- la restriction est écrite sous les critères ;
- 🧩 Combinaisons de critères : avec les critères niés ; clic : la combinaison exacte.

Pour pure::variants, 📐 Définitions montre la sélection de chaque modèle de variante (.vdm).

La légende des opérateurs ∪ ∩ ∖ n'apparaît que s'il y a des variantes composées.

#### 🧱 Blocs 150 % en détail

C'est l'onglet par défaut. Il montre les composants d'une couche (OA, SA, LA, PA, EPBS) :

- imbriqués comme dans le modèle ;
- avec leurs fonctions allouées ;
- avec les échanges fonctionnels et les échanges de composants.

Lecture du dessin :

- **trait plein** : commun à toutes les variantes ;
- **tirets** : variable (couleur et pastilles de ses critères) ;
- **hachures** : retenu par aucune variante ;
- **cercle rouge ⚠** : fonction présente sans aucun de ses composants.

Choisir une variante estompe ce qui n'en fait pas partie.

Commandes :

- survol : critères, présence, raison d'une absence ;
- clic : détail ;
- case **Échanges** ;
- zoom, ⤢ Ajuster, ⬇ SVG / PNG.

#### 📈 Vue d'ensemble en détail

**Chiffres clés** :

- variantes ;
- éléments du 150 % ;
- socle commun ;
- part variable ;
- éléments partagés par plusieurs variantes ;
- éléments propres à une seule ;
- éléments retenus par aucune variante.

Puis une **barre empilée par variante** :

- éléments communs (bleu) ;
- partagés avec d'autres variantes (vert) ;
- exclusifs (orange) ;
- à droite, l'avancement de chaque mesure.

Commandes :

- clic sur une couleur : les éléments concernés **pour cette variante** (▦ filtré) ;
- clic sur une mesure : le reste à faire ;
- filtre par couche ;
- ⬇ CSV.

Dessous, **🧩 Combinaisons de variantes** :

- une ligne par ensemble de variantes (● retenu, · non) ;
- le nombre d'éléments présents exactement dans celles-là : socle commun, partagé par certaines (nommées), propre à une variante, dans aucune ;
- clic : ces éléments dans ▦.

#### 📊 Avancement en détail

Une ligne par variante (et le 150 %), une barre par mesure :

- fonctions feuilles allouées ;
- fonctions et composants réalisés dans la couche suivante ;
- Functional Exchanges alloués ;
- composants avec fonction ;
- éléments décrits ;
- éléments validés (statut de revue).

Filtre par couche.

**Clic sur une barre** : le reste à faire.

Puis les éléments nommés par couche dans chaque variante.

#### ✅ Reste à faire en détail

Pour une variante et une mesure : les éléments qui manquent et **pourquoi**. Par exemple :

- non allouée ;
- allouée seulement à des composants absents ;
- aucune réalisation…

Filtres couche, type, recherche. ⬇ CSV.

#### ▦ Éléments × variantes en détail

**Colonnes** :

- présence de chaque élément dans chaque variante (✔ / ·, survol : raison de l'absence) ;
- marque de l'élément ou de son conteneur (↳) ;
- colonne **Dans** : nombre de variantes qui le retiennent.

**Présence** (filtre) :

- variables (par défaut) ;
- tous ;
- socle commun ;
- partagés (plusieurs variantes, pas toutes) ;
- propres à une seule variante ;
- dans aucune.

**Pastilles des variantes** :

- un clic exige la variante (✔) ;
- un deuxième l'exclut (✖) ;
- un troisième la rend indifférente ;
- par exemple ✔ A ✔ B ✖ C : ce qui est commun à A et B sans être dans C ;
- « seulement celles-ci » écarte les éléments présents dans d'autres variantes ;
- la phrase sous les pastilles résume le filtre.

**Beaucoup de variantes** :

- au-delà de 10 variantes, un champ de recherche remplace les pastilles (✔ exiger, ✖ exclure) ;
- au-delà de 12, une colonne seulement pour les variantes d'une condition ; les autres sont nommées dans « Présent dans ».

#### 🏷 Critères & variantes en détail

- Sources lues.
- Critères : éléments marqués, variantes qui les retiennent.
- Variantes.
- **✚ Nouvelle variante** : nom et critères, gardée avec le projet.
- Choix des propriétés PVMT.
- Fichiers pure::variants.

#### 🩺 Contrôles des variantes

- Éléments retenus par aucune variante.
- Allocations et réalisations perdues dans une variante.
- Références introuvables.
- Restrictions illisibles ou citant une caractéristique inconnue.
- Marques sans effet.
- Critères sans élément ou retenus par aucune variante.
- Variantes sans critère ou identiques.

![🎚 Variantes › 🧱 Blocs 150 % (modèle Vehicule-150, variante « Citadine essence », couche LA)](img/70-ana-variants.png)

| 🔀 Critères → variantes | 📈 Vue d'ensemble |
|---|---|
| ![](img/70-ana-variants-crit.png) | ![](img/70-ana-variants-graph.png) |
| **📊 Avancement** | **✅ Reste à faire** |
| ![](img/70-ana-variants-av.png) | ![](img/70-ana-variants-todo.png) |
| **▦ Éléments × variantes** | **🏷 Critères & variantes** |
| ![](img/70-ana-variants-mx.png) | ![](img/70-ana-variants-def.png) |
| **🩺 Contrôles** | |
| ![](img/70-ana-variants-diag.png) | |

Le panneau de détail (onglet 🔬 Analyses) montre :

- la marque de l'élément (ou celle dont il hérite) ;
- sa présence dans chaque variante.

Indicateurs « Variantes — … » au 📐 Tableau de bord. Les contrôles sont repris dans 💚 Santé & contrôles.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [11. ƒ Fonctions](11-fonctions.md) · [13. 📐 Tableau de bord](13-tableau-de-bord.md) ▶</sub>
