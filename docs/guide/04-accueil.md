<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [3. L'interface : barre principale et menus](03-interface.md) · [5. 🗺 Relation Map](05-relation-map.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [1.2 Lire l'accueil](fil-rouge-ife.md#12-lire-laccueil) · [1.3 « Que voulez-vous faire ? »](fil-rouge-ife.md#13--que-voulez-vous-faire--) · [4.5 Check-list de revue](fil-rouge-ife.md#45-check-list-de-revue) · [4.6 Dossier à faire relire](fil-rouge-ife.md#46-dossier-à-faire-relire) · [4.7 Rapport automatique](fil-rouge-ife.md#47-rapport-automatique)

# 4. 🏠 Accueil du projet

Vue affichée à l'ouverture d'un modèle (bouton **🏠 Accueil**, tout à gauche).

Elle comprend deux espaces :

- **🏠 Accueil** : onglet **🏠 Projet** (bouton 🏠 de la barre) ;
- **💬 Revue & documents**, ouvert par le menu 💬 Revue & documents. Onglets :
  - **☑ Check-lists & plans de revue** ;
  - **📑 Faire relire** (dossiers de relecture) ;
  - **📘 Rapports automatiques** ([§ 4.4](#44--dossiers-de-relecture-et--rapports)).

Dans l'espace 💬 Revue & documents :

- un bouton **💬 Commentaires** ouvre le panneau de revue ;
- **🎓** lance la visite guidée (onglets, check-lists, dossiers, rapports, 🧩 modèles).

Tout ce qui y est saisi est enregistré dans la page (💾).

## 4.1 🏠 Projet

![Accueil — Projet](img/05-home-projet.png)

### En-tête du projet

L'en-tête est adapté au format du modèle. Il montre :

- une **pastille de format** (Capella, SysML v2, UML / SysML v1, ReqIF) ;
- le nom du projet ;
- la version de Capella ou l'outil d'origine, et le nombre d'éléments ;
- le bouton **🔄 Mettre à jour…** ([§ 16](16-suivi-fichier.md)) ;
- les **Fichiers du projet** (voir ci-dessous).

**Fichiers du projet** : une case par fichier attendu, avec son état et l'action qui manque. États :

- vert : présent ;
- pointillés : à compléter ;
- rouge : en erreur.

| Format | Cases |
|---|---|
| Capella | **Modèle** : fichier, version de Capella.<br>**Diagrammes** : le `.aird` chargé, son nombre de diagrammes par couche, **🔲 Ouvrir** ; ou « Pas de .aird » et **📂 Ajouter le .aird…**.<br>**Bibliothèques** : « n chargée(s) · m à traiter » — détail sous le tableau. |
| SysML v2 | **Modèle** (fichiers lus), **Vues calculées**, **Lecture** (diagnostics du lecteur). |
| UML / SysML v1 | **Modèle** : outil d'origine.<br>**Diagrammes** : de l'outil, tableaux et matrices de Cameo. La case dit pourquoi il n'y en a pas : export `.xmi` de Cameo, `.uml` sans son `.notation`.<br>**Validation** : erreurs et avertissements, **Voir** : 🩺 Diagnostics. |
| ReqIF | **Exigences** : fichiers, spécifications, nombre d'exigences, **📄 Document**.<br>**Pièces jointes** : images ; celles citées mais absentes.<br>**Lecture** : diagnostics du lecteur ReqIF. |

**Case Bibliothèques (Capella)** en détail :

- **Détail ▾** déplie le tableau des bibliothèques référencées, avec leur état :
  - *Chargée* ;
  - *Chargée, cibles absentes* : des éléments visés n'y sont pas ;
  - *Fichier absent* : bouton **Charger le fichier…** ;
  - *Jamais utilisée* : déclarée sans référence. La déclaration peut sans doute être retirée dans Capella ;
- **Voir les références** ouvre 📚 Bibliothèques.

### Contenu et vues sans données

En dessous de l'en-tête :

- le **contenu** : éléments par couche ARCADIA, ou par famille hors Capella ;
- les **vues sans données** dans ce modèle (pas de scénario, d'exigence, de bibliothèque…) :
  - en mode Essentiel, elles sont retirées des menus ;
  - en mode Complet, elles restent grisées ;
  - réglage : ⚙ Préférences › Affichage.

Pour un modèle SysML, UML ou ReqIF, les vues ARCADIA propres à Capella sont comptées à part (**Voir la liste ▾**).

### Que voulez-vous faire ?

Six tâches courantes, choisies selon le format et l'état du modèle. La plus utile vient en premier : ajouter le `.aird` manquant, regarder les incohérences d'un modèle UML… Chacune ouvre la bonne vue.

Exemples de tâches :

- pour Capella :
  - parcourir les diagrammes ;
  - vérifier la qualité du modèle (💚 Santé) ;
  - préparer une revue (💬 Commentaires) ;
  - comparer deux versions ;
  - sortir un tableau Excel (▤ Tableau) ;
  - produire un document (📘 Rapports automatiques) ;
- pour SysML ou UML : parcourir les diagrammes ou les vues calculées, explorer les éléments et liaisons, vérifier le modèle, revue, comparaison, tableau.

**✕** masque la section. **⚙ Disposer les cartes** › « ＋ Que voulez-vous faire ? » la réaffiche.

### Les six cartes

Puis **six cartes** :

| Carte | Contenu |
|---|---|
| **📋 Projet** | Nom du projet, **format**, fichier(s), diagrammes, nombre d'éléments, dernière mise à jour, page de projet, version d'Arcalyse — détail sous le tableau. |
| **📝 Fiche projet** | Champs libres : objet, phase / jalon, version du modèle, responsable, équipe, notes. |
| **☑ Check-lists & plans de revue** | Avancement de chaque document.<br>**✚ Check-list rapide** : liste vide, curseur sur le premier point.<br>**☑ Modèles et plans de revue** : ouvre l'onglet.<br>**⧉** ouvre un document dans une fenêtre séparée. |
| **🧩 Contenu du modèle** | Une carte par couche (OA, SA, LA, PA, EPBS, Transverse), ou par famille hors Capella.<br>Principaux types et leur nombre (infobulle : description du type). |
| **💚 Santé du modèle** | **💚 Calculer la santé du modèle**, puis score, points à vérifier, bloquants, évolution depuis la version précédente et score par couche.<br>**📊 Détail** (💚 Santé & contrôles), **🩺 Profil** ([§ 12.10](12-analyses.md#1210--santé--contrôles)). |
| **💬 Revue** | État de la revue : commentaires non clos, par criticité, à vérifier, en retard.<br>**💬 Ouvrir la revue** ; **📤 Faire relire des commentaires…** ([§ 15.6](15-revue.md#156--faire-relire-des-commentaires-relecture-par-dautres-personnes)). |

**Carte 📋 Projet** en détail :

- nom du projet ;
- **format** : pastille et version de Capella lue dans le fichier, ou outil d'origine ;
- fichier(s) ;
- diagrammes chargés et leur nombre par couche :
  - un clic sur le nom du `.aird` ouvre 🔲 Diagrammes ;
  - **📂 Ouvrir le .aird…** s'il n'y en a pas ;
  - hors Capella : vues calculées, diagrammes et tableaux du fichier, spécifications ReqIF ;
- nombre d'éléments ;
- **dernière mise à jour** du modèle, et **🔄** pour en charger une ;
- page de projet reprise ;
- version d'Arcalyse.

### ⚙ Disposer les cartes

**⚙ Disposer les cartes** (en haut à droite) réorganise la page, comme un tableau de bord :

![Accueil — disposer les cartes](img/05-home-disposer.png)

- **glissez une carte par ⠿** sur une autre pour la placer avant elle ;
- **⇔** passe sa largeur de 1 à 2 colonnes ;
- **✕** la masque (**＋ nom** pour la réafficher) ;
- **↺ Disposition par défaut** ;
- **✔ Terminer la disposition** pour revenir à l'affichage normal.

La disposition est enregistrée dans la page.

## 4.2 ☑ Check-lists & plans de revue

![Accueil — check-list](img/05-home-checklist.png)

<img src="img/05-home-nouveau.png" alt="Nouvelle check-list / plan" width="250" align="right">

**Créer une check-list** : liste **☑ Nouvelle check-list** (colonne de gauche), puis au choix :

- **Vide (à remplir)** : le curseur est placé sur le premier point ; Entrée ajoute le suivant ;
- un modèle : **Qualité du modèle**, **revue OA / SA / LA / PA**.

Autres façons :

- depuis 🏠 Projet, **✚ Check-list rapide** crée aussi une liste vide ;
- **📂 Importer…** reprend une check-list enregistrée en `.json`.

La check-list s'ouvre au centre :

<br clear="right">


- cocher un point le barre et fait avancer la jauge (« 2/12 ») ;
- au niveau d'un point :
  - **Qui** : responsable du point ;
  - **💬** (au survol) : ajouter un constat ;
  - **↑ ↓ 🗑** (au survol) : déplacer, supprimer ;
- ajouter :
  - **✚ Point** ajoute un point ;
  - **Entrée** dans un point en crée un nouveau dessous ;
  - **✚ Section** ajoute une section ;
- en-tête :
  - **⬇ HTML** : document imprimable ; pour un plan, avec les commentaires de revue du périmètre ;
  - **💾 .json** : pour réutiliser dans un autre projet via **📂 Importer…** ;
  - **⧉** : dupliquer (cases décochées) ;
  - **🗑** : supprimer ;
- **⧉** à droite d'un document dans la liste de gauche : l'ouvre dans une **fenêtre séparée** ([§ 4.3](#43--fenêtres-séparées-et-glisser-déposer-depuis-les-vues)).

**Glisser-déposer depuis la palette 📎** (colonne de droite « Glisser-déposer ») : cherchez un **diagramme ou un élément**, puis faites-le glisser :

- **sur un point** : il y est **lié**. Une pastille cliquable ouvre le diagramme ou le panneau de détail ;
- **sur « ✚ Point »** (ou la zone « ou glissez ici… ») : un **nouveau point** lié est créé.

Un **clic** sur un diagramme (dans la palette, sur la pastille d'un point ou dans un dossier) montre son **aperçu en bas de la palette** au lieu d'ouvrir 🔲 Diagrammes (⧉ fenêtre de comparaison, 🔲 ouvrir, ✕ fermer) ; un **double-clic** l'affiche dans la fenêtre de comparaison.

**Créer un plan de revue** : liste **📋 Nouveau plan de revue**, puis au choix :

- **Plan vide (points à écrire)** ;
- les points de contrôle d'un modèle.

![Accueil — plan de revue](img/05-home-plan.png)

| Zone du plan | Contenu |
|---|---|
| En-tête | Objet de la revue, jalon / type (SRR, PDR, CDR, revue interne…), date, lieu / visio, animateur.<br>Statut : en préparation, en cours, terminée.<br>Décision : acceptée, avec réserves, refusée, reportée.<br>Participants et rôles, documents de référence. |
| Périmètre | Diagrammes et éléments revus, **glissés depuis la palette 📎**.<br>Nombre de commentaires de revue non clos sur ce périmètre.<br>**📤 Faire relire les commentaires du périmètre…** : page à envoyer aux relecteurs ([§ 15.6](15-revue.md#156--faire-relire-des-commentaires-relecture-par-dautres-personnes)).<br>**📑 Dossier de relecture du périmètre** : un chapitre par élément ou diagramme du périmètre ([§ 4.4](#44--dossiers-de-relecture-et--rapports)). |
| Sections | 1. Critères d'entrée · 2. Points de contrôle (repris du modèle choisi) · 3. Critères de sortie · 4. Actions et décisions (responsable, **échéance**). |

## 4.3 ⧉ Fenêtres séparées et glisser-déposer depuis les vues

Le **⧉** d'une check-list, d'un plan ou d'un 📑 dossier l'ouvre dans **sa propre fenêtre**. Ce bouton se trouve dans la liste de gauche ou sur la carte de 🏠 Projet.

- La fenêtre peut aller, par exemple, sur un autre écran. Autoriser les fenêtres surgissantes.
- Elle est liée à la page : les modifications se voient des deux côtés.
- La vue montre un rappel : **⧉ Afficher la fenêtre**, **⧈ Ramener ici**.

Pendant ce temps, vous pouvez **glisser dans cette fenêtre** directement depuis les vues :

- un diagramme de l'explorateur de **🔲 Diagrammes** (tous formats) ;
- une carte de **🃏 Cartes** ou une ligne de **🌳 Arborescence** (🏗 Architecture › Explorer) ;
- une chaîne de **⚡ Chaînes** (liste de la vue Relation Map ou en-tête d'une carte).

Sur une check-list : déposez sur un point, sur « ✚ Point » ou sur le périmètre d'un plan.

Dans la vue 🏠 Accueil elle-même, la palette 📎 sert de source.

## 4.4 📑 Dossiers de relecture et 📘 Rapports

Deux onglets de l'espace 💬 Revue & documents :

- **💬 Revue & documents › 📑 Faire relire** liste les dossiers de relecture (📑 Nouveau dossier, 📥 Réimporter des retours…) ;
- **💬 Revue & documents › 📘 Rapports automatiques** présente les plans types, vos modèles (🧩) et les rapports produits.

Les deux partagent le même éditeur et les mêmes exports (HTML à commenter, Word). Un rapport produit reste dans 📘.

Pour faire relire des **commentaires** plutôt qu'un document : panneau 💬 Revue › **📤 Faire relire** ([§ 15.6](15-revue.md#156--faire-relire-des-commentaires-relecture-par-dautres-personnes)).

Un **dossier de relecture** rassemble, chapitre par chapitre, ce que d'autres personnes doivent relire et commenter. **📑 Nouveau dossier**, puis :

![Onglet 📑 Dossiers : rapport SSS généré](img/05-dossier-sss.png)

| Commande | Effet |
|---|---|
| **✚ Chapitre** / glisser un élément | Chapitre à titre libre.<br>Un élément glissé (capacité, chaîne, fonction…) donne un chapitre avec son nom, sa description et les diagrammes dont il est l'élément représenté. |
| **✚ Texte** · glisser un diagramme ou un élément | Blocs du chapitre : texte libre, diagramme (description, éléments représentés), élément (avec sa description), ▤ tableau d'éléments. |
| **✚ 🔲 Diagramme / élément…** | Même résultat qu'un glisser-déposer, sans quitter le dossier : une recherche par nom (diagrammes et éléments ; ↑ ↓ puis Entrée) ajoute le choix au chapitre. En bas du dossier, le même bouton crée un chapitre à partir de l'élément ou du diagramme choisi. |
| **✚ 📊 Indicateurs** | Tableau des indicateurs d'une page du 📐 tableau de bord (indicateur, catégorie, valeur, détail, objectif), relu sur le modèle à chaque export.<br>La page se choisit dans le bloc.<br>Dans un 🧩 modèle de rapport : contenu automatique **📊 Indicateurs du tableau de bord (une page)**. |
| **🔗 Texte du modèle** | Un **texte libre** devient le **nom**, la **description** ou le **nom et la description** d'un élément ou d'un diagramme, relus sur le modèle à chaque export — détail sous le tableau. |
| **🔗** (titre de chapitre) | Chapitre associé à un élément : titre **suivi** = nom de l'élément, mis à jour quand il change dans le modèle. |
| **Clic droit** | Menus selon l'endroit — détail sous le tableau. |
| **§ En chapitre · ¶ En bloc · ↑ ↓ ⇤ ⇥ 🗑** | Convertir, déplacer, changer de niveau, retirer. |
| **👁 Aperçu** | Rendu du rapport tel que l'exporte la page HTML (⧉ : fenêtre séparée). |
| **📤 Page HTML à commenter · 📝 Word (.docx)** | Exports à faire relire.<br>**📥 Réimporter…** rattache chaque retour à son bloc et le verse dans 💬 Revue — détail sous le tableau. |

**🔗 Texte du modèle** en détail :

- pour lier le texte :
  - glisser l'élément sur l'en-tête du bloc ;
  - ou **🔗 Lier…** (recherche par nom) ;
  - ou clic droit ;
- si le texte est déjà le nom ou la description d'un élément, la pastille **🔗 lier à … ?** le propose ;
- le texte d'origine est gardé (**↺ Texte d'origine**) ;
- **¶ Figer** le remplace par le texte actuel du modèle, modifiable.

**Clic droit** en détail :

- sur un bloc ou un chapitre : transformer en texte du modèle, figer, nom / description, associer un élément, titre suivi, ouvrir l'élément ou le diagramme, insérer un texte ou un chapitre après, convertir § / ¶, dupliquer, copier le texte, monter / descendre, sortir / entrer, retirer ;
- sur le 🧭 Plan : aller au chapitre, tout replier / déplier ;
- dans une zone de saisie : menu du navigateur (**Ctrl+clic droit** : celui d'Arcalyse).

**📤 Page HTML à commenter · 📝 Word (.docx)** en détail :

- les descriptions gardent leur mise en forme d'origine, y compris dans les tableaux ;
- **📥 Réimporter…** : un retour sur un texte du modèle vise le nom ou la description de l'élément ;
- case **💬 Commentaires dans la page HTML** (en-tête) :
  - décochée, la page est un simple rapport à lire et imprimer ;
  - elle est décochée par défaut pour les rapports automatiques ;
- la page HTML intègre les diagrammes **en SVG** : nets à tout zoom, et leur texte se cherche par Ctrl+F (le libellé trouvé reste lisible) ;
- **📄 PDF** : le rapport à lire (sans 💬) s'ouvre dans une fenêtre d'impression ; « Enregistrer au format PDF » donne un PDF dont le texte, celui des diagrammes compris, reste cherchable (les diagrammes sont préparés sans changer de vue : la fenêtre se remplit même si l'onglet d'Arcalyse passe en arrière-plan ; les tableaux repliés — éléments représentés — sont dépliés pour l'impression, comme avec 🖨 Imprimer de la page) ;
- dans le document Word, la ligne d'en-tête des tableaux est **répétée en haut de chaque page** ;
- options Word de l'en-tête :
  - **📝 Images Word** : PNG (tous les lecteurs) ou **SVG vectoriel** (net à tout zoom et à l'impression ; Word 2016 / Microsoft 365, l'image PNG reste en secours pour les autres lecteurs) ;
  - **🔍 Texte des diagrammes cherchable dans Word** : une image ne contient pas de texte cherchable, même en SVG ; un calque de texte transparent est donc posé sur chaque diagramme, chaque libellé à sa place. La recherche de Word (Ctrl+F) le trouve et le surligne sur le diagramme (Word 2010 ou plus récent ; LibreOffice affiche ce texte par-dessus l'image : option à réserver à Word).

**Aperçu d'un diagramme dans l'éditeur** : un clic sur le nom d'un diagramme (ou sur **▣**) montre son aperçu **en bas de la palette 📎**, à la place de l'astuce, sans quitter le dossier ; un clic sur l'aperçu, un **double-clic** sur le nom ou **⧉** l'affiche dans la fenêtre de comparaison (zoom, déplacement) ; **🔲** l'ouvre dans 🔲 Diagrammes ; **✕** ferme l'aperçu.

### Éléments représentés d'un diagramme

Un bloc diagramme joint par défaut le tableau des éléments qu'il montre (case **Éléments représentés**).

Le bouton **⚙** à côté résume les réglages. Il permet de les régler d'après ce qui est **présent sur ce diagramme** :

| Réglage | Choix |
|---|---|
| Types d'éléments | Catégories à garder ou écarter, avec leur nombre : ƒ Fonctions, 🧱 Composants, ⇆ Échanges fonctionnels, 🔀 Échanges entre composants, 🔌 Liens physiques, 🧩 Ports…<br>Types exacts à écarter. |
| Informations affichées | Description (par défaut), type, couche.<br>**Ports montrés** d'une fonction ou d'un composant (avec leur sens).<br>Source → cible d'un échange, éléments échangés, allocation, propriétaire, ID.<br>**Attributs du modèle** au choix.<br>Une information n'est montrée que pour les catégories où elle a un sens ; une colonne vide est retirée.<br>**Choisir catégorie par catégorie** : grille catégories × informations (ex. description et allocation pour les fonctions, source → cible et éléments échangés pour les échanges) ; regroupés, chaque catégorie a son tableau. |
| Présentation | Au choix :<br>• tableau sous la figure (un par catégorie si regroupés) ;<br>• **un sous-chapitre par catégorie** ;<br>• **un sous-chapitre par élément** : description et informations choisies. Option « élément déjà détaillé plus haut : simple renvoi *voir §* ».<br>Les sous-chapitres suivent le diagramme et se numérotent avec lui. |

**Appliquer aussi à d'autres diagrammes…** recopie ces réglages, sans risque de tout écraser par erreur :

1. la fenêtre passe à la liste des **autres diagrammes du dossier**, groupés par chapitre ; ceux du **même type** (même sigle) sont cochés d'abord ; ⚙ signale un diagramme qui a déjà ses propres réglages ;
2. boutons **Tous**, **Aucun**, **Même type**, **Sans réglages propres** (aucun réglage existant n'est remplacé) ;
3. **Réglages recopiés** : types d'éléments, informations et attributs, présentation — décochez ce qui doit rester propre à chaque diagramme (le centrage n'est jamais recopié) ;
4. **💾 Enregistrer et appliquer à n diagramme(s)** ; la notification qui suit propose **↶ Annuler**, qui rétablit les réglages d'avant.

Chaque ligne et chaque sous-chapitre se commente (💬 dans la page, commentaire Word). Le retour versé dans 💬 Revue vise l'élément :

- une implication sans nom est remplacée par l'élément impliqué ;
- une Part, par son composant.

<img src="img/05-dossier-clic-droit.png" alt="Clic droit sur un bloc" width="330" align="right">

<img src="img/05-rapports-plans.png" alt="Plans types" width="260" align="right">

### 📘 Rapports automatiques : plans types et modèles

**📘 Rapports automatiques** : dossier créé selon un plan type, rempli à partir du modèle, puis entièrement modifiable.

Pour y accéder :

- 💬 Revue & documents › 📘 Rapports automatiques ;
- ou le bouton **📘 Rapports**, si vous l'avez épinglé ;
- ou le cadre en haut de la liste.

Plans types :

- 📘 Spécification technique du système (boîte noire, deux plans) ;
- 📗 Dossier de conception du système (boîte blanche) ;
- **📘 SSS** et **📗 SSDD** (ci-dessous).

**🧩 Mes modèles** : modèles de rapport personnels.

- Ils contiennent des chapitres en boucle sur des éléments et des contenus automatiques.
- **▶ Générer** produit le rapport.
- **💾 .json** / **📂 Importer** permettent de les réutiliser.

Filtres d'une boucle. Elle peut ne garder que :

- les éléments **montrés sur le diagramme de la boucle englobante** ;
- les éléments montrés sur au moins un diagramme, ou sur aucun ;
- les mêmes en version **visibles** : un élément **masqué** ou **filtré** dans un diagramme Capella n'y compte pas (« visibles sur aucun diagramme » : absents ou masqués partout) ;
- les diagrammes qui montrent l'élément englobant.

Le contenu automatique **présence des éléments sur les diagrammes** donne un tableau croisé élément × diagramme.

### 📘 SSS et 📗 SSDD

**📘 SSS et 📗 SSDD (MIL-STD-498)** :

- *System/Subsystem Specification* (DID DI-IPSC-81431) ;
- *System/Subsystem Design Description* (DID DI-IPSC-81432).

Les deux suivent la numérotation du DID.

Une fenêtre demande le **périmètre** :

- **▶ Système** : le System de la SA ;
- ou un **sous-système** : composant SA, LA ou PA, cherché par son nom.

Arcalyse en déduit :

- l'intérieur (sous-composants, composants déployés) ;
- les fonctions allouées ;
- les échanges avec l'extérieur ;
- les partenaires.

<br clear="right">

![Choix du périmètre (système ou sous-système)](img/05-perimetre.png)

| SSS | Rempli à partir du modèle |
|---|---|
| 1 Domaine d'application · 2 Documents | description et diagrammes du sujet, missions et capacités (système) |
| 3.1 États et modes requis | machines à états du sujet et leurs diagrammes |
| 3.2 Exigences de capacité | une section par capacité (sinon par fonction) : fonctions, chaînes, diagrammes, exigences liées |
| 3.3 Interfaces externes | 3.3.1 diagrammes et partenaires, puis une interface par partenaire (échanges de composants et fonctionnels) |
| 3.4 · 3.5 | échanges internes ; éléments échangés avec l'extérieur |
| 3.6 à 3.17 | exigences repérées par mots-clés (sûreté, sécurité, environnement, qualité, personnel, formation, logistique, emballage…)<br>3.10 : nœuds, comportements et liens physiques (PA)<br>3.12 : 🔒 contraintes |
| 3.18 · 4 · 5 | tableaux d'exigences (priorité, vérification, éléments liés) ; ⇶ liens entre couches |

| SSDD | Rempli à partir du modèle |
|---|---|
| 3 Décisions de conception | description de l'architecture, entrées et sorties, exigences critiques |
| 4.1 Composants | un chapitre par composant : sous-composants, fonctions allouées, réalisations, déploiement, diagrammes |
| 4.2 Concept d'exécution | chaînes fonctionnelles, scénarios, flux de données, modes et états |
| 4.3 Conception des interfaces | 4.3.1 diagrammes et liste, puis une interface par échange : éléments échangés, échanges fonctionnels alloués, liens physiques porteurs |
| 5 Traçabilité | ⇶ liens entre couches, exigences |

**Modèles SysML ou UML** : le cadre propose **🧩 Plans SysML à adapter**.

- Ce sont le SSS et le SSDD livrés comme modèles réglables : type ou stéréotype, portée, relation, ✨ chemin, colonnes au choix, 🎯 sujet.
- Tutoriel pas à pas au [§ 21.8](21-pas-a-pas.md#218-tutoriel--un-ssdd-sur-mesure-pour-un-modèle-sysml).

**Priorité** et **vérification** d'une exigence :

- elles sont lues dans un attribut d'exigence ou une propriété PVMT dont le nom contient « priorit », « vérif », « qualif » ou « méthode » ;
- sinon, la colonne reste vide.

Ce que le modèle ne contient pas devient une invite **[À compléter — …]**, qui rappelle ce que le DID attend.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [3. L'interface : barre principale et menus](03-interface.md) · [5. 🗺 Relation Map](05-relation-map.md) ▶</sub>
