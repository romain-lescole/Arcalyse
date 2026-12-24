<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · [1. Présentation et prérequis](01-presentation.md) ▶</sub>

# 🧵 Fil rouge : une revue d'IFE de A à Z

Ce chapitre montre **comment enchaîner les vues** d'Arcalyse pour faire un vrai travail. Les autres chapitres décrivent chaque commande ; celui-ci raconte une histoire, du début à la fin, sur un modèle connu de tous.

## La mission

Le modèle est *In-Flight Entertainment System* (IFE), l'exemple public livré avec Capella. Vous recevez son projet (`.capella` et `.aird`) une semaine avant la revue de jalon. On vous demande :

- un avis argumenté sur la qualité du modèle ;
- des commentaires précis pour l'équipe de modélisation ;
- un tableau de bord à présenter en revue ;
- un dossier à faire relire par les experts.

Une semaine plus tard, l'équipe livre une nouvelle version : vous vérifiez ce qui a changé.

**Comment lire ce chapitre** :

- chaque étape dit ce qu'on cherche, ce qu'on fait et ce qu'on voit ;
- les images animées montrent un geste ; la légende *À regarder* dit sur quoi porter les yeux ;
- chaque étape finit par un renvoi **→ Pour tout savoir** vers le chapitre de référence ;
- pour refaire le parcours, ouvrez IFE dans Arcalyse (il fait partie des projets d'exemple de Capella) et suivez les étapes.

**Le parcours** :

1. [Acte 1 — Ouvrir et s'orienter](#acte-1--ouvrir-et-sorienter)
2. [Acte 2 — Comprendre l'architecture](#acte-2--comprendre-larchitecture)
3. [Acte 3 — Vérifier le modèle](#acte-3--vérifier-le-modèle)
4. [Acte 4 — Commenter et partager](#acte-4--commenter-et-partager)
5. [Acte 5 — Une semaine plus tard](#acte-5--une-semaine-plus-tard)
6. [Épilogue — Aller plus loin](#épilogue--aller-plus-loin)

---

## Acte 1 — Ouvrir et s'orienter

Vous venez de recevoir le projet IFE : avant de juger quoi que ce soit, il faut l'ouvrir, voir ce qu'il contient et savoir où chercher.

### 1.1 Ouvrir le projet

On cherche à charger le modèle **et** ses diagrammes en une fois.

- Glissez sur la page Arcalyse le **dossier du projet** (Edge, Chrome) : il contient `In-Flight_Entertainment_System.capella` et son `.aird`. Ailleurs, glissez ces deux fichiers ensemble.
- Le dépôt marche n'importe où dans la fenêtre : le cadre de l'écran d'accueil s'éclaire pendant le glisser.
- Quelques secondes plus tard, la vue **🏠 Accueil** du projet s'ouvre, avec ses 119 diagrammes.

Sans glisser-déposer, le bouton **📁 Dossier du projet…** de la carte Capella fait la même chose.

![Dépôt du dossier du projet sur l'écran d'accueil](img/fil-1-1-ouvrir.gif)

*À regarder : le dossier du projet glissé sur la page, le cadre qui s'éclaire, puis l'accueil du projet chargé avec son `.aird`.*

→ Pour tout savoir : [§ 2 Les quatre façons d'ouvrir un modèle](02-demarrer.md#les-quatre-façons-douvrir-un-modèle)

### 1.2 Lire l'accueil

L'accueil répond d'un coup d'œil à deux questions : qu'ai-je reçu, et dans quel état ?

L'en-tête du projet :

1. le format et la taille : Capella 7.0.0, **5 473 éléments** ;
2. le `.aird` est chargé : **119 diagrammes** (OA 12, SA 35, LA 32, PA 39, EPBS 1) ;
3. **aucune bibliothèque** référencée : rien d'autre à demander à l'équipe ;
4. le contenu par couche : OA 53, SA 193, LA 209, PA 337, EPBS 42 ;
5. les vues sans données dans ce modèle (exigences, variantes…), retirées des menus en mode Essentiel.

![En-tête du projet IFE](img/fil-1-2-entete.png)

Plus bas, la carte **💚 Santé du modèle** :

1. score **95 / 100**, niveau « Bon » ;
2. **3 bloquants** parmi 91 points à vérifier ;
3. un score par couche : **OA (87)** est la plus faible, à regarder en premier ;
4. **📊 Détail** ouvre 💚 Santé & contrôles (acte 3).

<img src="img/fil-1-2-sante.png" alt="Carte Santé du modèle" width="420">

→ Pour tout savoir : [§ 4.1 En-tête du projet](04-accueil.md#en-tête-du-projet) et [§ 12.10 Santé & contrôles](12-analyses.md#1210--santé--contrôles)

### 1.3 « Que voulez-vous faire ? »

Sous l'en-tête, six tâches courantes servent de point de départ.

- Pour IFE : **Parcourir les 119 diagrammes**, **Vérifier la qualité du modèle**, **Préparer une revue**, **Comparer deux versions**, **Sortir un tableau Excel**, **Produire un document**.
- Chaque carte rappelle le chemin de la vue dans les menus (par exemple ✅ Vérifier › 💚 Santé & contrôles) : un clic l'ouvre.
- Les actes suivants reprennent ces tâches dans l'ordre d'une vraie revue.

![Que voulez-vous faire ?](img/fil-1-3-taches.png)

→ Pour tout savoir : [§ 4.1 Que voulez-vous faire ?](04-accueil.md#que-voulez-vous-faire-)

### 1.4 Trouver un élément

On veut voir tout de suite le composant dont tout le monde parle : le Media Server.

- **Ctrl+K** (ou un clic dans le champ 🔍 de la barre), puis tapez « media server ».
- Quatre éléments portent ce nom : deux Parts, le composant logique (LA) et le composant physique (PA). Le type et le chemin de chacun sont rappelés.
- **↓** jusqu'au composant **LA**, puis **Entrée** : sa fiche s'ouvre dans le panneau de détail, avec ses onglets 📋 Fiche, 🔗 Liens, 🧭 Sémantique, 🔲 Diagrammes.

![Recherche Ctrl+K de « media server »](img/fil-1-4-ctrl-k.gif)

*À regarder : Ctrl+K ouvre la liste des vues ; « media server » en trouve quatre ; ↓ puis Entrée ouvrent la fiche du composant logique.*

→ Pour tout savoir : [§ 3.2 Recherche](03-interface.md#-recherche)

### 1.5 Se faire guider

Chaque vue a sa visite guidée : inutile de tout retenir.

- **❓ Aide ▾ › 🎯 Visite de cette vue** : le nom de la vue affichée est rappelé dans le menu (ici 🏠 Accueil).
- La visite encadre une zone à la fois et assombrit le reste. **Suivant ▶** ou les flèches du clavier pour avancer, **Échap** pour quitter.

| Le menu ❓ Aide | Une étape de la visite |
|---|---|
| <img src="img/fil-1-5-aide.png" alt="Menu Aide, Visite de cette vue" width="300"> | <img src="img/fil-1-5-visite.png" alt="Étape de la visite de l'accueil" width="400"> |

→ Pour tout savoir : [§ 19 Aide, visites guidées, À propos](19-aide.md)

---

## Acte 2 — Comprendre l'architecture

Avant de juger le modèle, il faut savoir ce qu'il contient et comment il est découpé. On part de la vue d'ensemble, on ouvre un diagramme, puis on suit un composant, **Media Server** (couche LA), d'une vue à l'autre.

### 2.1 Vue d'ensemble par couche

On cherche d'abord la taille du modèle et sa répartition entre les couches ARCADIA.

- Ouvrez **🏗 Architecture › Explorer › 🌳 Arborescence**, puis l'onglet **🃏 Cartes** en tête de la vue.
- Les compteurs (1) donnent le total, **5 473 éléments**, et chaque couche : OA 53, SA 193, LA 209, PA 337, EPBS 42. Les 4 639 éléments « Shared » (filtre **Tranv.**) sont transverses : ports, échanges, Parts, liens de réalisation et d'allocation…
- Cliquez sur **LA** (2) : seules les cartes de la Logical Architecture restent.
- La barre latérale (3) choisit les types montrés. Avec la sélection **Défaut**, 125 des 209 éléments LA sont affichés.

![🃏 Cartes filtrées sur la couche LA : compteurs par couche, filtres, types montrés](img/fil-2-1-cartes.png)

→ Pour tout savoir : [§ 7.2 🃏 Cartes](07-explorateur.md#72--cartes)

### 2.2 Ouvrir un diagramme

Le diagramme d'architecture logique montre tous les composants et leurs échanges.

- Ouvrez **🔲 Diagrammes** : la liste (1) classe les 119 diagrammes du `.aird` par couche.
- Cliquez sur **[LAB] IFE System - All Components, CEs**, dans le groupe *Logical Architecture*.
- Le **☷ Plan** (2) liste ses 59 éléments, rangés comme dans le dessin.
- La **▣ Carte** (3) situe la partie affichée ; le dessin et sa barre (4) occupent le reste.

![Diagramme [LAB] IFE System - All Components, CEs ouvert, avec la liste, le Plan et la Carte](img/fil-2-2-diagramme.png)

→ Pour tout savoir : [§ 10.2 L'explorateur de diagrammes (à gauche)](10-diagrammes.md#102-lexplorateur-de-diagrammes-à-gauche)

### 2.3 Du dessin à la fiche

On veut tout savoir de **Media Server**, dessiné dans le bloc *Aircraft Front Servers*.

- Au survol, une infobulle résume l'élément : fonctions allouées, échanges, nombre de diagrammes où il est dessiné.
- **Cliquez sur la forme** : le panneau de détail s'ouvre à droite. Dans le dessin, Media Server et ses voisins restent en évidence, le reste s'estompe.
- Les onglets répartissent la fiche : **📋 Fiche** (attributs), **🔗 Liens** (références, owner, éléments contenus), **🔲 Diagrammes** (les 6 diagrammes où il figure).

![Clic sur Media Server dans le diagramme, puis onglets du panneau de détail](img/fil-2-3-clic-fiche.gif)

*À regarder : l'infobulle au survol, le panneau qui s'ouvre, puis les onglets Fiche, Liens et Diagrammes.*

→ Pour tout savoir : [§ 14 Panneau de détail › Onglets](14-panneau-detail.md#-onglets)

### 2.4 Qui parle à qui ?

Le navigateur sémantique répond en un coup d'œil : qui pointe vers Media Server, et vers quoi il pointe.

- Dans le panneau, onglet **🧭 Sémantique**, puis **⤢** pour élargir le panneau et voir les trois colonnes côte à côte.
- **← Éléments référençants** : 2 Capability Realizations qui l'impliquent, le composant physique *Media Server* qui le réalise, *Cabin Terminal Interactions Manager* qui lui envoie un échange, ses 6 diagrammes.
- **Éléments référencés →** : son parent *Aircraft Front Servers*, ses fonctions allouées *Load Digital Media* et *Store Digital Media*, l'échange *Media Data* vers *Seat TV Interactions Manager*.
- Un clic sur un élément en fait l'élément courant ; ◀ ▶ reviennent en arrière.

![Navigateur sémantique de Media Server, panneau élargi](img/fil-2-4-semantique.png)

→ Pour tout savoir : [§ 14 Panneau de détail › Navigateur sémantique](14-panneau-detail.md#-navigateur-sémantique)

### 2.5 Le voisinage

On veut voir les échanges de Media Server port par port, sans le reste du diagramme.

- Ouvrez **🏗 Architecture › 🧱 Composants & interfaces**, onglet **LA · Logical Component**.
- Dans **◧ Vue Blocs**, cliquez sur **◎** à côté du nom de Media Server : la présentation **◎ Voisinage** s'ouvre avec lui au centre.
- À gauche, *Cabin Terminal Interactions Manager* lui envoie *Media Data* (CP 3 → CP 2). À droite, il transmet *Media Data* à *Seat TV Interactions Manager* (CP 1 → CP 3).
- Sous le bloc : ses 2 fonctions allouées et son conteneur, « Aircraft Front Servers ».

![◎ Voisinage de Media Server dans 🧱 Logical Component](img/fil-2-5-voisinage.png)

→ Pour tout savoir : [§ 9 Flux & interfaces › Voisinage](09-flux-interfaces.md#-voisinage)

### 2.6 Explorer en graphe

La 🗺 Relation Map suit les relations de proche en proche, aussi loin qu'on veut.

- Ouvrez **🏗 Architecture › Explorer › 🗺 Relation Map** ; Media Server est le contexte (⊙).
- Profondeur **2**, puis **↑ Fermer tout** : seuls ses voisins directs restent, ses deux fonctions allouées et *Seat TV Interactions Manager*.
- **+** dans le coin de *Store Digital Media* déplie ce voisin : ses échanges fonctionnels et la fonction SA qu'il réalise apparaissent. **⊡ Fit** recadre le graphe.
- Un **double-clic** sur un nœud en fait le nouveau contexte.

![Relation Map de Media Server : dépliage d'une fonction allouée](img/fil-2-6-relation-map.gif)

*À regarder : le + de Store Digital Media, les quatre nœuds qui apparaissent à droite, la légende qui passe de 2 à 4 relations.*

→ Pour tout savoir : [§ 5.5 Interactions dans le graphe](05-relation-map.md#55-interactions-dans-le-graphe)

### 2.7 Suivre un scénario métier

Une chaîne fonctionnelle raconte un usage de bout en bout : ici, la vidéo imposée diffusée sur l'écran de cabine.

- Ouvrez **🏗 Architecture › ⚡ Chaînes & scénarios**, filtre **SA**.
- Cliquez sur l'en-tête de **Watch Imposed Video on Cabin Screen** (1) : 7 fonctions, 7 échanges, 2 entrées, 2 sorties, ⑂ ramifiée.
- La carte dessine le flux de haut en bas : vert = porté par le système, bleu = par un acteur, bordure épaisse = entrée ou sortie. Dessous, les fonctions et les Functional Exchanges impliqués.

![Carte de la chaîne SA Watch Imposed Video on Cabin Screen](img/fil-2-7-chaine.png)

- **🗺 Ouvrir en vue Relation Map** (2) l'affiche dans la sous-vue 🗺 Vue Relation Map, avec l'acteur ou le composant qui porte chaque fonction (ici en disposition **↓ TB**).
- **↗ Relation Map principale** l'envoie dans la 🗺 Relation Map pour continuer l'exploration.

![La chaîne dans la sous-vue Vue Relation Map de ⚡ Chaînes, disposition de haut en bas](img/fil-2-7-chaine-rm.png)

→ Pour tout savoir : [§ 8.2 Contenu d'une carte](08-chaines.md#82-contenu-dune-carte)

---

## Acte 3 — Vérifier le modèle

Vous connaissez maintenant l'architecture d'IFE. Place à la vérification : où sont les défauts, lesquels comptent, et quelle liste remettre à l'équipe de modélisation ?

### 3.1 Où sont les problèmes ?

On cherche une vue d'ensemble de tous les contrôles, avant d'entrer dans le détail.

- Ouvrez **✅ Vérifier › 💚 Santé & contrôles**.
- En tête, le score du modèle : **95 / 100 (Bon)**, dont **3 bloquants** (1).
- Les cases **Couches** (2) retirent une couche du score ; les puces **Vue** (3) filtrent les contrôles d'une vue.
- Le tableau croise chaque contrôle en défaut avec les couches (4). **Ouvrir ↗** (5) mène à l'onglet 🩺 Contrôles de la vue, sur ce contrôle.

![💚 Santé & contrôles : score, couches, vues, contrôles × couches](img/fil-3-1-sante.png)

Tout en bas, le score par couche : **OA** est la plus faible, à **87** (« À surveiller ») ; les autres couches sont entre 94 et 100.

![Score par couche : OA à 87](img/fil-3-1-couches.png)

→ Pour tout savoir : [§ 12.10 💚 Santé & contrôles](12-analyses.md#1210--santé--contrôles)

### 3.2 Fonctions non allouées

Une fonction feuille sans composant n'est réalisée par rien : c'est le premier défaut à traiter.

- Ouvrez **ƒ Fonctions › 🩺 Contrôles**, couches **Toutes**.
- Le contrôle **Fonctions feuilles non allouées** compte **2** fonctions, toutes deux en PA : **PF8** et **PF9**.
- Cliquez sur **PF8** : le panneau de détail montre sa fonction mère, *Perform remote diagnostic*, et ses deux diagrammes.

Leur nom n'est pas parlant non plus : on y revient à l'étape suivante.

![Clic sur PF8 dans le contrôle des fonctions non allouées](img/fil-3-2-non-allouees.gif)

*À regarder : le contrôle « Fonctions feuilles non allouées », le clic sur PF8, puis sa fiche à droite.*

→ Pour tout savoir : [§ 11.5 🩺 Contrôles et ✍ qualité des noms](11-fonctions.md#115--contrôles-et--qualité-des-noms)

### 3.3 Qualité des noms et descriptions

Même onglet, plus haut : les contrôles de rédaction.

- **Noms ne commençant pas par un verbe** (1) : 14 fonctions, dont PF1 à PF9.
- **Verbes peu précis en tête du nom** (2) : 29 fonctions commencent par *Perform*, *Manage*, *Handle* ou *Process*.
- **Noms trop longs ou d'un seul mot** (3) : 10 fonctions, PF6 à PF9 comprises.
- **Fonctions sans description** (4) : 39, dont 22 activités OA.

Ces contrôles sont pour information : ils ne pèsent pas sur le score, mais disent ce qu'un relecteur aura du mal à comprendre.

![Contrôles de rédaction des fonctions](img/fil-3-3-noms.png)

→ Pour tout savoir : [§ 11.5 🩺 Contrôles et ✍ qualité des noms](11-fonctions.md#115--contrôles-et--qualité-des-noms)

### 3.4 Chaînes vides

Une chaîne fonctionnelle sans fonction ni échange ne décrit aucun scénario.

- Ouvrez **⚡ Chaînes › 🩺 Contrôles**.
- **Chaînes vides** (1) : **15** chaînes, cinq par couche SA, LA et PA.
- Exemple : **Stop Playing Imposed Video [NOT DONE]** (2). Le nom dit déjà que le travail n'est pas fait.
- **🗺** (3) ouvre la chaîne dans la vue Relation Map des chaînes.

![⚡ Chaînes › 🩺 Contrôles : 15 chaînes vides](img/fil-3-4-chaines-vides.png)

→ Pour tout savoir : [§ 8.4 🩺 Contrôles](08-chaines.md#84--contrôles)

### 3.5 Traçabilité entre couches

On vérifie que le besoin opérationnel (OA) est bien repris par le système (SA).

- Ouvrez **✅ Vérifier › 🧬 Traçabilité entre couches**, onglet **🧬 Tableau de traçabilité**.
- Avec **Fonctions feuilles** coché (1), seules **8 des 22** activités OA feuilles sont réalisées en SA (36 %).
- Cliquez sur la cellule (2) : la liste des **14** activités non réalisées s'affiche (3), avec celle des 22 fonctions SA qui ne réalisent rien en OA.

![🧬 Tableau de traçabilité, cellule OA → SA des fonctions](img/fil-3-5-tracabilite.png)

Pour suivre une chaîne d'une couche à l'autre, passez sur l'onglet **⇶ Graphe des réalisations** et choisissez la chaîne SA **Watch Imposed Video on Cabin Screen** :

- une colonne par couche, SA, LA puis PA (36 éléments) ;
- une flèche va de chaque fonction à celle qu'elle réalise dans la couche supérieure ;
- *Handle Imposed Videos Controls*, en SA, ne reçoit aucune flèche : aucune fonction LA ne la réalise.

![⇶ Graphe des réalisations de la chaîne Watch Imposed Video on Cabin Screen](img/fil-3-5-liens-couches.png)

→ Pour tout savoir : [§ 12.1 🧬 Traçabilité inter-couches](12-analyses.md#121--traçabilité-inter-couches) et [§ 12.9 ⇶ Liens entre couches](12-analyses.md#129--liens-entre-couches)

### 3.6 Allocation en matrice

La matrice montre d'un coup d'œil quelles fonctions physiques sont allouées, et à quels composants.

- Ouvrez **▦ Matrice**, puis **📚 Préréglages ▾ › Allocation des fonctions — PA**.
- **77 × 28** : 77 fonctions physiques allouées, 28 composants qui en portent ; lignes et colonnes sont regroupées par propriétaire.
- Survolez une cellule : l'info-bulle nomme la fonction, le composant et la relation.
- La ligne d'état signale 26 lignes sans relation. **voir les lignes sans relation** les affiche : surtout des fonctions mères, et PF8 et PF9 sous *Perform remote diagnostic*.

![Survol d'une cellule, puis « voir les lignes sans relation »](img/fil-3-6-matrice.gif)

*À regarder : l'info-bulle d'une cellule, puis le clic sur « voir les lignes sans relation » et PF8 dans la liste.*

→ Pour tout savoir : [§ 25.2 📚 Préréglages : des matrices toutes prêtes](25-matrice.md#252--préréglages--des-matrices-toutes-prêtes)

### 3.7 Liste à corriger dans Excel

On veut remettre à l'équipe la liste des noms à reprendre.

- Réglez d'abord **⚙ Préférences › ⬇ Exports des tableaux** sur **Excel (.xlsx)** : les boutons **⬇ CSV** des vues deviennent **⬇ Excel**.
- Dans **ƒ Fonctions › ▤ Tableau**, couches **Toutes**, cliquez sur le filtre rapide **Nom à revoir** (1) : **47 / 235** fonctions.
- La colonne **Qualité du nom** (2) dit ce qui ne va pas. **⊞ Colonnes** garde l'essentiel : N°, Fonction, Qualité du nom, Description, Allouée à.
- **⬇ Excel** (3) exporte les lignes filtrées.

![ƒ Fonctions › ▤ Tableau filtré sur « Nom à revoir »](img/fil-3-7-tableau.png)

La fenêtre de l'export rappelle le format (1) ; **⬇ Télécharger** (2) produit le classeur, en-tête figé et filtres posés.

![Fenêtre de l'export : 5 colonnes, 47 lignes, format Excel](img/fil-3-7-export.png)

→ Pour tout savoir : [§ 11.2 ▤ Tableau](11-fonctions.md#112--tableau) et [Annexe B — Formats d'export](annexe-b-exports.md)

### 3.8 Ce que l'équipe a déjà noté

Avant de commenter, on regarde les statuts que l'équipe a posés dans Capella.

- Ouvrez **✅ Vérifier › 🔖 Statut de revue**.
- **10** éléments ont un statut, dont **7** « REWORK NECESSARY » ; le menu **Tous les statuts** (1) filtre la liste.
- Cliquez sur la fonction LA **Store Digital Media** (2) : sa fiche montre l'attribut *review* (3), « Supprimer les sous fonctions? ».
- **💬** en bout de ligne crée un commentaire de revue Arcalyse sur l'élément : c'est l'objet de l'acte 4.

![🔖 Statut de revue et fiche de Store Digital Media](img/fil-3-8-statut.png)

→ Pour tout savoir : [§ 12.15 🔖 Statut de revue](12-analyses.md#1215--statut-de-revue)

---

## Acte 4 — Commenter et partager

Les problèmes sont repérés : il faut maintenant les dire à l'équipe, préparer la revue de jalon et envoyer un dossier aux experts, sans quitter Arcalyse.

### 4.1 Commenter un élément

On reprend PF8, la fonction physique non allouée trouvée à l'acte 3.

- Dans **ƒ Fonctions › 🩺 Contrôles** (couche PA), section « Fonctions feuilles non allouées », faites un **clic droit** sur **PF8** › **💬 Commenter l'élément**.
- Écrivez : « Fonction non allouée, nom à revoir ».
- Choisissez la **Criticité** (**Majeure**) et un **Responsable** (saisi puis Entrée : « Équipe PA »).
- **✔ Enregistrer** : une bulle 💬 apparaît à côté de PF8.

Seul le texte est obligatoire ; les autres champs aident à trier les commentaires plus tard.

![Clic droit sur PF8, puis 💬 Commenter l'élément](img/fil-4-1-commenter.gif)

*À regarder : le clic droit sur PF8, l'éditeur qui se remplit, puis la bulle 💬 qui marque PF8 dans la liste.*

→ Pour tout savoir : [§ 15.1 Commenter un élément](15-revue.md#151-commenter-un-élément)

### 4.2 Une note sur un diagramme

Une remarque se pose aussi directement sur le dessin, là où le relecteur la verra.

- Rouvrez le diagramme de l'étape 2.2, « [LAB] IFE System - All Components, CEs ».
- **Glissez 📝 Note de revue** (au-dessus du dessin) et déposez-la **sur Media Server** : la note est liée au composant.
- Écrivez : « Préciser son rôle face au Streaming Server. », puis **✔ Enregistrer**.

La note s'affiche sur le diagramme, et **💬 Calque** compte une note.

![Note de revue glissée sur Media Server](img/fil-4-2-note.gif)

*À regarder : la note glissée sur Media Server, qui s'entoure en pointillé, puis la note jaune posée à côté.*

<img src="img/fil-4-2-panneau.png" alt="Panneau 💬 Revue : les deux commentaires" width="330" align="right">

**💬 Revue & documents › 💬 Commentaires** liste les deux commentaires :

- la note, avec son diagramme et Media Server ;
- le commentaire sur PF8, avec sa criticité **Majeure** et son responsable.

Les filtres du haut trient par statut, criticité ou personne.

<br clear="right">

→ Pour tout savoir : [§ 15.3 Notes de revue sur les diagrammes](15-revue.md#153-notes-de-revue-sur-les-diagrammes) · [§ 15.4 Le panneau 💬 Revue](15-revue.md#154-le-panneau--revue)

### 4.3 Tableau de bord de jalon

Pour la revue, il faut quelques chiffres clairs, limités à l'architecture physique.

- **💬 Revue & documents › 📐 Tableau de bord**, puis **✏ Modifier**.
- **✨ Modèle de page… › 🏁 Revue de jalon — complétude** : une page prête à l'emploi, avec ses objectifs.
- Dans la liste 🎯 (1), choisissez **Physical Architecture**, puis **✔ Terminer**.

![Page « Revue de jalon » limitée à la PA](img/fil-4-3-jalon.png)

Ce qu'on lit :

- seuls **24 %** des éléments de la PA sont décrits, 91 sur 383 (2) ;
- le score de santé reste à **95**, avec **3** points bloquants : ces indicateurs portent **⊘ tout le modèle** (3), car ils ne connaissent pas leurs éléments.

→ Pour tout savoir : [§ ✨ Modèle de page…](13-tableau-de-bord.md#-modèle-de-page) · [§ 🎯 Portée d'une page](13-tableau-de-bord.md#-portée-dune-page)

### 4.4 Les éléments derrière un chiffre

24 %, c'est bien ; la liste des éléments à décrire, c'est mieux.

- **Cliquez sur la jauge** « 24 % » : la fenêtre montre les **✖ Hors critère (292)** puis les **✔ Comptés (91)**. Les fonctions PF1 à PF9 figurent en tête de liste.
- **▤ Ouvrir dans ▤ Tableau** : les 292 éléments arrivent dans un nouvel onglet de ▤ Tableau, avec colonnes, filtres et ⬇ CSV.

![Clic sur la jauge, puis ▤ Ouvrir dans ▤ Tableau](img/fil-4-4-derriere.gif)

*À regarder : la liste des éléments hors critère, puis l'onglet « Modèle — éléments décrits — Hors critère » de ▤ Tableau (292 éléments).*

→ Pour tout savoir : [§ 🔎 Voir les éléments derrière une valeur](13-tableau-de-bord.md#-voir-les-éléments-derrière-une-valeur) · [§ 6.3 Onglets de vues](06-tableau.md#63-onglets-de-vues)

### 4.5 Check-list de revue

Une check-list garde la trace de ce qui a été vérifié.

- **💬 Revue & documents › ☑ Check-lists & plans de revue**, liste **☑ Nouvelle check-list › Revue PA (architecture physique)** : 6 points de contrôle.
- Cochez les points vérifiés (1) : la jauge passe à « 2/6 ».
- Dans la palette **📎 Glisser-déposer**, cherchez « PF8 » (3) et **glissez-la sur le premier point** : une pastille cliquable la lie au point (2).
- Indiquez **Qui** (« Équipe PA ») et un constat avec **💬** (au survol du point).

![Check-list Revue PA : points cochés, PF8 liée au premier point](img/fil-4-5-checklist.png)

→ Pour tout savoir : [§ 4.2 ☑ Check-lists & plans de revue](04-accueil.md#42--check-lists--plans-de-revue)

### 4.6 Dossier à faire relire

Les experts doivent relire Media Server et son diagramme, dans un document qu'ils peuvent annoter.

- **💬 Revue & documents › 📑 Faire relire › 📑 Nouveau dossier**.
- Dans la palette 📎, cherchez « Media Server » et **glissez le composant LA** sur la zone du bas : un **chapitre** est créé à son nom.
- Cherchez « All Components, CEs » et **glissez le diagramme** dans le chapitre : il devient un bloc, avec le tableau de ses éléments représentés.

![Media Server puis son diagramme glissés dans le dossier](img/fil-4-6-dossier.gif)

*À regarder : le chapitre « 1 Media Server » créé par le dépôt, puis le bloc du diagramme ajouté dessous.*

Le chapitre affiche « (pas de description) » : Media Server n'en a pas, ce que les relecteurs verront aussi.

![Exports du dossier](img/fil-4-6-exports.png)

- **👁 Aperçu** (1) montre le rendu ;
- **📤 Page HTML à commenter** (2) produit une page que les relecteurs annotent dans leur navigateur ;
- **📝 Word (.docx)** (3) produit le document Word, commenté dans Word.

Les retours se réimportent par **📥 Réimporter…** et arrivent dans 💬 Revue.

![Aperçu du dossier : chapitre Media Server et son diagramme](img/fil-4-6-apercu.png)

→ Pour tout savoir : [§ 4.4 📑 Dossiers de relecture et 📘 Rapports](04-accueil.md#44--dossiers-de-relecture-et--rapports)

### 4.7 Rapport automatique

Pour la spécification du système, inutile de partir d'une page blanche.

- **💬 Revue & documents › 📘 Rapports automatiques**.
- Cliquez sur le plan type **Spécification technique du système (boîte noire)** (1) : le rapport est produit aussitôt.
- Sur IFE : **82 chapitres** et **19 diagrammes** (2) ; les exigences fonctionnelles reprennent chaque fonction (6.1.1 Store Digital Media…) avec ses entrées et sorties externes.
- Le **🧭 Plan** (3) permet d'aller d'un chapitre à l'autre.

Les parties « [À rédiger — …] » restent à compléter ; le rapport s'exporte ensuite comme un dossier (HTML, Word).

![Rapport « Spécification technique du système (boîte noire) »](img/fil-4-7-rapport.png)

→ Pour tout savoir : [§ 📘 Rapports automatiques : plans types et modèles](04-accueil.md#-rapports-automatiques--plans-types-et-modèles)

### 4.8 Tout garder

<img src="img/fil-4-8-enregistrer.png" alt="💾 et 📁 Fichier › Enregistrer, Télécharger la page HTML" width="300" align="right">

Commentaires, tableau de bord, check-list, dossier et rapport : tout tient dans **un seul fichier**.

- **💾** (1) ou **📁 Fichier › 💾 Enregistrer** (2), **Ctrl+S** : la page HTML est enregistrée **avec le modèle embarqué** et ses diagrammes.
- **🌐 Télécharger la page HTML** (3) en fait une copie à envoyer.

Rouverte plus tard, même hors ligne, la page recharge le modèle toute seule et retrouve tout le travail. Avec une nouvelle version d'Arcalyse : **📁 Fichier › 📄 Ouvrir un projet de travail (page HTML)…**.

<br clear="right">

→ Pour tout savoir : [§ 17 Enregistrer, partager, réutiliser](17-enregistrer.md)

---

## Acte 5 — Une semaine plus tard

L'équipe de modélisation a tenu compte de vos commentaires et enregistré une nouvelle version d'IFE dans Capella : il s'agit maintenant de voir ce qui a changé, sans tout relire.

### 5.1 Nouvelle version détectée

On veut savoir que le modèle a changé sur le disque, et le mettre à jour sans perdre sa place.

- Restez sur la vue en cours, ici **💚 Santé & contrôles**, filtrée sur le contrôle « Fonctions feuilles non allouées » (PA : **2**).
- Une notification **🔄 Nouvelle version du modèle** apparaît en bas à droite : **➕ 1 ✎ 1** par rapport au modèle affiché.
- Cliquez sur **✔ Mettre à jour**. La vue reste en place, avec son filtre, et se recalcule : le contrôle passe à **1** (PF8 est maintenant allouée), et les points à vérifier de 91 à **90**.
- Deux messages suivent : 💬 un commentaire porte sur un élément modifié (étape 5.4) ; 🔲 le `.aird`, lui aussi enregistré, a été relu.

La détection est automatique si vous l'avez activée (**📁 Fichier › 🔄 Suivi du fichier**) ; sinon, **🔍 Vérifier maintenant**. Elle suppose un accès direct au fichier (ouverture sous Edge / Chrome).

![Notification de nouvelle version, puis mise à jour dans 💚 Santé & contrôles](img/fil-5-1-nouvelle-version.gif)

*À regarder : la notification qui arrive, le clic sur ✔ Mettre à jour, puis le chiffre de la colonne PA qui passe de 2 à 1 sans que la vue change.*

→ Pour tout savoir : [§ 16 Quand une nouvelle version est détectée](16-suivi-fichier.md#quand-une-nouvelle-version-est-détectée)

### 5.2 Les notes de version

On veut la liste des changements, prête à envoyer par courriel.

- Ouvrez **✅ Vérifier › ⚖ Comparaison de versions** : la version d'avant la mise à jour y est déjà chargée comme référence.
- Cliquez sur le préréglage **📰 Notes de version**, puis sur **📋 Copier** (format « mis en forme ») : la liste se colle telle quelle dans Outlook ou Word.

![⚖ Comparaison de versions après la mise à jour](img/fil-5-2-notes-version.png)

1. Les deux versions : celle d'avant la mise à jour (5 474 éléments) et la nouvelle (5 475).
2. Le préréglage **📰 Notes de version** : niveau Simple, regroupé par catégorie.
3. **📋 Copier** : le bouton affiche « ✔ Copié ».

Trois changements, rangés par catégorie :

- ✏ **Renommages** : Physical Function « PF8 » → « Distribute Audio Stream » ;
- 📝 **Descriptions** : sa description, ajoutée ;
- 🔗 **Liens** : Streaming Server reçoit l'allocation de Distribute Audio Stream.

→ Pour tout savoir : [§ 12.4 ⚖ Comparaison de versions](12-analyses.md#124--comparaison-de-versions)

### 5.3 Ce qui a bougé sur le dessin

L'équipe a aussi retouché le diagramme « [LAB] IFE System - All Components, CEs » ouvert à l'acte 2. On veut voir quoi, d'un coup d'œil.

- Ouvrez le diagramme dans **🔲 Diagrammes**, puis cliquez sur **⇄ Avant / après**. La version d'avant a été gardée d'elle-même à la mise à jour.
- En mode **◐ Fondu**, faites glisser le curseur **Avant ⟷ Après** : seuls les écarts bougent.
- La liste à droite les nomme : **Retirés 1** : Cabin Screen ; **Déplacés 1** : Seat TV, remonté de 48 px à sa place (avec les 19 éléments qu'il contient).
- Surbrillance : rouge pour la forme retirée, orange pour la forme déplacée (ancienne place en pointillé).

![⇄ Avant / après en ◐ Fondu sur le diagramme LAB](img/fil-5-3-avant-apres.gif)

*À regarder : en allant vers « Avant », Cabin Screen réapparaît en haut et Seat TV redescend ; en revenant vers « Après », Cabin Screen s'efface et Seat TV remonte.*

**🔎 Diagrammes modifiés**, dans la même barre, liste les autres diagrammes touchés par la nouvelle version.

→ Pour tout savoir : [§ 10.6 ⇄ Avant / après](10-diagrammes.md#106--avant--après)

### 5.4 Les commentaires à revoir

Vos commentaires de l'acte 4 portent sur une version qui n'existe plus : lesquels sont à revoir ?

- Ouvrez **💬 Revue › 🔁 Vérifier** : il liste les commentaires non clos dont la valeur commentée a changé ou dont l'élément a disparu.
- Le commentaire sur PF8 y figure : l'élément a changé, avec les attributs modifiés (**name**, **description**).
- La fonction est désormais allouée et renommée : cliquez sur **✔ Valider** pour clore le commentaire (date et vérificateur notés). **↻ Garder ouvert** l'aurait laissé ouvert, avec la nouvelle version comme référence.

![💬 Revue › 🔁 Vérifier : le commentaire sur PF8 à revoir](img/fil-5-4-verifier.png)

1. Le commentaire « Fonction non allouée, nom à revoir », criticité Majeure, sur PF8.
2. **✔ Valider** : le commentaire est clos.

→ Pour tout savoir : [§ 15.4 Le panneau 💬 Revue](15-revue.md#154-le-panneau--revue)

### 5.5 Les indicateurs ont progressé

On veut montrer, en revue de jalon, que le modèle s'est amélioré depuis la version précédente.

- Ouvrez **📐 Tableau de bord**, page « Revue de jalon ».
- Choisissez la portée **🎯 Tout le modèle** : l'écart avec la version précédente n'est pas montré sous une portée (l'historique porte sur tout le modèle).
- L'écart s'affiche sous les **indicateurs chiffrés**, pas sous les jauges. Ici, deux taux ont été ajoutés à la page en chiffres (**✏ Modifier › ＋ Ajouter un élément**, représentation « Indicateur chiffré »), et une courbe **📈 Évolution (versions)**.

![📐 Tableau de bord : écarts depuis la version précédente](img/fil-5-5-ecarts.png)

1. Santé du modèle — points à vérifier : 90, **▼ -1** depuis la version précédente.
2. Fonctions PA — feuilles allouées : 99 % (78 / 79), **▲ +2 pts**, en vert (objectif « plus haut = mieux »).
3. Modèle — éléments décrits : 23 %, **▲ +1 pt**.

Les 3 points bloquants, eux, sont inchangés (« = depuis la version précédente ») : il reste du travail pour la prochaine version.

→ Pour tout savoir : [§ 13.2 En haut : les réglages de l'élément](13-tableau-de-bord.md#en-haut--les-réglages-de-lélément)

---

## Épilogue — Aller plus loin

La revue d'IFE est bouclée. Trois pistes pour aller plus vite la prochaine fois, ou sur un autre modèle.

### Un script de quelques lignes

Une question revient à chaque revue ? Écrivez-la une fois en script.

- Ouvrez la console : **💬 Revue & documents › 📜 Scripts** (mode Complet) ou **Alt+4**.
- Le script ci-dessous liste les fonctions sans description, propose le fichier CSV, puis les affiche en tableau.
- **▶ Exécuter** (ou **Ctrl+Entrée**) : IFE en compte **39**, activités opérationnelles comprises.
- Dans la sortie, chaque nom est un lien vers la fiche de l'élément ; le tableau a son bouton **⬇ CSV**.

```js
// Fonctions sans description : fichier CSV, puis tableau
const sans = model.elements({ type: 'AbstractFunction',
  where: f => !f.isSkeleton && !f.description.trim() });
const lignes = sans.map(f => ({ couche: f.layer, fonction: f, parent: f.owner }));
out.file('fonctions-sans-description.csv', out.csv(lignes));
out.table(lignes, null, { title: `${lignes.length} fonctions sans description` });
```

![Console de scripts : 39 fonctions sans description](img/fil-6-1-script.png)

Une variante de ce script est fournie dans la liste des exemples (« Fonctions sans description »), parmi douze exemples prêts à lancer.

→ Pour tout savoir : [§ 23.1 Lancer un script](23-scripts.md#231-lancer-un-script) et [§ 23.2 L'API en bref](23-scripts.md#232-lapi-en-bref)

### Les autres formats

La même démarche vaut pour un modèle SysML v2, UML / SysML v1 ou ReqIF : accueil, Ctrl+K, contrôles, revue, tableau de bord, dossiers.

Exemple avec `VehiculeDemo.sysml`, glissé sur la page comme IFE :

1. 🔲 Diagrammes liste les **5 vues calculées** depuis le texte, rangées par genre (vue générale, interconnexion, états, flux d'actions) ;
2. la **vue générale** s'ouvre au centre ; un clic sur la partie « vehicule : Vehicule » la sélectionne ;
3. sa fiche s'ouvre dans le panneau de détail, comme pour un élément Capella.

![VehiculeDemo.sysml : vue générale et fiche de la partie vehicule](img/fil-6-2-sysml.png)

→ Pour tout savoir : [§ 24.2 Ce qui fonctionne comme pour Capella](24-sysml-uml.md#242-ce-qui-fonctionne-comme-pour-capella) et [§ 24.3 Vues calculées](24-sysml-uml.md#-vues-calculées)

### Pour finir

- **Gagner du temps** : tous les raccourcis clavier et gestes de souris sont réunis dans [§ 20 Raccourcis clavier et gestes de souris](20-raccourcis.md).
- **Travailler à votre goût** : thème Sombre, Clair, Office 2007, Contraste ou personnalisé, dans [§ 18 Thèmes et personnalisation](18-themes.md).
- **Un blocage** (`.aird` refusé, images absentes, fichier non suivi…) : la réponse est sans doute dans [§ 22 Questions fréquentes et dépannage](22-faq.md).

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · [1. Présentation et prérequis](01-presentation.md) ▶</sub>
