<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [1. Présentation et prérequis](01-presentation.md) · [3. L'interface : barre principale et menus](03-interface.md) ▶</sub>

> 🧵 **Dans le fil rouge** : [1.1 Ouvrir le projet](fil-rouge-ife.md#11-ouvrir-le-projet)

# 2. Démarrer : écran d'accueil et ouverture d'un modèle

![Écran d'accueil](img/00-ecran-accueil.png)

À l'ouverture du fichier HTML, l'écran d'accueil invite à charger un modèle.

Sans modèle, la barre du haut se réduit à 📁 Fichier, ❓ Aide et ⚙ (plus 🌐 et 🎨 ▾). Le bouton **❓ Aide** en haut à droite de l'écran ouvre l'aide complète.

![Écran d'accueil — repères](img/00-ecran-accueil-reperes.png)

| N° | Commande | Ce qu'elle fait |
|---|---|---|
| 1 | **🚀 Bien démarrer** | Courte visite : montre où ouvrir votre fichier.<br>Elle reprend automatiquement une fois le modèle chargé, pour montrer où trouver l'aide et les tutoriels. |
| 2 | **Cartes par format** | Une carte par format lu : **Capella**, **SysML v2**, **UML / SysML v1**, **ReqIF**.<br>Une seule carte dans une version réduite à un format.<br>Détail ci-dessous. |
| 3 | **💡 Bon à savoir** | Astuces qui défilent sur les pièges courants : export `.xmi` de Cameo sans diagrammes, `.notation` seul, anciens projets d'EA, `.reqif` sans ses images…<br>‹ ›, les points et ⏸ pour les parcourir.<br>Le défilement s'arrête au survol. |
| 4 | **📄 Ouvrir une page de projet…** | Reprend une page Arcalyse enregistrée avec une version précédente (à partir de la 2.1).<br>Au choix : modèle, diagrammes, revue, accueil, tableaux de bord, ▤ Tableau, vues, barre, thème, règles de nommage.<br>La page n'est pas exécutée : seules ses données sont lues. |
| 5 | **📖 Que peut-on analyser ?** | Ouvre l'aide complète (onglet Démarrage). |
| 6 | **🎓 Visite guidée de l'interface** | Présente chaque zone de l'interface pas à pas (plus complète avec un modèle chargé). |
| 7 | **ℹ À propos** | Version, auteur, licence, composants tiers, informations techniques. |
|  | **🌐 English version** | Versions bilingues (les cinq livrables) : passe l'interface en anglais.<br>🌐 Version française pour revenir.<br>Aussi par le bouton 🌐 de la barre. |

**Cartes par format** en détail. Chaque carte indique :

- quoi ouvrir :
  - pour UML / SysML v1, selon l'outil : `.mdzip` de Cameo, `.qea` d'Enterprise Architect, `.uml` + `.notation` de Papyrus, dossier d'un projet Rhapsody, `.xmi` ;
  - pour ReqIF : archive `.reqifz` de DOORS, Polarion, Jama, codeBeamer…, ou `.reqif` de Capella, Enterprise Architect, ReqIF Studio ;
- ce que vous obtiendrez ;
- ce qui est sans objet.

Ses boutons ouvrent :

- le **dossier du projet** (Edge / Chrome) :
  - le `.capella`, ses `.aird`, ses bibliothèques et les images du projet ensemble ;
  - s'il y a plusieurs modèles, une liste vous laisse choisir ;
- ou un sélecteur **filtré sur ce format**. Plusieurs fichiers sont possibles :
  - les `.sysml` d'un projet ;
  - un `.uml` et son `.notation` ;
  - ou un `.reqif` et ses images.

## Les quatre façons d'ouvrir un modèle

1. **Glisser-déposer** : faites glisser le fichier modèle depuis l'explorateur de fichiers **n'importe où dans la fenêtre**. Le format est reconnu.
   - Vous pouvez aussi déposer :
     - **le `.capella` et le `.aird` ensemble** (ou un `.uml` et son `.notation`, un `.reqif` et ses images) ;
     - **le dossier du projet** (Edge / Chrome) ;
     - ou une **page de projet de travail** `.html`.
   - Une fois un modèle Capella ouvert :
     - un `.aird` déposé ajoute ses diagrammes ;
     - un fichier pure::variants (`.xfm`, `.vdm`, `.ccfm`) ajoute ses variantes (🎚 Variantes).
2. **Bouton « Fichier… » de la carte du format** sur l'écran d'accueil (ex. **Fichier .capella…**).
3. **Menu 📁 Fichier › 📂 Ouvrir un modèle…** (voir [§ 3.3](03-interface.md#33--fichier)).
   - Si un modèle est déjà ouvert, un avertissement rappelle que le travail non enregistré sera perdu.
   - Il propose d'abord 💾 Enregistrer la page.
4. **📁 Dossier du projet…** (bouton d'accueil ou 📁 Fichier › 📁 Ouvrir le dossier du projet…) : la façon conseillée pour Capella. Il charge en une fois :
   - le modèle ;
   - les diagrammes ;
   - les bibliothèques ;
   - les **images du projet** (formes « image » des diagrammes, dossier `images/`).

L'écran d'accueil présente une carte par format, chacune expliquée. Pour Capella, deux boutons :

- **📁 Dossier du projet…**, conseillé : modèle, diagrammes et bibliothèques en une fois ;
- ou **Fichier .capella…** : le modèle seul.

Vient ensuite le bandeau **Projet de travail** : **📄 Ouvrir une page de projet…** reprend une page enregistrée.

Si le dossier contient **plusieurs modèles**, la liste « lequel ouvrir ? » les présente avec leur sous-dossier. Les autres `.capella` du dossier sont chargés comme bibliothèques si le modèle choisi y fait référence.

### Après l'ouverture

Le modèle est analysé (quelques secondes pour un gros modèle). Puis la vue **🏠 Accueil du projet** s'ouvre automatiquement.

Le fichier est ensuite **suivi** s'il a été ouvert par la carte du format, par 📂 Ouvrir un modèle… ou par le dossier du projet (Edge / Chrome) :

- une nouvelle version enregistrée par l'outil de modélisation est signalée par 🔄 ;
- ce signal apparaît au retour dans la fenêtre, ou à intervalle régulier (⚙ › 🔄 Suivi du fichier) ;
- le modèle n'est mis à jour qu'après validation ([§ 16](16-suivi-fichier.md)).

Une version réduite à un format (par exemple `arcalyse-capella.html`) refuse un fichier d'un autre format. Elle indique la version qui l'ouvre : celle du format, ou `arcalyse-complet.html`.

> ⚠ Quand un modèle est chargé, le navigateur demande une confirmation avant de quitter la page (← Précédent, fermeture de l'onglet). Pensez à **💾 Enregistrer** pour garder votre travail (commentaires, vues, tableaux de bord…).

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [1. Présentation et prérequis](01-presentation.md) · [3. L'interface : barre principale et menus](03-interface.md) ▶</sub>
