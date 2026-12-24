<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · [2. Démarrer : écran d'accueil et ouverture d'un modèle](02-demarrer.md) ▶</sub>

> 🧵 **Première fois ?** Suivez le [fil rouge : une revue d'IFE de A à Z](fil-rouge-ife.md) : il enchaîne les vues d'Arcalyse sur un vrai modèle, avec des images animées.

# 1. Présentation et prérequis

Arcalyse est une application **autonome** : un **seul fichier HTML** qui s'ouvre dans un navigateur et **fonctionne hors ligne**.

Il existe un fichier par format, chacun bilingue :

- `arcalyse-capella.html` ;
- `arcalyse-sysml2.html` ;
- `arcalyse-uml.html` ;
- `arcalyse-reqif.html` (exigences ReqIF) ;
- ou `arcalyse-complet.html` pour tous les formats.

Arcalyse lit un modèle Capella / ARCADIA (`.capella`) **localement** : rien n'est envoyé sur un réseau. Elle permet de l'explorer, l'analyser, le contrôler, le commenter et l'exporter, sans ouvrir Capella.

Elle lit aussi :

- les modèles **SysML v2** et **UML / SysML v1** ([§ 24](24-sysml-uml.md)) ;
- les exigences **ReqIF** (vue 🏗 Architecture › 📑 ReqIF).

Ce guide décrit Capella. La plupart des vues valent pour tous les formats.

| Point | Détail |
|---|---|
| Navigateur conseillé | **Microsoft Edge** ou **Google Chrome** récents (voir ci-dessous).<br>Les autres navigateurs fonctionnent, avec téléchargement à la place de l'enregistrement direct. |
| Fichiers lus | **Capella**, **SysML v2**, **UML / SysML v1**, **ReqIF**, et **pure::variants** en complément : voir ci-dessous. |
| Fichiers produits | Page HTML autonome (avec le modèle), CSV ou Excel (.xlsx), PDF, ZIP (PNG / SVG), HTML de rapports, JSON (vues, réglages, revue).<br>Tout est produit dans le navigateur. |
| Lecture seule | Arcalyse **ne modifie jamais** le modèle (Capella, SysML, UML, ReqIF).<br>C'est un outil de lecture, d'analyse et de revue. |
| Langues | Chaque livrable est bilingue : bouton 🌐 EN / FR, ou adresse `?lang=fr` / `?lang=en`.<br>Par défaut : la langue du navigateur.<br>Changer de langue recharge la page **en gardant tout le travail** (voir ci-dessous). |
| Formats | Cinq livrables (voir ci-dessous).<br>ℹ À propos indique les formats lus. |
| Assistant IA (essai) | Un **serveur MCP** permet à une application d'IA compatible (Claude Desktop, Claude Code…) d'interroger un modèle avec les analyses d'Arcalyse.<br>En lecture seule et sur le poste : voir [mcp/LISEZMOI.md](../../mcp/LISEZMOI.md). |

**Navigateur conseillé** en détail. Edge et Chrome permettent :

- l'enregistrement direct (Ctrl+S réécrit le même fichier) ;
- l'ouverture d'un dossier de projet ;
- la relecture automatique du fichier du modèle modifié (`.capella`, `.sysml`, `.mdzip`, `.reqifz`…, [§ 16](16-suivi-fichier.md)).

**Fichiers lus** en détail :

- **Capella** :
  - `.capella` (modèle sémantique), `.melodymodeller`, `.xml` ;
  - `.aird` (diagrammes) en complément, dans 🔲 Diagrammes ;
  - un `.aird` ou `.afm` seul ne suffit pas : il ne contient pas les éléments du modèle.
- **SysML v2** : `.sysml`, `.kpar`, dossier de `.sysml`.
- **UML / SysML v1** :
  - `.uml` (avec son `.notation` de Papyrus) ;
  - `.xmi` (OMG, Cameo, Papyrus, Enterprise Architect) ;
  - `.mdzip` (Cameo / CATIA Magic) ;
  - `.qea` (Enterprise Architect) ;
  - projet IBM Rhapsody (`.rpy` et dossier `_rpy`, sans les diagrammes).
- **ReqIF** : archive `.reqifz` (textes et images), `.reqif` (avec ses images, ou le dossier).
- En complément d'un modèle Capella ouvert : fichiers **pure::variants** (`.xfm`, `.vdm`, `.ccfm`) pour 🎚 Variantes.

**Langues** : changer de langue garde :

- le modèle (et ses diagrammes) ;
- la revue ;
- les check-lists ;
- les dossiers et rapports ;
- les tableaux de bord ;
- les réglages ;
- la vue affichée.

**Formats** : cinq livrables.

- Une version par format, plus légère : `arcalyse-capella.html`, `arcalyse-sysml2.html`, `arcalyse-uml.html`, `arcalyse-reqif.html`.
- Ou la version complète : `arcalyse-complet.html`.

Une version réduite à un format refuse les fichiers des autres formats. Elle dit quelle version les ouvre.

**Couleurs des couches ARCADIA**, utilisées partout :

- **OA** Analyse opérationnelle ;
- **SA** Analyse système ;
- **LA** Architecture logique ;
- **PA** Architecture physique ;
- **EPBS** Éléments de configuration ;
- *Transverse* (types partagés).

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · [2. Démarrer : écran d'accueil et ouverture d'un modèle](02-demarrer.md) ▶</sub>
