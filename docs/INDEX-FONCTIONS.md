# Index des fonctions (généré par `node tools/index.js` — ne pas modifier à la main)

## 01-donnees-config.js — 58 lignes

- `_L` (l. 6) — Libellé affiché : renvoie le texte français tel quel. Au build anglais (node build.js --lang en), l'argument
- `CAP_LANG` (l. 8) — Langue de l'interface ('fr', ou 'en' dans la version anglaise produite par le build).
- `CAP_EDITION` (l. 10) — Version réduite à un format (build `--format capella|sysml2|uml|reqif`) : seul le lecteur de ce format est embarqué ; '' : version complète.
- `RM_RO` (l. 16) — Relation Map en lecture seule (Arcalyse est un outil de lecture et d'analyse) : arborescence (renommage, ajout,
- `CAP_HUMAN_NAMES` (l. 25) — Table de correspondance type Capella → {nom humain (h), description (d)}.
- `MODEL` (l. 27)
- `RCFG` (l. 40)
- `TCFG` (l. 41)
- `MODES` (l. 53)

## 02-themes.js — 301 lignes

- `THEMES` (l. 6)
- `CAP_THEME_ANCIENS` (l. 39) — Thèmes retirés (refonte 3.0) : une page ou un fichier ⚙ qui les utilise passe au thème indiqué.
- `capInk` (l. 46) — Couleur de texte lisible sur un fond donné : noir ou blanc, selon le meilleur contraste (WCAG).
- `capTextOn` (l. 56) — Couleur d'un texte coloré lisible sur le fond du thème : assombrie en thème clair.
- `capIsLight` (l. 61) — Indique si le thème courant est clair (couleurs de texte foncées nécessaires).
- `CAP_MIN_CONTRAST` (l. 69) — Contraste minimal visé pour un texte coloré (WCAG AA, texte courant).
- `capParseColor` (l. 74) — Décompose une couleur CSS (#rgb, #rrggbb, rgb(), rgba()) en [r,g,b,a].
- `capLuminance` (l. 83) — Luminance relative WCAG d'une couleur [r,g,b].
- `capContrast` (l. 85) — Rapport de contraste WCAG entre deux couleurs [r,g,b].
- `capBlend` (l. 87) — Superpose une couleur semi-transparente [r,g,b,a] sur un fond opaque [r,g,b,1].
- `capHex` (l. 89) — Couleur [r,g,b] → #rrggbb.
- `capReadableOn` (l. 96) — Couleur de texte lisible sur un fond donné, en conservant la teinte : foncée sur fond clair, éclaircie
- `capEffectiveBg` (l. 110) — Fond effectif (opaque) derrière un élément : superpose les fonds semi-transparents de ses ancêtres.
- `capFixContrast` (l. 122) — Corrige le contraste des textes colorés en ligne (style="color:…") d'un sous-arbre, en thème clair.
- `capRestoreContrast` (l. 138) — Rend leurs couleurs d'origine aux textes corrigés par capFixContrast (retour à un thème sombre).
- `capContrastCss` (l. 145) — Génère, pour le thème clair courant, des règles qui foncent les couleurs de texte fixes des feuilles
- `applyTheme` (l. 184) — Applique un thème (Sombre, Clair, Office 2007, Contraste ou personnalisé) en posant toutes ses variables CSS sur :root,
- `applyMode` (l. 237) — Bascule entre les modes d'affichage : default (Relation Map), PBS, capella.
- `tv` (l. 299) — Lit la valeur d'une variable CSS (ex: --c-text). @param {string} varName

## 03-rm-etat-svg.js — 121 lignes

- `COLOR_PALETTE` (l. 31)
- `nextColor` (l. 38) — Retourne la prochaine couleur non encore utilisée dans TCFG ni RCFG.
- `setupMarkers` (l. 66) — Crée/recrée les marqueurs SVG (flèches, diamants, cercles) pour chaque type de relation défini dans RCFG.

## 04-rm-arbre-rendu.js — 355 lignes

- `buildTreeData` (l. 14) — Construit la structure d'arbre D3 hiérarchique à partir de MODEL.elements
- `rebuildTree` (l. 59) — Reconstruit l'arbre D3 et redessine le graphe. Point d'entrée principal
- `textW` (l. 73) — Mesure la largeur en pixels d'une chaîne de caractères dans une fonte donnée.
- `wrapToNLines` (l. 86) — Découpe un texte en plusieurs lignes pour tenir dans une largeur max.
- `computeNodeDims` (l. 112) — Calcule les dimensions (largeur, hauteur, lignes) d'un nœud selon son label et le mode compact.
- `render` (l. 125) — Rendu principal D3 : calcule les positions (layout), dessine les arêtes et les nœuds.

## 05-rm-vue-chaine.js — 137 lignes

- `rmChainBanner` (l. 9) — Affiche ou masque le bandeau « chaîne affichée » au-dessus du graphe.
- `renderChainView` (l. 27) — Rendu de la vue chaîne : disposition en couches (capChainLayout) orientée selon la disposition choisie
- `rmHighlight` (l. 126) — Met en évidence un nœud et ses voisins directs (les autres sont estompés) ; null pour tout rétablir.

## 06-rm-interactions-export.js — 614 lignes

- `toggleNode` (l. 7) — Ouvre/ferme un nœud (affiche/masque ses enfants dans le graphe). @param node Nœud D3
- `expandAllNodes` (l. 14) — Développe récursivement tous les nœuds à partir de `node`.
- `collapseAllNodes` (l. 21) — Réduit récursivement tous les nœuds au-delà de la profondeur 1.
- `setCtx` (l. 30) — Définit l'élément central (ctx) de la Relation Map et redessine.
- `fitView` (l. 45) — Ajuste le zoom et le pan pour que tout le contenu du graphe soit visible.
- `layoutFns` (l. 72) — Retourne les accesseurs de position {gx, gy} selon la disposition courante (LR/TB/RL/radial/zigzag).
- `showTip` (l. 85) — Affiche l'infobulle de survol d'un nœud. @param ev MouseEvent @param el Élément MODEL
- `moveTip` (l. 92) — Repositionne l'infobulle flottante à la position du curseur lors du survol.
- `hideTip` (l. 95) — Masque l'infobulle flottante du graphe.
- `showCtxMenu` (l. 100) — Affiche le menu contextuel (clic droit) sur un nœud du graphe.
- `hideCtxMenu` (l. 107) — Masque le menu contextuel du graphe.
- `positionFloat` (l. 153) — Positionne le panneau flottant d'édition près du curseur.
- `showFloatEdit` (l. 165) — Affiche le formulaire d'édition inline d'un élément existant.
- `showFloatRelation` (l. 191) — Affiche le formulaire de création d'une relation depuis un élément source.
- `showFloatNewChild` (l. 222) — Affiche le formulaire de création d'un élément enfant.
- `showFloatNewElement` (l. 261) — Affiche le formulaire de création d'un nouvel élément.
- `getContentBounds` (l. 299) — Calcule les dimensions réelles du contenu SVG (bounding box de tous les nœuds).
- `openExportModal` (l. 324) — Ouvre le modal d'export image. @param {string} format - 'png'|'jpeg'|'svg'
- `updateExportInfo` (l. 333) — Met à jour le libellé d'information affiché dans le menu Export (dimensions/format prévus).
- `exportContent` (l. 364) — Exporte le graphe en image. Gère PNG (canvas), JPEG (canvas) et SVG (inline).
- `rmCsvCell` (l. 435) — Cellule « élément » d'un nœud affiché : nom, « ×n » si relations fusionnées, « ↺ » si occurrence déjà déployée.
- `rmRelLabel` (l. 442) — Libellé lisible d'un type de relation de la Relation Map. @param {string} t @returns {string}
- `rmCsvReady` (l. 445) — Vérifie qu'un graphe est affiché (hors vue chaîne) avant un export CSV.
- `rmCsvTreeDialog` (l. 453) — Fenêtre d'options du CSV « Arbre par niveaux » (choix retenus avec ceux des exports : _capCsvCfg),
- `rmCsvTree` (l. 479) — CSV « Arbre par niveaux » du graphe affiché : contexte, puis une colonne par (niveau, relation)
- `rmCsvRelations` (l. 514) — CSV « Relations affichées » : une ligne par arête du graphe affiché (ou par échange en vue chaîne).
- `updateLegend` (l. 535) — Met à jour la légende du graphe : seulement les relations réellement affichées, avec leur
- `rmDetailOpen` (l. 569) — Ouvre le panneau de détail de la Relation Map sur un élément : détail Capella complet
- `rmDetailClose` (l. 579) — Ferme le panneau de détail de la Relation Map.
- `rmDetailFollow` (l. 585) — Le panneau de détail suit la sélection (S.propEl) tant qu'il est ouvert, en Relation Map.
- `updateInfo` (l. 591) — Met à jour le compteur d'éléments/relations affiché en bas du panneau.
- `typSelectAll` (l. 602) — Coche ou décoche tous les filtres de types d'éléments du panneau gauche.
- `relSelectAll` (l. 610) — Coche ou décoche tous les filtres de types de relations du panneau gauche.

## 07-rm-panneau-criteres.js — 273 lignes

- `buildPanel` (l. 7) — Reconstruit entièrement le panneau gauche : critères de relation, types d'éléments.
- `rmFiltersSearch` (l. 226) — Filtre en direct les lignes d'une colonne du tiroir ⚙ Filtres par leur clé de recherche,
- `rmFiltersCount` (l. 235) — Met à jour les compteurs « cochés / total » du tiroir ⚙ Filtres et de son bouton (barre 2).
- `rmFiltersToggle` (l. 245) — Ouvre ou ferme le tiroir ⚙ Filtres.
- `capShowChainInMap` (l. 261) — Visualise une chaîne fonctionnelle dans la Relation Map en préservant ses ramifications

## 09-arborescence.js — 746 lignes

- `typeIcon` (l. 5) — Retourne l'icône associée à un type d'élément (définie dans TCFG). @param {string} t
- `arboIcone` (l. 13) — Remplit l'icône d'un élément de la Relation Map : icône façon Capella (visionneuse d'Arcature, capIco) pour un
- `migratePkgsToElements` (l. 24) — Migre l'ancien format packages[] vers le nouveau format elements[] avec type='Package'.
- `buildPropertiesPanel` (l. 55) — Rafraîchit les propriétés de l'élément sélectionné (S.propEl) : le panneau 🔎 Détail de la
- `rmPropsRender` (l. 59) — Remplit #props-body (dans le panneau 🔎 Détail) avec les propriétés de l'élément sélectionné
- `_arboInlineRename` (l. 188) — Active le renommage en place d'un nœud de l'arborescence (Entrée valide, Échap annule).
- `buildArbo` (l. 203) — Construit l'arborescence gauche à partir de MODEL.elements.
- `arboExpandAll` (l. 382) — Développe tous les nœuds de l'arborescence gauche.
- `arboCollapseAll` (l. 385) — Réduit tous les nœuds de l'arborescence gauche au premier niveau.
- `arboRenameEl` (l. 391) — Renomme un élément dans MODEL et met à jour l'arbo et le graphe.
- `arboAddPkg` (l. 402) — Crée un nouveau package (type='Package') enfant d'un élément existant.
- `arboAddEl` (l. 416) — Crée un nouvel élément enfant dans l'arborescence.
- `arboDeleteEl` (l. 431) — Supprime un élément et toutes ses relations de MODEL, puis met à jour l'UI.
- `arboClearMultiSel` (l. 449) — Vide la sélection multiple de l'arborescence et met à jour l'affichage.
- `arboUpdateMselBar` (l. 452) — Met à jour la barre de compteur de sélection multiple sous l'en-tête Arborescence.
- `arboMoveEls` (l. 464) — Déplace un GROUPE d'éléments vers un nouvel owner en conservant la hiérarchie interne :
- `arboParseClipboardList` (l. 492) — Découpe un texte de presse-papier en liste de noms : une ligne = un élément.
- `arboPasteListInto` (l. 500) — Crée une liste d'éléments enfants sous un owner (un nom par ligne du presse-papier).
- `arboConvertSelectedType` (l. 520) — Change le type de tous les éléments d'un ensemble d'ids (hors packages).
- `arboShowRoCtxMenu` (l. 540) — Menu contextuel (clic droit) d'un élément de l'arborescence en lecture seule :
- `arboShowCtxMenu` (l. 557) — Affiche le menu contextuel (clic droit) d'un élément de l'arborescence.
- `arboMoveEl` (l. 680) — Déplace un élément unique vers un nouvel owner par glisser-déposer : met à jour
- `rmSetElemVal` (l. 706) — Écrit une valeur dans un champ d'un élément du modèle de la Relation Map (nom, type, parent,
- `onModelChanged` (l. 742) — Callback appelé après toute modification du modèle : rebuildTree, buildArbo, buildPanel.

## 10-rm-vues.js — 262 lignes

- `RM_VIEW_FLAGS` (l. 12) — Options d'affichage retenues dans une vue (clé de S → bouton de la barre 2).
- `RM_VIEW_PRESETS` (l. 15) — Préréglages proposés par le menu ＋ : relations cochées (clés relType de CAP_LINK_SECTIONS).
- `rmViewCapture` (l. 31) — Capture l'état affiché de la Relation Map (contenu d'une vue).
- `rmViewAutoName` (l. 46) — Nom automatique d'une vue : élément de contexte (et sa couche) ou chaîne affichée.
- `rmViewSync` (l. 56) — Enregistre l'état affiché dans l'onglet actif (appelé à la fin de render() et après un zoom).
- `rmViewSyncToolbar` (l. 64) — Met les boutons de la barre 2 (options, profondeur, disposition) en accord avec S.
- `rmViewRestoreFilters` (l. 73) — Recopie dans S les filtres (types, relations) et les éléments masqués de l'onglet actif —
- `rmViewApply` (l. 84) — Applique une vue à la Relation Map : réglages, filtres, graphe, nœuds repliés, chaîne et zoom.
- `rmViewNewTab` (l. 116) — Crée un onglet.
- `rmViewSelect` (l. 121) — Affiche un onglet (après avoir enregistré l'onglet quitté). @param {number} i - Indice
- `rmViewAdd` (l. 131) — Ajoute un onglet et l'affiche.
- `rmViewClose` (l. 152) — Ferme un onglet (au moins un onglet reste). @param {number} i - Indice
- `rmViewsRender` (l. 163) — Dessine la barre d'onglets des vues (#rm-tabs).
- `rmViewSave` (l. 196) — Télécharge la vue affichée dans un fichier .json (💾 Sauver vue).
- `rmViewLoadFile` (l. 209) — Charge une vue enregistrée (📂 Charger vue) : elle s'ouvre dans un nouvel onglet.
- `rmViewsOnModelLoad` (l. 225) — Après le chargement d'un modèle : crée la première vue, ou réapplique la vue active (vues gardées).
- `rmViewsCfgGet` (l. 237) — État des vues pour la 💾 Page HTML et le fichier ⚙ Interface et vues.
- `rmViewsCfgSet` (l. 241) — Remplace les vues par celles d'une configuration (page enregistrée ou fichier ⚙).

## 100-rapports-sysml.js — 678 lignes

- `capRapFormat` (l. 17) — @returns {'capella'|'sysml2'|'uml'} format du modèle ouvert (UML : aussi SysML v1)
- `capRapSig` (l. 20) — Type, métaclasse et stéréotypes d'un élément, réunis pour les familles. @param {object} e @returns {{t:string, mc:string, st:string}}
- `CAP_RAP_FAMILLES` (l. 23) — Familles d'éléments usuelles (SysML v1 par les types / stéréotypes de la lecture UML, SysML v2 par les métaclasses).
- `CAP_RAP_PORTEES` (l. 50) — Portées d'un sélecteur générique.
- `CAP_RAP_SENS` (l. 56) — Sens d'une relation, vu de l'élément englobant (ou de la ligne d'un tableau).
- `CAP_RAP_COLS` (l. 58) — Colonnes proposées pour un tableau d'éléments.
- `capRapRelIdx` (l. 67) — Index des relations du catalogue de la ▦ Matrice (capMxRelations, 91), dans les deux sens, en cache.
- `capRapRels` (l. 78) — Relations proposées dans les listes (hors références par attribut, sauf si déjà choisies). @returns {object[]}
- `capRapRelLib` (l. 80) — Libellé d'une relation (ou d'une combinaison « a|b »). @param {string} k @returns {string}
- `capRapLies` (l. 92) — Éléments reliés à un élément par des relations du catalogue.
- `capRapDefs` (l. 100) — Définitions d'un élément (ce qui le type) : liaison « typage » des lecteurs, abstractType d'une Part Capella. @param {string} id @returns {s
- `capRapAvecType` (l. 106) — L'élément et, si demandé, ses définitions. @param {string} id @param {boolean} vt - Avec son type @returns {string[]}
- `capRapInterieur` (l. 112) — Intérieur d'un élément : lui-même, ce qu'il contient, ses parts et leurs types, de proche en proche (et ce que contiennent ces types).
- `capRapEst` (l. 123) — Vrai si un élément est de la famille (ou du type « t:… », ou du stéréotype « s:… »). @param {object} e @param {string} g @returns {boolean}
- `capRapTypesDispo` (l. 131) — Choix de type proposés : familles présentes (avec leur nombre), types et stéréotypes du modèle, en cache. @returns {{fam:object[], types:obj
- `capRapTypeLib` (l. 140) — Libellé du type choisi. @param {string} g @returns {string}
- `capRapChemin` (l. 153) — Résultat d'un ✨ chemin depuis un élément, quel que soit le type de départ déclaré à la première étape.
- `capRapCheminLib` (l. 159) — Résumé d'un chemin (« Bloc → Ports → Nom »). @param {object[]} steps @returns {string}
- `capRapGenSel` (l. 169) — Éléments d'un sélecteur générique.
- `capRapGenLib` (l. 192) — Phrase décrivant un sélecteur (titre par défaut d'un tableau). @param {object} r @returns {string}
- `capRapSens` (l. 209) — Sens d'un port, d'un pin ou d'un paramètre : orientation calculée par 🧱 Blocs & ports (92) pour UML / SysML v1,
- `capRapPorts` (l. 232) — Ports, pins et paramètres d'un élément (et de son type).
- `capRapNomQualif` (l. 241) — Nom d'un élément précédé de son propriétaire (« Camera.img »). @param {string} id @returns {string}
- `CAP_RAP_CNX` (l. 247) — Relations des connexions (connecteurs UML, connexions SysML v2, échanges Capella).
- `capRapCnx` (l. 255) — Connexions d'un élément : touchant l'élément ou ses ports ('ext'), possédées par lui ('int'), ou les deux.
- `CAP_RAP_PROPS_SAUF` (l. 269) — Attributs écartés des propriétés d'un élément (techniques ou déjà montrés ailleurs).
- `capRapProps` (l. 277) — Propriétés d'un élément : stéréotypes et valeurs de leurs propriétés, déclaration, multiplicité, direction… (références lues
- `capRapColVal` (l. 287) — Valeur d'une colonne pour un élément. @param {object} e @param {object} col - {k, cle, rel, sens, steps} @returns {string}
- `capRapColLib` (l. 308) — Libellé d'une colonne. @param {object} col @returns {string}
- `capRapLignes` (l. 320) — Lignes des tableaux propres aux modèles génériques, lues sur le modèle chargé (appelée par capDosListeLignes, 61).
- `capRapListeLib` (l. 337) — Description courte d'un tableau propre aux modèles génériques (éditeur du dossier). @param {object} b @returns {string} vide pour les autres
- `capRapTypesOpts` (l. 350) — Options du type d'un sélecteur générique : familles présentes, types, stéréotypes.
- `capRapRelsOpts` (l. 364) — Options d'une relation (catalogue de la ▦ Matrice), avec « toutes » et la valeur choisie si elle est absente.
- `capRapGenHtml` (l. 376) — Réglages d'un sélecteur générique (boucle « pour chaque » ou tableau automatique).
- `capRapColsHtml` (l. 397) — Colonnes d'un tableau automatique générique.
- `capRapColInput` (l. 416) — Saisie d'une colonne (data-bc="<indice>.<champ>").
- `capRapSujetHtml` (l. 422) — En-tête d'un 🧩 modèle : 🎯 sujet du rapport. @param {object} d - Modèle @returns {string} HTML
- `capRapAct` (l. 442) — Actions propres aux modèles génériques (délégation depuis capDosClick, 61).
- `capRapCheminDialog` (l. 464) — Éditeur d'un ✨ chemin pour un modèle de rapport : type de départ (exemple de l'aperçu), étapes du moteur de la colonne par chemin,
- `capRapAutoGen` (l. 508) — Contenu automatique générique pour l'élément englobant (appelée par capRapEval, 63).
- `capRapSujetCtx` (l. 529) — Élément englobant d'un rapport généré : 🎯 sujet du modèle, s'il existe dans le modèle chargé.
- `capRapSysteme` (l. 541) — Système le plus probable d'un modèle SysML : sujet des cas d'utilisation ou des exigences, sinon part de premier niveau
- `capRapModeleSs` (l. 562) — Crée un 🧩 modèle SSS ou SSDD (MIL-STD-498) pensé pour SysML, à adapter : numérotation du DID, boucles et contenus génériques,
- `capRapNouveauSysml` (l. 656) — ✚ Nouveau modèle sur un modèle SysML / UML : exemple de boucles génériques (blocs, ports, fonctions allouées, exigences). @returns {object} 
- `capRapPlansHtml` (l. 671) — Boutons des plans SSS / SSDD à adapter, dans 📘 Plans types, sur un modèle SysML / UML (vide pour Capella). @returns {string} HTML

## 101-reqif.js — 513 lignes

- `capReqifDispo` (l. 24) — Vrai si le lecteur ReqIF d'Arcature est embarqué. @returns {boolean}
- `capReqifReconnait` (l. 27) — Vrai pour un fichier ReqIF (.reqif, .reqifz). @param {string} nom @returns {boolean}
- `capSyReqif` (l. 30) — Vrai si le modèle affiché est une lecture ReqIF. @returns {boolean}
- `capReqifLec` (l. 33) — Lecture ReqIF affichée, ou null. @returns {object|null}
- `capReqifOuvrir` (l. 39) — Ouvre un fichier ReqIF (.reqif ou archive .reqifz) à la place du modèle affiché (appelée par capLoadFile, 20).
- `capReqifOuvrirFichiers` (l. 53) — Ouvre plusieurs fichiers déposés ou choisis ensemble : les .reqif et leurs pièces jointes (images).
- `capReqifOuvrirDossier` (l. 63) — Ouvre les fichiers ReqIF d'un dossier (📁 dossier du projet, dépôt) : tous les .reqif lus ensemble, les images et autres
- `CAP_RQ_PIECES` (l. 79) — Pièces jointes lues avec un .reqif dans un dossier (images et documents cités par les textes).
- `capReqifAppliquer` (l. 85) — Affiche une lecture ReqIF : pipeline commun des lecteurs (87), puis ▤ Tableau en texte riche par défaut.
- `capReqifCle` (l. 94) — Nom d'attribut XML pour une valeur ReqIF (« Object Text » → « Object_Text ») ; un nom réservé prend un « _ ».
- `capReqifVersXml` (l. 108) — Convertit une lecture ReqIF en document XML « façon Capella » : une balise par élément (`reqif:SpecObject`…), imbriquée comme
- `CAP_RQ_TYPES` (l. 146) — Noms lisibles des types ReqIF (registre des types : CAP_HUMAN_NAMES, CAP_TECHNICAL_TYPES).
- `capReqifTypesHumains` (l. 165) — Complète le registre des types avec ceux de la lecture ReqIF. @param {object} lec - Lecture
- `capReqifImgSrc` (l. 186) — Adresse d'une image citée par un texte ReqIF : blob: (affichage, une par image, libérée au changement de modèle) ou data:
- `capReqifPageXml` (l. 201) — Images ReqIF recopiées en data: dans le XML de la 💾 page (la page enregistrée se relit sans le lecteur) ; appelée par
- `capReqifIcone` (l. 209) — Icône ReqIF d'un élément du modèle affiché, ou null hors modèle ReqIF. @param {string} id @param {number} [taille] @returns {?string}
- `capReqifIconeType` (l. 214) — Icône ReqIF d'un type, ou null hors modèle ReqIF. @param {string} type @param {number} [taille] @returns {?string}
- `capReqifObjets` (l. 222) — Objets ReqIF de la lecture (exigences et titres), avec leur spécification, leur numéro, leurs valeurs et leurs relations (en cache).
- `capReqifSpecNom` (l. 245) — Nom montré d'une spécification : son libellé, sinon son identifiant entre chevrons (ni LONG-NAME ni ReqIF.Name : fichiers d'Eclipse RMF).
- `capReqifNom` (l. 248) — Libellé court d'un objet : identifiant (ReqIF.ForeignID) et nom. @param {object} e - Élément de la lecture @returns {string}
- `capReqifLien` (l. 251) — Lien vers un objet (panneau de détail). @param {string} id @returns {string} HTML
- `capReqifTexteHtml` (l. 257) — HTML sûr d'un texte ReqIF (images résolues, liens neutralisés). @param {string} id @returns {string} HTML
- `CAP_RQ_INTERNES` (l. 263) — Attributs internes du document XML d'une lecture ReqIF, écartés des colonnes d'attributs ReqIF.
- `capReqifColLabel` (l. 266) — Libellé d'une colonne du ▤ Tableau propre à une lecture ReqIF, ou '' (hors modèle ReqIF, autre colonne). @param {string} k - Clé @returns {s
- `capReqifVersTableau` (l. 273) — Ouvre les exigences ReqIF dans un onglet du ▤ Tableau : une ligne par objet, dans l'ordre des spécifications (ou de l'une d'elles),
- `capReqifChecks` (l. 294) — Contrôles 🩺 d'une lecture ReqIF : diagnostics du lecteur (références, identifiants, pièces jointes), puis contenu des
- `capReqifDetail` (l. 327) — Section 📑 ReqIF du panneau de détail : identifiant, type, spécification et numéro, valeurs des attributs (texte mis en forme
- `capReqifOuvrirObjet` (l. 350) — Ouvre la vue 📑 ReqIF sur un objet, à sa place dans le document. @param {string} id
- `capReqifPuces` (l. 355) — Puces de valeurs d'un objet (attributs énumérés et courts, sans le nom, le texte ni l'identifiant). @param {object} o @returns {string} HTML
- `capRenderReqif` (l. 365) — Vue 📑 ReqIF (sous-vue `reqif` de 🔬 Analyses) : 📄 Document (plan numéroté, textes et images, valeurs, relations), ▤ Exigences
- `capReqifAller` (l. 467) — Fait défiler le document jusqu'à un objet (page de la pagination comprise) et le met en évidence.
- `capReqifCasesAccueil` (l. 479) — Cases « Fichiers du projet » de l'accueil pour une lecture ReqIF. @returns {string} HTML
- `capReqifTaches` (l. 491) — Tâches « Que voulez-vous faire ? » de l'accueil pour une lecture ReqIF (même forme que capHomeTaches, 56). @returns {Array[]}
- `capReqifDashCatalog` (l. 506) — Indicateurs 📑 ReqIF du 📐 tableau de bord (vides hors modèle ReqIF).

## 102-dossier-elements.js — 548 lignes

- `CAP_DOS_EO_CATS` (l. 20) — Catégories d'éléments d'un modèle Capella (la dernière reçoit tout le reste).
- `CAP_DOS_EO_COLS` (l. 36) — Informations proposées pour chaque élément représenté ; `c` : catégories Capella (CAP_DOS_EO_CATS) où l'information a un sens
- `CAP_DOS_EO_VUES` (l. 44) — Présentations des éléments représentés.
- `capDosEoDef` (l. 51) — @returns {object} options par défaut (tableau Élément, Description de toutes les catégories ; `parCat` / `colsCat` : informations
- `capDosEoPertinent` (l. 58) — Une information a-t-elle un sens pour une catégorie ? (catégories de Capella seulement ; familles des autres formats : toujours)
- `capDosEoColsCat` (l. 66) — Informations retenues pour une catégorie : celles choisies pour elle (réglage catégorie par catégorie) ou pour toutes, limitées à
- `capDosEo` (l. 71) — @param {?object} src - Bloc (ou boucle) portant `eo` @returns {object} options complétées
- `capDosEoCats` (l. 76) — Catégories du format ouvert : celles de Capella, ou les familles des modèles génériques (100) pour SysML, UML, ReqIF.
- `capDosEoCat` (l. 82) — @param {object} e - Élément @param {object[]} cats - capDosEoCats() @returns {object} catégorie de l'élément
- `capDosEoReel` (l. 89) — Élément tel qu'un lecteur le reconnaît : une implication sans nom (fonction d'une chaîne, composant d'une capacité…) est
- `capDosDiagIdx` (l. 101) — Index des présences : diagramme → éléments dessinés (visionneuse pour Capella, vues des lecteurs sinon), calculé une fois
- `capDosDiagEls` (l. 118) — Éléments représentés d'un diagramme : SVG exporté (attributs data-sem) s'il est fourni, sinon index des présences.
- `capDosEoSens` (l. 129) — @param {object} p - Port, pin ou paramètre @returns {string} sens : IN, OUT, INOUT… ('' si inconnu)
- `capDosEoFocus` (l. 142) — Éléments gardés quand le tableau est « centré » sur un élément : lui, ses ports, les échanges qui le touchent (ou touchent
- `capDosEoVal` (l. 159) — Valeur d'une information pour un élément représenté.
- `capDosEoColLib` (l. 179) — @param {string} k - Information @returns {string} libellé de colonne
- `capDosEoTable` (l. 189) — Tableau des éléments représentés d'un diagramme selon les réglages du bloc. Chaque catégorie a ses informations (capDosEoColsCat :
- `capDosEoLignes` (l. 211) — Lignes d'un tableau prêtes à exporter (sans les objets du modèle). @param {object[]} rows @returns {{i:number, id:string, c:string[]}[]}
- `capDosHtmlCellules` (l. 218) — Cellules en HTML d'une ligne de tableau exporté : la colonne description reçoit la mise en forme d'origine (capDosRiche), les autres restent
- `capDosEoNoeuds` (l. 231) — Nœuds exportés sous un diagramme (capDosContenu, 61) : tableau sous la figure, ou sous-chapitres (par catégorie, par élément).
- `capDosEoResume` (l. 252) — Résumé des réglages, affiché sur le bouton du bloc diagramme.
- `capDosEoBouton` (l. 263) — Bouton ⚙ des réglages des éléments représentés (bloc diagramme, boucle sur des diagrammes, contenu automatique).
- `capDosEoRepsDe` (l. 274) — Diagrammes concernés par un bloc d'un 🧩 modèle de rapport (pour relever les types proposés) : boucle sur des diagrammes,
- `capDosEoOuvrir` (l. 285) — Ouvre les réglages des éléments représentés d'un bloc (clic sur ⚙, data-da="eo").
- `CAP_DOS_EO_PARTS` (l. 301) — Parties des réglages des éléments représentés qui peuvent être recopiées sur d'autres diagrammes : [clé, libellé, champs]. Le centrage
- `capDosEoCibles` (l. 311) — Autres diagrammes du dossier auxquels les réglages d'un bloc diagramme peuvent être recopiés, dans l'ordre du document.
- `capDosEoAppliquer` (l. 331) — Recopie les réglages choisis sur d'autres blocs diagramme du dossier (leurs éléments représentés sont alors joints) et rend de quoi
- `capDosEoRestaurer` (l. 344) — ↶ Rétablit les réglages des blocs diagramme d'avant une recopie (capDosEoAppliquer).
- `capDosEoDialog` (l. 358) — Fenêtre des réglages : types d'éléments (catégories et types présents, avec leur nombre), informations affichées,
- `capDosEoDgSet` (l. 462) — Éléments montrés sur le diagramme de la boucle englobante, ou sur les diagrammes dont l'élément englobant est l'élément représenté.
- `capDosDiagVisibles` (l. 474) — Éléments visibles d'un diagramme : ceux de l'index des présences, sans les éléments masqués ou filtrés dans Capella
- `capDosEoSurDiag` (l. 482) — @returns {Set<string>} éléments montrés sur au moins un diagramme du .aird (index des présences : masqués compris, comme Capella)
- `capDosEoSurDiagVisible` (l. 488) — @returns {Set<string>} éléments visibles sur au moins un diagramme (masqués ou filtrés dans Capella exclus : `capDosDiagVisibles`)
- `capDosEoFiltre` (l. 501) — Filtre d'une boucle ou d'un tableau automatique sur la présence dans les diagrammes.
- `capDosEoDiagGarde` (l. 513) — Vrai si un diagramme est gardé par le filtre d'une boucle sur des diagrammes.
- `capDosEoPresence` (l. 524) — Contenu automatique « présence des éléments sur les diagrammes » : tableau croisé élément × diagramme.
- `capDosPresenceLignes` (l. 538) — Lignes du tableau de présence (lu sur le modèle et le .aird chargés) : une colonne par diagramme (jusqu'à 8), sinon la liste

## 103-variantes.js — 1108 lignes

- `CAP_VAR_SRC` (l. 19) — Sources de variabilité reconnues : clé → pictogramme, libellé.
- `CAP_VAR_PV_RE` (l. 25) — Noms (propriété, groupe ou domaine PVMT) qui désignent un marquage de variantes.
- `CAP_VAR_TOUS` (l. 27) — Valeurs qui signifient « toutes les variantes » (élément commun).
- `CAP_VAR_TECH` (l. 29) — Types jamais comptés comme éléments du modèle : ceux de l'add-on Filtering, les parts (doublons de leur type) et les ports.
- `CAP_VAR_DEPS` (l. 31) — Attributs de référence qui rendent un élément dépendant de ses extrémités (échange, lien, allocation, réalisation, part → type).
- `CAP_VAR_NEXT` (l. 33) — Couche suivante de chaque couche ARCADIA (réalisations attendues).
- `CAP_VAR_MESURES` (l. 35) — Mesures d'avancement : clé, libellé, explication.
- `capVarCfg` (l. 50) — Réglages des variantes, enregistrés avec le projet de travail (bloc `cap-home`, 56) : source choisie, propriétés PVMT
- `capVarReset` (l. 59) — Oublie les calculs des variantes (après un changement de réglage ou de fichiers pure::variants).
- `capVarCfgSave` (l. 61) — Enregistre les réglages dans la page, recalcule et réaffiche la vue.
- `capVarRerender` (l. 63) — Réaffiche la sous-vue si elle est ouverte.
- `capVarExpr` (l. 75) — Analyse une restriction : expression booléenne à la façon de pvSCL (AND, OR, NOT, XOR, IMPLIES, &&, ||, !, ->,
- `capVarExprCache` (l. 126) — Restriction analysée, gardée en mémoire par texte. @param {string} t - Expression @returns {object} Voir capVarExpr
- `capVarEstExpr` (l. 128) — Vrai si une expression de texte ressemble à une restriction (opérateur, parenthèse, hasFeature). @param {string} v @returns {boolean}
- `capVarOk` (l. 135) — Les propres marques d'un élément sont-elles satisfaites par une sélection de critères ?
- `capVarFiltering` (l. 142) — Lit l'add-on Filtering de Capella : critères (paquets compris), résultats simples et composés, critères des éléments.
- `capVarPvmtProps` (l. 173) — Propriétés PVMT qui peuvent marquer des variantes (hors nombres) : une par « groupe / propriété ».
- `capVarPvmtOn` (l. 187) — Clés des propriétés PVMT retenues (choix enregistré, sinon détection automatique). @returns {Set<string>}
- `capVarPvmt` (l. 193) — Lit les marques PVMT : énumération (littéral = critère), texte (« A ; B » ou restriction), booléen nommé comme un critère
- `capVarPvLire` (l. 220) — Lit un fichier de pure::variants (XML « consulmodel »), de façon tolérante : caractéristiques (éléments dont la classe ou le
- `capVarPureV` (l. 266) — Source pure::variants : fichiers lus et restrictions écrites sur les éléments du modèle.
- `capVarCompute` (l. 285) — Calcule les variantes du modèle (en cache dans `_capAnaCache.variants`) : source retenue, critères, variantes,
- `capVarExiste` (l. 357) — Vrai si le modèle porte des variantes (add-on Filtering, propriétés PVMT détectées ou choisies, fichiers pure::variants) — sans tout calcule
- `capVarLecture` (l. 367) — Vrai si le modèle affiché est lu par un lecteur d'Arcature (SysML, UML / SysML v1, ReqIF) et non un .capella. @returns {boolean}
- `capVarGet` (l. 370) — Variante par identifiant ('*' = 150 %). @param {object} R - capVarCompute() @param {string} id @returns {object|null}
- `capVarI` (l. 372) — Index d'un élément dans le calcul. @param {object} R @param {string} id @returns {number} -1 s'il est inconnu
- `capVarEl` (l. 374) — Élément décrit pour l'affichage. @param {object} R @param {number} i @returns {{id,name,type,typeName,layer}}
- `capVarMarqueDe` (l. 380) — Marque qui s'applique à un élément : la sienne, sinon celle du conteneur marqué le plus proche.
- `capVarPourquoi` (l. 386) — Raison de l'absence d'un élément dans une variante.
- `capVarBase` (l. 399) — Données partagées des mesures : fonctions, réalisations, allocations d'échanges, fonctions par composant (en cache).
- `capVarMesure` (l. 415) — Mesure d'avancement d'une variante (en cache) : éléments concernés, faits ou non, avec ce qui manque.
- `capVarMesures` (l. 445) — Mesures utiles pour ce modèle (le statut de revue seulement s'il est employé). @returns {object[]}
- `capVarBarre` (l. 448) — Barre d'avancement colorée selon le taux. @param {number} ok @param {number} n @param {string} [tip] @returns {string} HTML
- `capVarGraph` (l. 462) — Composition de chaque variante dans le modèle 150 % : éléments nommés communs à toutes les variantes, partagés avec
- `capVarGraphHtml` (l. 482) — Onglet 📈 Vue d'ensemble : chiffres clés, une barre empilée par variante (commun · partagé · exclusif, à la même échelle
- `CAP_VAR_PRES` (l. 517) — Filtres de présence de ▦ Éléments × variantes : [clé, libellé].
- `capVarNb` (l. 521) — Nombre de variantes qui retiennent un élément. @param {object} R - capVarCompute() @param {number} i - Élément @returns {number}
- `capVarFiltreOk` (l. 529) — Vrai si un élément passe les filtres de présence : genre de présence (`pres`) et variantes exigées présentes (1) ou absentes (-1) (`vf`).
- `capVarFiltreTexte` (l. 543) — Phrase qui décrit les filtres de présence en cours (« Partagés … — présents dans A et B, absents de C »).
- `CAP_VAR_PASTILLES_MAX` (l. 551) — Au-delà de ce nombre de variantes ou de critères, les pastilles à trois états laissent place à une recherche (conditions ajoutées une à une)
- `CAP_VAR_COLS_MAX` (l. 553) — Au-delà de ce nombre, une colonne par variante ou par critère seulement pour ceux d'une condition (sinon, une colonne « Présent dans » / « C
- `capVarCondHtml` (l. 566) — Conditions sur des variantes ou des critères : pastilles à trois états (○ indifférent → ✔ exigé → ✖ exclu) quand ils sont peu nombreux ;
- `capVarCondWire` (l. 589) — Branche les conditions de capVarCondHtml : pastilles (cycle), conditions retirées, recherche et ✔ / ✖.
- `capVarPastillesHtml` (l. 603) — Conditions sur les variantes de ▦ Éléments × variantes, et phrase qui résume le filtre.
- `capVarFormule` (l. 616) — Formule d'une variante composée : (A ∪ B) ∩ C ∩ D ∖ (E ∪ F) ; « Tout » si seule l'exclusion est donnée.
- `capVarCombis` (l. 630) — Combinaisons de variantes : éléments nommés regroupés selon l'ensemble exact des variantes qui les retiennent.
- `capVarCombisHtml` (l. 642) — Bloc « 🧩 Combinaisons de variantes » de 📈 Vue d'ensemble : une ligne par ensemble de variantes (● retenu, · non), sa nature
- `CAP_VAR_CPRES` (l. 663) — Genres de marquage du volet ▦ Éléments × critères : [clé, libellé].
- `capVarCritIndex` (l. 669) — Index des critères par clé (nom, alias, identifiant, en minuscules), gardé avec le résultat de capVarCompute.
- `capVarCritsDe` (l. 681) — Critères qui s'appliquent à un élément : ceux de sa marque, sinon de celle du conteneur marqué le plus proche (↳), avec leur
- `capVarAvecExpr` (l. 693) — Vrai si une marque du modèle est une restriction en expression (pure::variants, propriété PVMT en expression).
- `capVarCritOk` (l. 699) — Vrai si un élément passe les filtres du volet ▦ Éléments × critères : genre de marquage (`cpres`), critères exigés (1) ou
- `capVarCritPastille` (l. 713) — Pastille d'un critère, à sa couleur (cliquable : ses éléments dans ▦ Éléments × critères).
- `capVarCritPastilles` (l. 720) — Pastilles des critères d'un élément (capVarCritsDe), dans l'ordre de R.crit. @param {object} R @param {object} cd @returns {string} HTML
- `capVarDefsHtml` (l. 725) — Volet 📐 Définitions des variantes : pour chaque variante, sa nature, sa formule (critères, ou membres avec ∪ ∩ ∖) et sa lecture en clair.
- `capVarCritTexte` (l. 763) — Phrase qui résume les filtres du volet ▦ Éléments × critères. @param {object} R @param {object} st @returns {string} HTML
- `capVarCritVue` (l. 775) — Volets ▦ Éléments × critères et 🧩 Combinaisons de critères de 🔀 Critères → variantes.
- `capVarChecks` (l. 821) — Contrôles du modèle 150 % : éléments retenus par aucune variante, allocations et réalisations perdues dans une variante,
- `capVarVideHtml` (l. 877) — Message et commandes quand le modèle ne porte pas encore de variantes. @returns {string} HTML
- `capVarPropsHtml` (l. 889) — Cases des propriétés PVMT qui marquent les variantes. @param {object[]} P - capVarPvmtProps() @returns {string} HTML
- `capRenderVariants` (l. 900) — Rend la sous-vue 🎚 Variantes : 📊 Avancement, ✅ Reste à faire, ▦ Éléments × variantes, 🏷 Critères & variantes, 🩺 Contrôles.
- `capVarDefHtml` (l. 987) — Onglet 🏷 Critères & variantes : sources, critères, variantes (et ajout de variantes), propriétés PVMT, fichiers pure::variants.
- `capVarBind` (l. 1011) — Branche les commandes propres à la vue (source, aller au reste à faire, propriétés PVMT, variantes ajoutées, fichiers pure::variants).
- `capVarPvFichiers` (l. 1051) — Lit des fichiers pure::variants et les garde avec le projet (un fichier de même nom est remplacé).
- `capVarPvQueue` (l. 1063) — Note les fichiers pure::variants du 📁 dossier du projet, lus après le chargement du modèle. @param {object[]} fichiers - {nom, lire}
- `capVarOnModelLoad` (l. 1065) — Après le chargement d'un modèle : lit les fichiers pure::variants du dossier du projet (ils remplacent les précédents).
- `capVarOpen` (l. 1074) — Ouvre la sous-vue 🎚 Variantes, sur un onglet et une recherche.
- `capVarDetail` (l. 1081) — Section « Variantes » du panneau de détail : marque de l'élément (ou de son conteneur) et présence dans chaque variante.
- `capVarDashCatalog` (l. 1097) — Indicateurs du tableau de bord : variantes du modèle 150 %.

## 104-avant-apres.js — 588 lignes

- `CAP_AV_COUL` (l. 22) — Couleurs des écarts (fixes : lisibles sur les dessins clairs et sombres).
- `CAP_AV_GENRES` (l. 24) — Genres d'écart : clé, pictogramme, libellé (ordre de la liste).
- `capAvNoterModele` (l. 34) — Un modèle Capella va remplacer celui affiché (appelée en tête de `capApplyXmlDoc`, 20) : si c'est une nouvelle version du même
- `capAvNoterAird` (l. 48) — Le .aird va être remplacé (appelée par `capDiagSetAird`, 54) : l'ancien texte est retenu pour la version d'avant.
- `capAvNoterLecture` (l. 61) — Une lecture SysML / UML va remplacer celle affichée (appelée par `capSysmlAppliquer`, 87) : la lecture affichée devient la
- `capAvRefComparaison` (l. 73) — Version chargée dans ⚖ Comparaison de versions, vue comme version d'avant du diagramme : lecture comparée (SysML, UML / SysML v1)
- `capAvRef` (l. 90) — Version d'avant retenue pour le modèle affiché : choisie à la main, sinon celle de ⚖ Comparaison de versions, sinon gardée
- `capAvRefNom` (l. 96) — Nom affiché de la version d'avant. @param {object} r @returns {string}
- `capAvChoisir` (l. 102) — Choisit à la main la version d'avant : .capella et / ou .aird (Capella), .sysml / .kpar (SysML v2), fichiers UML / SysML v1
- `capAvLireFichiers` (l. 114) — Lit les fichiers d'une version d'avant choisie à la main et la retient.
- `capAvSvgs` (l. 146) — SVG du diagramme dans la version affichée et dans la version d'avant.
- `capAvIds` (l. 162) — Rend uniques les identifiants d'un SVG inséré dans la page (définitions, marqueurs, dégradés). @param {string} s @param {string} p - Préfixe
- `capAvObjets` (l. 173) — Objets dessinés d'un SVG : formes (classe « …-f »), liens (« …-l ») et étiquettes posées à part (« …-tb », data-symbole
- `capAvEcarts` (l. 202) — Écarts entre les objets d'avant et d'après : ajoutés, retirés, déplacés, redimensionnés, renommés, liens retracés. Un objet
- `capAvNom` (l. 261) — Nom lisible d'un objet : nom de l'élément (modèle affiché, sinon version d'avant), sinon texte dessiné de l'objet ou d'une autre
- `capAvBouton` (l. 276) — Bouton ⇄ de la barre de 🔲 Diagrammes. @returns {string} HTML
- `capAvBasculer` (l. 281) — Ouvre ou ferme l'affichage avant / après du diagramme ouvert.
- `capAvOuvrir` (l. 284) — Ouvre l'affichage avant / après sur le diagramme ouvert.
- `capAvFermer` (l. 290) — Ferme l'affichage avant / après.
- `capAvSuivre` (l. 296) — Le diagramme ouvert a changé (explorateur, liens) : l'affichage avant / après le suit.
- `capAvPlacer` (l. 299) — Place la surimpression sur la zone du dessin (à droite de l'explorateur). @param {HTMLElement} o
- `capAvRendre` (l. 306) — Dessine l'affichage avant / après du diagramme ouvert (barre, dessins, marques, liste).
- `capAvBarre` (l. 344) — Barre de l'affichage : mode, curseur, surbrillance, ◀ ▶, ajuster, version d'avant, diagrammes modifiés, fermer. @param {?object} ref
- `capAvListe` (l. 362) — Liste des écarts, par genre (les objets qui suivent leur conteneur sont comptés sous lui).
- `capAvDetail` (l. 377) — Détail d'un écart (décalage, nouvelle taille, ancien nom, éléments emportés). @param {object} e @returns {string}
- `capAvVue` (l. 389) — Pose la vue partagée (viewBox) sur les deux dessins et les marques.
- `capAvMarques` (l. 395) — Marques des écarts (boîtes colorées, ancienne place en pointillé et trait jusqu'à la nouvelle).
- `capAvAppliquer` (l. 415) — Applique le curseur : en fondu, opacités des écarts et glissement des formes déplacées ou redimensionnées (de leur boîte
- `capAvAjuster` (l. 453) — Ajuste la vue à tout le diagramme.
- `capAvAller` (l. 459) — Centre la vue sur un écart et le fait clignoter.
- `capAvAnimer` (l. 475) — Lance ou arrête l'animation aller-retour du fondu. @param {boolean} oui
- `capAvBrancher` (l. 484) — Branche les commandes (barre, curseur, molette, glisser, clics sur la liste et le dessin). @param {HTMLElement} o
- `capAvModifiesHtml` (l. 527) — Liste des diagrammes modifiés trouvés (sous la liste des écarts). @returns {string} HTML
- `capAvChercherModifies` (l. 536) — Cherche, par tranches, les diagrammes dont le dessin diffère de la version d'avant (texte du SVG).
- `capAvDepuisComparaison` (l. 560) — Ouvre un diagramme en ⇄ Avant / après depuis l'onglet 🔲 Diagrammes de ⚖ Comparaison de versions : la version comparée sert de
- `capAvTourneeHtml` (l. 573) — Groupe ⏮ i / n ⏭ ↩ de la barre quand les diagrammes viennent de ⚖ Comparaison de versions. @returns {string} HTML
- `capAvTourneeAller` (l. 582) — Diagramme précédent / suivant de la liste de la comparaison, ou retour à la comparaison. @param {string} k - « -1 », « 1 » ou « retour »

## 105-voisinage.js — 196 lignes

- `CAP_VSN_GENRES` (l. 11) — Couleurs des blocs par genre (fond, trait), en thème sombre et clair.
- `CAP_VSN_MAX` (l. 22) — Nombre de lignes dessinées par côté au plus (au-delà : renvoi à ≡ Vue Ligne).
- `capVsnCouleurs` (l. 28) — Couleurs du thème pour le dessin : texte, texte secondaire, fond, et genres des blocs.
- `capVsnPort` (l. 44) — Port ou pin façon Capella, centré sur (x, y), sur le bord gauche (`L`) ou droit (`R`) d'un bloc.
- `capVsnCoupe` (l. 65) — Coupe un texte trop long (points de suspension).
- `capVoisinageSvg` (l. 78) — Dessin ◎ Voisinage. Chaque ligne est un lien entre l'élément central et un voisin ; les lignes d'un même voisin, d'un même côté,
- `capVoisinageBarre` (l. 156) — Barre de la vue ◎ Voisinage : élément au centre (liste avec le nombre de liens), éléments visités, zoom, exports.
- `capVoisinageWire` (l. 176) — Branche une vue ◎ Voisinage rendue (barre de `capVoisinageBarre` et dessin de `capVoisinageSvg`).

## 106-diagramme-plan.js — 503 lignes

- `capPlanUid` (l. 26) — @returns {string} représentation ouverte dans la vue 🔲 ('' : aucune)
- `capPlanPop` (l. 32) — @returns {?Window} fenêtre séparée du plan, si elle est ouverte
- `capPlanZone` (l. 35) — @returns {?HTMLElement} volet du plan : dans la page, ou dans sa fenêtre séparée
- `capPlanAird` (l. 48) — Imbrication des formes d'un diagramme Capella, lue dans le .aird sans la visionneuse (gardée par .aird et par diagramme) : les nœuds
- `capPlanVues` (l. 84) — Formes d'un diagramme et leur imbrication graphique.
- `capPlanReel` (l. 116) — Élément du modèle désigné par un identifiant dessiné : Part → composant, implication sans nom → élément impliqué (102).
- `capPlanLigne` (l. 127) — Ligne du plan pour un élément.
- `capPlanLignesDe` (l. 136) — Lignes du plan pour une liste d'identifiants dessinés (un élément par ligne, triées par nom).
- `capPlanFiltrees` (l. 149) — Lignes affichées : celles du diagramme ouvert, filtrées par le champ de recherche (nom, type, couche). @returns {object[]}
- `capPlanCompo` (l. 163) — 🧩 Composition du diagramme : chaque élément sous celui qui le contient dans le dessin (composant › sous-composant ou fonction › ports),
- `capPlanConteneurs` (l. 196) — Conteneur graphique de chaque élément d'un diagramme (premier conteneur rencontré).
- `capPlanArbre` (l. 209) — 🌳 Arborescence du modèle réduite aux éléments du diagramme : chaque élément sous ses propriétaires nommés, à partir du
- `capPlanHtml` (l. 235) — Contenu du volet : en-tête (replier, nombre, 📋, ⬇, ⧉), filtre et regroupement, liste. @returns {string} HTML
- `capPlanMaj` (l. 299) — Met le plan à jour pour le diagramme ouvert. Sans effet si rien n'a changé (même diagramme, mêmes formes dessinées),
- `capPlanMarquer` (l. 321) — Repère dans le plan l'élément choisi (ligne encadrée, amenée à l'écran).
- `capPlanAller` (l. 334) — Clic sur un élément du plan : il est centré et mis en évidence dans le diagramme, et ouvert dans le panneau de détail.
- `capPlanExportLignes` (l. 348) — Lignes d'export : une ligne par diagramme et par élément (diagramme, type de diagramme, couche ou famille, élément, type, couche,
- `capPlanExporter` (l. 374) — Exporte les éléments des diagrammes par la fenêtre « Colonnes de l'export » (53) : colonnes au choix, informations
- `capPlanCopier` (l. 382) — 📋 Copie la liste affichée (élément, type, couche, conteneur dans le diagramme, identifiant) : texte tabulé et tableau, pour Excel ou Word.
- `capPlanSplit` (l. 400) — Séparateur entre la liste des diagrammes et le plan : glisser vers le haut agrandit le plan ; double-clic : hauteur par défaut.
- `capPlanRappel` (l. 415) — Rappel laissé dans la colonne de gauche pendant que le plan est dans sa fenêtre : titre et ⧈ pour le ramener. @returns {HTMLElement}
- `capPlanDetacher` (l. 426) — ⧉ Détache le plan dans une fenêtre séparée (une seule, ramenée au premier plan si elle existe) : le volet y est déplacé tel quel
- `capPlanRattacher` (l. 447) — ⧈ Ramène le plan dans la page (bouton du plan ou du rappel, fenêtre fermée) : le volet reprend sa place dans la colonne de gauche.
- `capPlanInit` (l. 462) — Branche le volet (une fois, à la création de la vue 🔲 : capDiagEnsure, 54) : clics, filtre, regroupement, séparateur, repère de l'élément c

## 107-variantes-graphes.js — 396 lignes

- `CAP_VAR_PAL` (l. 14) — Couleurs catégorielles des critères, dans un ordre fixe (clair, sombre) ; au-delà de huit critères : gris.
- `CAP_VAR_FN_MAX` (l. 19) — Nombre de fonctions montrées par bloc au plus (au-delà : « + n fonctions »).
- `CAP_VAR_LIENS_MAX` (l. 21) — Nombre d'échanges dessinés au plus (au-delà : non dessinés, nombre signalé).
- `CAP_VAR_CRIT_MAX` (l. 23) — Nombre de critères dessinés au plus dans 🔀 Critères → variantes.
- `capVarGrCouleurs` (l. 29) — Couleurs du dessin selon le thème : texte, fonds des composants et des fonctions, palette des critères.
- `capVarGrCouleurCrit` (l. 48) — Couleur d'un critère : sa place dans la liste des critères (ordre fixe), gris au-delà de la palette.
- `capVarGrCrits` (l. 58) — Critères cités par la propre marque d'un élément (restrictions simples, puis critères cités par les expressions).
- `capVarGrPastilles` (l. 75) — Pastilles de critères (texte blanc sur la couleur du critère).
- `capVarGrPresence` (l. 93) — Présence d'un élément dans les variantes : nombre de variantes qui le retiennent, commun, retenu par aucune.
- `capVarGrCouches` (l. 103) — Couches qui ont des composants nommés (ordre ARCADIA).
- `capVarArchiSvg` (l. 117) — Dessin 🧱 Blocs 150 % d'une couche : composants imbriqués, fonctions allouées, échanges ; variante choisie mise en avant.
- `capVarCriteresSvg` (l. 242) — Dessin 🔀 Critères → variantes : arbre des critères (groupés par paquet), liens vers les variantes qui les retiennent,
- `capVarGrZoom` (l. 320) — Barre de zoom et d'export des graphes (boutons lus par capVoisinageWire, 105).
- `capVarGraphesHtml` (l. 332) — Corps des onglets 🧱 Blocs 150 % et 🔀 Critères → variantes de capRenderVariants (103) : commandes, légende, dessin.
- `capVarGraphesWire` (l. 370) — Branche les onglets 🧱 / 🔀 : couche, variante, échanges, clics sur les critères et les variantes, zoom et export.

## 108-variantes-mbple.js — 407 lignes

- `CAP_MB_TECH` (l. 12) — Stéréotypes du profil MBPLE propres au modèle de variabilité (leurs éléments ne comptent pas parmi les éléments du 150 %).
- `CAP_MB_GENRES` (l. 14) — Genres de points de variation : clé = stéréotype, libellé affiché.
- `capMbLec` (l. 19) — Lecture UML / SysML v1 affichée, si elle existe. @returns {object|null} lecture du lecteur d'Arcature
- `capMbDispo` (l. 22) — Vrai si la lecture affichée porte une ligne de produits MBPLE (modèle de caractéristiques ou points de variation). @returns {boolean}
- `capMbDecode` (l. 30) — Décode les entités XML d'un texte (valeurs d'attributs lues brutes). @param {string} s @returns {string}
- `capMbApps` (l. 39) — Applications des stéréotypes du profil MBPLE, par élément stéréotypé : propriétés écrites (attributs ou éléments enfants
- `capMbExpression` (l. 57) — Corps d'une expression structurée de Cameo (« callExpressionSpecification » JavaScript, « lookupExpressionSpecification » de
- `capMbCorps` (l. 70) — Corps d'une OpaqueExpression (spécification d'une contrainte) : sa valeur, sinon le texte de ses éléments <body> lus dans le nœud.
- `capMbModele` (l. 79) — Modèle de caractéristiques, configurations et points de variation d'une lecture MBPLE (gardé dans _capAnaCache.mb).
- `capMbCondition` (l. 156) — Traduit une condition JavaScript de Cameo en restriction lisible par capVarExpr : « X ? "True" : "False" » → X,
- `capMbLisible` (l. 169) — Condition lisible : noms des critères (« Engine = Diesel ») à la place de leurs noms d'expression, ∧ ∨ ¬ pour ET, OU, NON.
- `capMbPresence` (l. 180) — Condition de présence d'un point de variation «ExistenceVariationPoint» : son expression, la recherche d'Effectivity
- `capVarMbple` (l. 198) — Source MBPLE pour capVarCompute (103) : critères (caractéristiques booléennes, littéraux des énumérations), variantes
- `capMbChoix` (l. 221) — Ensemble des critères choisis par une configuration (minuscules, comme capVarCompute). @param {object} M @param {object} c - Configuration @
- `capMbValeur` (l. 230) — Évalue une expression de valeur de Cameo pour une configuration : chaîne « C1 ? "v1" : C2 ? "v2" : "" », « if (C) "a" else "b" »,
- `capMbVpValeur` (l. 254) — Valeur qu'un point de variation donne dans une configuration : présence (✔ / ✖), élément choisi par la table de valeurs,
- `capMbLien` (l. 268) — Lien vers un élément de la lecture (panneau de détail). @param {string} id @param {string} [nom] @returns {string} HTML
- `capMbCellule` (l. 271) — Valeur d'une caractéristique dans une configuration, mise en forme (✔ / · pour un booléen, littéral, nombre). @returns {string} HTML
- `capMbFmHtml` (l. 282) — Onglet 🌳 Modèle de caractéristiques : arbre des groupes et caractéristiques (genre, alternatives) × configurations, puis
- `capMbOcl` (l. 307) — Évalue une contrainte OCL simple du modèle de caractéristiques sur une configuration : chemins « self.a.b », nombres, littéraux,
- `capMbVpHtml` (l. 336) — Onglet ◇ Points de variation : chaque point (genre, éléments, propriété, condition, caractéristiques qui l'impactent) et la
- `capMbChecks` (l. 354) — Contrôles propres à une ligne de produits MBPLE (ajoutés à ceux de 🎚 Variantes) : conditions illisibles ou non déduites,
- `capMbCritPoints` (l. 374) — Nombre de points de variation qu'impacte la caractéristique d'un critère (booléenne, ou énumération d'un littéral).
- `capMbModifies` (l. 377) — Éléments modifiés par un point de variation de valeur (surlignés en jaune dans 🔲 Diagrammes). @returns {Set<string>}
- `capVarSurlignageHtml` (l. 384) — Choix de la variante à surligner dans la barre de 🔲 Diagrammes (modèle lu par un lecteur, variantes disponibles).
- `capVarSurligner` (l. 397) — Applique le surlignage d'une variante au dessin d'une vue : classes var-hl-abs (absent), var-hl-pres (présent, variable),

## 109-indicateurs-transverses.js — 144 lignes

- `CAP_IND_FAMS` (l. 9) — Familles de CAP_DR_FAMS (45) retenues pour les taux de complétude d'un modèle Capella.
- `CAP_IND_HORS` (l. 11) — Types écartés des taux de complétude : paquetages, éléments techniques ou portés par un autre (régions, transitions, parts…).
- `CAP_IND_HORS_LECT` (l. 13) — Types écartés pour les autres formats (lecteurs d'Arcature) : racines, relations, extrémités, occurrences, types ReqIF…
- `capIndCategories` (l. 22) — Éléments retenus pour les taux de complétude, rangés par catégorie : familles de types (Capella, hors fonctions
- `capIndDecrit` (l. 46) — Vrai si un élément porte une description non vide (texte, balises HTML retirées).
- `capIndSurDiagramme` (l. 52) — Éléments représentés sur au moins un diagramme (null si aucun diagramme n'est disponible : .aird non chargé…).
- `capIndVisibleDiagramme` (l. 55) — Éléments visibles sur au moins un diagramme Capella (masqués ou filtrés exclus, 102) ; null sans .aird ou hors Capella.
- `capIndCommentaires` (l. 61) — Commentaires de 💬 Revue du projet ouvert (ceux d'un autre projet sont écartés).
- `capIndComparaison` (l. 68) — Éléments du rapport de ⚖ Comparaison de versions (null sans version comparée) ; les différences sont calculées
- `capIndDashCatalog` (l. 85) — Ajoute au catalogue du 📐 tableau de bord les indicateurs transverses (revue, check-lists, comparaison, complétude).

## 11-sauvegarde-toolbar-init.js — 207 lignes

- `applyDepth` (l. 43) — Applique la profondeur d'exploration du graphe (bornée entre 1 et 10),
- `rmLayoutLabel` (l. 55) — Affiche la disposition courante (S.layout) sur le bouton du menu Disposition de la barre 2.
- `openHelpModal` (l. 94) — Ouvre la fenêtre d'aide, éventuellement sur un onglet donné.
- `positionOverlay` (l. 189) — Positionne #capella-overlay sous #toolbar en lisant sa hauteur réelle.

## 110-matrice-exports.js — 282 lignes

- `CAP_MX_HTML_ALERTE` (l. 8) — Au-delà de ce nombre de cellules, la page HTML de la matrice demande confirmation (fichier lourd).
- `CAP_MX_IMG_MAX` (l. 10) — Au-delà de cette taille (px), l'image PNG de la matrice est réduite (limite des navigateurs) : le SVG garde tout.
- `capMxMarqueDoc` (l. 20) — Marque d'une relation pour un document à fond blanc : forme dessinée par `capMxSvg` (91), ou texte dans la couleur choisie (sans
- `capMxCelluleDoc` (l. 33) — Contenu d'une cellule pour les exports : marque de la relation (ou petites marques de chaque relation), nombre de liens, ou fond
- `capMxBulleDoc` (l. 51) — Infobulle d'une cellule : liens, une ligne par relation et par sens (« ligne → colonne : relation »).
- `capMxCouleurGroupe` (l. 60) — Couleur de la bande d'un groupe (couche ou famille quand la matrice est groupée ainsi, gris sinon). @param {object} X @param {string} gk @re
- `capMxEnteteDoc` (l. 66) — En-tête des exports : onglet, modèle, date, taille, critères (types, relations, sens). @param {object} X @returns {{titre:string, sous:strin
- `capMxDocHtml` (l. 83) — Page HTML autonome de la matrice affichée, présentée comme la vue : bandes des groupes de colonnes, lignes de groupe, noms de
- `capMxHtmlTelecharger` (l. 184) — Télécharge la page HTML de la matrice (`capMxDocHtml`) ; au-delà de `CAP_MX_HTML_ALERTE` cellules, demande confirmation.
- `capMxImageSvg` (l. 196) — Image de la matrice affichée, entière (pas seulement la partie visible), au dessin de la vue, sur fond blanc : titre, critères,
- `capMxImage` (l. 272) — Image de la matrice : téléchargement SVG ou PNG, ou copie PNG dans le presse-papiers (demandée pendant le clic). Une image très

## 12-dialogues.js — 152 lignes

- `capDlg` (l. 27) — Affiche une boîte de dialogue modale et renvoie la réponse.
- `capConfirm` (l. 70) — Demande une confirmation (remplace `confirm`).
- `capAlert` (l. 77) — Affiche un message à acquitter (remplace `alert`). Peut être appelée sans `await`.
- `capPrompt` (l. 85) — Demande une saisie (remplace `prompt`).
- `capToast` (l. 96) — Notification brève en bas de la fenêtre (disparaît seule) : confirmation d'une action, petit avertissement.
- `capChoixModele` (l. 116) — Fenêtre de choix du modèle à ouvrir quand un dossier en contient plusieurs (📁 dossier du projet : .capella de 54, UML / SysML v1

## 13-accessibilite.js — 83 lignes

- `CAP_A11Y_CLICK` (l. 9)
- `CAP_A11Y_NATIVE` (l. 10)
- `capA11yPicto` (l. 16) — Vrai si un texte ne contient aucune lettre ni chiffre (pictogrammes, symboles, espaces seulement).
- `capA11yName` (l. 22) — Nom accessible court tiré d'une info-bulle : sa première partie (avant « — », « : », « ; », une parenthèse ou un retour à la ligne), 60 cara
- `capA11yNative` (l. 28) — Vrai si un élément est déjà atteignable au clavier par nature (contrôle natif) ou par un rôle posé ailleurs.
- `capA11yEquip` (l. 33) — Équipe un élément cliquable : rôle, tabulation, nom accessible, état enfoncé.
- `capA11yPressed` (l. 42) — Reflète la classe .active d'un bouton à bascule dans aria-pressed (seulement s'il en a eu une).
- `capA11yFix` (l. 50) — Passe sur une zone du document : commandes cliquables, icônes décoratives.

## 14-profil-controles.js — 180 lignes

- `CAP_CHK_PARAMS` (l. 11) — Seuils réglables : clé, libellé, valeur par défaut, vue concernée (clé de CAP_NAV_ITEMS).
- `CAP_CHK_SEV` (l. 17) — Gravités : clé, pictogramme, libellé.
- `CAP_CHK_POIDS` (l. 18)
- `CAP_CHK_VIEWS` (l. 21) — Vues dont les contrôles sont connus d'avance (clé de CAP_NAV_ITEMS → sections). Les vues qui bâtissent leurs
- `CAP_CHK_REGLES_OFF` (l. 35) — Règles des lecteurs d'Arcature désactivées par défaut (réactivables par leur case dans Σ Répartition par règle, 88) :
- `capChkRegleOn` (l. 41) — Une règle d'un lecteur d'Arcature (code d'un diagnostic) est-elle active ? Choix du profil, sinon défaut (`CAP_CHK_REGLES_OFF`).
- `capChkRegleSet` (l. 47) — Active ou désactive une règle d'un lecteur d'Arcature, enregistre le profil et rafraîchit 💚 santé, accueil et vue affichée.
- `capChkSave` (l. 56) — Enregistre le profil dans la page (bloc `cap-checks`, repris par la 💾 Page HTML).
- `capChkParam` (l. 63) — Valeur d'un seuil (profil, sinon défaut). @param {string} k - Clé de CAP_CHK_PARAMS @returns {number}
- `capChkSev` (l. 67) — Gravité d'un contrôle : celle du profil, sinon la gravité d'origine portée par sa section (`sev`), sinon ⚠.
- `capChkPoids` (l. 70) — Poids d'une gravité dans le score 💚 : celui du profil (`poids`), sinon l'origine `CAP_CHK_POIDS`. @param {string} sev - Gravité @returns {n
- `capChkOff` (l. 73) — Vrai si le profil désactive un contrôle. @param {string} title - Titre @returns {boolean}
- `capChkFilter` (l. 79) — Sections de contrôles conservées par le profil (contrôles activés), gravité renseignée (`sev`).
- `capChkSeen` (l. 84) — Note les contrôles affichés par une vue (catalogue des vues sans fonction de contrôles).
- `capChkCatalog` (l. 92) — Catalogue des contrôles connus : par vue, titre, info-bulle, gravité d'origine et nombre de lignes actuel.
- `capChkSet` (l. 106) — Applique un profil (fichier ⚙, 📄 projet, import) puis rafraîchit l'affichage.
- `capChkRefresh` (l. 117) — Rafraîchit ce qui dépend du profil : valeurs du tableau de bord, vue affichée (et tous les calculs si un seuil a changé :
- `capChkDialog` (l. 126) — Fenêtre 🩺 Profil de contrôles : par vue, chaque contrôle (activé, gravité, nombre actuel, coût dans le score 💚 ; tri par coût), seuils, po

## 20-capella-chargement.js — 1201 lignes

- `CAP_LAYERS` (l. 4)
- `CAP_NS_LAYER` (l. 12)
- `CAP_ANCESTOR_KW` (l. 13)
- `CAP_ATTR_KEYS` (l. 14)
- `CAP_TECHNICAL_TYPES` (l. 15)
- `CAP_PKG_TYPES` (l. 16)
- `CAP_TYPE_ICON` (l. 17)
- `capBuildPageHtml` (l. 36) — Construit le HTML de la page actuelle (tout le HTML/CSS/JS de l'application), fichier
- `capSourcesNoter` (l. 139) — Retient les fichiers d'une lecture SysML / UML en cours (appelée par 87 et 88) ; gardés si elle aboutit (capSysmlAppliquer).
- `capLangB64` (l. 141) — Lit un fichier en base 64. @param {Blob} f @returns {Promise<string>}
- `capLangEtat` (l. 146) — État complet de la page à transmettre lors d'un changement de langue.
- `capLangRestaurer` (l. 167) — Rejoue l'état transmis par un changement de langue, une fois la page chargée : modèle (amorçage de la page enregistrée, ou lecture
- `capPageFileName` (l. 187) — Nom de fichier proposé pour la page sauvegardée (celui de la page de projet ouverte, s'il y en a une).
- `capSaveFullPage` (l. 189) — Sauvegarde la page en la téléchargeant (dossier Téléchargements du navigateur).
- `capSaveWrite` (l. 202) — Écrit la page dans le fichier d'enregistrement direct, après avoir copié la version précédente
- `capSavePageDirect` (l. 213) — Enregistre la page directement dans un fichier choisi une fois (API File System Access d'Edge/Chrome),
- `capEsc` (l. 245) — Échappe les caractères HTML spéciaux pour un affichage sûr. @param {string} s
- `CAP_FORMATS` (l. 261) — Formats de modèles ouverts par Arcalyse : clé, libellé, pictogramme, couleur de la pastille de format (couleurs du logo), extensions du
- `CAP_FMT_PAGE` (l. 295) — Pastille du projet de travail (page HTML enregistrée), aux côtés des formats.
- `CAP_ASTUCES` (l. 298) — 💡 « Bon à savoir » de l'écran d'ouverture : f = format concerné (clé de CAP_FORMATS, ou `page`), t = texte (extensions entre
- `capFormatAbsentMsg` (l. 312) — Message pour un fichier d'un format que cette version (réduite à un format) ne lit pas.
- `capEditionNom` (l. 316) — Nom de la version : format embarqué (version réduite) ou version complète. @returns {string}
- `capFormatsDispo` (l. 318) — Formats dont le lecteur est embarqué dans la page. @returns {object[]}
- `capFormatsExt` (l. 320) — Extensions (sans point) des fichiers modèles acceptés. @returns {string[]}
- `capFormatsAccept` (l. 322) — Valeur de l'attribut accept des sélecteurs de modèle. @returns {string}
- `capFormatsTypes` (l. 325) — Types du sélecteur à accès direct (showOpenFilePicker) : en tête « Tous les modèles » (toutes les extensions réunies, choisi d'office :
- `capFormatsLibelle` (l. 332) — Formats et extensions en clair : « Capella (.capella, .melodymodeller, .xml) · SysML v2 (.sysml, .kpar) ». @returns {string}
- `capFmtTxt` (l. 334) — Texte d'une carte ou d'une astuce : échappé, extensions notées entre accents graves rendues en code. @param {string} s @returns {string} HTM
- `capFmtPuce` (l. 336) — Pastille de format : point de couleur et nom. @param {{l:string, c:string}} f - Format (ou CAP_FMT_PAGE) @param {string} [cls] - Classe en p
- `capFormatsCartesHtml` (l. 338) — Cartes de l'écran d'ouverture, une par format embarqué : quoi ouvrir, ce que l'on obtient, boutons. @returns {string} HTML
- `capAstuces` (l. 351) — Astuces des formats embarqués. @returns {{f:string, t:string}[]}
- `capAstuceMontrer` (l. 353) — Affiche l'astuce courante (pastille, texte, points, rang) dans #cw-astuces.
- `capAstucesBrancher` (l. 368) — Branche le défilement des astuces (toutes les 7 s ; arrêté au survol, au focus, quand l'écran d'ouverture est masqué ou si le
- `capFormatsPoser` (l. 385) — Pose les formats acceptés sur les sélecteurs, les cartes de format et les astuces de l'écran d'ouverture (au chargement de la page,
- `capAideFiltrer` (l. 392) — Version réduite à un format (CAP_EDITION) : masque dans l'aide les onglets et sections d'un format absent (attribut `data-hfmt`).
- `capFormatsChoisir` (l. 403) — Bouton « Fichier… » d'une carte de format : sélecteur filtré sur ce format (plusieurs fichiers pour SysML v2 et UML : .sysml d'un
- `capFormatsOuvrir` (l. 427) — Ouvre les fichiers choisis par une carte de format : un seul fichier par capLoadFile (avec son accès direct, pour le 🔄 suivi),
- `capLoadFile` (l. 444) — Charge un fichier modèle (depuis l'explorateur ou un glisser-déposer) : aiguille vers le lecteur du format, vérifie
- `capApplyXmlDoc` (l. 502) — Remplace le modèle affiché par un document XML Capella déjà analysé : vide les caches,
- `capReplaceConfirm` (l. 540) — Demande confirmation avant de remplacer le modèle affiché par un autre fichier : le travail non enregistré
- `capReplacePreOk` (l. 569) — @returns {boolean} vrai si le remplacement du modèle vient d'être confirmé avant le sélecteur (la confirmation est consommée)
- `capShowWelcome` (l. 575) — Affiche ou masque l'écran d'accueil. Quand un modèle est déjà chargé, l'écran
- `capWelcomeStatus` (l. 588) — Affiche un message d'état (chargement, erreur) dans la zone de dépôt.
- `capUpdateWelcome` (l. 594) — Synchronise l'écran d'accueil avec l'état de chargement (appelé au démarrage,
- `XSI_NS` (l. 666)
- `capXType` (l. 668) — Lit l'attribut xsi:type d'un élément XML Capella (plain ou namespacé).
- `capTName` (l. 670) — Extrait le nom court du type (après ':') depuis xsi:type. Ex: 'pa:PhysicalComponent' → 'PhysicalComponent'.
- `capXId` (l. 672) — Lit l'ID d'un élément XML Capella (attribut plain 'id' ou xmi:id namespacé).
- `capXName` (l. 674) — Lit l'attribut 'name' d'un élément XML Capella.
- `capResolveLayer` (l. 679) — Détermine la couche ARCADIA (OA/SA/LA/PA/EPBS/Shared) d'un élément
- `capGetAttrs` (l. 685) — Extrait les attributs pertinents d'un élément XML Capella (définis dans CAP_ATTR_KEYS).
- `capBuildTree` (l. 696) — Construit récursivement l'arbre d'éléments Capella depuis le XML.
- `capRunBulk` (l. 722) — Exécute fn en mode chargement groupé puis reconstruit une fois le panneau (qui reconstruit l'arborescence).
- `capBuildTypeRegistry` (l. 732) — Construit capTypeRegistry : {type → {count, layer, checked}} depuis capAllElements.
- `capApplyPanelOnLoad` (l. 752) — Appelée après le chargement Capella : configure le panneau gauche RM.
- `capInjectToArbo` (l. 827) — Injecte les éléments Capella dans MODEL.elements pour qu'ils apparaissent
- `capInjectCapellaRelsToCriteria` (l. 932) — Ajoute les types de relations Capella (PC NODE→PC NODE, etc.) dans RCFG
- `capInjectLinksToModel` (l. 974) — Calcule les liens Capella via capComputeLinks() et les injecte dans MODEL.relations
- `capFilterArboToLinked` (l. 1021) — Filtre MODEL.elements pour ne conserver que les éléments _capella référencés
- `capInjectChainsToModal` (l. 1059) — Calcule les chaînes (FunctionalChain, OperationalProcess, PhysicalPath)
- `capRenderCurrentView` (l. 1115) — Dispatche le rendu vers la vue Capella active (cards/table/tree/links/chains/physlink).
- `capUpdateStatChips` (l. 1191) — Met à jour les puces de comptage de la sous-barre (total, puis par couche OA/SA/LA/PA/EPBS/Shared d'un modèle Capella ou par

## 21-capella-vues-base.js — 1633 lignes

- `capGroupesExplo` (l. 8) — Groupes de l'Explorateur (barre latérale des types, 🃏 Cartes, puces de répartition, boutons de filtre), dans l'ordre
- `capGroupeExplo` (l. 19) — Groupe d'un élément dans l'Explorateur : sa couche (Capella) ou sa famille (« ? » s'il n'en a pas).
- `capGroupesBoutons` (l. 24) — Redessine les boutons de filtre par groupe de la barre (couches ou familles selon le format) ; « Tous » si le groupe choisi n'existe plus.
- `capRenderSidebar` (l. 40) — Rend la sidebar : liste des types par couche (Capella) ou par famille (SysML, UML, ReqIF), avec cases à cocher.
- `capGetFiltered` (l. 99) — Retourne capAllElements filtré par types activés, couche et texte de recherche.
- `CAP_CARDS_MAX` (l. 111) — Nombre de cartes par page (une page plus longue rend l'affichage lent).
- `capCardsPager` (l. 121) — Barre de pages de 🃏 Cartes : ◀ précédente, numéro de page, éléments affichés, suivante ▶.
- `capRenderCards` (l. 130) — Rend la vue Cartes : cartes groupées par couche ARCADIA (Capella) ou par famille (SysML, UML, ReqIF), filtrées, par pages de CAP_CARDS_MAX.
- `CAP_TABLE_BUILTIN_COLS` (l. 179) — Colonnes affichées par défaut (Name en premier ; Couche, Type et Human Type restent proposées dans ⊞ Colonnes).
- `capTableRicheOn` (l. 189) — Vrai si la colonne Description s'affiche en texte riche. @returns {boolean}
- `capTableRicheReplis` (l. 196) — Cellules en texte riche du ▤ Tableau : celles dont le contenu dépasse la hauteur de la cellule (9 lignes) reçoivent un fondu et un
- `capTableIconesOn` (l. 209) — Vrai si la colonne Name montre l'icône de chaque élément (reprise dans la page HTML exportée). @returns {boolean}
- `capTableIcoHtml` (l. 211) — Icône d'un élément pour une cellule du ▤ Tableau (vide si 🔣 Icônes est désactivé ou l'icône inconnue). @param {object} el @returns {string}
- `capGetAllRawAttrKeys` (l. 222) — Calcule dynamiquement la liste de TOUS les noms d'attributs présents dans capAllElements
- `capGetParentIndex` (l. 235) — Construit l'index de containment du modèle Capella depuis le XML brut :
- `capGetMetachainMetaclasses` (l. 258) — Retourne la liste des "Metaclass" (types Capella) disponibles au démarrage d'une étape :
- `capGetElementById_` (l. 279) — Retrouve un élément Capella par son identifiant XML. S'appuie sur un index id → élément
- `capRefIndex_` (l. 295) — Index des références portées par un attribut : pour les éléments d'un type donné, associe
- `capParseAttrRefs_` (l. 313) — Découpe la valeur brute d'un attribut XML en liste d'IDs candidats (gère les attributs
- `capGetAttrRefProperties` (l. 321) — Détecte, pour un Metaclass donné, les attributs XML bruts dont la valeur référence
- `capGetViaIntermediateProperties` (l. 354) — Détecte le pattern "navigation via élément intermédiaire" : un type X (différent du
- `capGetOwnerProperties` (l. 392) — Détecte tous les types d'ANCÊTRES réellement rencontrés en remontant le containment XML
- `capGetIncomingRefProperties` (l. 422) — Détecte les RÉFÉRENCES ENTRANTES : pour un metaclass M, trouve tous les types X dont un
- `capGetMetachainProperties` (l. 457) — Retourne toutes les Properties navigables depuis un Metaclass : valeurs terminales,
- `capComputeMetachainProperties_` (l. 471) — Calcule (sans cache) les Properties navigables depuis un Metaclass — voir capGetMetachainProperties.
- `capResolveStep` (l. 565) — Exécute UN pas de navigation (une Property) à partir d'un élément capAllElements donné.
- `capExtractValue` (l. 626) — Extrait une valeur terminale "simple" d'un élément capAllElements (Name, ID, Type,
- `capResolveMetachain` (l. 642) — Exécute une chaîne de Properties (metachain) à partir d'un élément. Le 1er pas n'est
- `capTableGetValArray` (l. 666) — Retourne TOUJOURS un tableau de valeurs pour une colonne donnée (même les colonnes à valeur
- `capTableGetVal` (l. 703) — Retourne la valeur d'une colonne sous forme de string unique (jointe par ', ' si plusieurs
- `capTableColLabel` (l. 708) — Libellé humain affiché en en-tête pour une colonne donnée.
- `capBuildTableToolbar` (l. 723) — Construit la barre d'outils au-dessus du tableau Capella : bouton de sélection des
- `capRefreshColPickerList` (l. 845) — Reconstruit uniquement la liste interne du menu ⊞ Colonnes (#cap-colpicker-list),
- `capApplyColResize` (l. 923) — Ajoute une poignée de redimensionnement sur le bord droit d'un <th> du tableau Capella.
- `capRenderCustomColStepRow` (l. 953) — Construit une ligne du metachain : <select> Metaclass + <select> Property + suppression.
- `capRenderCustomColPanel` (l. 1019) — Reconstruit entièrement le panneau : recalcule le metaclass imposé de chaque ligne à partir
- `CAP_PP_MAX_CHIPS` (l. 1046)
- `CAP_PP_MAX_OPTS` (l. 1047)
- `capPpCapAdapter` (l. 1052) — Adaptateur de l'aperçu pour le ▤ Tableau Capella (capAllElements, moteur cap…).
- `capPpTrace` (l. 1071) — Déroule le chemin pas à pas depuis un élément, en gardant chaque niveau intermédiaire
- `capPpHasResult` (l. 1090) — Indique si un élément donne un résultat non vide pour le chemin (cellule remplie).
- `capPpRender` (l. 1101) — Rend la zone « 👁 Aperçu en direct » d'un panneau de colonne par chemin : choix de
- `capPpRenderBody` (l. 1170) — Rend le corps de l'aperçu : remplissage estimé sur le type de départ, puis le chemin
- `capOpenCustomColPanel` (l. 1241) — Ouvre le panneau latéral de construction de colonne personnalisée (Metachain Navigation).
- `capCloseCustomColPanel` (l. 1266) — Ferme le panneau latéral d'édition de colonne Metachain de la vue Tableau.
- `capSaveTableView` (l. 1307) — Sérialise la configuration actuelle de la vue Tableau Capella (colonnes visibles, colonnes
- `capLoadTableView` (l. 1329) — Charge une configuration de vue Tableau Capella précédemment sauvegardée et l'applique.
- `capRenderTable` (l. 1348) — Rend intégralement la vue Tableau Capella : barre d'outils (colonnes, colonne perso,
- `capRenderTableBodyOnly` (l. 1357) — Reconstruit uniquement le <thead>/<tbody> du tableau Capella (pas la toolbar ni le menu
- `CAP_TREE_LIST_MAX` (l. 1490)
- `capRenderTree` (l. 1496)
- `capTreeExpandLevel` (l. 1521) — Déplie l'arbre de 🌳 Arborescence jusqu'à un niveau donné et replie le reste.
- `capRenderTreeBody` (l. 1533) — Rend le contenu de 🌳 Arborescence selon l'affichage : arbre (avec une recherche : résultats et leurs
- `capRenderTreeNode` (l. 1581) — Rend récursivement un nœud de l'arborescence Capella.

## 22-capella-liens.js — 195 lignes

- `CAP_LINK_SECTIONS` (l. 2)
- `CAP_LINK_GROUPS` (l. 41) — Groupes de relations affichés dans la barre de la vue 🔗 Liens (ordre d'affichage).
- `capComputeLinks` (l. 54) — Extrait et résout toutes les relations Capella depuis le XML :

## 23-chaines.js — 580 lignes

- `CAP_CHAIN_COLORS` (l. 2)
- `CAP_CHAIN_LABELS` (l. 3)
- `CAP_ACTOR_TYPES` (l. 4)
- `CAP_CHAIN_ARCH` (l. 5)
- `CAP_CHAIN_KIND` (l. 9) — Couleurs des boîtes, reprises des diagrammes Capella : bleu = élément porté par un acteur,
- `capIsActorEl` (l. 29) — Indique si un composant XML est un acteur (attribut actor="true" des versions récentes
- `capBuildFunctionAllocationIndex` (l. 41) — Construit l'index fonction → composant allocataire à partir des ComponentFunctionalAllocation
- `capComputeChains` (l. 59) — Extrait les chaînes (FunctionalChain, OperationalProcess, PhysicalPath) sous forme de GRAPHE
- `capChainLayout` (l. 179) — Calcule une disposition en couches (Sugiyama simplifié) d'un graphe de chaîne :
- `capWrapLines` (l. 255) — Découpe un nom en lignes pour l'affichage dans une boîte.
- `capChainDiagramSvg` (l. 269) — Produit le diagramme SVG d'une chaîne dans le style Capella (haut → bas) : boîtes bleues
- `capChainsFiltered` (l. 381) — Retourne les chaînes après application des filtres de type et de catégorie ARCADIA,
- `capChainFnCount` (l. 390) — Nombre de fonctions (ou de composants pour un Physical Path) impliquées dans la chaîne.
- `capChainIsEmpty` (l. 392) — Vrai si la chaîne est vide : aucune fonction (ou composant) ni échange impliqué.
- `capChainEmptyOk` (l. 394) — Vrai si la chaîne passe le filtre de contenu (toutes / non vides / vides).
- `CAP_CHAIN_LAYER_ORDER` (l. 395)
- `capChainLayerInfo` (l. 397) — Libellé et couleurs d'une catégorie ARCADIA de chaîne ('?' = non classée).
- `capChainLayerBadge` (l. 401) — Badge coloré de catégorie ARCADIA (OA, SA, LA, PA…).
- `capRenderChains` (l. 408) — Rend la vue Chaînes : filtres (type + catégorie ARCADIA), légende et bascule entre les
- `capRenderChainCards` (l. 455) — Construit le HTML des cartes de chaînes, regroupées par catégorie ARCADIA
- `capChainCardBody` (l. 486) — Rend le contenu d'une carte ouverte : entrées/sorties, diagramme et table des échanges.
- `capChainInfo` (l. 527) — ℹ Infos d'une chaîne dans le panneau de détail (comme pour un diagramme) : type, couche, nombre de fonctions
- `capWireChainCards` (l. 559) — Attache l'ouverture/fermeture des cartes (rendu paresseux du diagramme) et la navigation.

## 24-chaines-export.js — 817 lignes

- `CAP_CHAIN_TAG` (l. 7)
- `capTextW` (l. 14) — Estime la largeur d'un texte SVG (police sans-serif) pour dimensionner les cartouches.
- `capSafeFileName` (l. 20) — Nom de fichier sûr (sans caractères interdits sous Windows).
- `capChainFramedSvg` (l. 29) — Construit le diagramme d'une chaîne encadré, prêt à l'export : cadre, cartouche d'onglet
- `capSvgToCanvas` (l. 111) — Rastérise un SVG autonome dans un canvas (fond blanc), avec une échelle bornée
- `capDownloadBlob` (l. 129) — Déclenche le téléchargement d'un Blob.
- `capCanvasBlob` (l. 140) — Convertit un canvas en Blob (PNG ou JPEG).
- `capChainExportOne` (l. 146) — Exporte une chaîne seule : 'png', 'svg' ou 'clip' (copie PNG dans le presse-papiers).
- `capChainExportStatus` (l. 163) — Affiche un message d'état dans la barre d'export des chaînes.
- `capChainExportTargets` (l. 171) — Chaînes visées par un export groupé : la sélection si elle existe, sinon toutes les chaînes filtrées
- `capPdfHexStr` (l. 182) — Encode une chaîne JavaScript en chaîne PDF UTF-16BE hexadécimale (<FEFF…>), pour les titres et signets.
- `capPdfBuild` (l. 194) — Écrit un PDF minimal (une image JPEG par page, signets de navigation), sans bibliothèque.
- `capCrc32` (l. 230) — Calcule le CRC-32 d'un tableau d'octets.
- `capZipBuild` (l. 240) — Écrit une archive ZIP non compressée (méthode « stored », noms UTF-8), sans bibliothèque.
- `capChainTables` (l. 271) — Tables d'une chaîne : fonctions (ou composants) impliquées et échanges impliqués,
- `capChainCsvText` (l. 293) — Texte CSV (séparateur « ; ») des deux tables d'une chaîne, pour Excel.
- `capChainAnnexPages` (l. 311) — Met en page (et dessine si demandé) les pages d'annexe d'une chaîne sur des canvas A4 paysage (~150 dpi) :
- `capChainPdfCover` (l. 384) — Dessine la page de garde / sommaire du PDF dans un canvas (texte natif, accents compris).
- `capChainExportBatch` (l. 414) — Export groupé des chaînes (sélection ou toutes les chaînes filtrées).
- `capChainExportHtml` (l. 459) — Rapport HTML autonome des chaînes (sans la vue Relation Map) : onglet Sommaire (tableau avec liens)
- `capChainExportBar` (l. 492) — Barre d'export de la sous-vue Diagrammes : sélection, options de mise en page, exports groupés.
- `capWireChainExport` (l. 521) — Branche les contrôles de la barre d'export et les cases à cocher des cartes.
- `capChainExportRefreshCount` (l. 539) — Met à jour le compteur de sélection et la case « Tout » sans re-rendre les cartes (garde les cartes ouvertes).
- `capRenderChainMap` (l. 550) — Rend la sous-vue « Relation Map » : liste des chaînes groupée par catégorie ARCADIA à gauche,

## 25-panneau-detail.js — 302 lignes

- `capOpenDetail` (l. 5) — Ouvre le panneau de détail (colonne droite de l'overlay) pour un élément Capella.
- `CAP_DESC_TAGS` (l. 135) — Balises gardées dans une description Capella mise en forme (les autres sont remplacées par leur contenu).
- `CAP_DESC_CSS` (l. 138) — Propriétés de style gardées (les couleurs de texte sont adaptées au thème ; fonds, positions et images retirés).
- `capSafeHtml` (l. 148) — Description Capella (HTML) prête à afficher : balises et attributs filtrés (aucun script, aucun gestionnaire
- `capDescSection` (l. 195) — Section « Description » du panneau de détail : la description mise en forme (aperçu), avec une bascule
- `capDescToggle` (l. 204) — Bascule Aperçu / code HTML d'une section « Description ». @param {HTMLElement} b - Bouton cliqué
- `capOpenDetailNode` (l. 211) — Ouvre le panneau de détail à partir d'un nœud de l'arborescence Capella.
- `CAP_ELEM_VIEWS` (l. 219)
- `capUpdateToolbarForView` (l. 225) — Met à jour les boutons actifs et les groupes de contrôles visibles
- `capShowView` (l. 257) — Affiche une vue Capella (bascule en mode capella si besoin).

## 26-rapports-html.js — 194 lignes

- `capReportCss` (l. 18) — Récupère les règles CSS de l'application utiles aux rapports (classes des vues d'interfaces, chaînes, contrôles).
- `capReportClean` (l. 33) — Nettoie un fragment HTML de l'application pour un fichier autonome : retire les appels au panneau de détail
- `capHtmlVuesChoix` (l. 45) — Choix des vues d'un export « ⬇ HTML (toutes les vues) » : fenêtre à cases (vues cochées sauf `off`, 🩺 Contrôles décoché par défaut).
- `capHtmlReport` (l. 69) — Construit et télécharge un rapport HTML autonome à onglets.

## 27-interfaces-calculs.js — 386 lignes

- `capArchLayerOf` (l. 8) — Couche ARCADIA d'un élément XML, déduite de l'architecture qui le contient.
- `capBuildIdMap` (l. 17) — Index id → élément XML, sur l'attribut plain « id » ET xmi:id (namespacé).
- `capCsvDownload` (l. 31) — Télécharge un CSV (séparateur « ; », BOM UTF-8 pour Excel).
- `capTableauTelecharger` (l. 44) — Télécharge un tableau dans le format demandé : CSV (point-virgule, UTF-8 avec BOM), classeur Excel, page HTML ou document Word.
- `capHtmlTableDownload` (l. 65) — ⬇ Tableau exporté en page HTML autonome (rapport de 26, sans ressource externe) : en-tête collant, tri par clic sur une colonne,
- `capMatrixBuild` (l. 84) — Construit une matrice composant × composant (N² des interfaces).
- `capFoldList` (l. 121) — Liste repliable d'éléments HTML séparés par des virgules : au-delà de `max`, le reste est masqué derrière « +N autres » (clic pour déplier /
- `capDiagHtml` (l. 133) — Rend un rapport de contrôles : sections repliables avec compteur et gravité, selon le 🩺 profil de contrôles (14) :
- `capDetLink` (l. 157) — Lien HTML cliquable ouvrant le panneau de détail d'un élément Capella.
- `CAP_PORT_ORIENTS` (l. 163) — Valeurs de l'attribut orientation d'un ComponentPort (OrientationPortKind).
- `CAP_ORIENT_STYLE` (l. 165) — Style d'affichage de chaque orientation de port (couleur, libellé, info-bulle).
- `CAP_CEX_DIRS` (l. 172) — Libellés des sens effectifs d'un Component Exchange.
- `capNormOrient` (l. 183) — Normalise l'orientation d'un port Capella : attribut absent (valeur par défaut EMF) → 'UNSET'.
- `capCexDirection` (l. 197) — Déduit le sens effectif d'un Component Exchange à partir des orientations de ses deux ports.
- `capComputeCompExchanges` (l. 216) — Calcule les Component Exchanges : pour chaque ComponentExchange, résout source/target
- `capAnaCopy` (l. 306) — Copie d'un tableau de résultats avec ses propriétés annexes (`allPorts`, `unallocCEs`…), pour qu'un appelant
- `capComputePhysLinks` (l. 314) — Calcule les Physical Links du modèle : pour chaque PhysicalLink, résout les deux

## 29-physical-link.js — 307 lignes

- `capRenderPhysLink` (l. 4) — Rend la vue Physical Link avec deux modes (≡ Ligne / ▣ Composant),

## 30-ports.js — 275 lignes

- `capOrientBadge` (l. 11) — Badge d'orientation / de direction d'un port (IN, OUT, INOUT, UNSET), version globale.
- `capComputePortLinks` (l. 22) — Collecte tous les ports du modèle et leurs liens d'allocation et d'échange :
- `capPortsTraceRows` (l. 82) — Construit les lignes de la table de traçabilité : une ligne par couple ComponentPort ↔ FunctionPort,
- `capPortsDiagSections` (l. 99) — Contrôles de cohérence entre les trois niveaux de ports et les allocations d'échanges.
- `capRenderPorts` (l. 146) — Rend la vue 🧩 Ports : table de traçabilité FP ↔ CP ↔ PP, cartes par composant et contrôles de cohérence.

## 31-analyses-traca-capacites.js — 339 lignes

- `CAP_ANA_LAYERS` (l. 8)
- `CAP_TRACE_CATS` (l. 10) — Catégories d'éléments pour la traçabilité, reconnues par le nom de type (toutes versions de Capella).
- `capTraceCatOf` (l. 27) — Catégorie de traçabilité d'un type Capella (ou null).
- `capAnaCtx` (l. 32) — Lit le contexte XML commun (tous les éléments, index des id, résolution de références) avec cache.
- `capAnaEl` (l. 42) — Description courte d'un élément XML pour l'affichage (id, nom, type, couche).
- `capAnaHuman` (l. 44) — Libellé lisible d'un type (Human Type si connu).
- `capComputeTrace` (l. 53) — Calcule les liens de réalisation (tous les types *Realization à source/cible, optionnellement les TransfoLink)
- `capTraceCoverage` (l. 86) — Tableau de couverture : pour chaque catégorie et chaque passage de couche (OA→SA, SA→LA, LA→PA, PA→EPBS),
- `capTracePaths` (l. 110) — Chemins de traçabilité descendants d'une catégorie : une ligne par chemin OA → … → EPBS
- `capRenderTrace` (l. 131) — Rend la sous-vue Traçabilité : couverture par catégorie × couche, chemins de traçabilité, liste des liens.
- `CAP_CAP_TYPES` (l. 206)
- `capComputeCapabilities` (l. 211) — Calcule capacités et missions : fonctions, chaînes, composants/acteurs impliqués (tout type *Involvement,
- `capRenderCapabilities` (l. 251) — Rend la sous-vue Capacités & missions : cartes par couche, matrice d'implication, contrôles de couverture.

## 32-analyses-etats-comparaison.js — 505 lignes

- `capComputeStates` (l. 6) — Calcule les machines à états : régions, états / modes / pseudo-états (imbrication comprise),
- `capStateChecks` (l. 53) — Contrôles d'une machine à états : régions sans état initial, états inatteignables, états sans issue,
- `capStateDiagramSvg` (l. 74) — Diagramme SVG d'une machine à états (disposition en couches, style proche de Capella) :
- `capRenderStates` (l. 138) — Rend la sous-vue Modes & états : diagrammes par machine, matrice de disponibilité des fonctions, contrôles.
- `capDiffInfoHtml` (l. 225) — Ligne d'informations d'une des deux versions de l'en-tête de ⚖ Comparaison.
- `capDiffInfoTexte` (l. 240) — Texte d'informations d'une des deux versions (en tête du rapport copié ou exporté).
- `capVersionInfos` (l. 256) — Informations d'une version, en une ligne : outil et version (Capella : commentaire en tête du fichier ; UML / SysML v1 : outil,
- `capVersionOutil` (l. 276) — Outil et version qui ont écrit une version du modèle : Capella (commentaire « Capella_Version_x.y.z » en tête du fichier, sinon
- `CAP_DIFF_VERS_MAX` (l. 296) — Nombre de versions choisies gardées dans la liste « Comparer avec ».
- `capDiffRetenir` (l. 302) — Garde une version choisie à la main dans la liste « Comparer avec » (une entrée par fichier et date).
- `capDiffVersions` (l. 314) — Versions que l'on peut comparer au modèle affiché : celles du 🔄 suivi du fichier (sur le disque non appliquée, avant la
- `capDiffPoser` (l. 331) — Place une version dans ⚖ Comparaison de versions.
- `capDiffDeuxVersions` (l. 343) — Les deux versions comparées, dans le sens affiché : lecture, document, date du fichier, outil et version, identifiant du
- `capDiffEcart` (l. 352) — Durée lisible entre deux dates. @param {number} ms - Écart en millisecondes @returns {string}
- `capDiffConstats` (l. 365) — Ce qui sépare les deux versions comparées (durée entre leurs fichiers, éléments communs) et les alertes : dates inversées,
- `capDiffConstatsHtml` (l. 385) — Ligne des constats et alertes, puis choix de la version à comparer parmi les versions connues (sous l'en-tête de ⚖ Comparaison).
- `capDiffIndex` (l. 401) — Indexe un document Capella pour la comparaison : pour chaque élément identifié, type, nom, parent,
- `capDiffCompute` (l. 428) — Compare deux index : éléments ajoutés, supprimés, modifiés (attributs, contenu, type) et déplacés (propriétaire).
- `capRenderDiff` (l. 462) — Rend la sous-vue Comparaison : chargement d'une autre version du modèle (ancienne / nouvelle, ⇄ pour inverser),

## 33-qualite-noms.js — 62 lignes

- `CAP_EN_VERBS` (l. 3) — Verbes anglais courants (forme de base) — sert à reconnaître un nom de fonction commençant par un verbe.
- `CAP_FR_VERBS` (l. 5) — Verbes français en -ir, -re, -oir (les verbes en -er sont reconnus par leur terminaison).
- `CAP_FR_ER_NOUNS` (l. 7) — Noms français en -er qui ne sont pas des verbes (faux positifs de la règle de terminaison).
- `CAP_VAGUE_VERBS` (l. 9) — Verbes jugés trop vagues pour décrire une fonction.
- `capSaveNameRules` (l. 17) — Mémorise les règles de nommage dans un bloc JSON de la page (repris par 💾 Page HTML).
- `capNameQuality` (l. 29) — Analyse la qualité rédactionnelle d'un nom de fonction : verbe en tête (infinitif en français, forme de base en anglais),
- `capFnNQ` (l. 58) — Diagnostic de nom d'une fonction, mis en cache (recalculé si les règles personnalisées changent). Fonctions racines ignorées.

## 34-fonctions.js — 760 lignes

- `capIsCompEl` (l. 3) — Indique si un élément XML est un composant, une entité ou un acteur (porteur d'allocations).
- `capCompAncestors` (l. 11) — Chaîne des composants englobants d'un composant, de la racine (le système) au parent direct.
- `capHtmlToText` (l. 28) — Convertit une description Capella (HTML) en texte brut avec retours à la ligne, sans exécuter de contenu.
- `capComputeFunctions` (l. 40) — Calcule l'inventaire des fonctions de toutes les couches (activités OA, fonctions SA/LA/PA) :
- `capFnMetrics` (l. 95) — Métriques d'une couche de fonctions (les pourcentages de traçabilité ne sont calculés que si la couche voisine est tracée).
- `capFnChecks` (l. 117) — Sections de contrôle qualité des fonctions (chaque règle ne s'applique que si le modèle suit la pratique concernée).
- `capFnAllocKind` (l. 165) — Nature de l'allocation d'une fonction.
- `capFnSubsystems` (l. 176) — Sous-systèmes d'une fonction : chemin des composants englobants sous le système (« A › B »),
- `CAP_FN_AK` (l. 181) — Libellés, icônes et couleurs des natures d'allocation (filtre, liserés, colonne du tableau).
- `capRenderFunctions` (l. 191) — Rend la vue ƒ Fonctions dans son conteneur : hiérarchie, tableau façon Excel, traçabilité, métriques,
- `capFnDossierHtml` (l. 656) — Dossier fonctionnel HTML autonome : un onglet par couche (sections numérotées et indentées : description,
- `capFillHeight` (l. 681) — Ajuste la hauteur des éléments marqués data-fill pour qu'ils occupent la fenêtre jusqu'en bas.
- `capAnaRecalc` (l. 691) — Vide les résultats en mémoire et relance la sous-vue de 🔬 Analyses affichée (bouton ↻ Recalculer).
- `capAnaRecalcPose` (l. 703) — Place le bouton ↻ Recalculer (#ana-recalc) au bout de la première barre de la sous-vue affichée de 🔬 Analyses
- `capAnaRecalcWatch` (l. 712) — Observe #ana-box : après chaque rendu d'une sous-vue, repose ↻ Recalculer. @param {HTMLElement} box - Conteneur #ana-box
- `capRenderFunctionsView` (l. 721) — Vue « ƒ Fonctions » (menu 🏗 Architecture ; famille ƒ Fonctions & échanges) : hiérarchie, tableau,
- `capFnGarder` (l. 738) — Garde l'état de la vue ƒ Fonctions (onglet, couche, filtres, recherche, colonnes, fonction choisie…) avant une 🔄 mise à jour
- `capRenderAnalyses` (l. 745) — Point d'entrée de la vue 🔬 Analyses : routage vers la sous-vue `capAnaSub` (choisie dans les menus ☰ ; ↻ Recalculer posé par `capAnaRecalcP

## 35-tableau-de-bord.js — 1298 lignes

- `CAP_DASH_PAL` (l. 3) — Palette catégorielle à ordre fixe (contrôlée pour le daltonisme), déclinée pour thèmes clairs et sombres.
- `CAP_DASH_AK` (l. 6) — Couleurs des natures d'allocation (identiques au filtre « Allocation » de ƒ Fonctions).
- `CAP_DASH_VIZ` (l. 8) — Représentations proposées selon la forme de l'indicateur : [clé, libellé, largeur, hauteur par défaut].
- `CAP_DASH_KIND` (l. 18) — Libellés courts des formes d'indicateurs (badges du catalogue).
- `capDashColor` (l. 24) — Couleur de la i-ème série dans la palette du thème courant (au-delà de 8 : gris « Autres »).
- `CAP_DASH_MOTS` (l. 29) — Mots-clés cachés des indicateurs (🔍 recherche du catalogue), par préfixe de clé : partie avant le premier point,
- `capDashNorm` (l. 71) — Normalise un texte de recherche du catalogue : sans accents ni casse, « 150 % » = « 150% », espaces réduites.
- `capDashMots` (l. 77) — Mots-clés cachés d'un indicateur : ceux de son préfixe, ceux des contrôles pour « chk.<x> », ceux de sa clé complète, puis
- `capDashTrouve` (l. 85) — Vrai si un indicateur répond à la recherche : chaque mot tapé, dans n'importe quel ordre, se trouve dans son libellé,
- `CAP_DASH_CAPELLA` (l. 89) — Préfixes de clés des indicateurs calculés par les moteurs de Capella (couches ARCADIA, fonctions, échanges…), retirés
- `CAP_DASH_CAPELLA_CLES` (l. 91) — Indicateurs génériques de préfixe Capella-seul… ou l'inverse : clés traitées à part.
- `capDashPourFormat` (l. 100) — Vrai si un indicateur a un sens pour le format du modèle ouvert : option `fmt` de `add` s'il la porte, sinon d'après
- `CAP_DASH_SANS_VALEUR` (l. 109) — Formes du catalogue sans valeur calculée (texte libre, diagramme, vue) : jamais grisées ni résumées.
- `capDashConnue` (l. 115) — Valeur d'un indicateur déjà calculée, sans la calculer.
- `capDashResume` (l. 123) — Résumé court de la valeur d'un indicateur pour le catalogue et Ctrl+K : nombre, taux, plage de taux, total — pour une
- `capDashCalculerFond` (l. 142) — Calcule en arrière-plan, par tranches courtes (la page reste réactive), les valeurs d'indicateurs du catalogue.
- `CAP_DASH_HIST_MAX` (l. 153) — Versions gardées au plus dans l'historique des indicateurs.
- `capDashHisto` (l. 155) — @returns {object[]} Historique des indicateurs [{date, nom, cle, v:{clé: valeur}}], du plus ancien au plus récent
- `capDashCleVersion` (l. 159) — Clé de la version du modèle affichée (gardée le temps du cache des analyses) : celle de 💚 Santé (fichier, éléments,
- `capDashHistoScalaire` (l. 170) — Valeur d'un indicateur gardée dans l'historique : nombre ou taux, sinon null.
- `capDashHistoNoter` (l. 176) — Note le relevé de la version affichée (même version : relevé remplacé ; au plus CAP_DASH_HIST_MAX versions).
- `capDashHistoPlanifier` (l. 188) — Calcule en arrière-plan les indicateurs chiffrés et note le relevé de la version affichée (une fois par chargement).
- `capDashPrecedent` (l. 198) — Relevé de la version précédente qui porte un indicateur (la plus récente des autres versions).
- `capDashDelta` (l. 206) — Écart avec la version précédente, sous la valeur d'un nombre ou d'un taux (couleur selon l'objectif s'il y en a un).
- `capDashTrendDraw` (l. 221) — 📈 Évolution d'un nombre ou d'un taux d'une version à l'autre (représentation « trend ») : courbe et valeurs.
- `CAP_DASH_PAL_MAX` (l. 235) — Indicateurs affichés au plus dans la recherche Ctrl+K du menu ☰.
- `capDashPalHtml` (l. 244) — Section « 📐 Indicateurs » de la recherche Ctrl+K du menu ☰ (41, 67) : indicateurs du catalogue trouvés par
- `capDashOuvrirIndicateur` (l. 265) — Ouvre le 📐 Tableau de bord en modification, l'indicateur choisi (Ctrl+K) placé en fin de page et réglé dans le
- `CAP_DASH_SIDE_W` (l. 267) — Largeur par défaut et bornes (px) du panneau de gauche du tableau de bord (catalogue et réglages d'un élément).
- `capDashSideW` (l. 270) — Largeur du panneau de gauche : celle réglée par l'utilisateur (`_capNav.dashSideW`, 💾 page et ⚙ Interface et vues), sinon par défaut.
- `capDashSideSplit` (l. 276) — Poignée entre le panneau de gauche et la grille : glisser pour régler la largeur (au plus 60 % de la vue), double-clic
- `capDashPct` (l. 292) — Taux arrondi d'éléments vérifiant un prédicat.
- `capDashIdDe` (l. 300) — Identifiant d'élément d'un objet compté par un indicateur (élément, fonction, échange, port… ou identifiant).
- `capDashIdsItems` (l. 306) — Éléments des lignes d'un contrôle 🩺 (HTML de capDiagHtml : premier élément cliquable de chaque ligne).
- `capDashCount` (l. 312) — Compte les éléments par clé (une ou plusieurs clés par élément) et trie par effectif décroissant.
- `capDashCatalog` (l. 323) — Catalogue de tous les indicateurs disponibles pour le modèle ouvert (fonctions, chaînes, interfaces,
- `capDashValue` (l. 486) — Valeur (mise en cache) d'un indicateur du catalogue ; null si le modèle ne contient pas la donnée.
- `capDashCut` (l. 499) — Échappe un texte et le tronque pour une étiquette de graphique.
- `capDashLevel` (l. 507) — Niveau d'un pourcentage : bon (≥ 90), à surveiller (≥ 50), faible.
- `capDashObjHtml` (l. 519) — Réglage de l'objectif d'un élément dans le panneau de gauche : seuils d'un taux (plus haut ou plus bas = mieux), ou
- `capDashCible` (l. 535) — Objectif d'un nombre (`w.obj` : {cible, sens:'max'|'min'}) : atteint ou non.
- `capDashCats` (l. 545) — Prépare les catégories d'une répartition : tri, limite d'affichage et regroupement en « Autres ».
- `capDashDetailOuvrir` (l. 560) — 🔎 Éléments derrière une valeur du tableau de bord (clic sur une barre, une part, une ligne ou un chiffre) : fenêtre
- `capDashVersTableau` (l. 593) — Ouvre une liste d'éléments dans un nouvel onglet de ▤ Tableau (lignes données, types présents).
- `capDashPorteeSet` (l. 615) — Éléments de la portée d'une page : ceux de la couche (Capella : celle de l'élément, sinon de son premier ancêtre rangé
- `capDashPorteeLib` (l. 631) — Libellé de la portée d'une page. @param {object} dash - Page @returns {string} Libellé ('' : tout le modèle)
- `capDashRestreindre` (l. 640) — Valeur d'un indicateur restreinte à une portée : nombres, taux et répartitions recomptés sur leurs éléments ; une
- `capDashValeurPage` (l. 658) — Valeur d'un indicateur pour une page (portée appliquée).
- `capDashPorteeSelect` (l. 665) — Liste « 🎯 Portée » de la barre du tableau de bord : tout le modèle, chaque couche (ou famille), l'élément choisi,
- `capDashClic` (l. 681) — Attributs d'une marque cliquable (catégorie qui porte des éléments).
- `capDashDraw` (l. 689) — Dessine le contenu d'un élément du tableau de bord.
- `capDashSave` (l. 779) — Enregistre les tableaux de bord dans la page (bloc JSON repris par la 💾 Page HTML).
- `capDashUid` (l. 785) — Identifiant court et unique pour un tableau de bord ou un élément.
- `capDashTypes` (l. 793) — ✨ Tableaux de bord types, proposés selon le format du modèle ouvert (`fmts`, vide : tous). Chaque élément :
- `capDashModele` (l. 828) — Page de tableau de bord d'un type (✨ Modèle de page), adaptée au modèle ouvert.
- `capDashTypesSelect` (l. 842) — Liste « ✨ Modèle de page… » de la barre (mode modification) : types du format du modèle ouvert ; ceux dont aucun
- `capDashValeurLignes` (l. 855) — Lignes détaillées de la valeur d'un indicateur (exports Excel / CSV, bloc 📊 des dossiers) : une par catégorie d'une
- `capDashObjTexte` (l. 870) — Texte de l'objectif d'un élément du tableau de bord (exports).
- `capDashExportLignes` (l. 880) — Lignes de l'export d'une page du tableau de bord : une par valeur de chaque élément (textes, diagrammes et vues omis).
- `capDashExporterValeurs` (l. 894) — ⬇ Exporte les valeurs du tableau de bord : la page affichée, et en Excel une seconde feuille avec tous les
- `capDashDosChoix` (l. 910) — Choix de la page du tableau de bord d'un bloc 📊 Indicateurs (dossier ou contenu automatique d'un modèle de rapport).
- `capDashDosLignes` (l. 921) — Lignes d'un bloc 📊 Indicateurs de dossier ou de rapport : valeurs de la page choisie du tableau de bord (sans tableau de
- `capDashScr` (l. 934) — 📐 Indicateurs pour l'API de scripts (`analysis.dashboard`, 82) et le serveur MCP (outil `metrics`, 89).
- `capDashExample` (l. 946) — Tableau de bord d'exemple adapté au modèle ouvert (type du format, ✨ Modèle de page). @returns {object} Tableau de bord
- `capRenderDashboard` (l. 954) — Vue « 📐 Tableau de bord » : tableaux de bord personnalisés (indicateurs, graphiques, tableaux, textes),
- `capDashPrint` (l. 1109) — Imprime un tableau de bord au format A4 : les éléments sont redessinés à la taille de la page
- `capDashTitre` (l. 1145) — Titre affiché d'un élément du tableau de bord.
- `capDashImgDraw` (l. 1155) — Dessine un élément « image » : diagramme Capella (image enregistrée avec l'élément) ou 🔗 liens entre couches (redessinés sur le modèle char
- `capDashSide` (l. 1181) — Panneau de gauche du tableau de bord (mode ✏ Modifier) : ajout ou configuration d'un élément, affiché en direct

## 36-component-exchange.js — 367 lignes

- `capAnaReset` (l. 2) — Réinitialise caches et états de la vue Analyses (appelé au chargement d'un nouveau modèle).
- `capBehaviorExchanges` (l. 11) — Component Exchanges du périmètre de la vue 🔀 Behavior Exchange : couche PA, entre Physical Components
- `capRenderCompExchange` (l. 26) — Rend la vue Component Exchange — même structure que Physical Link (≡ Ligne / ▣ Composant,

## 37-capella-cablage.js — 38 lignes

- `capOpenDetailById` (l. 7) — Ouvre le panneau de détail Capella pour un des deux IDs fournis (src ou tgt).

## 38-theme-perso.js — 127 lignes

- `CAP_THEME_FIELDS` (l. 7) — Variables de couleur personnalisables : [variable CSS, libellé, groupe].
- `CAP_THEME_LAYERS` (l. 16) — Couches ARCADIA dont la couleur est personnalisable : [clé CAP_LAYERS, libellé].
- `capThemeSave` (l. 24) — Enregistre le thème personnalisé dans la page (bloc JSON repris par la 💾 Page HTML).
- `capThemeRegister` (l. 30) — Déclare (ou retire) le thème personnalisé dans THEMES et dans le sélecteur de thème.
- `capThemeLayerDefaults` (l. 40) — Couleurs d'origine des couches ARCADIA (mémorisées au premier appel).
- `capThemeLayersApply` (l. 48) — Applique les couleurs de couches du thème personnalisé (ou celles d'origine pour un autre thème)
- `capThemeEditor` (l. 59) — Ouvre l'éditeur du thème personnalisé : toutes les couleurs regroupées (fonds, textes, statuts,

## 39-exigences-donnees.js — 642 lignes

- `capXtPlain` (l. 14) — Convertit un texte riche (HTML des exigences, linkedText) en texte brut.
- `capXtShort` (l. 25) — Texte tronqué avec info-bulle portant le texte complet.
- `capXtLinks` (l. 34) — Liste repliable de liens vers des éléments (avec badge de couche si demandé).
- `capXtTable` (l. 44) — Tableau HTML simple (classe .ana-t).
- `capXtViewBtns` (l. 54) — Boutons de choix de vue.
- `capXtLayerBtns` (l. 62) — Boutons de filtre par couche ARCADIA (seulement les couches présentes).
- `capXtSelect` (l. 74) — Liste déroulante liée à une clé de l'état de la vue.
- `capXtBind` (l. 83) — Branche les commandes d'une sous-vue (vue, couche, listes, cases, recherche, CSV).
- `capXtBar` (l. 98) — Barre de commandes standard d'une sous-vue.
- `capXtSearch` (l. 107) — Champ de recherche standard.
- `capXtHas` (l. 109) — Vrai si la recherche (minuscules) figure dans l'un des textes.
- `capXtId` (l. 111) — Identifiant d'un élément XML, ou '' s'il est absent.
- `capXtDePart` (l. 113) — Élément courant résolu : un Part renvoie au composant qu'il type.
- `capReqIfName` (l. 118) — Nom ReqIF lisible d'un élément du Requirements Viewpoint (type, attribut, valeur…).
- `capComputeRequirements` (l. 124) — Calcule les exigences des deux familles (Requirements Viewpoint et exigences Capella de base),
- `capReqChecks` (l. 177) — Sections de contrôle des exigences (réutilisées par le tableau de bord).
- `capRenderRequirements` (l. 203) — Rend la sous-vue 🧾 Exigences : liste filtrable, couverture par couche, contrôles.
- `CAP_PV_ARCH` (l. 243)
- `capPvValue` (l. 250) — Valeur lisible d'une PropertyValue Capella (valeur par défaut EMF si absente).
- `capPvUnit` (l. 258) — Unité d'une propriété PVMT (sous-propriété « __UNIT__ » de la propriété ou de sa définition).
- `capComputePvmt` (l. 267) — Calcule les propriétés PVMT : définitions (domaines, groupes, propriétés, applicabilité)
- `capPvMissing` (l. 306) — Éléments auxquels un groupe PVMT s'applique (classes et architectures déclarées) sans l'avoir reçu.
- `capPvChecks` (l. 320) — Sections de contrôle des propriétés PVMT (réutilisées par le tableau de bord).
- `capRenderPvmt` (l. 336) — Rend la sous-vue 🎛 Propriétés : grille par groupe (une colonne par propriété), synthèse, définitions, contrôles.
- `CAP_DM_TYPES` (l. 387)
- `capComputeDataModel` (l. 393) — Calcule le modèle de données : Exchange Items (éléments, échanges et interfaces qui les portent),
- `capDmChecks` (l. 444) — Sections de contrôle du modèle de données et des interfaces (réutilisées par le tableau de bord).
- `capRenderDataModel` (l. 473) — Rend la sous-vue 🗃 Données & interfaces : Exchange Items, interfaces, classes et types, contrôles.
- `capComputeConstraints` (l. 516) — Calcule les contraintes : expression (liens linkedText résolus), langage, éléments contraints, propriétaire.
- `capCtChecks` (l. 545) — Sections de contrôle des contraintes (réutilisées par le tableau de bord).
- `capRenderConstraints` (l. 562) — Rend la sous-vue 🔒 Contraintes : liste filtrable et contrôles.
- `capXtDetail` (l. 585) — Sections supplémentaires du panneau de détail : exigences liées, propriétés, contraintes.
- `capXtDashCatalog` (l. 614) — Ajoute au catalogue du tableau de bord les indicateurs Exigences, Propriétés, Données & interfaces, Contraintes.

## 40-suivi-fichier.js — 672 lignes

- `capVersionFamille` (l. 36) — Famille de format d'un nom de fichier : 'capella', 'sysml2', 'uml' (UML / SysML v1) ou 'reqif'.
- `capVersionFamilleAffichee` (l. 43) — Famille de format du modèle affiché. @returns {string} 'capella' | 'sysml2' | 'uml' | 'reqif'
- `capVersionFamilleNom` (l. 48) — Nom de la famille pour les messages. @param {string} f @returns {string}
- `capVersionLire` (l. 58) — Lit une version d'un modèle sans l'afficher : .capella en XML, les autres par leur lecteur d'Arcature, convertis dans le
- `capWatchNoterSource` (l. 78) — Note le fichier d'un modèle SysML / UML / ReqIF en cours d'ouverture (appelée par 87, 88, 101) : il sera suivi une fois la
- `capWatchApresLecture` (l. 82) — Une lecture SysML / UML / ReqIF vient d'être appliquée (appelée par `capSysmlAppliquer`, 87) : suit son fichier, sauf pendant
- `capWatchHash` (l. 96) — Empreinte rapide d'un texte (FNV-1a 32 bits + longueur), pour reconnaître une version déjà vue.
- `capWatchTime` (l. 103) — Heure lisible (hh:mm:ss) d'un horodatage. @param {number} t - Millisecondes
- `capWatchDate` (l. 105) — Date et heure lisibles (jj/mm hh:mm:ss) d'un horodatage. @param {number} t - Millisecondes
- `capWatchCounts` (l. 109) — Compte les différences par statut. @param {object[]} diff - Résultat de capDiffCompute
- `capWatchLite` (l. 119) — Copie allégée d'un delta (sans les nœuds XML), pour le garder en mémoire sans retenir les anciens documents.
- `capWatchChips` (l. 124) — Pastilles ➕ ➖ ✎ ↪ d'un comptage. @param {object} c - Comptage capWatchCounts @returns {string} HTML
- `capWatchSetSource` (l. 136) — Enregistre la source suivie après le chargement d'un modèle (remet le suivi à zéro).
- `capWatchCfgSet` (l. 153) — Change les réglages du suivi (⚙ Préférences ou menu 🔄) et les enregistre avec la barre (_capNav.watch, bloc cap-toolbar).
- `capWatchCfgLoad` (l. 160) — Reprend les réglages du suivi enregistrés avec la barre (appelé au chargement de la page et après ⚙ Charger une interface).
- `capWatchArm` (l. 167) — (Ré)arme la vérification périodique selon les réglages.
- `capIsMobile` (l. 175) — Vrai sur téléphone / tablette : leurs sélecteurs ne connaissent pas l'extension .capella et grisent ces fichiers
- `capPickCapellaFile` (l. 188) — Ouvre un fichier Capella à charger : sélecteur avec accès direct (Edge/Chrome, permet le 🔄 suivi),
- `capWatchPickerFailed` (l. 204) — Repli quand le sélecteur à accès direct a été refusé : tente le sélecteur classique (le navigateur peut
- `capWatchPick` (l. 215) — Demande un fichier .capella avec le sélecteur à accès direct quand le navigateur le permet.
- `capWatchReadDisk` (l. 233) — Lit l'état du fichier suivi sur le disque.
- `capWatchCheck` (l. 252) — Vérifie si le fichier suivi a changé et, le cas échéant, prépare la mise à jour (delta + notification).
- `capWatchRegister` (l. 295) — Analyse une nouvelle version lue sur le disque et l'ajoute aux enregistrements en attente :
- `CAP_WATCH_SAME_MIN` (l. 326)
- `capWatchCommon` (l. 333) — Part des éléments identifiés communs aux deux versions (rapportée à la plus grande).
- `capWatchSuspectHtml` (l. 343) — Avertissement (HTML) quand la nouvelle version partage trop peu d'éléments avec le modèle affiché.
- `capWatchPickNewVersion` (l. 350) — Choisit manuellement la nouvelle version du fichier (accès limité, page sauvegardée, fichier déplacé) :
- `capWatchApply` (l. 382) — Applique la version en attente : recharge le modèle (vue courante conservée), archive le delta dans l'historique
- `capWatchAppliquerLecture` (l. 415) — Applique une version relue par un lecteur d'Arcature (SysML v2, UML / SysML v1, ReqIF) : même chemin qu'une ouverture
- `capWatchOpenCompare` (l. 434) — Ouvre ⚖ Comparaison de versions (🔬 Analyses) sur deux versions connues du suivi.
- `capWatchUpdateUi` (l. 452) — Met à jour le bouton 🔄 Suivi (badge, info-bulle) : il n'apparaît dans la barre que lorsqu'une nouvelle version
- `capWatchFlash` (l. 467) — Affiche brièvement un message dans la notification (sans action). @param {string} msg - Message
- `capWatchNote` (l. 472) — Affiche ou masque la notification de mise à jour (coin inférieur droit).
- `capWatchMenu` (l. 502) — Ouvre ou ferme le menu du bouton 🔄 Suivi. @param {boolean} [show] - Forcer l'état (sinon bascule)
- `capWatchMenuRender` (l. 511) — Construit le contenu du menu 🔄 Suivi (état de la source, réglages, historique).
- `capWatchModalClose` (l. 547) — Ferme la fenêtre du delta.
- `capWatchModalRefresh` (l. 551) — Réaffiche la fenêtre du delta si elle montre la version en attente (nouvel enregistrement détecté entre-temps).
- `capWatchShowDelta` (l. 559) — Affiche la fenêtre du delta : version en attente (cumul et enregistrements pas à pas) ou mise à jour de l'historique.
- `capWatchShowHistory` (l. 639) — Affiche l'historique des mises à jour appliquées pendant la session (chacune ouvre son delta).

## 41-barre-vues.js — 642 lignes

- `CAP_NAV_ITEMS` (l. 14) — Catalogue des vues : k = clé (vue capShowView, « ana:… » pour une sous-vue de 🔬 Analyses, « home:… » pour un onglet
- `CAP_NAV_MOTS` (l. 81) — Mots-clés cachés des vues pour la recherche Ctrl+K : clé de vue → préfixe des mots-clés des indicateurs (`CAP_DASH_MOTS`, 35),
- `capNavMots` (l. 91) — Mots-clés cachés d'une vue (recherche Ctrl+K du menu ☰).
- `CAP_NAV_GROUPS` (l. 92)
- `CAP_NAV_DEFAULT` (l. 99) — Réglage par défaut : boutons directs 🏠 Accueil, 🔲 Diagrammes, ▤ Tableau, ▦ Matrice ; niveau Essentiel (v3 : réglage de la
- `capNavMigrate` (l. 109) — Met à jour un réglage de barre enregistré avant la refonte 3.0 : niveau Expert → Complet, Simplifié ou Personnalisé
- `capNavVides` (l. 127) — Vues sans données dans le modèle ouvert (pas de scénario, d'exigence, de bibliothèque…) : clés de CAP_NAV_ITEMS.
- `capNavEff` (l. 170) — Réglage effectivement appliqué à la barre selon le niveau ⚙ (Essentiel ou Complet) et le réglage « vues vides masquées ».
- `capNavHorsEdition` (l. 178) — Vues d'un format que cette version ne lit pas (version réduite à un format, CAP_EDITION) : absentes des menus quel que soit le niveau.
- `capNavSetMode` (l. 190) — Change le niveau d'affichage des menus.
- `capNavTogglePin` (l. 198) — Épingle ou retire une vue de la barre (bouton direct) ; une vue épinglée reste aussi dans son menu.
- `capNavLbl` (l. 210) — Bouton de la barre : icône, puis libellé masqué en mode ⚙ « icônes seules » (nom complet en infobulle),
- `CAP_NAV_NIVEAUX` (l. 216) — Niveaux de la barre, du plus large au plus compact : icônes et textes, textes raccourcis (« … »), icônes seules.
- `CAP_NAV_FIT_DELAI` (l. 219) — Délai avant de rendre ses textes à une barre réduite (ms) : un débordement passager (badge, bouton affiché un instant
- `capNavNivPref` (l. 224) — Niveau choisi dans ⚙ Préférences : le plus large que la barre peut prendre.
- `capNavNiv` (l. 228) — Niveau affiché de la barre (attribut data-niv de #toolbar).
- `capNavDeborde` (l. 236) — La barre déborde-t-elle au niveau affiché ? Boutons, recherche ou niveau des menus renvoyés à la ligne, ou boutons des vues
- `capNavNivPoser` (l. 246) — Pose le niveau de la barre (#toolbar[data-niv]) et les attributs repris par le CSS et ⚙ (data-tbicons, data-tbauto sur <html>).
- `capNavFit` (l. 261) — Ajuste la barre à sa largeur : le niveau le plus large qui tient sur une ligne, sans dépasser celui choisi dans ⚙
- `capNavSave` (l. 277) — Enregistre le réglage de la barre dans la page (bloc JSON repris par la 💾 Page HTML).
- `capNavCurKey` (l. 288) — Clé de la vue affichée (« ana:… » pour une sous-vue de 🔬 Analyses, « home:… » pour un onglet de 🏠 Accueil,
- `capNavOpen` (l. 301) — Ouvre une vue du catalogue, ou exécute une commande (« @… »).
- `CAP_NAV_COUCHE_VUE` (l. 319) — Couche propre aux vues qui n'en montrent qu'une (🧱 SA / LA, PA, 🟨 OA) : sert à mémoriser la couche choisie.
- `capNavCoucheLue` (l. 325) — Couche affichée par une vue ('' = toutes), lue dans l'état de la vue.
- `capNavCoucheDispo` (l. 339) — Vrai si une vue a des éléments dans une couche (pour n'imposer une couche que si elle montre quelque chose).
- `capNavCouchePose` (l. 353) — Applique la couche mémorisée (_capNav.couche, '' = toutes) à la vue affichée, si elle a un filtre de couche
- `capNavCoucheSet` (l. 368) — Choisit la couche commune (sélecteur de la barre de famille) : mémorisée avec la barre, appliquée à la vue affichée.
- `capNavGroupOpen` (l. 375) — Ouvre une famille de vues : la vue de la couche mémorisée (🧱), sinon la dernière ouverte, sinon la première qui a des données.
- `capNavFluxTabs` (l. 386) — Barre de famille sous la barre principale (ex. 🧱 Composants & interfaces : SA · System Component, LA · Logical Component…) :
- `capNavRender` (l. 404) — Reconstruit les boutons de la barre des vues : boutons directs (épingles), menus, champ de recherche, niveau.
- `capNavSync` (l. 432) — Met à jour l'état actif des boutons de la barre (vue affichée, menu qui la contient).
- `capNavClose` (l. 446) — Ferme le menu déroulant de la barre des vues.
- `capNavRow` (l. 457) — Ligne d'une vue dans un menu : ouverture au clic, 📌 pour l'épingler en bouton direct.
- `capNavMenu` (l. 468) — Ouvre le menu déroulant d'un groupe, d'une commande de droite (Fichier, Aide, ⚙…) ou de la recherche (☰ : résultats
- `capNavSearchWire` (l. 506) — Branche le champ 🔍 de la barre : saisie = résultats dans le menu ☰, flèches pour choisir, Entrée pour ouvrir.
- `capNavMenuFill` (l. 525) — Remplit le menu ouvert : vues du groupe, ou (menu ☰) réglage complet ou résultats de la recherche.
- `capNavSections` (l. 600) — Lignes d'un menu rangées par section (intertitre à chaque changement de section).

## 42-tableaux-analyses.js — 157 lignes

- `capTfNorm` (l. 14) — Normalise un texte pour la comparaison (minuscules, sans accents).
- `capTfEnhanceAll` (l. 19) — Équipe les tableaux pas encore traités d'un conteneur (sauf ceux marqués `cap-tf-non` : tableaux courts à lignes cliquables).
- `capTfEnhance` (l. 26) — Ajoute la ligne de filtres et les poignées de redimensionnement à un tableau.
- `capTfScrollWrap` (l. 66) — Place le tableau dans un conteneur à défilement horizontal (seule la vue défile verticalement) et lui ajoute
- `capTfHBar` (l. 86) — Barre de défilement horizontal flottante d'un tableau : synchronisée avec son conteneur, affichée seulement
- `capTfFreeze` (l. 106) — Fige les largeurs actuelles des colonnes (avant le premier redimensionnement).
- `capTfWidths` (l. 116) — Applique les largeurs retenues (disposition fixe, le texte passe à la ligne).
- `capTfFilter` (l. 127) — Masque les lignes qui ne correspondent pas aux filtres et affiche le compteur.
- `capTfWatch` (l. 152) — Surveille la zone des sous-vues de 🔬 Analyses pour équiper les tableaux à chaque rendu.

## 43-visite-guidee.js — 847 lignes

- `CAP_TOUR_STEPS` (l. 12) — Étapes de la visite générale : s = sélecteur CSS de la zone (toutes les correspondances visibles sont encadrées
- `CAP_TOUR_EXPLORE` (l. 59) — Étapes communes aux sous-vues de 🧭 Explorateur (onglets, types, recherche, couches).
- `CAP_TOUR_FLUX` (l. 74) — Étape commune aux vues d'une famille (barre de famille sous la barre principale).
- `CAP_TOUR_ANA_TXT` (l. 77) — Rôle de chaque sous-vue de 🔬 Analyses (texte de l'étape « analyse affichée »).
- `CAP_TOUR_ANA_PRES` (l. 111) — Présentations proposées par une sous-vue d'analyse (étape « 🖼 Présentations » de la visite de 🔬 Analyses), par `capAnaSub` ;
- `CAP_TOUR_ANA_PLUS` (l. 143) — Étapes propres à une sous-vue de 🔬 Analyses (clé `capAnaSub`), insérées après ses présentations ; zones cherchées dans la sous-vue affichée
- `capTourAnaLabel` (l. 204) — @returns {string} nom de la sous-vue de 🔬 Analyses affichée (menu ❓ Aide ▾ → 🎯 Visite de cette vue)
- `capTourAnaSteps` (l. 213) — Visite de la sous-vue de 🔬 Analyses affichée : la vue elle-même, sa barre de famille, ses présentations, ses étapes propres
- `capTourRmCtx` (l. 234) — Visite 🗺 Relation Map : si aucun élément n'est au centre du graphe, en choisit un qui donne un visuel lisible —
- `capTourDiffVue` (l. 249) — Montre un onglet de ⚖ Comparaison de versions pour une étape de sa visite. @param {string} v - 'modele' ou 'diag'
- `capTourDiffDg` (l. 254) — @returns {boolean} vrai si l'onglet 🔲 Diagrammes de la comparaison a deux versions à comparer
- `CAP_TOUR_DIFF` (l. 256) — Visite de ⚖ Comparaison de versions (🎓 de son en-tête, ou 🎯 Visite de cette vue) : chargement, versions, rapport, diagrammes.
- `CAP_TOUR_VIEWS` (l. 295) — Visites contextuelles, par vue : clé = '@rm' ou vue Capella (capCurrentView) ; l = nom de la vue,
- `CAP_TOUR_START` (l. 479) — 🚀 Bien démarrer, 1er temps (sans modèle) : où ouvrir le fichier. Terminer la visite arme la reprise (2e temps).
- `CAP_TOUR_AFTER` (l. 494) — 🚀 Bien démarrer, 2e temps (modèle chargé) : où trouver l'aide et les tutoriels.
- `CAP_TOUR_REVUE` (l. 511) — Visite du panneau 💬 Revue (ce n'est pas une vue : lancée par 🎓 dans le panneau ou par ❓ Aide ▾ → 💬 Visite de la revue).
- `CAP_TOUR_SCRIPTS` (l. 524) — Visite de la console 📜 Scripts (ce n'est pas une vue : lancée par 🎓 dans la console ou par ❓ Aide ▾ → 📜 Visite des scripts).
- `CAP_TOUR_DETAIL` (l. 535) — Visite du panneau de détail 🔎 (ce n'est pas une vue : lancée par 🎓 dans le panneau ou par ❓ Aide ▾ → 🔎 Visite du panneau de détail).
- `CAP_TOUR_PREFS` (l. 550) — Visite de la fenêtre ⚙ Préférences (lancée par 🎓 dans la fenêtre ou par ❓ Aide ▾ → ⚙ Visite des préférences).
- `capTourDetOuvrir` (l. 566) — Visite du panneau de détail : le garde ouvert sur l'élément affiché, sinon l'ouvre sur un élément représentatif
- `capTourDetA` (l. 577) — Volet du panneau de détail présent (onglet visible). @param {string} k - Clé de CAP_DET_TABS @returns {boolean}
- `capTourDetTab` (l. 579) — Affiche un volet du panneau de détail (sans changer l'onglet retenu). @param {string} k - Clé de CAP_DET_TABS
- `capTourDetail` (l. 581) — Lance la visite du panneau de détail (modèle chargé).
- `capTourPref` (l. 583) — Visite des préférences : fenêtre ⚙ Préférences ouverte sur une rubrique. @param {string} tab - 'aff' | 'theme' | 'suivi' | 'save' | 'cfg' | 
- `capTourPrefs` (l. 585) — Lance la visite de la fenêtre ⚙ Préférences.
- `CAP_TOUR_DGW` (l. 589) — Visite de la ⧉ fenêtre de comparaison des diagrammes (fenêtre séparée : la visite s'y déroule ; lancée par 🎓 dans sa barre
- `capTourDgw` (l. 597) — Lance la visite de la fenêtre de comparaison : l'ouvre au besoin sur le diagramme ouvert dans 🔲 (sinon le premier), puis s'y déroule.
- `capTourScripts` (l. 606) — Lance la visite de la console 📜 Scripts (modèle chargé).
- `capTourRev` (l. 612) — Visite de 💬 Revue : panneau ouvert dans la page (ramené s'il est dans sa fenêtre séparée) sur l'onglet présenté.
- `capTourRevue` (l. 614) — Lance la visite de 💬 Revue.
- `capTourHome` (l. 620) — Visite de 🏠 Accueil : affiche l'onglet présenté par l'étape.
- `capTourDocs` (l. 627) — Documents de 💬 Revue & documents d'une sorte (visite revdoc).
- `capTourDoc` (l. 633) — Visite revdoc : affiche l'onglet de la sorte de document présentée, avec un document de cette sorte ouvert s'il y en a un.
- `capTourFmt` (l. 642) — Format du modèle affiché, pour les textes des visites : 'capella', 'uml' (UML / SysML v1), 'sysml2' ou 'reqif'. @returns {string}
- `capTourAnaIntro` (l. 647) — Première étape de la visite de 🔬 Analyses, hors Capella : les analyses proposées pour le format du modèle. @returns {string} '' pour Capell
- `capTourCtxKey` (l. 659) — Clé de la vue affichée pour les visites contextuelles.
- `capTourCtx` (l. 669) — Visite contextuelle de la vue affichée, si elle existe et qu'un modèle est chargé.
- `capTourW` (l. 674) — @returns {Window} fenêtre où se déroule la visite en cours (la page, ou une fenêtre séparée comme ⧉ la comparaison de diagrammes)
- `capTourEls` (l. 680) — Éléments affichés désignés par le sélecteur d'une étape.
- `capTourVisible` (l. 691) — Indique si une étape est utilisable (zone affichée, ou bulle centrée).
- `capTourStart` (l. 703) — Lance une visite guidée depuis sa première étape.
- `capTourStartView` (l. 727) — Lance la visite de la vue affichée (ou la visite générale s'il n'y en a pas).
- `capTourGo` (l. 735) — Passe à l'étape suivante ou précédente utilisable (les zones non affichées sont sautées).
- `capTourPos` (l. 755) — Numéros (rang, total) de l'étape courante parmi les étapes utilisables.
- `capTourRenderPop` (l. 762) — Remplit la bulle de l'étape courante (titre, texte, compteur, boutons).
- `capTourPlace` (l. 774) — Place le cadre clignotant sur la zone de l'étape courante et la bulle à côté (ou au centre).
- `capTourKey` (l. 806) — Raccourcis clavier pendant la visite : ← → Entrée pour naviguer, Échap pour quitter.
- `capTourEnd` (l. 815) — Quitte la visite guidée et retire la mise en évidence.
- `capTourHelpMenu` (l. 823) — Ouvre le menu ❓ Aide ▾ (s'il n'est pas déjà ouvert) pour l'étape qui le présente.
- `capTourStartHere` (l. 830) — Lance « 🚀 Bien démarrer » : sans modèle, montre où ouvrir le fichier et arme la reprise après chargement ;
- `capTourResumeAfterLoad` (l. 837) — Reprend « 🚀 Bien démarrer » (2e temps) après le chargement d'un modèle, si la reprise a été armée.

## 44-functional-exchange.js — 572 lignes

- `CAP_FEX_PAGE` (l. 8)
- `CAP_FEX_MX_MAX` (l. 9)
- `capBlkThemeHint` (l. 17) — Conseil d'affichage des Vues Blocs : rendu plus proche de Capella avec un thème clair (affiché seulement en thème sombre).
- `capBlkRows` (l. 27) — Géométrie d'un côté de bloc (Vues Blocs) : une ligne par pin ou port, plus haute quand il a plusieurs
- `capBlkSide` (l. 35) — Texte d'une ligne de pin : connexions en liste (une par ligne) quand il y en a plusieurs.
- `capFexOpenFn` (l. 43) — Ouvre ƒ⇆ Functional Exchange sur le bloc d'une fonction (Vue Blocs, page et filtres ajustés).
- `capComputeFunctionalExchanges` (l. 49) — Calcule les Functional Exchanges du modèle avec leurs fonctions et ports d'extrémité, les Exchange Items,
- `capFexChecks` (l. 95) — Sections de contrôle des Functional Exchanges et des ports de fonctions (rapport 🩺 et tableau de bord).
- `capFexDashCatalog` (l. 124) — Indicateurs ƒ⇆ Functional Exchange pour le catalogue du tableau de bord.
- `capRenderFunctionalExchange` (l. 133) — Rend la vue ƒ⇆ Functional Exchange (barre, filtres, contenu paginé, exports).

## 45-comparaison-rapport.js — 443 lignes

- `CAP_DR_CATS` (l. 10)
- `CAP_DR_FAMS` (l. 21) — Familles de types (filtre et synthèse), testées dans l'ordre.
- `CAP_DR_TECH` (l. 34) — Types « techniques » rattachés à leur élément propriétaire quand le regroupement est actif.
- `CAP_DR_TECH_VAL` (l. 36) — Types techniques porteurs de valeur : rattachés comme ⚙ propriété (et non 🔗 lien).
- `CAP_DR_SCREEN_MAX` (l. 37)
- `capDrFam` (l. 40) — Famille d'un type d'élément. @param {string} t - Type @returns {string} Clé de famille ('other' sinon)
- `capDrFamLabel` (l. 42) — Libellé d'une famille. @param {string} k @returns {string}
- `capDrCatOf` (l. 44) — Catégorie d'un changement d'attribut d'un élément modifié. @param {object} c - Changement {k,ref} @returns {string}
- `capDrBuild` (l. 61) — Construit les éléments du rapport à partir des différences brutes.
- `capDrContained` (l. 112) — Éléments contenus (récursivement) d'un élément créé ou supprimé. @param {object} it @returns {object[]}
- `capDrEntries` (l. 119) — Entrées du rapport (un élément × une catégorie) retenues par les filtres.
- `capDrShort` (l. 135) — Valeur courte pour une phrase (tronquée). @param {string} v @param {number} [n] @returns {string}
- `capDrSentence` (l. 141) — Phrase d'une entrée (niveau Simple), en texte brut.
- `capDrDetail` (l. 160) — Lignes avant / après d'une entrée (niveaux Détaillé et Complet). @param {object} en @returns {object[]} [{k,a,b}]
- `capDrGroups` (l. 171) — Groupes d'entrées selon le regroupement choisi. @param {object[]} ens @param {string} by @returns {object[]} [{label,ens}]
- `capDrModel` (l. 188) — Modèle du rapport (indépendant du format) : en-tête, synthèse, groupes.
- `capDrRichHtml` (l. 207) — Rapport au format HTML mis en forme (styles en ligne : collage dans Word, Outlook, Teams ; export, impression).
- `capDrSansHtml` (l. 238) — Texte d'un fragment HTML échappé (constats et alertes de 32). @param {string} h - HTML @returns {string} texte
- `capDrText` (l. 241) — Rapport en texte brut (lignes indentées). @param {object} R - Modèle @returns {string}
- `capDrTable` (l. 267) — Rapport en tableau (une ligne par changement de propriété) : colonnes pour Excel / CSV.
- `capDrMarkdown` (l. 281) — Rapport en Markdown (listes ; tableaux avant / après aux niveaux Détaillé et Complet). @param {object} R @returns {string}
- `capDrClipboard` (l. 309) — Copie dans le presse-papiers (HTML mis en forme + texte brut ; repli par sélection si l'API est refusée).
- `capDrRender` (l. 339) — Rend le rapport de comparaison dans un conteneur (barre de réglages, filtres, rapport, copie et exports).

## 46-config-interface.js — 160 lignes

- `CAP_CFG_PARTS` (l. 9)
- `capCfgSer` (l. 22) — Sérialise en JSON en conservant les ensembles (Set). @param {*} o @returns {string}
- `capCfgRev` (l. 24) — Relit un JSON produit par capCfgSer (ensembles reconstitués). @param {string} t @returns {*}
- `capCfgGet` (l. 30) — État courant d'une partie de l'interface.
- `capCfgSet` (l. 47) — Applique une partie de configuration à l'interface (et la mémorise dans la page).
- `capCfgStoreViews` (l. 75) — Écrit dans la page (bloc JSON « cap-ui-views ») ce que les autres blocs ne conservent pas encore :
- `capCfgRestoreViews` (l. 82) — Réapplique à l'ouverture de la page les vues mémorisées par capCfgStoreViews.
- `capCfgDialog` (l. 99) — Fenêtre de choix des parties à enregistrer ou à charger.
- `capCfgLoadFile` (l. 140) — Ouvre un fichier .json d'interface et propose les parties à appliquer.
- `capCfgLoadUpdate` (l. 154) — Charge une mise à jour du modèle depuis un autre fichier : comparaison, delta, puis mise à jour après validation (🔄 Suivi).

## 47-composants.js — 511 lignes

- `CAP_CB_PAGE` (l. 10)
- `CAP_CB_LAYERS` (l. 13) — Vues 🧱 par couche : conteneur, clé de vue (barre), libellé.
- `capCbOpenComp` (l. 24) — Ouvre le bloc d'un composant dans la Vue Blocs de sa couche (🧱 System / Logical Component, 🔀 Behavior Exchange,
- `CAP_CB_TYPES` (l. 35) — Types de composants dessinés (versions récentes et anciennes de Capella).
- `capComputeComponentBlocks` (l. 40) — Composants du modèle avec leurs ports, échanges, sous-composants et fonctions allouées.
- `capCbChecks` (l. 65) — Sections de contrôle des composants et de leurs ports (rapport 🩺 et tableau de bord).
- `capCbDashCatalog` (l. 90) — Indicateurs 🧱 Composants pour le catalogue du tableau de bord.
- `capRenderComponentBlocks` (l. 103) — Rend la vue 🧱 d'une couche (barre, filtres, contenu paginé, exports).

## 48-barres-groupes.js — 163 lignes

- `CAP_TBG_ROOTS` (l. 7)
- `capTbKind` (l. 13) — Nature d'un élément de barre pour le regroupement.
- `capTbGroup` (l. 31) — Entoure, dans une barre, chaque suite de commandes de même nature par un cadre .tb-grp.
- `capTbGroupAll` (l. 47) — Regroupe toutes les barres d'un conteneur. @param {HTMLElement} root
- `CAP_TBS_ROOTS` (l. 66)
- `CAP_TBS_BARS` (l. 67)
- `capTbsScroller` (l. 71) — Conteneur qui fait défiler un élément (premier ancêtre dont le débordement vertical n'est pas visible).
- `capTbsBg` (l. 78) — Couleur de fond effective d'un élément (premier ancêtre au fond non transparent).
- `capTbSticky` (l. 86) — Rend collantes les barres du haut d'une vue et décale les en-têtes de tableau collants qui défilent avec elle.
- `capTbStickyTous` (l. 106) — Recalcule les en-têtes collants de toutes les vues (après un changement de thème : leur fond est une couleur relevée, `capTbsBg`).
- `capThRows` (l. 127) — Lignes d'en-tête d'un tableau : celles du <thead>, sinon les premières lignes composées uniquement de <th>.
- `capThFollow` (l. 137) — Fait suivre le défilement de la vue aux en-têtes des tableaux visibles (sous les barres collantes).

## 49-scenarios.js — 401 lignes

- `CAP_SC_KINDS` (l. 11) — Types de scénarios Capella (attribut kind) : sigle et libellé.
- `CAP_SC_COL` (l. 14) — Couleurs façon Capella (diagramme sur fond blanc dans tous les thèmes).
- `capScKindShort` (l. 22) — Sigle d'un scénario selon son type et sa couche (OES / OAS en OA, ES / FS / IS ailleurs).
- `capScConstraintText` (l. 30) — Texte d'une contrainte Capella (corps de la spécification, sinon nom). Le « texte lié » Capella
- `capComputeScenarios` (l. 41) — Liste des scénarios du modèle (résumé, sans mise en page), mise en cache.
- `capScRole` (l. 67) — Ligne de vie : élément représenté (composant, acteur, entité, fonction) et sa nature (couleur).
- `capScTextW` (l. 81) — Mesure approximative d'un texte (px) à la taille donnée. @param {string} s @param {number} [fs] @returns {number}
- `capScLayout` (l. 85) — Calcule la mise en page d'un scénario : colonnes, ordonnées des fragments, messages, exécutions, états, fragments combinés.
- `capScColonnes` (l. 162) — Colonnes d'un diagramme de séquence : largeur des en-têtes, écarts selon les étiquettes des messages et les boîtes d'états
- `capScOperandGuard` (l. 178) — Garde (condition) d'un opérande de fragment combiné. @param {Element} f - InteractionOperand @returns {string}
- `capScWrap` (l. 185) — Découpe un texte en lignes d'environ n caractères (2 lignes au plus, « … » au-delà).
- `capScenarioSvg` (l. 195) — Dessine un scénario en SVG façon Capella (fond blanc). Une mise en page déjà calculée peut être fournie (🎬 Interactions UML, 98 :
- `capScChecks` (l. 287) — Sections de contrôle des scénarios (🩺 et tableau de bord). @returns {object[]}
- `capScDashCatalog` (l. 306) — Indicateurs 🎬 Scénarios pour le catalogue du tableau de bord.
- `capScOpen` (l. 315) — Ouvre un scénario dans la vue 🎬 Scénarios. @param {string} id
- `capScExport` (l. 318) — Exporte le scénario affiché : 'svg', 'png' ou 'clip' (PNG dans le presse-papiers). @param {string} fmt
- `capScFit` (l. 329) — Ajuste la hauteur de la liste et du diagramme au bas réel de la vue (la barre d'état ne doit pas masquer
- `capScPan` (l. 337) — Déplacement du diagramme par cliquer-glisser (en plus des barres de défilement, de la molette et de Maj + molette).
- `capRenderScenarios` (l. 350) — Rend la vue 🎬 Scénarios : liste filtrable à gauche, diagramme de séquence (ou contrôles) à droite.

## 50-a-propos.js — 104 lignes

- `CAP_APP_VERSION` (l. 5)
- `CAP_APP_AUTHOR` (l. 6)
- `CAP_APP_NAME` (l. 7)
- `CAP_APP_SLOGAN` (l. 8)
- `CAP_APP_REPO` (l. 9)
- `CAP_APP_SITE` (l. 10)
- `capMajAdresse` (l. 17) — Adresse de la page « Vérifier les mises à jour » du site pour cette version, dans la langue de l'interface.
- `CAP_D3_LICENSE` (l. 21) — Texte de la licence ISC de D3.js (reproduction obligatoire).
- `capAboutTech` (l. 29) — Informations techniques (version, navigateur, accès direct aux fichiers, modèle chargé), pour un signalement.
- `capLogoSvg` (l. 50) — Logo d'Arcalyse (proposition B : la lettre « A » dessinée en graphe, nœuds aux couleurs des couches ARCADIA).
- `capAboutOpen` (l. 59) — Ouvre la fenêtre « À propos ».

## 51-tableau.js — 1065 lignes

- `capTableTabNew` (l. 18) — Crée un onglet de vue du tableau.
- `capTableTabsEnsure` (l. 34) — Garantit l'existence d'au moins un onglet ; le premier reprend l'état courant du tableau.
- `capTableSyncToTab` (l. 41) — Copie l'état de travail du tableau (colonnes, filtres, largeurs, tri) dans l'onglet actif.
- `capTableSyncFromTab` (l. 48) — Charge l'état de l'onglet actif dans les variables de travail du tableau.
- `capTableTypesApply` (l. 67) — Applique un ensemble de types cochés à la barre latérale (registre) et aux filtres.
- `capTableTypesLoad` (l. 73) — Charge les types de l'onglet actif (un onglet sans réglage reprend les types des autres vues).
- `capTableSidebar` (l. 80) — Redessine la barre latérale des types en gardant la recherche saisie.
- `capTableTypesView` (l. 88) — Entrée dans le ▤ Tableau ou sortie : échange les types cochés de l'onglet et ceux des autres vues.
- `capTableTabSwitch` (l. 106) — Active un onglet du tableau (l'état de l'onglet quitté est conservé).
- `capRenderTableTabs` (l. 115) — Rend la barre d'onglets du tableau : clic = ouvrir, double-clic = renommer, ✕ = fermer,
- `capTableRelIndex` (l. 164) — Index des relations Capella par élément : pour chaque relation, éléments cibles (out) et sources (in).
- `capTableRelParse` (l. 185) — Décode une clé de colonne de relation « rel:<relation>:out|in ».
- `capTableRelEnds` (l. 195) — Libellés lisibles des deux extrémités d'une relation (types source et cible).
- `capTableRelValues` (l. 207) — Valeurs d'une colonne de relation pour un élément : noms des éléments liés (sans doublon).
- `capTableRelLabel` (l. 219) — Libellé d'en-tête d'une colonne de relation.
- `capTableRelPicker` (l. 233) — Ajoute au menu ⊞ Colonnes les sections « Relations — … » (groupes de 🔗 Liens) : une entrée par
- `capTableRows` (l. 274) — Lignes du tableau : éléments filtrés (types cochés et portée de l'onglet, filtres par colonne), triés
- `capTableSortCycle` (l. 298) — Passe au tri suivant sur une colonne : croissant ▲, décroissant ▼, puis sans tri.
- `capTableColDnD` (l. 312) — Rend un en-tête déplaçable : glisser-déposer sur un autre en-tête pour changer l'ordre des colonnes.
- `capTableCsv` (l. 340) — Exporte les colonnes affichées, pour toutes les lignes filtrées (dans l'ordre du tri ; en 🌳 arbre : ordre de l'arbre déplié, avec
- `capTableHtml` (l. 343) — ⬇ Page HTML du ▤ Tableau (page autonome : tri, largeurs réglables, recherche, impression).
- `CAP_TABLE_EXPORTS` (l. 346) — Commandes du menu ⬇ Exporter ▾ du ▤ Tableau : [format, libellé, infobulle].
- `capTableExporter` (l. 359) — Exporte l'onglet affiché du ▤ Tableau dans un format donné ; le format choisi devient celui des boutons ⬇ des autres tableaux.
- `capTableExportMenu` (l. 371) — Menu ⬇ Exporter ▾ du ▤ Tableau, ouvert sous son bouton : CSV, Excel, page HTML, Word, copie du tableau.
- `capTableExportLignes` (l. 393) — Lignes d'export du ▤ Tableau (onglet affiché) : colonnes visibles, lignes filtrées et triées ; en 🌳 arbre, colonnes Niveau et Chemin.
- `capTableCfgGet` (l. 418) — État du tableau pour l'enregistrement : onglets, colonnes par chemin, affichage des cellules multiples.
- `capTableCfgSet` (l. 427) — Applique un état enregistré du tableau (format à onglets, ou ancien format à une seule vue).
- `capTableTvCustom` (l. 445) — Colonnes par chemin de l'ancienne Table View reprises telles quelles : celles qui ne suivent aucune
- `capTableTvTab` (l. 455) — Convertit un onglet (ou une vue .json) de l'ancienne Table View en onglet du tableau.
- `capTableImportTv` (l. 475) — Reprend les réglages de l'ancienne 📊 Table View (page enregistrée ou fichier ⚙) : ses onglets
- `capTableApplyViewFile` (l. 496) — Applique un fichier 📂 Charger vue à l'onglet actif : vue du tableau (« capella-table-view »)
- `capTableLignesFixes` (l. 526) — Lignes données de l'onglet actif, ou null (onglet ordinaire).
- `capTableLignesButton` (l. 534) — Bouton « 📋 Lignes de « … » » de la barre du tableau (onglet à lignes données) : clic = les retirer après confirmation.
- `capTableScopeSet` (l. 562) — Ensemble des identifiants des éléments en portée : contenu des éléments choisis, et / ou éléments représentés dans les diagrammes
- `capTableDiagIds` (l. 584) — Éléments représentés dans un diagramme (🎯 portée du ▤ Tableau) : éléments dessinés (formes, liens, ports, Parts) et éléments qu'ils
- `capTableScopeLabel` (l. 592) — Libellé court de la portée pour le bouton de la barre du tableau.
- `capTableScopeButton` (l. 603) — Bouton « 🎯 Portée » de la barre du tableau (info-bulle : éléments choisis et mode).
- `capTableScopeSig` (l. 623) — Signature de la portée de l'onglet affiché (onglet, éléments, mode, diagrammes). @returns {string}
- `capTableSbOnglets` (l. 630) — Onglets 🏷 Types d'éléments / 🎯 Portée en tête du panneau de gauche : montrés dans le ▤ Tableau seulement (ailleurs, le panneau
- `capTableSbMontrer` (l. 641) — Affiche un volet du panneau de gauche du ▤ Tableau.
- `capTableScopePanelMaj` (l. 655) — Redessine le volet 🎯 Portée du panneau de gauche s'il est affiché et que la portée a changé (autre onglet, fenêtre 🎯 Portée) ;
- `capTableTypesBouton` (l. 665) — Bouton 🏷 ▾ de la barre du ▤ Tableau : types d'éléments de l'onglet dans un menu (comme le volet 🏷 du panneau de gauche).
- `capTableTypesMenu` (l. 679) — Menu 🏷 Types d'éléments sous le bouton de la barre : filtre, Tout cocher / Aucun / Défaut, types par couche ou famille (mêmes cases
- `capTableTypesMenuMaj` (l. 703) — Redessine la liste du menu 🏷 Types s'il est ouvert (après un changement de cases ici ou dans le panneau de gauche).
- `capTableScopeDialog` (l. 719) — Ouvre la fenêtre 🎯 Portée de l'onglet : éléments choisis (✕ pour retirer), mode (à tous les niveaux /
- `capTableScopeUi` (l. 734) — Contenu de la 🎯 Portée, dans la fenêtre (`capTableScopeDialog`) ou dans le volet 🎯 Portée du panneau de gauche du ▤ Tableau
- `capTableTreeBuild` (l. 868) — Construit la structure de l'arbre du tableau à partir des lignes (dans leur ordre).
- `capTableTreeItems` (l. 896) — Éléments à afficher en arbre, à plat, dans l'ordre (seulement les nœuds dépliés, sauf si all).
- `capTableTreeControls` (l. 916) — Ajoute à la barre du tableau les commandes d'affichage : ☰ Lignes / 🌳 Arbre, et en arbre un menu ▾
- `capTableTreeToggle` (l. 961) — Déplie ou replie un nœud de l'arbre du tableau.
- `capTSelUpd` (l. 975) — Met à jour le compteur de sélection et le bouton 📋 Copier de la barre du tableau.
- `capTSelPaint` (l. 982) — Repeint les cellules sélectionnées du tableau.
- `capTSelClear` (l. 990) — Efface la sélection de cellules.
- `capTSelCopy` (l. 994) — Copie les cellules sélectionnées (une ligne par ligne du tableau, cases vides conservées ; cellule à plusieurs
- `capTSelControls` (l. 1009) — Bouton 📋 Copier et compteur de sélection pour la barre du tableau.
- `capTSelWire` (l. 1020) — Branche la sélection de cellules sur le corps du tableau qui vient d'être rendu.
- `capTableColRename` (l. 1053) — Renomme une colonne par chemin depuis son en-tête (champ de saisie à la place du libellé).

## 52-selection-cellules.js — 168 lignes

- `CAP_CS_EXCL` (l. 12)
- `capClipCopy` (l. 20) — Copie une grille de cellules dans le presse-papiers : texte tabulé sans guillemets (éditeurs de texte, champs)
- `capClipAccepte` (l. 41) — Le presse-papiers du navigateur accepte-t-il ce type de contenu en écriture (image/png, text/html, image/svg+xml…) ?
- `capClipEcrire` (l. 55) — 📋 Écrit dans le presse-papiers des contenus produits plus tard (image en cours de dessin…) : l'écriture est demandée tout de suite,
- `capCsTable` (l. 71) — Tableau éligible à la sélection pour un élément cliqué (ou null).
- `capCsPos` (l. 79) — Position « ligne:colonne » d'une cellule dans son tableau. @param {HTMLTableCellElement} td @returns {number[]}
- `capCsPaint` (l. 82) — Repeint la sélection et place la pastille près de la dernière cellule.
- `capCsClear` (l. 103) — Efface la sélection de cellules des vues.
- `capCsText` (l. 107) — Texte d'une cellule pour la copie (retours à la ligne des éléments empilés conservés).
- `capCsCopy` (l. 112) — Copie la sélection, ou tout le tableau (en-têtes et lignes visibles).
- `capCsRect` (l. 127) — Rectangle de cellules entre deux positions. @param {number[]} a @param {number[]} b @returns {Set<string>}
- `capCsClickable` (l. 131) — La cellule (ou sa ligne) a-t-elle déjà une action au clic ? (lien, bouton, curseur main)

## 53-export-enrichi.js — 155 lignes

- `capCx` (l. 16) — Cellule « élément » d'un export enrichi.
- `capCxList` (l. 22) — Cellule « élément » à partir d'une liste d'objets {id, name} (noms séparés par des virgules).
- `CAP_CSVX_INFOS` (l. 25) — Informations ajoutables de base (clé, libellé).
- `capCsvxOwner` (l. 29) — Owner (plus proche ancêtre qui est un élément du modèle) d'un élément.
- `capCsvxPlain` (l. 37) — Texte brut d'une description Capella (HTML retiré, sans exécuter quoi que ce soit).
- `capCsvxInfo` (l. 47) — Valeur d'une information pour un élément.
- `capCsvxInfoLabel` (l. 68) — Libellé d'une clé d'information (pour l'en-tête « Colonne — information »).
- `capCsvxText` (l. 77) — Texte d'une cellule (élément ou texte).
- `capCsvxBuild` (l. 85) — Construit l'en-tête et les lignes finales d'un export selon les choix enregistrés.
- `capCsvExport` (l. 102) — Export CSV enrichi : ouvre la fenêtre « Colonnes de l'export » puis télécharge le fichier.

## 54-diagrammes.js — 2175 lignes

- `CAP_DIAG_COUCHES` (l. 23) — Ordre des couches ARCADIA (puis des familles SysML / UML) dans la liste et les exports.
- `capDiagDispo` (l. 26) — @returns {boolean} vrai si la visionneuse d'Arcature est embarquée dans la page
- `capDiagSy` (l. 33) — @returns {boolean} vrai si la vue 🔲 montre les vues d'un lecteur d'Arcature (SysML v2, UML / SysML v1) et non la visionneuse Capella
- `capDiagCharge` (l. 36) — @returns {boolean} vrai si des diagrammes ou des vues sont chargés (.aird pour Capella, lecture pour SysML / UML)
- `capDiagNomSource` (l. 39) — @returns {string} nom du fichier d'où viennent les diagrammes (.aird, ou modèle SysML / UML)
- `capDiagTitreExport` (l. 42) — @returns {string} titre des exports groupés selon le format
- `capDiagClassement` (l. 49) — Classement de l'explorateur pour le format affiché (Capella : `classement`, lecteurs : `classementSy`).
- `capDiagOublier` (l. 56) — Oublie ce qui dépend des diagrammes chargés (autre modèle, autre .aird) : index, icônes, sélection, diagramme actif, mode texte.
- `capIco` (l. 72) — Icône d'un élément du modèle, comme dans Capella (variante selon acteur, humain, nature, genre de fonction…),
- `capIcoType` (l. 103) — Icône d'un type d'élément (sans variante), sans modèle chargé.
- `capDiagLoadAird` (l. 127) — Charge un fichier .aird (diagrammes du projet). Sans modèle chargé (ou s'il accompagne un .capella en cours
- `capDiagLireAvecModele` (l. 153) — Lit un .aird déposé avec son modèle, AVANT le chargement de celui-ci (comme le 📁 dossier du projet, `capProjectFromFiles`) :
- `capDiagSetAird` (l. 166) — Mémorise le texte d'un .aird (les diagrammes seront relus par la visionneuse à la prochaine synchronisation).
- `capDiagAvantNouveauModele` (l. 178) — Un autre modèle remplace le modèle affiché : les diagrammes de l'ancien modèle (.aird) ne lui correspondent pas,
- `capDiagApresMaj` (l. 194) — Après une 🔄 mise à jour du modèle (même projet, nouvelle version du .capella) : les diagrammes chargés viennent
- `capDiagRefsManquantes` (l. 221) — Nombre d'éléments du modèle montrés par le .aird chargé (références « fichier#id ») qui n'existent plus dans le modèle affiché.
- `capDiagMajDialogue` (l. 235) — Fenêtre affichée après une 🔄 mise à jour du modèle quand les diagrammes (.aird) peuvent ne plus correspondre :
- `capDiagPickAird` (l. 263) — 📂 Ouvrir le .aird : sélecteur à accès direct ouvert dans le dossier du .capella (Edge/Chrome,
- `capOpenProjectFolder` (l. 282) — 📁 Dossier du projet (écran d'accueil) : charge ensemble le modèle .capella et ses diagrammes .aird.
- `capProjectScanDir` (l. 297) — Lit un dossier du projet (sélecteur ou dossier déposé) sur 2 niveaux (plus le dossier « _rpy » d'un projet Rhapsody) et charge le modèle et 
- `capDiagLecteurProjet` (l. 325) — Lecture des fichiers du projet pour la visionneuse (images des formes « Set Style to Workspace Image » de Capella) : le chemin de
- `capProjectFromFiles` (l. 342) — Charge un projet à partir des fichiers d'un dossier : le .capella (choisi dans l'écran d'accueil s'il y en a plusieurs)
- `capDiagMsg` (l. 377) — Affiche un message bref dans la barre de la vue. @param {string} t - Texte
- `capDiagEnsure` (l. 383) — Crée la vue (une fois) : barre, explorateur classé à gauche (liste, ☷ plan du diagramme — 106 —, ▣ carte de la visionneuse, ▣ carte des lect
- `capDiagSplit` (l. 424) — Séparateur entre l'explorateur et le diagramme : glisser pour régler la largeur de l'explorateur.
- `capDiagSplitV` (l. 443) — Séparateur horizontal entre la liste des diagrammes et la ▣ carte sous l'explorateur : glisser vers le haut agrandit la carte
- `capDiagCarte` (l. 462) — ▣ Carte (mini-carte de la visionneuse) : sous l'explorateur (repliable) ou dans le diagramme, comme dans la visionneuse.
- `CAP_DIAG_ZOOM_MOLETTE` (l. 488) — Facteur de zoom de la visionneuse par 100 unités de molette avec Ctrl (relevé : 1,15 ; continu en fonction de deltaY).
- `capDiagCartePoignees` (l. 497) — Carrés aux angles du cadre bleu de la carte de la visionneuse (`.dgo-carte-vue` de `#dgo-carte`) : les glisser règle la taille de
- `capDiagCarteCadre` (l. 548) — ▣ Carte Capella sous l'explorateur, comme le Zoom de Cameo : la visionneuse cadre sa carte sur le dessin, si bien qu'en dézoomant le cadre
- `CAP_DIAG_CARTE_EVTS` (l. 575) — Types d'événements de la carte Capella convertis par `capDiagCarteTraduire`.
- `capDiagCarteTraduire` (l. 584) — Carte Capella recadrée par `capDiagCarteCadre` : la visionneuse calcule la position d'un clic ou d'un glisser sur sa carte d'après son
- `capDiagCarteMaj` (l. 619) — ▣ Carte selon le format : celle de la visionneuse (Capella) ou celle des lecteurs (`capSyCarteRender`, 87).
- `capDiagBarre` (l. 622) — Barre du haut, commune aux formats : 📂 Ouvrir le .aird… (Capella), ℹ Infos, ⧉ Comparer, ⬇ Exporter… (choix des diagrammes dans sa fenêtre),
- `capDiagFit` (l. 640) — Ajuste la hauteur de la vue à la fenêtre.
- `capDiagSync` (l. 648) — Transmet à la visionneuse le modèle courant (texte XML) et le .aird en attente, si besoin.
- `capDiagAideSouris` (l. 672) — Fenêtre « Souris et clavier dans le dessin » (bouton ? de la barre du diagramme) : aide de la visionneuse, une commande par ligne.
- `capDiagZoneSansBulle` (l. 683) — Zone du dessin de la visionneuse (#vd-zone) sans infobulle du navigateur : son aide (« Clic : choisir · glisser sur le fond… »)
- `capDiagBarreVd` (l. 697) — Réorganise la barre de la visionneuse au-dessus du diagramme, pour qu'elle ne bouge plus d'un diagramme à l'autre :
- `capDiagModeHtml` (l. 738) — Boutons 🖼 Visuel / ≡ Texte et taille du texte (A− A+, en mode texte) de la ligne 2 de la visionneuse. @returns {string} HTML
- `capDiagTexteMaj` (l. 750) — ≡ Texte d'un diagramme Capella : la visionneuse n'a pas de rendu textuel, un volet posé sur le dessin (#cdg-texte dans #vd-zone)
- `capDiagTexteHtml` (l. 765) — Contenu du volet ≡ Texte : nom et description du diagramme, puis les éléments représentés groupés par type (cliquables). @returns {string} H
- `capDiagRevSlot` (l. 781) — Remplit l'emplacement de la revue (📝 Note de revue, 💬 Calque) à côté de la recherche du diagramme.
- `capDiagChainesFiltre` (l. 793) — Liste « Chaînes et chemins » : ne garde que les chaînes fonctionnelles et chemins physiques dessinés dans
- `capRenderDiagrams` (l. 812) — Rendu de la vue 🔲 Diagrammes : enveloppe commune (barre, explorateur, carte) ; dessin par la visionneuse (Capella) ou par les lecteurs (#cd
- `capDiagReps` (l. 835) — Représentations affichables : diagrammes du .aird chargé ({uid, nom, type, sigle, genre, couche}) ou, pour un modèle SysML / UML, les
- `capDiagPrets` (l. 846) — Diagrammes Capella prêts pour un filtre : visionneuse créée et .aird lu (sans ouvrir la vue 🔲 Diagrammes).
- `capDiagContenu` (l. 858) — Contenu d'un diagramme Capella sans l'ouvrir (API `elements` de la visionneuse ; une Part désigne son composant) : éléments du modèle
- `capDiagFiltreHtml` (l. 878) — Choix « 🔲 Diagramme » d'une vue de liens : diagrammes Capella des couches données (tableaux exclus), puis portée du filtre
- `capDiagFiltreWire` (l. 901) — Branche le choix « 🔲 Diagramme » rendu par `capDiagFiltreHtml`.
- `capDiagFiltreLien` (l. 915) — Filtre « 🔲 Diagramme » d'un lien entre deux composants.
- `capDiagFiltreForme` (l. 927) — Filtre « 🔲 Diagramme » d'un composant (vues par composant) : dessiné dans le diagramme choisi.
- `capDiagLiensMenu` (l. 941) — ⇄ Liens : pour un diagramme PA, petit menu sous le bouton (🔌 Physical Links entre les nœuds, ou 🔀 Component Exchanges entre les
- `capDiagLiensOuvrir` (l. 965) — ⇄ Liens du diagramme ouvert : la vue des liens de sa couche, filtrée sur ce diagramme (liens entre les composants affichés) —
- `capDiagCouche` (l. 982) — Libellé et couleur d'une couche ARCADIA (OA, SA, LA, PA, EPBS) ou d'une famille SysML / UML (STR, BEH, REQ, ORG).
- `capDiagParents` (l. 992) — Parents et nœuds de l'arbre du modèle (`capTreeData`), pour remonter le chemin d'un élément. @returns {{map:Map<string,object>, noeuds:Map<s
- `capDiagCibleId` (l. 1001) — Élément représenté par un diagramme : cible du descripteur Capella (.aird), élément porteur d'une vue SysML / UML. @param {object} rep - Rep
- `capDiagParCible` (l. 1007) — Diagrammes par élément représenté (classement 🌳 Arborescence, vue 🌳 Arborescence du modèle : 21). @returns {Map<string,object[]>} id → rep
- `capDiagDe` (l. 1023) — Diagrammes d'un élément : ceux dont il est la cible (`cibles`) et ceux où il est dessiné (`presences`) — visionneuse pour Capella,
- `capDiagMasques` (l. 1038) — Éléments **masqués** de chaque diagramme Capella, lus dans le .aird : présents dans le diagramme mais invisibles sur le dessin —
- `capDiagMasque` (l. 1066) — Vrai si un élément est masqué dans un diagramme Capella (présent dans le .aird, invisible sur le dessin ; `capDiagMasques`).
- `capDiagSyIdx` (l. 1069) — Index des vues des lecteurs : élément porteur → vues, élément dessiné → vues (formes et `data-sem` du SVG). @returns {{lec:object, cibles:Ma
- `capDiagRang` (l. 1083) — Rang d'une couche pour le tri. @param {string} c - Couche @returns {number}
- `capDiagIcones` (l. 1086) — Icône de chaque diagramme : reprise de la liste (masquée) de la visionneuse, ou dessinée par le lecteur (`capSyVueIco`). @returns {Map<strin
- `capDiagFiltrees` (l. 1096) — Représentations filtrées par la recherche (nom, type, sigle, couche ; origine pour les lecteurs). @returns {object[]}
- `capDiagGroupes` (l. 1108) — Regroupe les représentations selon le classement choisi : Capella — couche › type, couche, type, nom ; lecteurs — genre › origine,
- `capDiagArbo` (l. 1160) — Classement 🌳 Arborescence : chaque diagramme sous l'élément qu'il représente (cible du descripteur Capella, élément porteur d'une
- `capDiagDefautOuvert` (l. 1184) — Ouverture par défaut d'un groupe : couches et nœuds de l'arborescence ouverts, types repliés.
- `capDiagOuvert` (l. 1192) — Un groupe est-il ouvert ? Selon le défaut (`capDiagDefautOuvert`) et les bascules de l'utilisateur ; tout est ouvert pendant une recherche.
- `capDiagListe` (l. 1199) — Rend la liste classée (panneau gauche), commune aux formats : filtre, classement, ⊞ ⊟, groupes repliables ou 🌳 arborescence compacte, cases
- `capDiagVarMaj` (l. 1272) — 🎚 Variante surlignée sur le diagramme Capella ouvert (108) : choix de la barre (refait si le modèle a changé) et classes
- `capDiagMarquerActif` (l. 1279)
- `capDiagRepsGroupe` (l. 1289) — Représentations d'un groupe de la liste (selon la clé).
- `capDiagClic` (l. 1296) — Clics de la vue : barre (ouvrir, export, sélection), carte, groupes repliables, diagrammes. @param {MouseEvent} e
- `capDiagOuvrirUid` (l. 1331) — Ouvre un diagramme ou une vue dans la vue 🔲 déjà affichée : visionneuse (Capella) ou partie droite des lecteurs (87).
- `capDiagChange` (l. 1338) — Cases à cocher (diagramme, groupe, tout) et choix du classement. @param {Event} e
- `capDiagOpen` (l. 1353) — Ouvre un diagramme dans la vue 🔲 Diagrammes Capella et y met un élément en évidence.
- `capDiagInfo` (l. 1364) — Panneau de détail d'un diagramme (comme pour un élément du modèle), même fiche pour tous les formats : type, couche ou famille,
- `capDiagInfoBascule` (l. 1406) — Bouton ℹ Infos de la barre : ouvre la fiche du diagramme dans le panneau de détail ; un second clic, la fiche de ce
- `capDiagDetail` (l. 1421) — Section « Diagrammes » du panneau de détail, même format pour tous les formats : diagrammes dont l'élément est la cible, diagrammes où
- `capDiagSvg` (l. 1443) — SVG autonome d'un diagramme (planches, ⧉ comparaison, 📑 dossiers, 📤 relecture) : dessin de la visionneuse obtenu sans ouvrir le
- `capDiagSvgVisionneuse` (l. 1462) — SVG autonome du diagramme affiché par la visionneuse : son export ⬇ › SVG est intercepté (aucun téléchargement), sans rouvrir
- `capDiagSvgVite` (l. 1489) — SVG d'un diagramme sans l'ouvrir ni changer de vue, tout de suite : dessin de la visionneuse (`svg(uid)`) pour Capella, document de la
- `capSvgTaille` (l. 1502) — Taille d'un SVG autonome : attributs width / height de la racine, sinon sa viewBox.
- `capSvgEnLigne` (l. 1520) — SVG autonome prêt à être inséré tel quel dans une page HTML (rapports, dossiers) : son texte devient cherchable (Ctrl+F, champ de
- `capBlobDataUrl` (l. 1540) — Lit un Blob en adresse data: (image collée dans un contenu HTML).
- `CAP_DIAG_UN` (l. 1547) — Commandes d'un diagramme seul ajoutées aux menus « 📋 Copier / exporter ▾ » de la visionneuse (Capella) et des vues des lecteurs
- `CAP_DIAG_UN_BOUTON` (l. 1557) — Libellé du bouton du menu d'export d'un diagramme seul (visionneuse et vues des lecteurs), plus parlant que ⬇▾.
- `CAP_DIAG_UN_TITRE` (l. 1559) — Infobulle de ce bouton.
- `capDiagUnBouton` (l. 1568) — Bouton d'une commande de CAP_DIAG_UN pour un menu d'export.
- `capDiagUnHtml` (l. 1580) — Haut du menu d'export d'un diagramme seul : rubrique « 📋 Copier dans le presse-papiers » (commandes clip-…), puis titre de la rubrique
- `capDiagUnMenu` (l. 1588) — Complète le menu d'export de la visionneuse (rempli par elle à chaque ouverture) : copies d'abord, puis ses téléchargements sous
- `capDiagUnLibelle` (l. 1598) — Libellé du bouton d'export de la visionneuse : « 📋 Copier / exporter ▾ » pour un diagramme, « ⬇ CSV ▾ » pour un tableau Capella
- `capDiagExporterUn` (l. 1617) — ⬇ / 📋 Export d'un diagramme seul, commun à la visionneuse Capella et aux vues des lecteurs : téléchargement JPEG, ou copie dans le
- `capDiagUnCapella` (l. 1648) — Commande d'export d'un diagramme seul (menu ⬇ de la visionneuse) appliquée au diagramme Capella ouvert.
- `capDiagPlanche` (l. 1664) — Planche d'un diagramme : cadre, en-tête (couche, sigle, nom, type), diagramme centré, cartouche technique
- `capDiagTexte` (l. 1743) — Texte brut d'une description Capella (attribut XML contenant du HTML).
- `capDiagDocHtml` (l. 1755) — Documentation HTML d'un diagramme telle qu'écrite dans Capella (entités de l'attribut XML décodées, non filtrée).
- `capDiagMeta` (l. 1766) — Description et élément représenté d'un diagramme, lus dans le .aird (DRepresentationDescriptor : documentation, target).
- `capDiagElements` (l. 1790) — Annexe d'un diagramme : éléments du modèle représentés (attributs data-sem du SVG), triés par couche, type et nom.
- `capDiagElementsIds` (l. 1799) — Éléments du modèle d'une liste d'identifiants (sans doublon), triés par couche, type et nom.
- `capDiagAnnexeCsv` (l. 1811) — Annexe au format CSV (séparateur ;, BOM) : en-tête du diagramme, description, puis éléments représentés.
- `CAP_DIAG_ANX` (l. 1818) — Lignes d'annexe par page PDF.
- `capDiagAnnexePages` (l. 1827) — Pages d'annexe du PDF (A4 paysage) : tableau des éléments représentés.
- `capDiagCibles` (l. 1863) — Diagrammes visés par l'export, dans l'ordre de la liste (couche, type, nom).
- `capDiagExportReps` (l. 1873) — Diagrammes de la liste de la fenêtre d'export (sans les tableaux), filtrés par sa recherche (sans accents, mots dans le désordre). @returns 
- `capDiagExportListeHtml` (l. 1883) — Liste à cocher des diagrammes de la fenêtre d'export, par couche (ou famille) puis type : cases de groupe (cochées, partielles),
- `capDiagExportPorteeHtml` (l. 1903) — Choix « Diagrammes » de la fenêtre d'export (ouvert, cochés, affichés, tous) avec leur nombre. @returns {string} HTML
- `capDiagExportDialog` (l. 1912) — Fenêtre « Exporter des diagrammes » : diagrammes (liste à cocher et portée), mise en page, formats, aperçu de la planche.
- `capDiagApercu` (l. 1982) — Aperçu de la planche du premier diagramme visé (diagramme ouvert s'il en fait partie).
- `capDiagPdfSommaire` (l. 2001) — Page de sommaire du PDF (paysage A4) : projet, date, nombre de planches, liste par couche et type avec numéros de page.
- `CAP_DIAG_PDF_ALERTE` (l. 2043) — Seuil (Mo) au-delà duquel l'export PDF demande confirmation.
- `capDiagPdfEstimation` (l. 2053) — Taille estimée du PDF, d'après la surface des planches rastérisées (même bornes que capSvgToCanvas)
- `capDiagExport` (l. 2067) — Export groupé des diagrammes en planches : capture de tous les diagrammes, puis pagination
- `capDiagExportHtml` (l. 2139) — Rapport HTML autonome : onglet Sommaire (tableau avec liens) et onglet Planches

## 55-revue.js — 1353 lignes

- `capRevNorm` (l. 27) — Complète des données de revue (lues dans la page ou un fichier) avec les valeurs par défaut.
- `capRevStatuts` (l. 36) — @returns {object[]} statuts d'un commentaire {k, l, c, i} (k : valeur enregistrée)
- `capRevCrits` (l. 43) — @returns {object[]} niveaux de criticité {k, l, c} ('' : non renseignée)
- `capRevCats` (l. 50) — @returns {object[]} catégories {k, l} ('' : non renseignée)
- `capRevSt` (l. 54) — @param {object} c - Commentaire @returns {object} statut
- `capRevCr` (l. 56) — @param {object} c - Commentaire @returns {object} criticité
- `capRevClosed` (l. 58) — @param {object} c - Commentaire @returns {boolean} vrai si le commentaire est clos (validé ou rejeté)
- `capRevLate` (l. 60) — @param {object} c - Commentaire @returns {boolean} vrai si l'échéance est dépassée et le commentaire non clos
- `capRevFieldLabel` (l. 62) — Libellé d'un champ commenté. @param {string} f - '' (élément), 'name', 'description' ou attribut @returns {string}
- `capRevDate` (l. 64) — Date ISO → date courte affichée. @param {string} d @returns {string}
- `capRevDateTime` (l. 66) — Date ISO → date et heure affichées. @param {string} d @returns {string}
- `capRevSave` (l. 74) — Enregistre la revue dans la page (bloc JSON repris par la 💾 Page HTML) et rafraîchit l'affichage.
- `capRevRefresh` (l. 82) — Rafraîchit tout ce qui montre la revue : badge, panneau, calque du diagramme, marques des vues.
- `capRevMarkSaved` (l. 94) — La page vient d'être enregistrée : plus aucun commentaire en attente d'enregistrement.
- `capRevUnsavedCount` (l. 96) — @returns {number} nombre de commentaires modifiés depuis le dernier enregistrement ou export
- `capRevUid` (l. 98) — Identifiant unique d'un commentaire. @returns {string}
- `capRevHash` (l. 103) — Empreinte courte (FNV-1a 32 bits) d'un texte. @param {string} s @returns {string}
- `capRevValue` (l. 111) — Valeur commentée d'un élément : nom, description (texte), attribut, ou pour l'élément entier
- `capRevSnap` (l. 124) — Mémorise la valeur commentée : empreinte, extrait du texte (champ) ou attributs et nombre d'enfants (élément).
- `capRevTarget` (l. 136) — Cible d'un commentaire pour un élément du modèle chargé.
- `capRevTargetState` (l. 141) — État d'une cible sur le modèle chargé. @param {object} t - Cible @returns {string} 'same' | 'changed' | 'deleted' | 'na'
- `capRevState` (l. 147) — État d'un commentaire (pire état de ses cibles). @param {object} c @returns {string} 'same' | 'changed' | 'deleted' | 'na'
- `capRevToCheck` (l. 153) — @returns {object[]} commentaires non clos dont une cible a changé ou disparu, ou marqués « Corrigé, à vérifier »
- `capRevProjectId` (l. 158) — @returns {string} identifiant (UUID) de l'élément racine Project du modèle chargé ('' sans modèle)
- `capRevProjectName` (l. 160) — @returns {string} nom du Project du modèle chargé
- `capRevOtherProject` (l. 162) — @param {object} c - Commentaire @returns {boolean} vrai si le commentaire a été posé sur un autre projet que celui chargé
- `capRevMatch` (l. 176) — Compare une revue (ou des commentaires) au modèle chargé. Critères, dans l'ordre :
- `CAP_REV_MIN_ELTS` (l. 192) — En dessous de ce nombre d'éléments commentés, la part retrouvée dans le modèle ne suffit pas à conclure.
- `capRevOnModelLoad` (l. 196) — Après le chargement d'un modèle : rattache au projet les anciens commentaires qui n'en avaient pas,
- `capRevBadge` (l. 210) — Met à jour le badge des commentaires (bouton 💬 Revue et menu 💬 Revue & documents de la barre) :
- `capRevToggle` (l. 221) — Ouvre ou ferme le panneau 💬 Revue (dans la page, ou dans sa fenêtre séparée si elle est ouverte : elle passe alors au premier plan).
- `capDockDet` (l. 240) — @returns {HTMLElement|null} panneau de détail du mode affiché (vues Capella ou Relation Map)
- `capDockRevOn` (l. 242) — @returns {boolean} panneau de revue ouvert dans la page (pas dans sa fenêtre séparée)
- `capDockDetOn` (l. 244) — @returns {boolean} panneau de détail du mode affiché ouvert
- `capDockTabsHtml` (l. 250) — Onglets 🔎 Propriétés / 💬 Revue affichés en tête des deux panneaux quand ils sont ouverts ensemble.
- `capDockShow` (l. 260) — Affiche l'un des deux panneaux ancrés quand ils sont ouverts ensemble.
- `CAP_DOCK_W` (l. 262) — Largeur par défaut de la colonne de droite (panneaux de détail et de revue), en pixels.
- `capDockWidthApply` (l. 264) — Applique la largeur commune des panneaux de droite (réglage `_capNav.dockW`, enregistré avec la barre).
- `capDockEdgeAt` (l. 271) — @returns {HTMLElement|null} panneau de droite visible dont le bord gauche se trouve sous le pointeur (à 5 px près)
- `capDockResizeDown` (l. 282) — Bord gauche des panneaux de droite : glisser pour régler leur largeur commune (double-clic : largeur par défaut).
- `capDockSync` (l. 295) — Place le panneau de revue dans la colonne de droite du mode affiché et règle les onglets partagés avec le panneau de détail.
- `capRevPanel` (l. 308) — @returns {HTMLElement} panneau 💬 Revue (créé au premier appel ; il peut se trouver dans la fenêtre séparée)
- `capRevPop` (l. 319) — @returns {Window|null} fenêtre séparée de la revue, si elle est ouverte
- `capRevDoc` (l. 321) — @returns {Document} document où l'utilisateur travaille sur la revue : la fenêtre séparée si elle a le focus, sinon la page
- `capRevQ` (l. 323) — @param {string} id @returns {HTMLElement|null} élément du panneau (page ou fenêtre séparée)
- `capRevConfirm` (l. 325) — @param {string} msg @returns {boolean} confirmation demandée dans la fenêtre où l'on travaille
- `capRevAlert` (l. 327) — @param {string} msg - Message affiché dans la fenêtre où l'on travaille
- `capRevPopOut` (l. 334) — ⧉ Ouvre le panneau 💬 Revue dans une fenêtre séparée (à placer sur un autre écran). La fenêtre dépend de la page :
- `capRevPopTheme` (l. 353) — Recopie le thème de la page (attributs et variables de couleur de <html>) dans la fenêtre séparée. @param {Window} w
- `capRevPopBack` (l. 358) — Fenêtre séparée fermée : le panneau revient (fermé) dans la page.
- `capRevRender` (l. 367) — Affiche le contenu du panneau 💬 Revue (onglet courant).
- `capRevPeople` (l. 400) — Personnes connues : participants, auteurs et responsables des commentaires. @returns {string[]}
- `capRevFiltered` (l. 406) — @returns {object[]} commentaires de l'onglet 💬 Commentaires, filtrés et triés
- `capRevListHtml` (l. 428) — Onglet 💬 Commentaires : filtres et cartes. @returns {string} HTML
- `capRevCardHtml` (l. 448) — Carte d'un commentaire (repliée : en-tête, titre, méta ; dépliée : texte complet, réponses, actions).
- `capRevTargetsHtml` (l. 478) — Pastilles des cibles d'un commentaire (élément + champ, diagramme), cliquables. @param {object} c @returns {string} HTML
- `capRevPanelClick` (l. 489) — Clics du panneau (délégation). @param {MouseEvent} e
- `capRevPanelInput` (l. 524) — Saisie dans le panneau : recherche, réglages. @param {Event} e
- `capRevPanelChange` (l. 529) — Listes et cases du panneau : filtres, statut d'un commentaire, réglages. @param {Event} e
- `capRevGet` (l. 541) — @param {string} id @returns {object|undefined} commentaire
- `capRevGoto` (l. 548) — Montre la cible d'un commentaire : sa note dans le diagramme (s'il a été posé sur un diagramme et que le .aird
- `capRevValidate` (l. 561) — Valide un commentaire (correction vérifiée) : statut Validé, date et vérificateur. @param {object} c
- `capRevResnap` (l. 566) — Prend la version actuelle du modèle comme nouvelle référence des cibles d'un commentaire. @param {object} c
- `capRevNew` (l. 577) — Nouveau commentaire : ouvre l'éditeur avec ses cibles (et sa note de diagramme) déjà renseignées.
- `capRevEdit` (l. 585) — Éditeur d'un commentaire (fenêtre) : texte (seul champ obligatoire), titre, criticité, catégorie, statut,
- `capRevDetailHead` (l. 694) — Boutons 💬 du panneau de détail, sous le nom de l'élément : commenter l'élément, son nom, sa description.
- `capRevAttrBtn` (l. 708) — Petit bouton 💬 d'un attribut du panneau de détail (visible au survol) : commenter cet attribut.
- `capRevDetailSection` (l. 717) — Section « Commentaires » du panneau de détail : commentaires portant sur l'élément.
- `capRevDetailSectionIn` (l. 727) — Contenu de la section « Commentaires » du panneau de détail.
- `capRevShow` (l. 736) — Ouvre 💬 Revue sur un commentaire (déplié). @param {string} id
- `capRevShowFor` (l. 742) — Ouvre 💬 Revue sur les commentaires d'un élément. @param {string} id
- `CAP_REV_ID_ATTRS` (l. 747) — Attributs portant l'identifiant d'un élément du modèle dans les vues (blocs, tableaux, listes, diagrammes).
- `capRevChainAt` (l. 753) — Chaîne (⚡ Chaînes) dans laquelle se trouve un élément de l'interface : carte de chaîne ou graphe de la vue Relation Map des chaînes.
- `capRevChainFns` (l. 762) — Fonctions (ou composants) d'une chaîne, pour les proposer comme éléments commentés.
- `capRevElementAt` (l. 774) — Élément du modèle désigné par un nœud de l'interface (lui ou un de ses parents) : attribut d'identifiant
- `capRevContext` (l. 788) — Menu du clic droit dans les vues : sur un élément, commenter l'élément, son nom, sa description, voir ses commentaires.
- `capRevShowDiag` (l. 833) — Ouvre 💬 Revue sur les notes du diagramme ouvert.
- `capRevMarkSchedule` (l. 839) — Programme la mise à jour des marques 💬 (après un rendu de vue).
- `capRevMark` (l. 841) — Marque d'un 💬 les blocs, cartes et noms cliquables des éléments qui ont des commentaires non clos.
- `capRevDiagCtx` (l. 862) — Contexte du dessin qui porte les notes : la vue calculée SysML v2 affichée (87, `capSyRevCtx`, identifiant « sy:<clé> »),
- `capRevDiagUid` (l. 870) — @returns {string} identifiant du diagramme ouvert dans la visionneuse, ou de la vue SysML affichée ('' sinon)
- `capRevSemAt` (l. 878) — Élément du modèle dessiné sous un point de l'écran (forme ou lien portant `data-sem` dans le SVG du contexte).
- `capRevDiagBar` (l. 888) — Commandes de la revue dans la barre de 🔲 Diagrammes Capella : 📝 Note (à glisser sur le diagramme) et
- `capRevLayerEnsure` (l. 896) — Installe (une fois) le calque des commentaires au-dessus du diagramme et ses écouteurs.
- `capRevDiagNoteAt` (l. 942) — Pose une note de revue sur le diagramme ouvert, à un point de l'écran (centre de la vue par défaut),
- `capRevDiagBox` (l. 960) — Boîte d'un élément du diagramme en coordonnées du diagramme (union de ses formes dessinées).
- `capRevLayerDraw` (l. 975) — Dessine les notes du diagramme ouvert sur le calque : un plan qui suit le zoom et le déplacement
- `capRevNoteClick` (l. 1019) — Boutons d'une note du calque : lier, modifier, réduire / agrandir. @param {MouseEvent} e
- `capRevToggleTarget` (l. 1033) — Lie un élément à un commentaire, ou le délie s'il l'était déjà.
- `capRevNoteLine` (l. 1047) — Trait tiré depuis la poignée ● d'une note : suit le pointeur (élément visé en surbrillance) ;
- `capRevNoteDown` (l. 1068) — Glisser une note (en-tête ou pastille), la redimensionner (coin) ou tirer un trait vers un élément (poignée ●). @param {PointerEvent} e
- `capRevDiffHtml` (l. 1097) — Différence entre la valeur commentée et le modèle chargé, pour une cible.
- `capRevCheckHtml` (l. 1111) — Onglet 🔁 Vérifier. @returns {string} HTML
- `capRevCheckAll` (l. 1128) — Valide tous les commentaires à vérifier (après confirmation).
- `capRevReportList` (l. 1137) — @returns {object[]} commentaires du rapport (ceux de la liste filtrée, ou tous)
- `capRevSynthese` (l. 1139) — Tableau croisé statut × criticité. @param {object[]} l - Commentaires @returns {string} HTML
- `capRevReportTab` (l. 1147) — Onglet 📄 Rapport : synthèse et exports. @returns {string} HTML
- `capRevGroupes` (l. 1165) — Groupes du rapport selon le regroupement choisi.
- `capRevReportHtml` (l. 1175) — Télécharge le rapport HTML autonome de la revue.
- `capRevCsv` (l. 1198) — Télécharge les commentaires du rapport en CSV (une ligne par commentaire).
- `capRevCfgHtml` (l. 1210) — Onglet ⚙ Réglages. @returns {string} HTML
- `capRevCfgAction` (l. 1232) — Actions de l'onglet ⚙ Réglages : participants, export, import, suppression.
- `capRevExport` (l. 1240) — Exporte la revue (participants et commentaires) dans un fichier .json réutilisable.
- `capRevImport` (l. 1247) — Importe un fichier .json de revue, ou une page de 📤 revue ciblée relue (.html), et la fusionne avec les commentaires de la page.
- `capRevImportConfirm` (l. 1281) — Fenêtre d'avertissement avant d'importer une revue qui ne semble pas porter sur le modèle chargé :
- `capRevMerge` (l. 1315) — Fusionne une revue importée : nouveaux commentaires ajoutés (renumérotés si leur numéro est pris),

## 56-accueil.js — 911 lignes

- `CAP_HOME_DND` (l. 23) — Type de données glissées (référence vers un diagramme ou un élément).
- `capHomeNorm` (l. 30) — Complète des données d'accueil (lues dans la page ou un fichier) avec les valeurs par défaut.
- `capHomeUid` (l. 45) — Identifiant unique (point, section, document, note). @returns {string}
- `capHomeSave` (l. 48) — Enregistre l'accueil dans la page (bloc JSON repris par la 💾 Page HTML).
- `capHomeSaveLater` (l. 55) — Enregistrement différé (saisie au clavier).
- `capHomeSetData` (l. 60) — Remplace les données de l'accueil (📄 Ouvrir un projet de travail) et réaffiche la vue si elle est ouverte.
- `capHomeRefEl` (l. 74) — Référence vers un élément du modèle.
- `capHomeReps` (l. 79) — Représentations du .aird chargé (la visionneuse est préparée si besoin), ou diagrammes et vues du lecteur (SysML, UML). @returns {object[]}
- `capHomeRefDiag` (l. 90) — Référence vers un diagramme.
- `capHomeRefOk` (l. 92) — @param {object} ref @returns {boolean} vrai si la cible existe (élément du modèle, diagramme du .aird chargé)
- `capHomeRefIco` (l. 99) — Icône d'une référence : dessin Capella de l'élément ou du diagramme.
- `capHomeRefNom` (l. 105) — Nom affiché d'une référence (nom actuel dans le modèle si l'élément existe). @param {object} ref @returns {string}
- `capHomeRefType` (l. 107) — Type lisible d'une référence. @param {object} ref @returns {string}
- `capHomeChip` (l. 114) — Pastille d'une référence (dans un point de check-list ou le périmètre d'un plan), cliquable, avec ✕ pour la retirer.
- `capHomeRefOpen` (l. 124) — Ouvre la cible d'une référence : diagramme (🔲 Diagrammes Capella) ou panneau de détail de l'élément.
- `capRenderHome` (l. 139) — Affiche la vue 🏠 Accueil (et rafraîchit les check-lists et dossiers ouverts dans une fenêtre séparée).
- `CAP_HOME_SCROLLS` (l. 168) — Zones qui défilent dans l'accueil (vue ou fenêtre séparée) : page, liste de gauche, document ouvert.
- `capHomeScrollGet` (l. 174) — Positions de défilement des zones de l'accueil, avant un nouveau rendu.
- `capHomeScrollSet` (l. 180) — Rétablit les positions de défilement après un rendu (plier un chapitre, cocher une case… ne ramène plus en haut).
- `capHomeCapellaVersion` (l. 185) — @returns {string} version de Capella du modèle, lue dans les espaces de noms du fichier ('' si inconnue)
- `capHomeCouches` (l. 194) — Contenu du modèle par couche : nombre d'éléments et types principaux (hors types techniques et paquetages).
- `capHomeProgress` (l. 201) — @param {object} d - Check-list ou plan @returns {{ok:number, n:number}} points cochés / points
- `capHomeBar` (l. 203) — Barre d'avancement. @param {{ok:number,n:number}} p @returns {string} HTML
- `capHomeCartes` (l. 210) — Cartes de l'onglet 🏠 Projet, dans l'ordre par défaut : k = clé, l = titre, w = largeur par défaut (1 ou 2 colonnes),
- `capHomeCartesOrdre` (l. 252) — @returns {string[]} clés des cartes affichées, dans l'ordre choisi (cartes nouvelles ajoutées à la fin)
- `capHomeProjetHtml` (l. 258) — Onglet 🏠 Projet : cartes (ordre, largeur et cartes masquées réglables par ⚙ Disposer). @returns {string} HTML
- `capHomeFormat` (l. 275) — Format du modèle affiché. @returns {'capella'|'sysml2'|'uml'} uml : UML et SysML v1 (lecteur UML d'Arcature)
- `capHomeFormatPuce` (l. 277) — Pastille du format affiché (nom précis pour UML / SysML v1). @returns {{l:string, c:string}}
- `capHomeAutresFormats` (l. 279) — Vues des menus propres à un autre format que celui du modèle affiché (elles ne sont pas « sans données »). @returns {Set<string>}
- `capHomeFamilles` (l. 285) — Familles d'éléments d'un modèle SysML v2 / UML / SysML v1 (structure, comportement, exigences & cas, organisation), avec leurs types les
- `capHomeCase` (l. 301) — Case de « Fichiers du projet » (en-tête de 🏠 Projet) : un fichier attendu pour le format et son état.
- `capHomeTaches` (l. 307) — Tâches proposées par « Que voulez-vous faire ? », selon le format et l'état du modèle affiché : [icône, titre, description, clé de vue
- `capHomeTachesHtml` (l. 337) — Section « Que voulez-vous faire ? » de l'onglet 🏠 Projet (masquable, réaffichée par ⚙ Disposer). @returns {string} HTML
- `capHomeLibs` (l. 347) — Bibliothèques du projet et leur état : référencées par le modèle (72, capLibScan) ou chargées sans être référencées.
- `capHomeEnteteHtml` (l. 359) — En-tête de l'onglet 🏠 Projet : pastille du format, nom du modèle, « Fichiers du projet » (une case par fichier attendu pour ce
- `capHomeModeles` (l. 414) — Modèles de check-lists (ARCADIA) : sections et points proposés.
- `capHomeNewDoc` (l. 436) — Crée une check-list ou un plan de revue et l'ouvre.
- `capHomeQuickDoc` (l. 459) — ✚ Check-list rapide : une section, un point par ligne (au moins un point vide), puis ouverture.
- `capHomeDocsHtml` (l. 469) — Onglet ☑ Check-lists & plans de revue : création (listes « Nouvelle check-list », « Nouveau plan de revue »), import,
- `capHomeDocHtml` (l. 491) — Document ouvert : en-tête (titre, avancement, actions), champs du plan de revue, sections et points.
- `capHomePerimIds` (l. 537) — Identifiants du périmètre d'un plan : éléments et diagrammes du périmètre et des points.
- `capHomeComPerim` (l. 543) — @param {object} c - Commentaire de revue @param {{el:Set,diag:Set}} ids - Périmètre @returns {boolean} vrai si le commentaire porte sur le p
- `capHomeDocExport` (l. 549) — Document HTML imprimable d'une check-list ou d'un plan de revue.
- `capHomeDocImport` (l. 577) — Importe une check-list ou un plan de revue enregistré en .json (💾 .json).
- `CAP_HOME_LARG` (l. 597) — Bornes de largeur des volets réglables (px).
- `capHomeLargeur` (l. 603) — Attribut style de la largeur choisie pour un volet (rien : largeur par défaut).
- `capHomeSplit` (l. 609) — Poignée de redimensionnement d'un volet, placée entre le volet et le document (double-clic : largeur par défaut).
- `capHomeSplitDown` (l. 614) — Glisser la poignée d'un volet : la largeur suit la souris, puis elle est enregistrée dans la page.
- `capHomePaletteHtml` (l. 629) — Palette à droite (check-lists, dossiers, fenêtres séparées) : recherche, diagrammes, éléments. @returns {string} HTML
- `capHomeCarteHtml` (l. 644) — Bas de la palette 📎 : ▣ aperçu du diagramme choisi (`_capHomeUi.carte` : clic sur un diagramme de la palette, d'un dossier ou d'une
- `capHomeCarte` (l. 662) — Affiche l'aperçu ▣ d'un diagramme en bas de la palette 📎 (dépliée au besoin), dans la vue et les fenêtres séparées.
- `capHomeDiagClic` (l. 675) — Clic sur un diagramme là où la palette 📎 est affichée (palette, pastille d'un dossier ou d'une check-list) : ▣ aperçu en bas de
- `capHomePaletteList` (l. 685) — Résultats de la palette : diagrammes (filtrés), éléments dont le nom contient la recherche. @returns {string} HTML
- `capHomeRender` (l. 704) — Réaffiche la vue 🏠 Accueil si elle est affichée, et les fenêtres séparées ouvertes.
- `capHomeDocOf` (l. 713) — Check-list ou plan concerné par un élément de l'interface (vue ou fenêtre séparée).
- `capHomeCurDoc` (l. 715) — @returns {object|undefined} document ouvert dans l'onglet ☑
- `capHomeWin` (l. 720) — Fenêtre d'un élément de l'interface (la page, ou une fenêtre séparée) : boîtes de dialogue au bon endroit.
- `capHomeFind` (l. 726) — Premier élément correspondant au sélecteur, dans la page ou les fenêtres séparées (curseur placé après un rendu).
- `capHomeWire` (l. 736) — Branche (une fois) les écouteurs d'un conteneur (vue ou fenêtre séparée) : clics, saisies, glisser-déposer,
- `CAP_HOME_CARTE` (l. 777) — Type de données glissées pour réordonner les cartes de 🏠 Projet.
- `capHomeCarteMove` (l. 783) — Place une carte de 🏠 Projet avant une autre.
- `capHomeDrop` (l. 794) — Dépôt d'une référence (ou d'un texte) sur une zone : périmètre, point, section, dossier.
- `capHomeItemAdd` (l. 811) — Ajoute un point à une section (après un point donné, sinon à la fin) et y place le curseur.
- `capHomeMove` (l. 818) — Déplace un objet d'une liste d'un cran. @param {Array} l @param {number} i @param {number} dir - -1 / +1
- `capHomeClick` (l. 821) — Clics de la vue et des fenêtres séparées (délégation). @param {MouseEvent} e
- `capHomeInput` (l. 888) — Saisie : fiche projet, titres, champs du plan, points, recherche de la palette. @param {Event} e
- `capHomeChange` (l. 902) — Listes et cases : création d'une check-list ou d'un plan, champs du plan, case d'un point. @param {Event} e

## 57-projet-page.js — 210 lignes

- `CAP_PROJET_VERSION_MIN` (l. 16) — Plus ancienne version d'Arcalyse dont les pages enregistrées sont reprises sans réserve.
- `CAP_PROJET_BLOCS` (l. 18) — Blocs JSON d'une page enregistrée repris à l'ouverture d'un projet de travail.
- `capProjetPagePick` (l. 25) — 📄 Ouvrir un projet de travail : choix de la page HTML (sélecteur à accès direct quand le navigateur le permet,
- `capProjetPageOuvrir` (l. 45) — Lit une page HTML de projet (choisie ou déposée), analyse son contenu et propose ce qu'il faut reprendre.
- `capProjetPageLire` (l. 67) — Analyse le texte d'une page HTML enregistrée, sans l'exécuter.
- `capProjetVersionCmp` (l. 82) — Compare deux numéros de version (« 2.1 », « 2.10.1 »).
- `capProjetBloc` (l. 94) — Relit un bloc JSON d'une page enregistrée (ensembles « __set » reconstitués, comme les fichiers ⚙ d'interface).
- `capProjetParties` (l. 104) — Parties d'une page de projet, avec ce qu'elles contiennent (pour la fenêtre de choix).
- `capProjetPageDialogue` (l. 132) — Fenêtre « Ouvrir un projet de travail » : version de la page, compatibilité, parties à reprendre (cochées),
- `capProjetPageAppliquer` (l. 173) — Applique une page de projet : travail et réglages cochés, puis modèle et diagrammes ; ouvre 🏠 Accueil.

## 58-revue-ciblee.js — 293 lignes

- `capRevAvisListe` (l. 15) — Avis qu'un relecteur peut donner en répondant à un commentaire : k = valeur enregistrée, l = libellé.
- `capRevAvis` (l. 19) — @param {object} r - Réponse @returns {string} libellé de son avis ('' sans avis)
- `capRevCibleeDialog` (l. 25) — Fenêtre « 📤 Revue ciblée » : titre, consignes, date de retour, commentaires à soumettre (cases), options.
- `capRevCibleeDiagrammes` (l. 94) — Diagrammes commentés (notes posées sur un diagramme) : SVG exporté par la visionneuse, avec les notes des
- `capRevCibleeExport` (l. 119) — Crée et télécharge la page HTML de revue ciblée.
- `capRevCibleePage` (l. 140) — Code HTML complet de la page de revue ciblée (autonome, hors ligne) : données, styles, script de saisie des réponses.
- `$` (l. 190)
- `esc` (l. 191)
- `dt` (l. 192)
- `find` (l. 193)
- `uid` (l. 194)
- `ink` (l. 195)
- `me` (l. 196)
- `mark` (l. 197)
- `mine` (l. 198)
- `render` (l. 199)
- `counts` (l. 213)
- `card` (l. 214)
- `rep` (l. 225)
- `renderNew` (l. 227)
- `needMe` (l. 233)
- `dl` (l. 249)
- `base` (l. 250)
- `save` (l. 251)
- `exportJson` (l. 252)
- `capRevCibleeVersRevue` (l. 269) — Convertit une revue ciblée relue (page .html ou ses données) en revue importable (type « arcalyse-revue ») :
- `capRevCibleeLire` (l. 286) — Lit les données d'une page de revue ciblée (.html relue par un relecteur).

## 59-comparaison-aird.js — 294 lignes

- `capDgAnalyser` (l. 23) — Analyse un .aird : un enregistrement par diagramme (descripteur), avec les éléments du modèle qu'il montre.
- `capDgReferenceAuto` (l. 58) — Le .aird chargé va être remplacé par une autre version (relu après une mise à jour, ou choisi) : l'ancien devient
- `capDgReset` (l. 63) — Un autre modèle est ouvert : la référence ne lui correspond plus.
- `capDgChangesModele` (l. 66) — @returns {Set<string>|null} éléments ajoutés, supprimés ou modifiés selon ⚖ Modèle (null sans version comparée)
- `capDgEl` (l. 79) — Nom et type d'un élément : modèle chargé, sinon version comparée (⚖ Modèle).
- `capDgAnalyserLecture` (l. 94) — Diagrammes d'une lecture d'Arcature (SysML v2, UML / SysML v1, ReqIF), analysés comme ceux d'un .aird : nom, genre, famille,
- `capDgComparerLectures` (l. 113) — Compare les diagrammes de la lecture affichée à ceux de la version chargée dans ⚖ Comparaison (SysML, UML, ReqIF).
- `capDgComparer` (l. 146) — Compare le .aird chargé à la référence et au modèle (modèle Capella) ; pour un modèle lu par un lecteur d'Arcature, compare ses
- `capDgOnglets` (l. 178) — Onglets de ⚖ Comparaison de versions : 🔷 Modèle (rapport) / 🔲 Diagrammes. @returns {string} HTML
- `capDgEtats` (l. 184) — @returns {{k:string, l:string, t:string, c:string}[]} états d'un diagramme (filtres, pastilles)
- `capDgRender` (l. 197) — Onglet 🔲 Diagrammes de ⚖ Comparaison de versions.
- `capDgWire` (l. 241) — Branche (une fois) les commandes de l'onglet : référence, filtres, détails, ouverture, CSV.
- `capDgCsv` (l. 270) — Télécharge la comparaison des diagrammes (une ligne par diagramme).
- `capDgDashCatalog` (l. 283) — Indicateurs du tableau de bord sur les diagrammes (.aird chargé) : nombre, par couche, liens avec le modèle,

## 60-accueil-fenetres.js — 107 lignes

- `capHomePopListe` (l. 20) — Liste des objets d'un type de fenêtre séparée.
- `capHomePopWin` (l. 27) — Fenêtre séparée ouverte pour une check-list (doc) ou un dossier (dos).
- `capHomePopDocs` (l. 29) — @returns {Document[]} documents des fenêtres séparées ouvertes
- `capHomePopClose` (l. 31) — Ferme la fenêtre séparée d'une check-list ou d'un dossier. @param {string} kind @param {string} id
- `capHomePopPlace` (l. 38) — Rappel affiché dans la vue quand une check-list ou un dossier est ouvert dans sa fenêtre.
- `capHomePopOpen` (l. 49) — ⧉ Ouvre une check-list, un plan de revue ou un dossier dans une fenêtre séparée (même script, mêmes données).
- `capHomePopsRender` (l. 65) — Réaffiche le contenu des fenêtres séparées ouvertes (ferme celles dont la check-list ou la page a été supprimée).
- `CAP_HOME_SOURCES` (l. 82) — Éléments des vues qui peuvent être glissés vers une check-list ou un dossier.
- `capHomeDragRef` (l. 88) — Référence portée par un élément glissable d'une vue (diagramme de la liste, élément de l'Explorateur, chaîne).

## 61-dossier-relecture.js — 1397 lignes

- `capDosNorm` (l. 23) — Complète la liste des dossiers lue dans la page (valeurs par défaut, blocs normalisés).
- `capDosOf` (l. 33) — Dossier concerné par un élément de l'interface (vue ou fenêtre séparée), sinon dossier ouvert dans l'onglet 📑.
- `capDosOuvrir` (l. 38) — Ouvre l'onglet 📑 Dossiers de relecture de 🏠 Accueil (depuis 💬 Revue, par exemple).
- `capDosOnglet` (l. 49) — Onglet d'un dossier : 📘 Rapports automatiques (rapport produit par un plan type ou modèle de rapport) ou 📑 Faire relire.
- `capDosListe` (l. 51) — Dossiers de l'onglet affiché (📘 rapports et modèles, ou 📑 dossiers de relecture). @returns {object[]}
- `capRapOuvrir` (l. 53) — Ouvre 💬 Revue & documents › 📘 Rapports automatiques (onglet de l'accueil).
- `capDosCur` (l. 57)
- `capDosTrouve` (l. 65) — Bloc d'un dossier et sa place : liste qui le contient, rang, chapitre parent.
- `capDosParcours` (l. 79) — Parcourt les blocs d'un dossier dans l'ordre du document.
- `capDosBlocDe` (l. 89) — Bloc visé par un retour (« id » ou « id.d » pour la description d'un chapitre).
- `capDosNouveau` (l. 115) — Crée un dossier et l'ouvre.
- `capDosDiagsDe` (l. 126) — Diagrammes dont un élément est l'élément représenté (cible du diagramme dans le .aird).
- `capDosNomDiag` (l. 132) — Nom d'un diagramme sans le préfixe de son type (« [LAB] … »). @param {string} n @returns {string}
- `capDosChapDe` (l. 140) — Chapitre créé à partir d'une référence glissée : élément (titre, description, diagrammes dont il est l'élément représenté)
- `capDosBlocDeRef` (l. 154) — Bloc créé à partir d'une référence glissée dans un chapitre : diagramme, élément (avec sa description) ou texte libre.
- `capDosDepuisPlan` (l. 162) — Crée un dossier à partir d'un plan de revue : un chapitre par élément ou diagramme du périmètre.
- `capDosOngletHtml` (l. 172) — Onglet 📑 : liste des dossiers, dossier ouvert. @returns {string} HTML
- `capDosNavHtml` (l. 200) — Volet de navigation du dossier ouvert : plan des chapitres numérotés (clic : aller au chapitre, en le dépliant),
- `capDosAller` (l. 212) — Va à un chapitre du dossier (volet de navigation) : déplie le chapitre et ses parents, puis le fait défiler en haut.
- `capDosHtml` (l. 224) — Dossier ouvert : en-tête (titre, exports, réimport), consignes, retours, plan du dossier.
- `capDosListeHtml` (l. 266) — Blocs d'une liste (chapitres numérotés, imbriqués).
- `capDosModeleBoutons` (l. 271) — Boutons propres aux 🧩 modèles de rapport : boucle « pour chaque » et contenu automatique. @returns {string} HTML
- `capDosActs` (l. 281) — Actions d'un bloc ou d'un chapitre : convertir (chapitre numéroté ↔ bloc), monter, descendre, sortir du chapitre,
- `capDosConvertir` (l. 296) — Convertit un bloc en chapitre numéroté, ou un chapitre en bloc (son contenu est placé à sa suite, au même niveau).
- `capDosBadge` (l. 315) — Pastille du nombre de retours d'un bloc (clic : afficher les retours).
- `capDosRetoursHtml` (l. 320) — Retours d'un bloc, s'ils sont dépliés. @param {object} d @param {string} bid @returns {string} HTML
- `capDosDuBloc` (l. 329) — Vrai si un retour porte sur un bloc, ou sur un élément représenté de ce bloc (diagramme).
- `capDosApercu` (l. 335) — Aperçu de la description d'un élément (3 lignes).
- `capDosChapHtml` (l. 351) — Chapitre : numéro, titre, élément associé, description, retours, contenu (blocs et sous-chapitres), zone de dépôt.
- `capDosBlocHtml` (l. 377) — Bloc d'un chapitre : texte libre, élément (avec sa description) ou diagramme (description, éléments représentés).
- `capDosRetourHtml` (l. 412) — Un retour de relecteur : type, criticité, auteur, date, extrait commenté, texte ; commentaire de 💬 Revue créé.
- `capDosRetoursTousHtml` (l. 424) — Tous les retours du dossier, dans l'ordre du document. @param {object} d @returns {string} HTML
- `capDosTypes` (l. 432) — @returns {object[]} types de retour {k, l} proposés aux relecteurs
- `capDosClick` (l. 443) — Clics de l'onglet 📑 (délégation depuis capHomeClick).
- `capDosFocus` (l. 505) — Place le curseur dans le titre (chapitre) ou le texte (bloc) qui vient d'être créé. @param {string} id - Bloc
- `capDosInput` (l. 511) — Saisies de l'onglet 📑 : champs du dossier, titres, textes ; cases (description, éléments représentés).
- `capDosDrop` (l. 535) — Dépôt d'une référence ou d'un texte dans le dossier ouvert.
- `capDosDiagSvgs` (l. 562) — SVG des diagrammes d'une liste, sans changer de vue (dessin direct de la visionneuse ou du lecteur : marche aussi onglet en
- `capDosRiche` (l. 588) — Description mise en forme gardée dans les exports (page HTML, Word, aperçu) : HTML de Capella filtré par capSafeHtml
- `capDosContenu` (l. 600) — Contenu du dossier prêt à exporter : chapitres numérotés, descriptions (texte, et html : mise en forme d'origine filtrée), éléments, diagram
- `capDosEnvoi` (l. 635) — Données exportées d'un dossier (page HTML, Word, aperçu) : contenu résolu sur le modèle chargé et informations d'envoi.
- `capDosVisu` (l. 648) — 👁 Aperçu du rendu : la page HTML du dossier (ou, pour un 🧩 modèle, du rapport qu'il produirait, sans le créer)
- `capDosVisuEcrire` (l. 668) — Écrit la page du rapport dans une fenêtre séparée (titre « 👁 … »).
- `capDosVisuDetacher` (l. 678) — ⧉ Détache l'aperçu dans sa propre fenêtre (par exemple sur un autre écran) ; 👁 Aperçu l'actualise ensuite.
- `capDosVisuOuvrir` (l. 691) — Fenêtre d'aperçu : page du rapport dans un cadre, bascule 📄 Lecture / 💬 Avec commentaires, 🖨 Imprimer, ⬇ Page HTML,
- `capDosExport` (l. 723) — Exporte le dossier : page HTML à commenter ou document Word.
- `capDosPdf` (l. 744) — 📄 PDF du dossier : la page HTML en lecture (sans 💬, diagrammes en SVG) s'ouvre dans une fenêtre et la fenêtre d'impression du
- `capDosBout` (l. 765) — Élément au bout d'un échange : un port est remplacé par son propriétaire (fonction, composant), une Part par son type.
- `capDosListeLignes` (l. 780) — Lignes d'un tableau d'éléments, lues sur le modèle chargé : nom, type, description ; ou pour des échanges :
- `capDosB64` (l. 793) — Base64 d'un texte UTF-8 (SVG embarqué dans la page). @param {string} s @returns {string}
- `capDosPage` (l. 807) — Page HTML autonome (hors ligne) du dossier : sommaire, chapitres numérotés, figures, commentaires par bloc,
- `$` (l. 862)
- `esc` (l. 863)
- `dt` (l. 864)
- `find` (l. 865)
- `uid` (l. 866)
- `ink` (l. 867)
- `me` (l. 868)
- `mark` (l. 869)
- `chaps` (l. 870)
- `counts` (l. 871)
- `btn` (l. 873)
- `zone` (l. 874)
- `com` (l. 875)
- `opts` (l. 879)
- `formHtml` (l. 880)
- `upd` (l. 883)
- `updAll` (l. 886)
- `tbl` (l. 887)
- `para` (l. 891)
- `node` (l. 892)
- `voirId` (l. 914)
- `toc` (l. 915)
- `render` (l. 917)
- `needMe` (l. 927)
- `dl` (l. 945)
- `base` (l. 946)
- `capDocxHtml` (l. 972) — Description mise en forme (HTML filtré par capDosRiche) convertie en paragraphes Word : gras, italique, souligné,
- `capDocxCalque` (l. 1042) — Calque de texte d'un diagramme pour Word : chaque ligne de texte du SVG (élément text, ou ses tspan placés), mesurée sur le dessin
- `capDocxSvg` (l. 1071) — SVG d'un diagramme pour Word (image SVG du document) : les règles CSS de la feuille de style du dessin sont recopiées en attributs
- `capDosDocx` (l. 1119) — Document Word du dossier : page de titre (projet, auteur, consignes, mode d'emploi), sommaire, chapitres en styles
- `capDosUnzip` (l. 1259) — Lit les fichiers d'une archive ZIP (méthodes « stored » et « deflate », décompression native du navigateur).
- `capDosXmlTexte` (l. 1279) — Décode les entités XML d'un texte. @param {string} s @returns {string}
- `capDosWText` (l. 1281) — Texte des runs d'un fragment WordprocessingML (paragraphes séparés par un saut de ligne). @param {string} xml @param {string} [tag] - 't' ou
- `capDosLireDocx` (l. 1292) — Retours d'un document Word commenté : commentaires (rattachés au dernier signet « arc_… » qui les précède) et
- `capDosLireFichier` (l. 1321) — Lit un fichier de retours : page HTML enregistrée par un relecteur, .json de ses retours, ou .docx commenté.
- `capDosLirePage` (l. 1330) — @param {string} texte - Code HTML @returns {object|null} données de la page de relecture (sans l'exécuter)
- `capDosImporter` (l. 1338) — Choisit et importe un ou plusieurs fichiers de retours (page HTML, .json, .docx).
- `capDosFusion` (l. 1352) — Rattache des retours lus à leur dossier (même identifiant ; sinon dossier recréé depuis la page, ou dossier ouvert
- `capDosVersRevue` (l. 1379) — Verse les retours non encore traités dans 💬 Revue : un commentaire par retour, cible = élément du bloc

## 62-liens-couches.js — 249 lignes

- `CAP_XL_MAX` (l. 18) — Nombre maximal d'éléments dessinés.
- `capXlCompute` (l. 25) — Graphe des liens entre couches.
- `capXlSvg` (l. 60) — Dessin SVG autonome (fond blanc) des liens entre couches : colonnes, groupes chaîne + fonctions, liens courbes.
- `capXlChercher` (l. 125) — Éléments du modèle qui peuvent servir de départ (catégorie de traçabilité, couche ARCADIA réelle), dont le nom contient un texte.
- `capXlOpts` (l. 135) — @returns {object} options de dessin de la vue (copie de l'état)
- `capXlTitre` (l. 137) — Titre d'un dessin. @param {object} o - Options @returns {string}
- `capXlOpen` (l. 146) — Ouvre la vue ⇶ Liens entre couches à partir d'un élément.
- `capXlSuggestions` (l. 152) — Éléments proposés au départ : ceux qui ont le plus de liens de réalisation (chaînes et capacités d'abord).
- `capRenderXlay` (l. 164) — Sous-vue 🔬 Analyses › ⇶ Liens entre couches : barre (mode, élément de départ, sens, catégorie, options, exports), dessin.
- `capXlWire` (l. 195) — Branche les commandes de la sous-vue (après chaque rendu) : recherche, options, exports, nœuds du dessin.
- `capXlExport` (l. 225) — Exporte le dessin affiché : SVG, PNG, CSV des liens, ou bloc dans le 📑 dossier de relecture ouvert.

## 63-rapports-auto.js — 498 lignes

- `capDosGabarits` (l. 17) — @returns {{k:string, l:string, t:string}[]} plans types proposés (k : clé, l : libellé, t : description)
- `capDosOutils` (l. 28) — Outils de construction d'un plan : blocs du dossier, éléments du modèle par couche, diagrammes par type.
- `capDosEchExt` (l. 57) — Échanges fonctionnels d'une fonction avec l'extérieur (fonctions allouées à des acteurs).
- `capDosStsBase` (l. 68) — Éléments communs aux plans boîte noire (couche SA) : système, acteurs, fonctions du système, échanges avec l'extérieur,
- `capDosPlanSts` (l. 88) — Plan type STS (boîte noire, couche SA), exemple 1.
- `capDosPlanSts2` (l. 123) — Plan type STS (boîte noire, couche SA), exemple 2 : introduction, présentation du système, exigences techniques.
- `capDosPlanDcs` (l. 162) — Plan type DCS (boîte blanche, couches LA et PA).
- `capDosGenerer` (l. 216) — Crée un dossier selon un plan type, rempli à partir du modèle chargé, et l'ouvre.
- `CAP_RAP_TYPES` (l. 240) — Types d'éléments parcourus par une boucle ou listés par un tableau automatique.
- `CAP_RAP_FILTRES` (l. 246) — Filtres d'une boucle ou d'un tableau automatique.
- `CAP_RAP_DFILTRES` (l. 254) — Filtres d'une boucle sur des diagrammes (selon l'élément de la boucle englobante).
- `CAP_RAP_AUTO` (l. 256) — Contenus automatiques proposés.
- `capRapOpts` (l. 272) — Options d'une liste déroulante.
- `capRapCouches` (l. 274) — @returns {{k:string,l:string}[]} couches proposées ('' : toutes)
- `capRapBoucleHtml` (l. 281) — Réglages d'un chapitre « boucle » (sous son titre, dans l'éditeur du modèle).
- `capRapAutoHtml` (l. 301) — Réglages d'un bloc « contenu automatique ».
- `capRapAutoLib` (l. 327) — Libellé d'un bloc « contenu automatique ». @param {object} b @returns {string}
- `capRapFill` (l. 335) — Remplace {nom}, {type}, {couche} par les valeurs de l'élément de la boucle, {sujet} par le 🎯 sujet du modèle.
- `capRapFonctionsDe` (l. 343) — Fonctions allouées à un composant, à ses sous-composants et aux composants déployés sur lui.
- `capRapSelect` (l. 357) — Éléments parcourus par une boucle (ou listés par un tableau automatique).
- `capRapLie` (l. 384) — Vrai si un élément est lié à l'élément de la boucle englobante : fonction allouée au composant (ou impliquée dans la
- `capRapEval` (l. 405) — Évalue les blocs d'un modèle pour un élément de boucle : boucles déroulées, contenus automatiques calculés,
- `capRapGenerer` (l. 457) — ▶ Génère un rapport à partir d'un modèle personnalisé : nouveau dossier ordinaire, ouvert dans l'éditeur.
- `capRapNouveau` (l. 468) — ✚ Nouveau modèle de rapport, prérempli d'un exemple de boucles (à adapter). @returns {object} modèle
- `capRapJson` (l. 484) — Enregistre un modèle de rapport en .json (réutilisable dans un autre projet). @param {object} m
- `capRapImporter` (l. 489) — Importe un ou plusieurs modèles de rapport (.json). @param {Window} [W] - Fenêtre d'où part la demande

## 64-preferences.js — 304 lignes

- `CAP_PREF_MODES` (l. 9) — Libellés et descriptions des niveaux d'affichage des menus.
- `capAutoCfg` (l. 19) — Réglage de l'enregistrement automatique (créé à la première lecture, désactivé par défaut).
- `capAutoSupported` (l. 25) — Vrai si le navigateur permet d'écrire directement dans un fichier (Edge, Chrome). @returns {boolean}
- `capPrefNamesOpen` (l. 28) — Ouvre ƒ Fonctions › 🩺 Contrôles, réglage des règles de nommage déplié.
- `capPrefSetIcons` (l. 39) — Change le style de la barre : icônes et textes (raccourcis, puis icônes seules si la barre déborde), textes raccourcis « … »,
- `capPrefIconsVal` (l. 47) — Valeur du style de la barre pour les boutons de ⚙ : '1' (icônes seules), 'court' (textes raccourcis) ou '0' (icônes et textes).
- `capPrefMenuHtml` (l. 52) — Contenu du menu ⚙ de la barre : niveau des menus, style de la barre, thème, enregistrement automatique, préférences.
- `capPrefDialog` (l. 73) — Ouvre la fenêtre ⚙ Préférences.
- `capPrefDialogFill` (l. 85) — Remplit la fenêtre ⚙ Préférences (onglet courant ov._tab) et branche ses commandes.
- `capAutoHash` (l. 197) — Empreinte rapide d'un texte (FNV-1a 32 bits) pour savoir si la page a changé.
- `capAutoPickMain` (l. 206) — Choisit le fichier de la page (« Enregistrer sous ») ; il sert ensuite à 💾 et à l'enregistrement automatique.
- `capAutoPickBackup` (l. 216) — Choisit le fichier de secours (version précédente de la page).
- `capAutoBackup` (l. 229) — Copie le contenu actuel du fichier de la page dans le fichier de secours (appelé avant chaque écriture, voir capSaveWrite).
- `capAutoWritten` (l. 242) — Note un enregistrement réussi (manuel ou automatique) : empreinte de la page écrite, heure.
- `capAutoTick` (l. 248) — Enregistrement automatique : écrit la page si elle a changé depuis le dernier enregistrement.
- `capAutoSchedule` (l. 268) — (Re)lance la minuterie de l'enregistrement automatique selon le réglage.
- `capAutoBanner` (l. 277) — Bandeau sous la barre quand l'enregistrement automatique est activé mais qu'un fichier manque

## 65-dossier-textes.js — 294 lignes

- `capDosQuois` (l. 10) — Ce que montre un bloc « texte du modèle ». @returns {{k:string,l:string}[]}
- `capDosRefTextes` (l. 17) — Nom et description actuels d'une référence (élément du modèle chargé, ou diagramme du .aird chargé).
- `capDosModRiche` (l. 31) — Version mise en forme (HTML filtré pour l'export) d'un bloc « texte du modèle » dont la description est en HTML.
- `capDosModTexte` (l. 42) — Texte d'un bloc « texte du modèle », relu sur le modèle chargé.
- `capDosModHtml` (l. 52) — En-tête et contenu d'un bloc « texte du modèle » dans l'éditeur (le reste du bloc est fait par capDosBlocHtml).
- `capDosLier` (l. 72) — Transforme un bloc en « texte du modèle » relié à une référence (texte libre gardé en réserve s'il y en a un).
- `capDosTxIndex` (l. 85) — Index des noms et descriptions du modèle (texte normalisé → identifiant), pour suggérer un lien ;
- `capDosTxNorm` (l. 101) — Normalise un texte pour la comparaison (espaces, casse). @param {string} s @returns {string}
- `capDosSuggestion` (l. 108) — Élément dont le nom ou la description est identique au texte libre d'un bloc.
- `capDosSuggestionHtml` (l. 120) — Pastille « 🔗 lier à … ? » d'un bloc texte dont le contenu est un nom ou une description du modèle.
- `capDosTitre` (l. 131) — Titre affiché d'un chapitre : nom de l'élément associé s'il est suivi (titreRef), sinon le titre saisi.
- `capDosCopie` (l. 138) — Copie profonde d'un bloc ou d'un chapitre avec de nouveaux identifiants.
- `capDosTxAct` (l. 152) — Commandes « tx-… » des blocs (boutons, pastille de suggestion, menu contextuel).
- `capDosChoisir` (l. 185) — Petite fenêtre de choix d'un élément ou d'un diagramme (recherche par nom, type, couche).
- `capDosContext` (l. 222) — Menu contextuel de l'éditeur des dossiers et rapports (blocs, chapitres, plan).
- `capDosCtxRun` (l. 286) — Exécute une commande du menu contextuel comme un clic sur un bouton du bloc (mêmes traitements que capDosClick).

## 66-rapports-sss-ssdd.js — 282 lignes

- `capDosPerimetre` (l. 14) — Fenêtre de choix du périmètre d'un rapport SSS / SSDD : le système, ou un composant (sous-système).
- `capDosSujet` (l. 54) — Contexte d'un périmètre : sujet, couche, éléments intérieurs, fonctions, échanges externes et internes,
- `capDosReqsDe` (l. 90) — Exigences dont le type, le nom, le texte ou un attribut correspond à une expression.
- `capDosReqQualif` (l. 98) — Priorité et méthode de vérification d'une exigence : attribut ou propriété PVMT dont le nom contient
- `capDosReqLignes` (l. 110) — Lignes d'un tableau d'exigences (bloc « liste » cols:'req') : identifiant, exigence, texte, priorité, vérification, éléments liés.
- `capDosOutilsSs` (l. 124) — Outils communs aux plans SSS / SSDD (au-dessus de capDosOutils) : invite à compléter, tableau d'exigences,
- `capDosSsDebut` (l. 144) — Chapitres 1 (domaine d'application) et 2 (documents de référence), communs au SSS et au SSDD.
- `capDosPlanSss` (l. 162) — Plan SSS (DI-IPSC-81431) : spécification du système ou du sous-système et de sa qualification.
- `capDosPlanSsdd` (l. 232) — Plan SSDD (DI-IPSC-81432) : conception du système ou du sous-système (architecture, exécution, interfaces).

## 67-palette.js — 137 lignes

- `CAP_PAL_MAX` (l. 8)
- `CAP_PAL_MAX_DIAG` (l. 9)
- `CAP_PAL_RECENT` (l. 10)
- `capPalNorm` (l. 17) — Normalise un texte pour la recherche : sans accents, en minuscules.
- `capPalIndex` (l. 23) — Index des éléments du modèle cherchables par la palette (valeurs, liens techniques, paquetages et éléments sans nom exclus),
- `capPalScore` (l. 51) — Pertinence d'une entrée pour une requête : 0 = pas de correspondance, puis par ordre croissant :
- `capPalSearch` (l. 67) — Cherche les éléments du modèle et les diagrammes correspondant à une requête.
- `capPalRow` (l. 84) — Ligne de résultat (élément ou diagramme) du menu ☰.
- `capPalHtml` (l. 99) — HTML des résultats « Éléments du modèle » et « Diagrammes » du menu ☰ pour une requête ('' si aucun).
- `capPalRecentHtml` (l. 117) — 🕘 Derniers éléments et diagrammes ouverts par la palette (menu ☰ sans requête ; '' si aucun).
- `capPalOpen` (l. 128) — Ouvre un résultat de la palette : le panneau de détail d'un élément (en vues Capella) ou un diagramme.

## 68-statut-revue.js — 168 lignes

- `CAP_ST_CLS` (l. 11) — Classes de statut et leur présentation (ordre d'affichage).
- `CAP_ST_EXCL` (l. 14) — Types qui ne sont ni des éléments de modèle revus ni cherchés : valeurs, liens de traçabilité et d'allocation, paquetages, fragments d'inter
- `capStEligible` (l. 20) — Vrai si un élément est un élément de modèle nommé, revu et cherché (hors valeurs, liens techniques, paquetages, fragments).
- `capStClassOf` (l. 27) — Classe d'un littéral de statut d'après son nom (anglais ou français).
- `capComputeStatus` (l. 40) — Relève les statuts et commentaires de revue Capella de tous les éléments (en cache dans `_capAnaCache`).
- `capStName` (l. 65) — Nom lisible d'une valeur brute de l'attribut `status` (« #id » → nom du littéral).
- `capStBadge` (l. 72) — Pastille d'un statut.
- `capStRevComments` (l. 79) — Commentaires 💬 Revue (Arcalyse) qui visent un élément. @param {string} id - Élément @returns {object[]}
- `capStChecks` (l. 84) — Contrôles du statut de revue.
- `capRenderStatus` (l. 100) — Rend la sous-vue 🔖 Statut de revue : liste filtrable, répartition statut × couche, contrôles.
- `capStOpen` (l. 138) — Ouvre la sous-vue 🔖 Statut de revue, filtrée sur un statut ou une classe.
- `capStDetail` (l. 145) — Section « Statut de revue Capella » du panneau de détail ('' si l'élément n'en a pas).
- `capStDashCatalog` (l. 156) — Indicateurs du tableau de bord : statut de revue Capella.

## 69-sante-modele.js — 256 lignes

- `CAP_SANTE_MAX_HIST` (l. 14)
- `CAP_SANTE_AUTO` (l. 15)
- `capSanteNiveau` (l. 18) — Niveau lisible d'un score. @param {number} s - Score 0–100 @returns {{l:string, c:string, h:string}} libellé, couleur CSS, couleur fixe
- `capSanteChecks` (l. 23) — Tous les contrôles de toutes les vues (profil appliqué, sections `sante:false` écartées : déjà comptées par une autre vue), avec le nombre d
- `capSanteCompute` (l. 59) — Score de santé global et par couche.
- `capSanteVuesMasquees` (l. 84) — Vues dont les contrôles sont masqués du score (réglage du projet, bloc `cap-home`). @returns {string[]}
- `capSanteToggleVue` (l. 90) — Masque ou compte de nouveau les contrôles d'une vue dans le score, puis recalcule et réaffiche.
- `capSanteExclues` (l. 99) — Couches ARCADIA décochées (exclues du score global ; réglage du projet, bloc `cap-home`). @returns {string[]}
- `capSanteToggleCouche` (l. 105) — Coche ou décoche une couche pour le score global, puis recalcule et réaffiche.
- `capSanteCle` (l. 114) — Clé de la version du modèle affichée : nom du fichier, nombre d'éléments et de relations (stable, indépendante du 🔄 suivi). @returns {strin
- `capSanteRecord` (l. 119) — Note le score de la version affichée dans l'historique (`_capHome.sante`) : même version → entrée remplacée.
- `capSanteSpark` (l. 132) — Petite courbe SVG de l'historique des scores. @param {object[]} H - Historique @param {number} [w=140] @param {number} [h=28] @returns {stri
- `capSanteDate` (l. 139) — Date courte d'une entrée d'historique. @param {string} iso @returns {string}
- `capSanteCarte` (l. 142) — Carte 💚 Santé du modèle de 🏠 Accueil. @returns {string} HTML
- `CAP_SANTE_VUES` (l. 158) — Vues qui ont des contrôles comptés par 💚 Santé (clés de capSanteVueCle) : la pastille 🩺 des barres de famille ne s'affiche que pour elles.
- `capSanteVueCle` (l. 167) — Clé de vue sous laquelle 💚 Santé range les contrôles d'une vue (🧱 LA avec 🧱 SA, 🟨 OA avec ƒ⇆).
- `capSanteOuvrir` (l. 172) — Ouvre ✅ Vérifier › 💚 Santé & contrôles filtrée sur les contrôles d'une vue (contrôles en défaut).
- `capSanteAller` (l. 182) — Ouvre la vue d'un contrôle sur son onglet 🩺 Contrôles et déplie la section du contrôle.
- `capRenderSante` (l. 204) — Sous-vue 💚 Santé du modèle de 🔬 Analyses : synthèse, contrôle × couche, historique.
- `capSanteDashCatalog` (l. 240) — Indicateurs du tableau de bord : santé du modèle.

## 70-chaines-controles.js — 83 lignes

- `capChRefs` (l. 13) — Références entre chaînes (`FunctionalChainReference`) et identifiants des enfants de chaque chaîne (nœuds de contrôle compris).
- `capChChecks` (l. 30) — Contrôles des chaînes.
- `capChDashCatalog` (l. 80) — Indicateurs du tableau de bord : contrôles des chaînes.

## 71-categories-echanges.js — 147 lignes

- `CAP_EC_KINDS` (l. 10) — Natures de catégories : type Capella → {k (clé), attribut des échanges, type d'échange, libellé}.
- `capComputeExchangeCategories` (l. 19) — Catégories d'échanges du modèle et index échange → catégories (en cache dans `_capAnaCache`).
- `capEcOf` (l. 36) — Catégories d'un échange. @param {string} id - Échange @returns {object[]}
- `capEcSelect` (l. 44) — Liste déroulante « Catégorie » pour une vue de flux ('' si le modèle n'a aucune catégorie de cette nature).
- `capEcMatch` (l. 50) — Vrai si un échange passe le filtre de catégorie. @param {string} exId - Échange @param {string} cat - Valeur du filtre @returns {boolean}
- `capEcBadges` (l. 53) — Pastilles des catégories d'un échange ('' si aucune). @param {string} exId @returns {string} HTML
- `capEcChecks` (l. 56) — Contrôles des catégories d'échanges. @returns {object[]} Sections
- `capRenderExchangeCategories` (l. 77) — Sous-vue 🏷 Catégories d'échanges : par catégorie, par échange, contrôles.
- `capEcGo` (l. 113) — Ouvre la vue de flux d'une nature d'échange, filtrée sur une catégorie.
- `capEcPending` (l. 121) — Filtre de catégorie en attente pour une vue de flux (consommé à la construction de son état). @param {string} v - Vue @returns {string} id o
- `capEcDetail` (l. 128) — Section « Catégories » du panneau de détail : catégories d'un échange, ou échanges d'une catégorie.
- `capEcDashCatalog` (l. 139) — Indicateurs du tableau de bord : catégories d'échanges.

## 72-bibliotheques.js — 169 lignes

- `capLibIsExt` (l. 16) — Vrai si une valeur de référence vise un autre fichier (préfixe avant « # »). @param {string} v @returns {boolean}
- `capLibParse` (l. 19) — Décompose une référence externe. @param {string} v @returns {{prefix:string, name:string, project:string, id:string}|null}
- `capLibScan` (l. 28) — Relève les références externes et les bibliothèques déclarées du modèle (en cache dans `_capAnaCache`).
- `capLibLoaded` (l. 45) — Bibliothèque chargée correspondant à un nom de fichier. @param {string} name @returns {object|null}
- `capLibResolve` (l. 51) — Résout une référence externe dans les bibliothèques chargées.
- `capLibAdd` (l. 61) — Charge un fichier .capella comme bibliothèque (remplace une bibliothèque du même nom).
- `capLibRemove` (l. 72) — Retire une bibliothèque chargée. @param {string} name - Nom du fichier
- `capLibPick` (l. 75) — Choisit des fichiers de bibliothèques (.capella) et les charge. @param {Function} [apres] - Appelée après chargement
- `capLibQueue` (l. 84) — Note les fichiers .capella voisins du modèle (📁 Dossier du projet) : ceux qui sont référencés seront chargés après le modèle.
- `capLibOnModelLoad` (l. 87) — Après le chargement d'un modèle : charge, parmi les fichiers du dossier du projet, les bibliothèques référencées.
- `capLibRefHtml` (l. 98) — Libellé HTML d'une référence externe : 📚 bibliothèque › nom et type de l'élément s'il est résolu, sinon identifiant.
- `capLibChecks` (l. 107) — Contrôles des bibliothèques. @returns {object[]} Sections
- `capRenderLibs` (l. 123) — Sous-vue 📚 Bibliothèques : bibliothèques, références, contrôles.
- `capLibDetail` (l. 153) — Section « Références externes » du panneau de détail ('' si l'élément n'en a pas).
- `capLibDashCatalog` (l. 162) — Indicateurs du tableau de bord : bibliothèques.

## 73-rec-rpl.js — 143 lignes

- `capComputeRec` (l. 16) — Catalogue REC / RPL du modèle (en cache dans `_capAnaCache`).
- `capRecEcarts` (l. 48) — Nombre d'écarts d'une réplique. @param {object} r - RPL @returns {number}
- `capRecLink` (l. 51) — Lien vers un élément du modèle visé par un lien de catalogue ('introuvable' sinon). @param {object} l - Lien @returns {string} HTML
- `capRecChecks` (l. 54) — Contrôles REC / RPL. @returns {object[]} Sections
- `capRecOpen` (l. 74) — Ouvre la comparaison d'une réplique avec son REC. @param {string} id - RPL
- `capRenderRec` (l. 79) — Sous-vue 📦 REC / RPL : REC, répliques, comparaison, contrôles.
- `capRecDetail` (l. 123) — Section « REC / RPL » du panneau de détail : catalogue d'un élément, ou contenu d'un élément de catalogue.
- `capRecDashCatalog` (l. 134) — Indicateurs du tableau de bord : REC / RPL.

## 74-deploiement-epbs.js — 154 lignes

- `CAP_CI_KINDS` (l. 12) — Libellés des natures de Configuration Item.
- `capComputeDeploy` (l. 20) — Déploiement et EPBS du modèle (en cache dans `_capAnaCache`).
- `capDepFnCount` (l. 64) — Nombre de fonctions allouées à chaque composant (une passe sur les fonctions, résultat gardé avec elles).
- `capDepChecks` (l. 71) — Contrôles du déploiement et de l'EPBS. @returns {object[]} Sections
- `capRenderDeploy` (l. 94) — Sous-vue 🖧 Déploiement & EPBS.
- `capDepDetail` (l. 131) — Section « Déploiement / EPBS » du panneau de détail.
- `capDepDashCatalog` (l. 144) — Indicateurs du tableau de bord : déploiement et EPBS.

## 75-excel.js — 203 lignes

- `CAP_EXPORT_FORMATS` (l. 11) — Formats des exports de tableaux : [clé, libellé, description] (⚙ Préférences, fenêtre « Colonnes de l'export »).
- `CAP_EXPORT_CLES` (l. 17) — Formats reconnus (clés de CAP_EXPORT_FORMATS).
- `capExportFormat` (l. 20) — Format courant des exports de tableaux. @returns {'csv'|'xlsx'|'html'|'docx'}
- `capExportFormatNom` (l. 23) — Libellé court d'un format d'export (« CSV », « Excel (.xlsx) », « HTML »). @param {string} [f] - Format (défaut : courant) @returns {string}
- `capExportPoser` (l. 26) — Choisit le format des exports de tableaux et met à jour les boutons affichés. @param {string} f - 'csv' | 'xlsx' | 'html' | 'docx'
- `capExportToggle` (l. 29) — Change de format pour les exports de tableaux (⚙ › menu : CSV → Excel → HTML → Word → CSV).
- `capExportLibelle` (l. 33) — Libellé d'un bouton d'export de tableau pour un format. @param {string} f - Format @returns {string} libellé
- `capExportLibeller` (l. 43) — Libellés des boutons d'export selon le format choisi (⚙ Préférences › Exports, ou ▾ du bouton) : « ⬇ Excel », « ⬇ Tableau HTML »,
- `capExportChoixBouton` (l. 59) — Petit bouton ▾ posé à droite d'un bouton d'export de tableau : choix du format sur place (sans passer par ⚙ Préférences).
- `capExportChoix` (l. 73) — Menu des formats d'export ouvert sous un ▾ : un clic choisit le format (retenu pour tous les exports de tableaux) et lance aussitôt
- `capXlsxCol` (l. 90) — Lettre(s) de colonne Excel (0 → A, 25 → Z, 26 → AA). @param {number} i - Indice @returns {string}
- `capXlsxSheetName` (l. 93) — Nom de feuille valide (31 caractères, sans []:*?/\\, unique). @param {string} n - Nom voulu @param {Set} used - Noms déjà pris @returns {str
- `capXlsxBuild` (l. 103) — Construit un classeur .xlsx.
- `capXlsxDownload` (l. 127) — Télécharge un classeur .xlsx. @param {string} name - Nom de fichier @param {Array} sheets - Feuilles (voir capXlsxBuild)
- `capDocxTableDownload` (l. 138) — ⬇ Tableau exporté en document Word (.docx), écrit sans bibliothèque : titre et sous-titre, tableau à bordures dont la ligne d'en-tête
- `capXlsxClasseur` (l. 184) — Classeur Excel de toutes les analyses : une feuille par sujet (éléments, fonctions, échanges, composants, liens, chaînes, exigences, statuts

## 76-historique.js — 116 lignes

- `capHistKey` (l. 15) — Clé de la vue affichée, comme dans le menu ☰ : `@rm` pour la Relation Map, `ana:<sous-vue>` pour 🔬 Analyses.
- `capHistPush` (l. 24) — Consigne une étape (sauf pendant un retour) : les étapes « avant » après la position courante sont oubliées,
- `capHistGo` (l. 36) — Revient à une étape de l'historique (vue, puis diagramme ou élément du détail).
- `capHistNav` (l. 52) — ◀ ou ▶ : étape précédente ou suivante.
- `capHistLabel` (l. 61) — Libellé d'une étape pour la liste : vue (nom du menu), diagramme ou élément.
- `capHistSync` (l. 69) — Met à jour les boutons ◀ ▶ de la barre (grisés aux extrémités, infobulle = étape visée).
- `capHistMenu` (l. 80) — Liste des étapes (clic droit sur ◀ ou ▶) : les plus récentes en haut, l'étape courante marquée.
- `capHistClose` (l. 93) — Ferme la liste des étapes.
- `capHistReset` (l. 96) — Vide l'historique au chargement d'un autre modèle, qui s'ouvre sur 🏠 Accueil (première étape).

## 77-detail-onglets.js — 85 lignes

- `CAP_DET_TABS` (l. 9) — Onglets du panneau de détail, dans l'ordre d'affichage.
- `capDetTab` (l. 23) — Onglet choisi (≡ Tout par défaut ; gardé d'un élément à l'autre, enregistré avec la barre).
- `capDetTabs` (l. 29) — Regroupe les sections du panneau en onglets : l'en-tête (badge, nom, boutons 💬) reste en tête, puis la barre
- `capDetTabsRefresh` (l. 51) — Met à jour la barre d'onglets : nombre de sections de chaque volet, onglet masqué quand son volet est vide
- `capDetTabShow` (l. 65) — Affiche un onglet du panneau (≡ Tout : tous les volets à la suite).
- `capDetDescFit` (l. 76) — 📝 Description : la description occupe la hauteur visible restante du panneau (ou de sa fenêtre séparée) et défile

## 78-pagination.js — 76 lignes

- `CAP_PG_SIZE` (l. 9) — Lignes par page.
- `capPaged` (l. 19) — HTML d'une liste ou d'un tableau paginé.
- `capPgRows` (l. 32) — Lignes de la page courante (ou toutes). @param {Object} st - État du bloc @returns {string} HTML
- `capPgBar` (l. 38) — Barre de pagination d'un bloc. @param {Object} st - État du bloc @returns {string} HTML
- `capPgShow` (l. 51) — Affiche une page d'un bloc (ou toutes les lignes) et met la barre à jour ; un filtre par colonne (42) actif est réappliqué.
- `capPgPrune` (l. 63) — Oublie les blocs qui ne sont plus affichés (mémoire).

## 79-scripts-metamodele.js — 8 lignes

- `CAP_MM` (l. 7) — Référentiel réduit du métamodèle Capella (version, préfixes, types, héritage).

## 80-scripts-api.js — 636 lignes

- `capScrNoyau` (l. 20) — Construit le noyau de l'API de scripts : objets publics et exécution. Autonome (aucune autre fonction d'Arcalyse),

## 81-scripts-console.js — 418 lignes

- `CAP_SCR_MAX_SORTIES` (l. 14) — Nombre maximal de sorties affichées (au-delà : sortie tronquée).
- `CAP_SCR_MAX_LIGNES` (l. 16) — Nombre maximal de lignes affichées par tableau (le CSV les contient toutes).
- `CAP_SCR_BASE` (l. 18) — Base du navigateur où la poignée du dossier de scripts partagé est mémorisée (seule donnée hors de la page : une poignée ne se sérialise pas
- `capScrApi` (l. 21) — Noyau de l'API (construit une fois dans la page : exemples, CSV, exécution sans worker). @returns {object}
- `capScrData` (l. 24) — Bloc JSON `cap-scripts-data` de la page : bibliothèque et brouillon. @returns {{bib:object[], brouillon:object|null, hauteur:string}}
- `capScrSave` (l. 29) — Enregistre la bibliothèque et le brouillon dans la page (repris par la 💾 page HTML et 📄 Ouvrir un projet).
- `capScrListe` (l. 37) — Remplit la liste de la bibliothèque.
- `capScrScript` (l. 48) — Script désigné par un choix de la liste. @param {string} choix - 'ex:clé', 'bib:indice' ou 'dos:indice' @returns {{nom:string, code:string}|
- `capScrModifie` (l. 55) — Vrai si le texte de l'éditeur a changé depuis son chargement ou son enregistrement. @returns {boolean}
- `capScrOuvrir` (l. 58) — Affiche un script de la liste dans l'éditeur (après confirmation si le texte en cours a changé). @param {string} choix
- `capScrEnregistrer` (l. 67) — Enregistre le script affiché : dans son fichier (dossier partagé), à sa place (projet), sinon comme nouveau script.
- `capScrSupprimer` (l. 83) — Supprime le script affiché de la bibliothèque du projet.
- `capScrNouveau` (l. 90) — Nouveau script vide.
- `capScrDecoder` (l. 96) — Décode un fichier texte : UTF-8, sinon Windows-1252 (CSV d'Excel). @param {ArrayBuffer} buf @returns {string}
- `capScrImporter` (l. 101) — Importe des fichiers .js dans la bibliothèque du projet ; le premier est affiché. @param {File[]} fichiers
- `capScrTelecharger` (l. 112) — Propose un texte en téléchargement. @param {string} contenu @param {string} nom @param {string} type
- `capScrExporter` (l. 117) — Exporte le script affiché en fichier .js.
- `capScrBase` (l. 121) — Ouvre la base du navigateur (null si indisponible). @returns {Promise<IDBDatabase|null>}
- `capScrDosMemoire` (l. 125) — Lit ou mémorise la poignée du dossier. @param {FileSystemDirectoryHandle} [poignee] @returns {Promise<FileSystemDirectoryHandle|null>}
- `capScrDosAutorise` (l. 131) — Vérifie, et demande si besoin, l'autorisation d'accès au dossier. @param {FileSystemDirectoryHandle} h @param {boolean} ecrire @param {boole
- `capScrDosCharger` (l. 137) — Lit les scripts (.js) du dossier et les place dans la bibliothèque. @param {FileSystemDirectoryHandle} h
- `capScrDosEcrire` (l. 147) — Écrit un script dans le dossier, puis relit le dossier et affiche ce script. @param {string} fichier @param {string} code @param {boolean} n
- `capScrDosBouton` (l. 158) — Bouton 📁 : visible si le navigateur sait ouvrir un dossier ; infobulle selon l'état.
- `capScrDosChoisir` (l. 166) — Bouton 📁 : rouvre le dossier mémorisé, ou en fait choisir un.
- `capScrDosInit` (l. 175) — Retrouve le dossier mémorisé : relu tout de suite si l'autorisation est encore valable.
- `capScrToggle` (l. 186) — Ouvre ou ferme le tiroir des scripts (bascule en mode Capella si besoin). @param {boolean} [ouvrir]
- `capScrEffacer` (l. 196) — Vide la sortie (et libère les fichiers proposés).
- `capScrMorceau` (l. 201) — HTML d'un morceau de sortie : texte, ou lien vers un élément. @param {string|object} m @returns {string}
- `capScrAjouter` (l. 208) — Ajoute un nœud à la sortie (fin gardée visible si l'utilisateur y était). @param {HTMLElement} n
- `capScrLigne` (l. 210) — Affiche une ligne (état, erreur…). @param {string} html @param {string} [classe] @returns {HTMLElement}
- `capScrAfficher` (l. 212) — Affiche un lot de sorties du script. @param {object[]} lot - Messages { k, … }
- `capScrTableau` (l. 226) — Affiche un tableau de sortie (lignes bornées) avec son export CSV. @param {{titre:string, colonnes:string[], cellules:Array}} m
- `capScrDemander` (l. 237) — Pose dans la sortie une question du script et attend la réponse. @param {object} d - Demande { k, question, defaut, items, multiple, accept 
- `capScrAbandonner` (l. 276) — Abandonne les questions encore ouvertes (fin ou arrêt du script).
- `capScrFin` (l. 280) — Fin d'exécution : bilan dans la console. @param {{ok:boolean, erreur?:string, ligne?:number|null, duree:number, sorties:number}} r
- `capScrAllerLigne` (l. 293) — Sélectionne une ligne de l'éditeur. @param {number} n
- `capScrSelection` (l. 300) — Élément « sélectionné » pour le script : celui du panneau de détail affiché. @returns {string[]}
- `capScrUrlWorker` (l. 310) — Code du worker d'un script : prélude (langue, _L, métamodèle), noyau recopié (capScrNoyau), puis le script enveloppé
- `capScrCodeWorker` (l. 321) — Texte du worker d'un script (prélude, noyau, script enveloppé), partagé avec 🤖 les outils IA (88).
- `capScrExecuter` (l. 327) — Exécute le script de l'éditeur sur un instantané du modèle affiché.
- `capScrArreter` (l. 361) — Arrête le script en cours.
- `capScrClavier` (l. 363) — Raccourcis de l'éditeur : Tab (indentation), Ctrl+Entrée (exécuter). @param {KeyboardEvent} e
- `capScrGlisser` (l. 368) — Redimensionne le tiroir en glissant sa poignée. @param {PointerEvent} e
- `capScrSetData` (l. 376) — Remplace le bloc `cap-scripts-data` (📄 Ouvrir un projet de travail, 57) et recharge la console. @param {object} d - Bloc { bib, brouillon, 
- `capScrRecharger` (l. 384) — Recharge la bibliothèque et le brouillon depuis la page (ouverture d'un projet).

## 82-scripts-analyses.js — 151 lignes

- `CAP_SCR_RELATIONS` (l. 9) — Relations de 🔗 Liens (CAP_LINK_SECTIONS) → relations publiques de l'API (noms d'Arcature) ; les décompositions ne sont pas reprises (childr
- `capScrSnapshot` (l. 20) — Instantané du modèle affiché pour un script : éléments (attributs compris), relations, diagrammes et leurs éléments.
- `capScrDiagrammes` (l. 35) — Diagrammes du .aird chargé (visionneuse d'Arcature) et, pour chaque élément, les diagrammes qui le montrent ou le ciblent.
- `capScrNettoyer` (l. 61) — Rend un résultat d'analyse transportable et exploitable par un script : copie profonde sans fonctions ni clés privées
- `capScrCellules` (l. 83) — Cellules d'une ligne de contrôle (HTML de capDiagHtml) : texte, ou { $el, name } pour une cellule qui désigne un élément.
- `capScrControles` (l. 95) — Contrôles 🩺 de toutes les vues (ou d'une vue), avec le profil appliqué : lignes parsées depuis le HTML des sections.
- `CAP_SCR_ANALYSES` (l. 107) — Analyses servies aux scripts : nom public → calcul (arguments du script, { $id } pour un élément).
- `capScrAnalyse` (l. 145) — Calcule une analyse demandée par un script (console : requête du worker, ou exécution dans la page).

## 83-fenetre-diagramme.js — 171 lignes

- `capDgwWin` (l. 16) — @returns {Window|null} fenêtre de comparaison, si elle est ouverte
- `capDgwFermer` (l. 19) — Ferme la fenêtre de comparaison (autre .aird ou autre modèle chargé, page quittée).
- `capDgwOuvrir` (l. 26) — Affiche un diagramme dans la fenêtre de comparaison, ouverte au besoin (une seule fenêtre, réutilisée).
- `capDgwPreparer` (l. 49) — Prépare le document de la fenêtre : styles et thème de la page, barre (liste des diagrammes, zoom), zone de dessin, écouteurs.
- `capDgwOptions` (l. 81) — @returns {string} options de la liste des diagrammes (tableaux exclus : pas d'export SVG), groupées par couche
- `capDgwAfficher` (l. 93) — Pose le SVG d'un diagramme dans la fenêtre, cadré sur tout le diagramme.
- `capDgwCadre` (l. 111) — Applique un cadrage (viewBox) au diagramme de la fenêtre.
- `capDgwEchelle` (l. 117) — @param {Window} w @returns {number} pixels d'écran par unité du diagramme (cadrage « meet »)
- `capDgwZoom` (l. 129) — Zoom autour d'un point de la fenêtre (centre de la zone par défaut).
- `capDgwPct` (l. 140) — Met à jour le pourcentage de zoom affiché (100 % = diagramme entier dans la fenêtre). @param {Window} w
- `capDgwContexte` (l. 146) — Clic droit sur un diagramme de l'explorateur de 🔲 Diagrammes Capella : ouvrir ici, dans la fenêtre de comparaison, ses informations.

## 84-icones-complements.js — 156 lignes

- `capIcoPlusTable` (l. 15) — Corps SVG (viewBox 0 0 16 16) des icônes de complément, par type court. Construit au premier appel.
- `capIcoPlus` (l. 80) — Icône de complément d'un type (dessinée ici, ou métaclasse SysML v2 dessinée par 87) ou, à défaut, icône générique à ses initiales.
- `CAP_AIDE_ICONES` (l. 93) — Types montrés dans le récapitulatif, par langage puis par groupe : [titre du groupe, types]. Les icônes viennent des composants
- `capAideIconesHtml` (l. 122) — Contenu de l'onglet « 🎨 Icônes » de l'aide : pour chaque langage embarqué (Capella, SysML v2, UML / SysML v1), les icônes des types
- `capAideIcones` (l. 147) — Remplit l'onglet « 🎨 Icônes » de l'aide à sa première ouverture et branche son filtre.

## 85-navigateur-semantique.js — 244 lignes

- `CAP_SEM_TRACE` (l. 11) — Libellés des liens de traçabilité (sourceElement → targetElement) : [côté source (référencés), côté cible (référençants)].
- `CAP_SEM_INVOLVE` (l. 32) — Libellés des implications (attribut `involved`) vues depuis l'élément impliquant (référencés).
- `CAP_SEM_ATTR` (l. 45) — Libellés lisibles des attributs de référence les plus courants (sinon le nom XML tel quel).
- `CAP_SEM_SKIP` (l. 53) — Attributs jamais lus comme des références (texte libre).
- `capSemRevIndex` (l. 60) — Index inverse des références : id cible → éléments dont un attribut le référence (calculé une fois par modèle).
- `capSemRefs` (l. 78) — Éléments référencés par la valeur d'un attribut (IDs résolus).
- `capSemIsLink` (l. 83) — Vrai pour un lien technique (traçabilité, allocation, implication) résumé en catégorie lisible.
- `capSemIsPort` (l. 88) — Vrai pour un port ou un pin (fonction, composant, physique).
- `capSemData` (l. 94) — Catégories des trois colonnes pour un élément : référençants, courant (attributs, contenus), référencés.
- `capSemItem` (l. 166) — Ligne d'un élément ou d'un diagramme dans une catégorie (clic : devient l'élément courant / ouvre le diagramme).
- `capSemCat` (l. 177) — Catégorie repliable (ouverte jusqu'à 30 lignes, fermée pour les liens techniques contenus).
- `capSemDetail` (l. 190) — Section 🧭 Navigateur sémantique du panneau de détail (onglet `sem`).
- `capSemApres` (l. 206) — Après le rendu du panneau de détail : réapplique le filtre saisi pour l'élément précédent.
- `capSemFiltre` (l. 211) — Filtre les lignes des trois colonnes (nom contenant le texte saisi) ; catégories vides masquées.
- `capSemLarge` (l. 222) — Élargit (ou rétablit) la colonne de droite pour afficher les trois colonnes côte à côte.
- `capSemClic` (l. 233) — Clic dans un navigateur sémantique (page ou fenêtre séparée) : élément → élément courant, diagramme → ouvert, boutons.
- `capSemSaisie` (l. 241) — Saisie dans le champ de filtre d'un navigateur sémantique. @param {Event} e - Saisie

## 86-detail-fenetre.js — 123 lignes

- `CAP_DETPOP_SRC` (l. 12) — Panneaux de détail de la page et leur contenu.
- `capDetPop` (l. 15) — @returns {Window|null} Fenêtre séparée du panneau de détail, si elle est ouverte
- `capDetPopOut` (l. 18) — Ouvre (ou ramène au premier plan) la fenêtre séparée du panneau de détail.
- `capDetPopPont` (l. 49) — Rend visibles dans la fenêtre séparée les fonctions d'Arcalyse appelées par les `onclick` du contenu recopié.
- `capDetPopCopie` (l. 56) — Recopie dans la fenêtre le contenu d'un panneau de détail de la page, puis masque ce panneau.
- `capDetPopClic` (l. 76) — Clic dans la fenêtre séparée : ⧈, onglets du panneau, pagination, 🧭 navigateur sémantique.
- `capDetPopBack` (l. 87) — Fenêtre fermée : le panneau de détail revient dans la page (s'il a un contenu).
- `capDetPopBoutons` (l. 97) — Boutons ⧉ des panneaux de détail de la page (créés au chargement du module ; enfoncés pendant que la fenêtre est ouverte), et 🎓 de la visit
- `capDetPopWatch` (l. 112) — Observe les contenus des panneaux de détail : tout changement est recopié dans la fenêtre séparée ouverte.

## 87-sysml.js — 1065 lignes

- `CAP_SY_VUES_CAPELLA` (l. 20) — Vues propres à Capella, sans données pour un modèle SysML v2 (retirées des menus en Essentiel, grisées en Complet).
- `CAP_SY_REL_STYLE` (l. 23) — Couleur et trait des relations SysML dans la 🗺 Relation Map (clé RCFG : « sysml:<relation> »).
- `CAP_SY_FAM_COULEUR` (l. 28) — Couleurs des familles d'éléments SysML (STR / BEH / REQ / ORG).
- `capSysmlDispo` (l. 31) — Vrai si le lecteur d'Arcature est embarqué dans la page. @returns {boolean}
- `capSysmlReconnait` (l. 34) — Vrai si le nom de fichier est un modèle SysML v2 (.sysml, .kpar) que le lecteur sait lire. @param {string} nom - Nom du fichier @returns {bo
- `capSyL` (l. 38) — Lecteur d'Arcature de la lecture affichée : SysML v2 (`ArcatureLecteurSysml`) ou UML / SysML v1 (`ArcatureLecteurUml`, 88) ; même contrat
- `capSyUml` (l. 41) — Vrai si la lecture affichée est un modèle UML ou SysML v1 (lu par le lecteur de 88). @returns {boolean}
- `capSyNomFormat` (l. 44) — Nom du format de la lecture affichée : « SysML v2 », « UML » ou « SysML v1 » (noms des langages, non traduits). @returns {string}
- `capSyNavCle` (l. 47) — Sous-vue de 🔬 Analyses qui montre la lecture affichée : `ana:sysml` (SysML v2) ou `ana:uml` (UML / SysML v1, 88). @returns {string}
- `capSysmlLireFichier` (l. 50) — Lit un File SysML (.sysml en texte, .kpar en octets). @param {File} f - Fichier @returns {Promise<object>} Lecture du lecteur
- `capSysmlOuvrir` (l. 65) — Ouvre un fichier SysML v2 (.sysml ou .kpar) à la place du modèle affiché (appelée par `capLoadFile`, 20).
- `capSysmlOuvrirFichiers` (l. 79) — Ouvre plusieurs fichiers .sysml déposés ensemble comme un projet (noms résolus d'un fichier à l'autre).
- `capSysmlOuvrirDossier` (l. 91) — Ouvre un dossier de projet SysML v2 : tous les .sysml lus ensemble (ou la première archive .kpar s'il n'y a pas de .sysml).
- `capSysmlAppliquer` (l. 116) — Remplace le modèle affiché par une lecture d'un lecteur d'Arcature (SysML v2, ou UML / SysML v1 depuis 88) : conversion en document
- `capSysmlAvantModele` (l. 144) — Oublie la lecture SysML quand un autre document (Capella) est appliqué ; appelée en tête de `capApplyXmlDoc` (20).
- `capSysmlVersXml` (l. 158) — Convertit une lecture en document XML « façon Capella » : un élément XML par élément du modèle, imbriqué comme dans le modèle,
- `capSysmlTypesHumains` (l. 218) — Complète le registre des types (noms lisibles `CAP_HUMAN_NAMES`, types techniques `CAP_TECHNICAL_TYPES`) avec les métaclasses SysML rencontr
- `capSyEl` (l. 229) — Élément SysML (objet du lecteur) d'un identifiant, ou null. @param {string} id - Identifiant @returns {object|null}
- `capSyNom` (l. 232) — Libellé affichable d'un élément SysML. @param {object} e - Élément du lecteur @returns {string}
- `capSyLien` (l. 235) — Lien cliquable vers un élément SysML (panneau de détail). @param {string} id - Identifiant @returns {string} HTML
- `capSyPosition` (l. 238) — Position « fichier:ligne » d'un élément ou d'un diagnostic. @param {object} o - Objet à `fichier` / `ligne` @returns {string}
- `capSysmlDiagnostics` (l. 245) — Diagnostics de la lecture affichée, sans ceux des règles désactivées par le 🩺 profil (`capChkRegleOn`, 14) : ce sont eux que
- `capSyChecks` (l. 257) — Contrôles 🩺 d'un modèle lu par un lecteur d'Arcature : diagnostics (erreurs ✖, avertissements ⚠), rendus par `capDiagHtml` et repris
- `capSysmlLiaisons` (l. 273) — Toutes les liaisons de la lecture, chacune une fois. @returns {{relation:string, source:string, cible:string, via:?string}[]}
- `capSyRelLibelle` (l. 276) — Libellé d'une relation SysML vue de la source (lecteur, sinon la clé). @param {string} rel - Relation @returns {string}
- `capMcSyIndex` (l. 281) — Index des liaisons du lecteur par relation et par sens, pour le moteur de chemin (21) et la ▦ Matrice (91) :
- `capMcSyProps` (l. 293) — Propriétés « liaison du lecteur » proposées par le moteur de chemin (colonne par chemin du ▤ Tableau, relation par chemin de la
- `capMcSyPas` (l. 309) — Pas du moteur de chemin le long d'une liaison du lecteur (propriété de `capMcSyProps`).
- `capSysmlCriteres` (l. 316) — Déclare les relations SysML comme critères de la 🗺 Relation Map (`RCFG`, clé « sysml:<relation> ») ; appelée par
- `capSysmlLiensModel` (l. 330) — Relations SysML à injecter dans `MODEL.relations` (🗺 Relation Map), appelées par `capInjectLinksToModel` (20).
- `capSysmlCasesAccueil` (l. 339) — Cases « Fichiers du projet » de l'en-tête de 🏠 Accueil pour un modèle SysML v2 (56, `capHomeCase`) : modèle (fichiers, éléments),
- `capRenderSysml` (l. 353) — Vue 🧩 SysML v2 (sous-vue `sysml` de 🔬 Analyses) : éléments (par famille et type), liaisons (par relation), 🩺 diagnostics, fichiers.
- `capSyDetail` (l. 413) — Section 🧩 SysML v2 du panneau de détail : déclaration, position, liaisons (cliquables), diagnostics de l'élément, extrait du texte.
- `capSyDashCatalog` (l. 435) — Indicateurs 🧩 SysML v2 du 📐 tableau de bord (vides pour un modèle Capella).
- `capSyVueIco` (l. 469) — Icône d'un genre de diagramme ou de vue, dessinée par le lecteur d'Arcature (`iconeVue`, SVG de classe `ico`) : cadre de
- `capSyVueParUid` (l. 480) — Vue de la liste désignée par son identifiant de représentation « sy:<clé> » (💬 Revue, 🔍 palette).
- `capSyVueMontree` (l. 488) — Vue montrée par 🔲 Diagrammes : toutes celles d'un modèle SysML v2 (son texte n'a pas de diagrammes : le lecteur les calcule) ;
- `capSyVuesListe` (l. 492) — Vues du modèle affiché (liste des diagrammes), gardées avec la lecture ; filtrées par `capSyVueMontree`.
- `capSyVue` (l. 499) — Une vue calculée complète (formes, liens, SVG, texte), calculée une fois par lecture. @param {string} cle - Clé de la vue @returns {object|n
- `capSyVuesPour` (l. 507) — Vues proposées sur un élément (filtrées par `capSyVueMontree`). @param {string} id - Identifiant @returns {object[]}
- `capSyVueRep` (l. 515) — Représentation commune (54) d'une vue du lecteur : `uid` « sy:<clé> », `type` = libellé du genre, `kind` = genre du lecteur, `couche` =
- `capSyVuesReps` (l. 522) — Vues du lecteur présentées comme des représentations communes (explorateur, planches, 🔍 palette, 💬 Revue, ◀ ▶ historique), gardées avec la
- `capSyTheme` (l. 529) — Thème des SVG du lecteur : celui choisi dans la barre (`_capSyVues.theme`), sinon celui d'Arcalyse. @returns {'clair'|'sombre'}
- `capSyCssPortee` (l. 538) — Restreint la feuille de styles des vues du lecteur (écrite pour un document SVG autonome : règles `svg{…}`, `[data-sem]`…)
- `capSyVuesCss` (l. 554) — Pose une fois la feuille de styles des vues du lecteur dans la page (`ArcatureLecteurSysml.svgCss`, restreinte par `capSyCssPortee`).
- `capSyVuesTheme` (l. 561) — Change le thème des SVG affichés quand celui d'Arcalyse change (appelée par `applyTheme`, 02) ou que la barre en choisit un autre.
- `capSyVueOuvrir` (l. 567) — Ouvre une vue du lecteur dans 🔲 Diagrammes (explorateur, panneau de détail, 🔍 palette, 💬 Revue, ◀ ▶ historique).
- `capSyLienDiagramme` (l. 582) — Vue vers laquelle mène une forme d'un diagramme de Cameo ou d'Enterprise Architect (`data-diag` posé par le lecteur UML :
- `capSyRevCtx` (l. 591) — Contexte de la vue affichée pour les notes de 💬 Revue (55) : identifiant « sy:<clé> », nom, SVG, zone qui porte le calque.
- `capSyTexteHtml` (l. 603) — Rendu textuel d'une vue coloré pour la lecture : titre, sections, « mots-clés », noms, types, compartiments, liens « a → b [genre] ».
- `capSyCameoPossible` (l. 636) — Vrai si la vue peut être dessinée au style Cameo : diagramme du fichier dessiné par Cameo (CATIA Magic) ou Enterprise Architect.
- `capSyCameoActif` (l. 644) — Vrai si la vue est dessinée au style Cameo : vue de Cameo ou d'Enterprise Architect, et réglage « Style Cameo » de 🔲 Diagrammes
- `capSyDessin` (l. 658) — Dessin d'une vue tel qu'il est affiché : celui d'Arcalyse, ou, au style Cameo, le dessin du lecteur au style du fichier
- `capSyDocument` (l. 675) — Document SVG autonome d'une vue, au style affiché (Arcalyse ou Cameo) : exports, planches, ⧉ comparaison, ⇄ avant / après.
- `capSyCarteRender` (l. 677)
- `capSyVuesRender` (l. 696) — Partie droite de la vue 🔲 pour une lecture SysML / UML (conteneur `#cdg-sy`, dans l'enveloppe de 54) : ligne 1 (identité, recherche,
- `capSyZoomPoser` (l. 798) — Applique un zoom au dessin : largeur et hauteur du SVG (facteur, ou 0 = ajusté à la largeur du conteneur, entre 0,2 et 1,5).
- `capSyPct` (l. 805) — Pourcentage de zoom affiché dans la ligne 2 (100 % = taille du dessin du lecteur). @param {HTMLElement} box - Conteneur `#cdg-sy`
- `capSyZoom` (l. 817) — Zoom de la vue affichée : facteur multiplicatif, 0 = ajusté à la largeur, `tout` = toute la vue visible (⤢), `reel` = 100 % (1:1) ;
- `capSyDefilerVers` (l. 837) — Fait défiler le conteneur pour amener un groupe du SVG au centre de la partie visible.
- `capSyCentrer` (l. 846) — ⌖ Centre la vue sur l'élément choisi (`sel`), sinon sur le résultat courant de la recherche ; sans l'un ni l'autre, montre toute la vue.
- `capSyChercher` (l. 858) — 🔍 Recherche dans le dessin : formes et liens (`[data-sem]`) dont le texte propre contient la saisie ; résultats marqués `sy-hit`,
- `capSyFiltresAppliquer` (l. 877) — ⧩ Filtres d'affichage appliqués au SVG (classe `sy-off`) : liens d'un genre masqué, étiquettes des liens, compartiments. Les liens sont
- `capSyFiltresBadge` (l. 887) — Met à jour le bouton ⧩ (actif, nombre de filtres engagés). @param {HTMLElement} box - Conteneur `#cdg-sy`
- `capSyExporter` (l. 897) — ⬇ Export de la vue affichée : SVG (document autonome du lecteur, au thème affiché), PNG ×1 / ×2 (fond clair), impression (fenêtre
- `capSyTexteZoom` (l. 923) — Taille du texte du rendu ≡ Texte (facteur multiplicatif, ou 0 = taille normale), entre 0,5 et 3.
- `capSyVuesMain` (l. 934) — Déplacement à la main (glisser sur la vue) et zoom à la molette avec Ctrl, comme la visionneuse Capella ; un glisser n'ouvre pas l'élément.
- `capSyCarte` (l. 957) — ▣ Carte de la vue, comme le Zoom de Cameo : boîte de taille fixe (sous l'explorateur : largeur du volet × hauteur réglée par le séparateur
- `capSyGrille` (l. 1007) — # Grille du dessin d'une vue des lecteurs (comme la grille de la visionneuse Capella) : quadrillage fin tous les 10 unités et marqué
- `capSyGrilleBascule` (l. 1019) — Affiche ou masque la # grille de la vue ouverte (bouton # de la ligne 1, touche G). @param {HTMLElement} box - Conteneur `#cdg-sy`
- `capSysmlActif` (l. 1045) — Le modèle affiché vient-il d'une lecture SysML v2 (et non UML / SysML v1, servis par le même chemin : 88) ? @returns {boolean}
- `capIcoSysml` (l. 1051) — Corps SVG (viewBox 0 0 16 16) de l'icône d'une métaclasse SysML v2, ou '' (icône générique de 84).
- `capIcoSysmlId` (l. 1060) — Icône SysML v2 d'un élément du modèle affiché (marques de l'élément : direction, rôle…), ou '' s'il n'en a pas.

## 88-uml.js — 460 lignes

- `capUmlDispo` (l. 18) — Vrai si le lecteur UML / SysML v1 d'Arcature est embarqué dans la page. @returns {boolean}
- `capUmlReconnait` (l. 22) — Vrai si le nom de fichier est un modèle UML / SysML v1 que le lecteur sait ouvrir (.uml, .xmi, .mdzip, .qea, .qeax).
- `CAP_UML_RHP_UNITES` (l. 25) — Unités d'un projet Rhapsody (paquetages .sbs, classes .cls, composants .cmp…) et sa table des fichiers : lues avec le .rpy.
- `capUmlAnnexe` (l. 29) — Vrai pour un fichier qui n'a de sens qu'avec son modèle : diagrammes de Papyrus (.notation), unité d'un projet Rhapsody (.sbs…).
- `capUmlRhapsody` (l. 32) — Vrai pour le fichier principal d'un projet Rhapsody (.rpy au format texte, .rpyx au format XML). @param {string} nom - Nom @returns {boolean
- `capUmlOctets` (l. 35) — Lit un File en octets. @param {File} f - Fichier @returns {Promise<Uint8Array>}
- `capUmlOuvrir` (l. 49) — Ouvre un modèle UML / SysML v1 seul (.uml, .xmi, .mdzip, .qea) à la place du modèle affiché (appelée par `capLoadFile`, 20).
- `capUmlOuvrirFichiers` (l. 56) — Ouvre plusieurs fichiers déposés ou choisis ensemble : le modèle et le .notation de Papyrus qui l'accompagne.
- `capUmlOuvrirDossier` (l. 73) — Ouvre un modèle UML / SysML v1 depuis les fichiers d'un dossier de projet (ou de plusieurs fichiers déposés ensemble). Modèle principal :
- `capUmlChoix` (l. 95) — Demande, dans une fenêtre centrée (`capChoixModele`, 12), quel modèle ouvrir quand le dossier en contient plusieurs qu'aucun autre ne référe
- `capUmlCharger` (l. 110) — Charge le modèle principal choisi avec son .notation, les modèles du dossier qu'il référence de proche en proche (et leur .notation),
- `capUmlAppliquer` (l. 142) — Remplace le modèle affiché par une lecture UML / SysML v1 (pipeline de 87 : `capSysmlAppliquer`), garde le relevé de ses références vers
- `capUmlExtXml` (l. 170) — Vrai pour un modèle écrit en XML lisible (.uml, .xmi), dont les références sont relevées ; les projets .mdzip / .qea ne le sont pas.
- `capUmlExtTexte` (l. 174) — Texte d'un fichier XML lu en octets (UTF-8 ; un XMI en windows-1252 garde des références lisibles : elles sont en ASCII).
- `capUmlExtChemin` (l. 179) — Chemin de fichier d'une référence « chemin#id » (encodage %xx retiré), ou null pour une bibliothèque ou un profil standard (pathmap://,
- `capUmlExtAnalyse` (l. 197) — Références « fichier#id » d'un modèle XMI vers d'autres fichiers de modèle (hors bibliothèques et profils standard) : élément porteur
- `capUmlExtNorme` (l. 226) — Chemin normalisé (« . » et « .. » résolus, minuscules) pour comparer deux chemins. @param {string} c - Chemin @returns {string}
- `capUmlExtTrouve` (l. 234) — Fichier du dossier visé par une référence : chemin relatif au fichier qui référence, sinon fin de chemin, sinon nom de fichier (seulement
- `capUmlExtReleve` (l. 250) — Relevé des références vers d'autres fichiers des modèles lus par le lecteur, avec leur état : `lu` (fichier lu par le lecteur), `nonlu`
- `capUmlExt` (l. 268) — Relevé des références vers d'autres fichiers de la lecture UML affichée (vide pour un autre modèle ou une lecture sans relevé).
- `capUmlExtEtat` (l. 274) — Pictogramme et libellé de l'état d'un fichier référencé. @param {string} etat - lu, nonlu, absent, format @returns {{ico:string, txt:string}
- `capUmlExtEntete` (l. 281) — Ligne 📎 de l'en-tête de la vue 🧬 : fichiers référencés par le modèle, nombre de références et état, conseil si un fichier manque.
- `capUmlIcone` (l. 292) — Icône d'un élément de la lecture UML affichée (jeu d'icônes d'Arcature), ou null s'il n'y a pas de lecture UML (icônes de Capella).
- `capUmlIconeType` (l. 303) — Icône d'un type (stéréotype SysML ou métaclasse UML) quand une lecture UML est affichée, sinon null. Appelée en tête de `capIcoType` (54).
- `capUmlEntete` (l. 309) — En-tête de la vue 🧬 UML / SysML v1 : outil et version reconnus, fichiers lus, projet importé d'Enterprise Architect. @returns {string} HTML
- `capUmlChecks` (l. 323) — Contrôles 🩺 d'un modèle UML / SysML v1 : diagnostics de la validation d'Arcature (contraintes de la spécification UML 2.5.1, des
- `capUmlDiagResume` (l. 345) — Résumé des diagnostics d'un modèle UML / SysML v1 par règle (en tête de l'onglet 🩺 Diagnostics de 🧬 UML / SysML v1, 87) : case
- `capUmlCasesAccueil` (l. 384) — Cases « Fichiers du projet » de l'en-tête de 🏠 Accueil pour un modèle UML / SysML v1 (56, `capHomeCase`) : modèle (outil, éléments),
- `capUmlDetail` (l. 407) — Section 🧬 UML / SysML v1 du panneau de détail : type, métaclasse, stéréotypes, déclaration, attributs écrits (propriétés des
- `capUmlVuesBoutons` (l. 433) — Boutons du panneau de détail vers les vues qui montrent l'élément : ◧ Blocs & ports, ◧ Activités & flux (92), 🧾 Exigences SysML (93), 🚦 Ma
- `capUmlDashCatalog` (l. 438) — Indicateurs 🧬 UML / SysML v1 du 📐 tableau de bord (vides pour un autre modèle) ; appelée par `capSyDashCatalog` (87).
- `capRenderUml` (l. 455) — Vue 🧬 UML / SysML v1 (sous-vue `uml` de 🔬 Analyses) : celle de 87 (éléments, liaisons, 🩺 diagnostics) pour une lecture UML.

## 89-ia-outils.js — 673 lignes

- `CAP_IA_MAX` (l. 13) — Nombre maximum de lignes rendues par une liste.
- `CAP_IA_TYPES_GARDES` (l. 15) — Types techniques (CAP_TECHNICAL_TYPES) gardés dans les types principaux du résumé.
- `CAP_IA_MAX_SORTIE` (l. 17) — Taille maximale de la sortie texte d'un script (caractères).
- `CAP_IA_TRACE_LECTURE` (l. 21) — Relations de traçabilité des lecteurs d'Arcature (UML / SysML v1 : satisfy, verify, deriveReqt, copy, refine, trace, allocate,
- `capIaTable` (l. 24) — Remet la table des identifiants courts à zéro si le modèle a changé.
- `capIaLecture` (l. 28) — Lecture d'un lecteur d'Arcature (SysML v2, UML / SysML v1) dont vient le modèle affiché, ou null pour un modèle Capella.
- `capIaFormat` (l. 30) — Format du modèle affiché. @returns {string} Capella, SysML v2, UML ou SysML v1
- `capIaVueLecteur` (l. 32) — Vue de contrôles du lecteur du modèle affiché (validation du lecteur), ou '' pour un modèle Capella. @returns {string} ana:sysml, ana:uml ou
- `capIaVuesControles` (l. 34) — Vues de contrôles qui ont un sens pour le modèle affiché (clés de CAP_CHK_VIEWS). @returns {string[]} Clés
- `capIaCourt` (l. 40) — Identifiant court d'un élément (E1, E2…), attribué à la première demande.
- `capIaLong` (l. 51) — Identifiant du modèle à partir d'un identifiant court ou complet.
- `capIaEl` (l. 63) — Élément sous forme compacte pour une IA (couche omise quand l'élément n'en a pas, et pour un modèle SysML ou UML : pas de couches ARCADIA).
- `capIaDgCourt` (l. 77) — Identifiant court d'un diagramme (D1, D2…), attribué à la première demande.
- `capIaDgVue` (l. 88) — Diagramme sous forme interne commune, depuis une vue d'un lecteur d'Arcature (liste `vues()`, `vuesPour` ou vue complète).
- `capIaDiagrammes` (l. 96) — Diagrammes du modèle affiché : ceux du .aird (Capella), ou les diagrammes du fichier et les vues calculées d'un lecteur d'Arcature.
- `capIaDgTrouver` (l. 105) — Diagramme désigné par son identifiant court (D3), son identifiant complet ou la clé d'une vue d'un lecteur.
- `capIaDg` (l. 119) — Diagramme sous forme compacte pour une IA : id court, nom, sigle, type, couche (Capella), origine (SysML, UML), élément cible.
- `capIaVueElements` (l. 133) — Éléments montrés par une vue d'un lecteur d'Arcature (formes et liens).
- `capIaDgIndexLecture` (l. 141) — Index des diagrammes du fichier (Papyrus, Cameo, Enterprise Architect : origine autre que « calculee ») d'un modèle UML : éléments
- `capIaDgElements` (l. 160) — Éléments montrés par un diagramme : formes et liens d'une vue d'un lecteur d'Arcature, ou index inverse des diagrammes du .aird
- `capIaElDiagrammes` (l. 179) — Diagrammes qui montrent un élément (Capella : .aird ; UML : diagrammes du fichier, capIaDgIndexLecture) et vues proposées sur lui
- `capIaNorm` (l. 195) — Texte en minuscules sans accents (recherche).
- `capIaPage` (l. 202) — Bornes de pagination lues dans les arguments.
- `capIaPaginer` (l. 213) — Découpe une liste selon la pagination demandée.
- `capIaTexte` (l. 225) — Texte d'une description Capella (HTML) borné.
- `capIaRangCouche` (l. 230) — Rang d'une couche ARCADIA (tri). @param {string} l - Couche @returns {number} Rang
- `capIaLiens` (l. 236) — Index des relations de l'API de scripts par élément (relations de 🔗 Liens, CAP_SCR_RELATIONS), gardé dans _capAnaCache.
- `capIaChemin` (l. 254) — Chemin d'un élément par les noms de ses conteneurs (racine → élément).
- `capIaResume` (l. 268) — Résumé du modèle chargé : fichier, format, nombre d'éléments par couche (Capella) ou par famille (SysML, UML), types principaux,
- `capIaChercher` (l. 299) — Recherche d'éléments par nom (nom qualifié A::B pour SysML et UML), type (UML : stéréotype ou métaclasse), couche (Capella) et famille
- `capIaElementLecture` (l. 326) — Partie propre aux modèles lus par un lecteur d'Arcature (SysML v2, UML / SysML v1) d'une fiche : métaclasse, stéréotypes, nom qualifié,
- `capIaLiaisons` (l. 353) — Liaisons d'un élément lues par un lecteur d'Arcature, groupées par « relation in|out » (in : l'élément est la cible).
- `capIaElement` (l. 372) — Fiche d'un élément : identité, chemin, description, propriétés, références, enfants, relations, diagrammes ; pour un modèle SysML ou UML,
- `capIaTracabilite` (l. 421) — Traçabilité inter-couches (liens *Realization) : chaîne d'un élément, couverture par couche, ou éléments non couverts.
- `capIaTraceLecture` (l. 467) — Traçabilité d'un modèle lu par un lecteur d'Arcature (SysML v2, UML / SysML v1) : liens satisfy, verify, deriveReqt, refine, trace,
- `capIaMetriques` (l. 511) — Indicateurs du 📐 tableau de bord (outil metrics) : liste filtrée et paginée (clé, groupe, libellé, résumé), ou valeur
- `capIaControles` (l. 522) — Contrôles 🩺 (profil appliqué) : synthèse des contrôles en défaut, ou lignes d'une vue. Modèle SysML ou UML : seulement la validation
- `capIaDiagramme` (l. 541) — Diagrammes : liste filtrée et paginée, ou un diagramme et les éléments qu'il montre (avec le rendu textuel d'une vue d'un lecteur
- `capIaSortieTexte` (l. 566) — Sortie d'un script (lots de l'API) mise en texte : lignes, tableaux (tabulations), fichiers ; éléments notés « nom [E12] ».
- `capIaScript` (l. 590) — Exécute un script de l'API (lecture seule) dans un worker isolé, sans interaction : ui.ask rend la valeur par défaut,
- `CAP_IA_OUTILS` (l. 621) — Catalogue des outils : nom (anglais, comme l'API), description et paramètres (schéma JSON), calcul.
- `capIaOutils` (l. 656) — Définitions des outils (sans leur calcul) au format attendu par MCP : name, description, inputSchema.
- `capIaAppel` (l. 666) — Appelle un outil sur le modèle chargé.

## 90-tableaux-cameo.js — 493 lignes

- `CAP_SY_RM_COULEURS` (l. 24) — Couleurs des liens d'une Relation Map, une par critère (dans l'ordre de la définition), lisibles sur les thèmes clairs et sombres.
- `CAP_SY_TAB_SENS` (l. 27) — Flèche d'une cellule de matrice selon le sens de ses relations, comme Cameo (↗ ligne → colonne, ↙ colonne → ligne, ⤢ les deux).
- `CAP_SY_TAB_CELLULES_MAX` (l. 30) — Au-delà de ce nombre de cellules, une matrice n'est montrée qu'avec ses éléments reliés.
- `capSyTabContenu` (l. 36) — Contenu calculé d'un tableau, d'une matrice ou d'une Relation Map de la lecture affichée (calculé une fois par lecture).
- `capSyTabPli` (l. 49) — Déplie ou replie un nœud d'une Relation Map (⊕ / ⊖) : chemin noté dans `_capSyTab.plis`, contenu recalculé par le lecteur.
- `capSyTabCarte` (l. 59) — Libellé d'un élément dans une Relation Map, comme Cameo : « nom : Type », « Association[A -> b:B] », sinon le nom.
- `capSyTabNom` (l. 68) — Nom d'un élément cité par un tableau (étiquettes du lecteur).
- `capSyTabRef` (l. 77) — Référence cliquable vers un élément cité (panneau de détail au clic) ; grisée si l'élément n'est pas dans le modèle affiché.
- `capSyTabAxe` (l. 87) — Libellé de l'en-tête d'un élément de matrice selon la présentation de Cameo : « nom:type », suivi du chemin de son
- `capSyTabLignes` (l. 98) — Lignes d'un tableau après le filtre saisi et le tri choisi (cellules vides en bas).
- `capSyTabHtmlTableau` (l. 114) — HTML d'un tableau : en-têtes triables (largeurs de Cameo), une ligne par élément ; nom et éléments cités cliquables ; paginé
- `capSyTabAxes` (l. 134) — Axes montrés d'une matrice : tous les éléments, ou les éléments reliés seulement (choix de l'utilisateur, sinon celui du
- `capSyTabHtmlMatrice` (l. 148) — HTML d'une matrice : colonnes en en-têtes verticaux (groupées par propriétaire si Cameo les montre en arbre), lignes en
- `capSyTabMesureur` (l. 185) — Mesure de la largeur d'un texte de 12 px dans la police de la page (canevas), pour le dessin d'une Relation Map ; estimation
- `capSyTabSvgRelations` (l. 202) — Dessin d'une Relation Map en arbre de gauche à droite, comme la disposition « Tree » de Cameo : la racine à gauche, un
- `capSyTabHtmlRelations` (l. 249) — HTML d'une Relation Map : l'arbre dessiné (`capSyTabSvgRelations`), à la taille réglée par le zoom des tableaux.
- `capSyTabResume` (l. 259) — Résumé d'un tableau pour la barre : lignes, ou dimensions et relations d'une matrice.
- `capSyTabCorps` (l. 272) — Corps de la vue 🔲 pour un tableau, une matrice ou une Relation Map (appelé par `capSyVuesRender`, 87) : barre (titre, Visuel /
- `capSyTabWire` (l. 303) — Branche les commandes d'un tableau affiché (après `capSyTabCorps`) : filtre, tri, éléments reliés, taille, CSV, ℹ Infos,
- `capSyTabCsv` (l. 338) — ⬇ CSV (ou Excel selon ⚙ Préférences, `capCsvDownload`) des lignes affichées d'un tableau (filtre et tri), d'une matrice
- `capSyTabZoomSvg` (l. 355) — Taille du dessin d'une Relation Map selon le zoom des tableaux (`_capSyTab.zoom`).
- `capSyTabVersRelationMap` (l. 366) — Ouvre une Relation Map de Cameo dans la 🗺 Relation Map d'Arcalyse (10) : nouvel onglet de vue centré sur la racine, à la même
- `capSyTabInfo` (l. 387) — ℹ Infos d'un tableau, d'une matrice ou d'une Relation Map dans le panneau de détail (comme `capDiagInfo`, 54) : nature, type
- `capSyTabColArcalyse` (l. 433) — Colonne d'Arcalyse qui correspond à une colonne d'un tableau de Cameo : nom, description, propriétaire, stéréotypes, attribut
- `capSyTabColParse` (l. 447) — Décode une clé de colonne en lecture seule « cameo:<clé>:<colonne> » de ▤ Tableau.
- `capSyTabValeurs` (l. 458) — Valeurs d'une colonne en lecture seule de ▤ Tableau pour un élément (appelée par `capTableGetValArray`, 21) : cellule du
- `capSyTabColLabel` (l. 470) — Libellé d'une colonne en lecture seule de ▤ Tableau : libellé de Cameo, marqué 🔒 (appelée par `capTableColLabel`, 21).
- `capSyTabVersTableau` (l. 479) — Ouvre un tableau de Cameo dans un nouvel onglet de ▤ Tableau (51) : ses lignes (onglet à lignes données, `lignes`), les types

## 91-matrice.js — 1206 lignes

- `CAP_MX_FORMES` (l. 16) — Formes des marques : flèches (diagonale de la source vers la cible, sans pointe quand le lien va dans les deux sens) ;
- `CAP_MX_SENS` (l. 19) — Sens du critère : out = la ligne est la source du lien, in = la colonne est la source, both = les deux.
- `CAP_MX_AFF` (l. 21) — Éléments affichés (« Show Elements » de Cameo).
- `CAP_MX_TRI` (l. 23) — Tris des lignes et des colonnes.
- `CAP_MX_TAILLES` (l. 25) — Tailles de cellule proposées (px).
- `CAP_MX_VOIES` (l. 27) — Chemins intermédiaires gardés par couple (départ, arrivée) d'une relation par chemin.
- `CAP_MX_COULEURS` (l. 29) — Couleurs proposées aux nouvelles relations par chemin.
- `capMxFormat` (l. 42) — Format du modèle ouvert. @returns {'capella'|'sysml2'|'uml'}
- `capMxGroupes` (l. 46) — Groupes proposés en filtre des axes : couches ARCADIA (Capella) ou familles du lecteur (SysML / UML).
- `capMxGroupeDe` (l. 53) — Groupe d'un élément : couche (Capella) ou famille (SysML / UML). @param {object} el - Élément @returns {string}
- `capMxNom` (l. 56) — Nom affiché d'un élément (type entre parenthèses s'il n'a pas de nom). @param {object} el - Élément @returns {string}
- `capMxTypesPresents` (l. 59) — Types présents dans le modèle ouvert. @returns {string[]}
- `capMxRelations` (l. 68) — Catalogue des relations du modèle ouvert, en cache (_capAnaCache.mxRels) : relation = {k, l, g, c, liens, n} ;
- `capMxChSync` (l. 108) — Remet les ✨ relations par chemin de la page dans le catalogue (leurs liens sont calculés à la première lecture).
- `capMxChLiens` (l. 122) — Liens d'une ✨ relation par chemin : un lien par couple (élément de départ, élément d'arrivée), avec jusqu'à CAP_MX_VOIES
- `capMxChFin` (l. 147) — Type atteint au bout d'une relation par chemin. @param {{steps:object[]}} ch - Relation @returns {string}
- `capMxCheminsPresets` (l. 153) — ✨ Relations par chemin fournies avec les préréglages : étapes [type, clé de propriété du moteur de chemin (21)].
- `capMxChPresetSteps` (l. 170) — Étapes résolues d'une relation par chemin fournie (propriétés du moteur de chemin), ou null si le modèle ne la permet pas.
- `capMxPresetsDef` (l. 180) — Définitions des préréglages : format, identifiant stable (oracles), nom, types des lignes et des colonnes (liste ou fonction
- `capMxPresets` (l. 235) — Préréglages évalués sur le modèle ouvert : types présents retenus, relations disponibles, applicabilité (ok).
- `capMxTabDePreset` (l. 247) — Onglet créé depuis un préréglage (ses ✨ relations par chemin sont ajoutées à la bibliothèque de la page si besoin).
- `capMxVueDefaut` (l. 259) — Affichage par défaut d'un onglet, complété par `v`. @param {object} [v] @returns {object}
- `capMxAxeVide` (l. 264) — Axe vide (lignes ou colonnes). @returns {{types:string[], couches:string[], portee:{ids:string[], direct:boolean}}}
- `capMxTabNew` (l. 268) — Crée un onglet de matrice. @param {string} nom - Nom @param {object} [def] - Définition (lignes, colonnes, relations, sens,
- `capMxTabsEnsure` (l. 277) — Garantit au moins un onglet ; le premier part du premier préréglage applicable au modèle ouvert.
- `capMxTab` (l. 284) — Onglet affiché. @returns {object}
- `capMxTabsChanged` (l. 287) — Signale un changement des onglets (le catalogue du tableau de bord sera recalculé).
- `capMxPortee` (l. 293) — Éléments contenus dans les éléments d'une portée (à tous les niveaux ou directement), ou null si elle est vide.
- `capMxAxe` (l. 308) — Éléments d'un axe : types choisis ∩ couches (ou familles) ∩ portée, sans les éléments masqués.
- `capMxCalc` (l. 318) — Calcule une matrice : un passage sur les liens des relations cochées, cellules creuses (Map ligne → Map colonne → liens),
- `capMxVal` (l. 367) — Contenu d'une cellule affichée : liens (élément × élément) ou total d'un groupe replié.
- `capMxStyle` (l. 377) — Marque d'une relation dans l'onglet : couleur, forme, texte (défaut : couleur de la relation, flèche).
- `capMxSvg` (l. 384) — Dessin d'une marque (SVG ou texte). @param {{c,f,t}} st - Marque @param {'o'|'i'|'b'} d - Sens (ligne → colonne, colonne → ligne,
- `capMxGlyphe` (l. 403) — Contenu HTML d'une cellule : marque de la relation (ou petites marques de chaque relation), nombre, ou fond gradué en mode #.
- `capRenderMatrix` (l. 416) — Rend la vue ▦ Matrice dans #cap-view-matrix : squelette (une fois), onglets, critères, barre, grille.
- `capMxTabsRender` (l. 436) — Barre d'onglets : clic = afficher, double-clic = renommer, ✕ = fermer, + = copie de l'onglet affiché ; à droite :
- `capMxTypesLib` (l. 458) — Libellé court d'une liste de types. @param {string[]} ts - Types @returns {string}
- `capMxCritRender` (l. 462) — Zone des critères (repliable) : types, couches ou familles et portée des lignes et des colonnes, ⇄ changer d'axes,
- `capMxPortee_` (l. 496) — Ouvre la fenêtre 🎯 Portée (celle du ▤ Tableau, 51) pour un axe de l'onglet. @param {'lignes'|'colonnes'} ax - Axe
- `capMxMaj` (l. 505) — Met à jour critères, barre et grille après un changement de l'onglet.
- `capMxBarRender` (l. 508) — Barre d'affichage : grouper, tri, cellule, taille, filtres, 🎨 marques, 🏷 légende, exports.
- `capMxGrille` (l. 528) — Calcule la matrice de l'onglet et redessine la grille (coin, en-têtes, corps visible), le statut et la légende.
- `capMxPaintLater` (l. 557) — Redessin de la fenêtre visible au prochain affichage (défilement, redimensionnement).
- `capMxPaint` (l. 561) — Dessine la fenêtre visible de la grille : cellules non vides du corps, en-têtes de lignes et de colonnes (bande des
- `capMxHover` (l. 602) — Survol : croix (ligne + colonne) dans le corps et les en-têtes. @param {number} r - Ligne @param {number} c - Colonne
- `capMxStatus` (l. 614) — Ligne de statut : dimensions, liens, éléments sans relation masqués (liens pour tout afficher), filtres, masqués à la main.
- `capMxLegende` (l. 628) — Légende : sens des marques, Σ, groupes repliés, et la marque de chaque relation de l'onglet (clic : la personnaliser).
- `capMxWire` (l. 642) — Câblage de la vue (une fois) : défilement, survol, clics, clavier, en-têtes, menus, poignées, commandes data-mx.
- `capMxCmd` (l. 678) — Commandes des barres (attribut data-mx). @param {string} k - Commande @param {HTMLElement} b - Bouton
- `capMxSwap` (l. 696) — ⇄ Changer d'axes : lignes ↔ colonnes, sens inversé, tris, filtres, masqués et groupes ouverts échangés.
- `capMxVisible` (l. 706) — Fait défiler la grille pour montrer une cellule. @param {{r:number, c:number}} a - Cellule
- `capMxGrip` (l. 714) — Poignées du coin : largeur des noms de lignes (x) ou hauteur des en-têtes de colonnes (y), par glisser.
- `capMxTip` (l. 723) — Info-bulle d'une cellule (liens qu'elle compte), ou masquage (r null). @param {?number} r @param {number} [c] @param {MouseEvent} [e]
- `capMxTipPlace` (l. 739) — Place l'info-bulle près du pointeur, dans la fenêtre. @param {MouseEvent} e - Événement
- `capMxCellule` (l. 750) — Clic sur une cellule : fenêtre des liens qu'elle compte (relation, source → cible, élément de liaison ou chemin parcouru,
- `capMxEnteteMenu` (l. 777) — Menu d'un nom de ligne ou de colonne (clic droit) : détail, commentaire, portée, masquer.
- `capMxFerme` (l. 791) — Ferme les fenêtres flottantes et menus de la matrice.
- `capMxPlacer` (l. 794) — Place un élément flottant sous (ou au-dessus de) une ancre, dans la fenêtre. @param {HTMLElement} el @param {HTMLElement|object} a - Ancre o
- `capMxPop` (l. 802) — Fenêtre flottante (titre, contenu, pied). @param {HTMLElement|object} anchor - Ancre @param {string} titre - HTML
- `capMxMenu` (l. 810) — Menu flottant. @param {HTMLElement|object} anchor - Ancre @param {object[]} items - {l, f, off?, h?} ou {s} (intertitre)
- `capMxPopTypes` (l. 820) — Choix des types d'un axe : types présents, rangés par couche (ou famille), avec leur nombre ; recherche ; pour les colonnes,
- `capMxPopRels` (l. 848) — Choix du critère : relations qui relient les lignes et les colonnes choisies (en tête, avec leur nombre de liens ici),
- `capMxPopTri` (l. 868) — Tri des lignes et des colonnes (nom, nombre de liens, propriétaire, type ; croissant ou décroissant). @param {HTMLElement} btn - Bouton
- `capMxPopStyles` (l. 879) — 🎨 Marques des relations de l'onglet : couleur, forme (flèche, tirets, épaisse, point, carré, losange, coche, croix, texte)
- `capMxMenuPresets` (l. 904) — Menu 📚 Préréglages : ceux du format du modèle ouvert (les autres formats grisés), puis les matrices Cameo à venir.
- `capMxPresetsItems` (l. 916) — Lignes de menu des préréglages du format du modèle ouvert : applicables d'abord (avec leur nombre de liens), puis les autres
- `capMxMenuAjout` (l. 930) — Menu du bouton + des onglets : ▦ nouvelle matrice vierge (ses cartes de préréglages s'affichent dans la grille), ⧉ copie de
- `capMxPresetLiens` (l. 945) — Nombre de liens qu'un préréglage trouverait dans le modèle ouvert (relations directes ; null pour une relation ✨ par chemin,
- `capMxVierge` (l. 954) — Vrai si un onglet est une matrice vierge (ni types de lignes, ni types de colonnes, ni relation). @param {object} t @returns {boolean}
- `capMxCartesHtml` (l. 962) — Cartes de préréglages affichées dans la grille d'une matrice vierge : une carte par préréglage applicable au modèle ouvert (nom,
- `capMxCheminDialog` (l. 980) — Éditeur d'une ✨ relation par chemin : nom, étapes (type imposé par l'étape précédente + propriété du moteur de chemin, sans
- `capMxLignes` (l. 1046) — Lignes d'export de la matrice affichée (filtres, tri et éléments affichés de l'onglet ; groupes dépliés).
- `capMxFichier` (l. 1062) — Nom de fichier d'export de l'onglet. @param {string} [suffixe] @returns {string}
- `capMxMenuExport` (l. 1069) — Menu ⬇ Exporter ▾ de la matrice : la matrice (noms × noms, marques) ou la liste des liens, chacune en CSV, Excel, page HTML ou Word,
- `capMxExport` (l. 1083) — ⬇ Matrice ou liste des liens dans le format demandé (CSV, Excel, page HTML, Word). Word n'accepte pas plus de 63 colonnes : au-delà,
- `capMxXlsx` (l. 1093) — ⬇ Excel : feuilles « Matrice » (omise au-delà de 16 384 colonnes ou d'un million de cellules, avec un avertissement) et « Liens ».
- `capMxDef` (l. 1105) — Définition autonome d'un onglet (types, couches, portée, relations et ✨ chemins utilisés, sens, affichage) : forme commune
- `capMxEnregistrer` (l. 1113) — 💾 Enregistre la définition de l'onglet affiché (.json).
- `capMxOuvrir` (l. 1118) — 📂 Ouvre une définition .json dans un nouvel onglet (ses ✨ relations par chemin sont ajoutées à la page).
- `capMxDefLire` (l. 1128) — Ajoute un onglet depuis une définition (capMxDef) ; contrôle le type du fichier. @param {object} d - Définition
- `capMxCfgGet` (l. 1138) — État de la ▦ Matrice pour l'enregistrement (page, ⚙ Interface et vues). @returns {object}
- `capMxCfgSet` (l. 1141) — Applique un état enregistré de la ▦ Matrice (onglets normalisés). @param {object} v - État (capMxCfgGet)
- `capMxPalHtml` (l. 1154) — Lignes « ▦ Matrice » de la palette (onglets dont le nom correspond à la requête). @param {string} q - Requête normalisée
- `capMxOuvrirOnglet` (l. 1162) — Ouvre un onglet de matrice (palette, tableau de bord). @param {string} id - Identifiant de l'onglet
- `capMxDashCatalog` (l. 1169) — Indicateurs du 📐 tableau de bord : pour chaque onglet, lignes reliées (taux) et lignes sans relation (liste).
- `capMxScr` (l. 1181) — 📜 API de scripts : `analysis.matrix()` (onglets et relations disponibles), `analysis.matrix('nom d'onglet')` ou
- `capMxReleve` (l. 1199) — Relevé des oracles (tests/oracles.js) : chaque préréglage applicable, calculé avec « tous les éléments ».

## 92-uml-blocs-activites.js — 1040 lignes

- `CAP_UML_BLK_PAGE` (l. 17)
- `CAP_UML_NAT_C` (l. 21) — Couleurs des pastilles de nature (types de blocs, genres d'actions).
- `CAP_UML_CTRL` (l. 23) — Nœuds de contrôle traversés pour relier deux actions.
- `CAP_UML_ACTION` (l. 25) — Nœuds d'activité dessinés comme des actions (blocs à pins).
- `capUmlLec` (l. 28) — Lecture UML / SysML v1 affichée, ou null (modèle Capella ou SysML v2). @returns {?object}
- `capUmlRef` (l. 31) — Identifiants d'une référence d'un élément du lecteur (type, client, source…). @param {object} e - Élément @param {string} k - Clé @returns {
- `capUmlNom` (l. 34) — Nom affichable d'un élément du lecteur (nom, sinon libellé, sinon type). @param {?object} e - Élément @returns {string}
- `capUmlEstBloc` (l. 38) — Vrai pour un élément dessinable comme un bloc (classe, composant, acteur, nœud ; hors exigences et blocs de contrainte, 97).
- `capUmlEstActeur` (l. 41) — Vrai pour un acteur ou une entité externe (métaclasse Actor, stéréotype « Actor » ou « External… »). @param {object} e - Élément @returns {b
- `capUmlTriNom` (l. 44) — Ordre alphabétique (numérique), éléments anonymes (« ‹Type› », « : Type ») en dernier. @param {string} a - Nom @param {string} b - Nom @retu
- `capUmlNatures` (l. 49) — Natures (pastilles de filtre) d'une liste de nœuds : un type par pastille, les 7 plus fréquents, les autres regroupés.
- `capUmlStructure` (l. 63) — Blocs, ports, connecteurs, ItemFlow et allocations de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlBlkChecks` (l. 186) — Contrôles 🩺 des blocs, ports, connecteurs et ItemFlow (vue 🧱 Blocs & ports ; 💚 Santé, 🩺 profil, tableau de bord).
- `capUmlActivites` (l. 221) — Actions, pins, flux d'objets et de contrôle des activités de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlActChecks` (l. 334) — Contrôles 🩺 des activités : pins non reliés, actions isolées, appels sans comportement, actions sans porteur, flux entre blocs
- `CAP_UML_ROT` (l. 370) — Angle (degrés) de la direction « vers l'intérieur du bloc » d'un port posé sur un côté du bloc : L, R, T, B.
- `CAP_UML_CUL` (l. 372) — Taille des éléments de la vue ⇶ Couloirs : en-tête de couloir, largeur d'une colonne, largeur d'une action.
- `CAP_UML_CUL_MAX` (l. 374) — Au-delà de ce nombre d'actions, ⇶ Couloirs signale que le dessin est grand et renvoie à la Vue Blocs paginée.
- `capUmlPortGenre` (l. 379) — Genre SysML d'un port d'après son stéréotype, qui choisit sa forme : full port (carré plein), proxy port et flow port (carré vide
- `capUmlPortSvg` (l. 385) — Port SysML en SVG, centré sur (x, y) : forme selon le genre, flèche selon le sens (IN vers l'intérieur du bloc, OUT vers l'extérieur,
- `capUmlPortIco` (l. 397) — Port SysML en icône HTML (SVG de 16 px) pour les fiches et la Vue Ligne.
- `capUmlPinSvg` (l. 405) — Pin d'action en SVG : carré plein de la couleur du sens (mêmes couleurs que les ports des blocs), vide et pointillé s'il n'est relié à rien.
- `capUmlPinIco` (l. 412) — Pin d'action en icône HTML (SVG de 14 px) ; virt : flux relié à l'action sans pin (pointillé gris).
- `capUmlIcoHtml` (l. 419) — Icône d'un élément pour les fiches : celle du jeu d'Arcature (`capIco`, selon le type et le stéréotype), sinon le symbole du moteur.
- `capUmlIcoSvg` (l. 423) — Icône d'un élément posée dans un dessin SVG (coin haut gauche en x, y), ou rien si le jeu d'Arcature n'en a pas.
- `capUmlLienCouleur` (l. 427) — Couleur d'un connecteur ou d'un flux selon son état : erreur (sens incompatibles), accent (ItemFlow ou flux d'objets), atténuée (sans
- `capUmlRangs` (l. 431) — Rang de chaque nœud dans l'ordre du flux : plus long chemin depuis les nœuds sans prédécesseur, arcs de retour (boucles) ignorés.
- `capUmlActGraphe` (l. 451) — Graphe d'une activité pour la vue ⇶ Couloirs (mis en cache) : actions de `capUmlActivites`, nœuds de contrôle (début, fin, fin de flux,
- `capUmlCouloirsSvg` (l. 493) — Dessin SVG d'une activité en couloirs horizontaux (un par porteur, « Non alloué » en dernier), actions de gauche à droite dans l'ordre
- `capUmlBlkVoc` (l. 561) — Vocabulaire et réglages de la Vue Blocs selon le moteur. @param {'blk'|'act'} mode - Moteur @returns {object}
- `capUmlBlkOuvrir` (l. 580) — Ouvre un élément dans la Vue Blocs UML qui le montre (🧱 Blocs & ports pour un bloc, ƒ Activités & flux pour une action ou une
- `capUmlBlkDetail` (l. 589) — Boutons « ◧ Vue Blocs » du panneau de détail d'un élément UML montré par 🧱 Blocs & ports ou ƒ Activités & flux (rangée posée par `capUmlVue
- `capFiltreMenuHtml` (l. 610) — Menu déroulant de filtre à cases (remplace une rangée de puces) : bouton « Libellé : 6 / 7 ▾ » (« tous » quand rien n'est filtré),
- `capFiltreMenuBind` (l. 624) — Branche un menu de filtre (`capFiltreMenuHtml`) : ouverture / fermeture (clic au dehors), cases, Tout / Aucun, « seul », recherche.
- `capUmlBlkRender` (l. 635)
- `capRenderUmlBlocs` (l. 1016) — Vue 🧱 Blocs & ports (sous-vue `umlblk` de 🔬 Analyses ; famille 🧬 UML / SysML v1). @param {HTMLElement} box - Conteneur
- `capRenderUmlActivites` (l. 1022) — Vue ƒ Activités & flux (sous-vue `umlact` de 🔬 Analyses ; famille 🧬 UML / SysML v1). @param {HTMLElement} box - Conteneur
- `capUmlBlkDashCatalog` (l. 1030) — Indicateurs 🧱 Blocs & ports et ƒ Activités & flux du 📐 tableau de bord (vides hors UML / SysML v1) ; appelée par `capUmlDashCatalog` (88).

## 93-uml-exigences.js — 185 lignes

- `CAP_UML_REQ_RELS` (l. 14) — Relations d'exigences de SysML v1 reconnues dans les liaisons du lecteur : clé, motif du nom de relation, libellé.
- `capUmlEstExigence` (l. 18) — Vrai pour une exigence SysML v1 : classe dont le type ou un stéréotype nomme une exigence (« Requirement »).
- `capUmlExigences` (l. 23) — Exigences de la lecture UML / SysML v1 affichée, avec leurs relations et leur état de couverture (mis en cache).
- `capUmlReqChecks` (l. 69) — Contrôles 🩺 des exigences SysML v1 (vue 🧾 Exigences SysML ; 💚 Santé, 🩺 profil, tableau de bord).
- `capUmlReqOuvrir` (l. 91) — Ouvre la vue 🧾 Exigences SysML sur une exigence (liste filtrée sur son identifiant ou son nom). @param {string} id - Exigence
- `capUmlReqDetail` (l. 94) — Bouton « 🧾 Exigences SysML » du panneau de détail d'une exigence UML / SysML v1. @param {string} id - Identifiant @returns {string} HTML
- `capUmlReqEtatLib` (l. 100) — Libellé d'un état de couverture : directement, par les sous-exigences ou exigences dérivées, non. @param {string} v - État ('dir', 'ind' ou 
- `capUmlReqEtat` (l. 103) — Pastille d'état de couverture d'une exigence (satisfaite / vérifiée). @param {object} r - Exigence @returns {string} HTML
- `capRenderUmlExigences` (l. 111) — Vue 🧾 Exigences SysML (sous-vue `umlreq` de 🔬 Analyses) : liste, arbre, couverture, matrice, contrôles.
- `capUmlReqDashCatalog` (l. 178) — Indicateurs 🧾 Exigences SysML du 📐 tableau de bord (vides hors SysML v1) ; appelée par `capUmlDashCatalog` (88).

## 94-uml-etats-interactions.js — 379 lignes

- `CAP_UML_COMPORTEMENT` (l. 18) — Métaclasses des comportements portés par un état ou une transition (entry / do / exit, effet).
- `capUmlAttr` (l. 22) — Valeur d'un attribut écrit d'un élément du lecteur (nom sans préfixe d'espace de noms), ou ''. @param {object} lec - Lecture
- `capUmlTexteContrainte` (l. 28) — Texte d'une contrainte (garde) : expression, corps d'une OpaqueExpression, sinon son nom. @param {object} lec - Lecture @param {?object} c -
- `capUmlRoleComportement` (l. 37) — Rôle d'un comportement porté par un état (entry, do, exit), lu sur la balise XMI qui le déclare ; '' si inconnu.
- `capUmlSignauxEmis` (l. 45) — Ensemble des signaux émis quelque part dans le modèle : SendSignalAction / BroadcastSignalAction, signatures de messages,
- `capUmlEtats` (l. 60) — Machines à états, états et transitions de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlStmChecks` (l. 119) — Contrôles 🩺 des machines à états (vue 🚦 Machines à états ; 💚 Santé, 🩺 profil, tableau de bord).
- `capUmlGenreEtat` (l. 149) — Libellé d'une nature d'état (simple, composite, final, pseudo-état). @param {string} g - Nature @returns {string}
- `capUmlInteractions` (l. 160) — Interactions, lignes de vie et messages de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlSeqChecks` (l. 197) — Contrôles 🩺 des interactions (vue 🎬 Interactions ; 💚 Santé, 🩺 profil, tableau de bord).
- `capUmlDiagBouton` (l. 231) — Bouton « 🔲 Diagramme » vers le diagramme du fichier ou la vue calculée qui montre un élément (machine, interaction), ou ''.
- `capUmlEiOuvrir` (l. 238) — Ouvre 🚦 Machines à états ou 🎬 Interactions sur un élément (machine, état, transition ; interaction, ligne de vie, message).
- `capUmlEiDetail` (l. 249) — Boutons du panneau de détail vers 🚦 Machines à états et 🎬 Interactions (rangée posée par `capUmlVuesBoutons`, 88).
- `capRenderUmlEtats` (l. 262) — Vue 🚦 Machines à états (sous-vue `umlstm`) : liste des machines, détail d'une machine (états, transitions), 🖼 diagramme calculé (99),
- `capUmlSorteMessage` (l. 315) — Libellé de la nature d'un message (messageSort d'UML). @param {string} s - Nature @returns {string}
- `capRenderUmlInteractions` (l. 321) — Vue 🎬 Interactions (sous-vue `umlseq`) : liste des interactions, détail (lignes de vie, messages dans l'ordre), 🖼 diagramme de séquence
- `capUmlEiDashCatalog` (l. 372) — Indicateurs 🚦 et 🎬 du 📐 tableau de bord (vides hors UML / SysML v1) ; appelée par `capUmlDashCatalog` (88).

## 95-uml-cas-tracabilite.js — 280 lignes

- `CAP_UML_NIVEAUX` (l. 20) — Niveaux de la traçabilité, du plus haut au plus bas : clé, libellé, couleur, motif des types et des paquetages.
- `CAP_UML_TRACE_RELS` (l. 28) — Relations de traçabilité suivies : motif du nom de relation (ou du type de l'élément porteur), clé, couleur.
- `capUmlCas` (l. 36) — Cas d'utilisation et acteurs de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlUcChecks` (l. 77) — Contrôles 🩺 des cas d'utilisation (vue 🎯 Cas d'utilisation ; 💚 Santé, 🩺 profil, tableau de bord).
- `capUmlUcOuvrir` (l. 93) — Ouvre 🎯 Cas d'utilisation sur un cas ou un acteur. @param {string} id - Identifiant
- `capRenderUmlCas` (l. 98) — Vue 🎯 Cas d'utilisation (sous-vue `umlucs`) : liste des cas, matrice acteur × cas, contrôles.
- `capUmlNiveau` (l. 130) — Niveau de traçabilité d'un élément : exigence, cas / acteur, puis type ou stéréotype, puis paquetages (du plus proche au plus
- `capUmlTracabilite` (l. 147) — Éléments tracés, niveaux et liens de traçabilité de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlTrChecks` (l. 180) — Contrôles 🩺 de la traçabilité par niveaux (vue ⇶ Traçabilité par niveaux ; 💚 Santé, 🩺 profil, tableau de bord).
- `capUmlTrSvg` (l. 199) — Graphe SVG de la traçabilité : une colonne par niveau, liens colorés par relation ; clic sur un élément → panneau de détail.
- `capRenderUmlTracabilite` (l. 232) — Vue ⇶ Traçabilité par niveaux (sous-vue `umltrace`) : couverture par niveau, chemins, graphe, contrôles.
- `capUmlUcDetail` (l. 264) — Boutons du panneau de détail vers 🎯 Cas d'utilisation (rangée posée par `capUmlVuesBoutons`, 88). @param {string} id - Identifiant @returns
- `capUmlUcDashCatalog` (l. 273) — Indicateurs 🎯 et ⇶ du 📐 tableau de bord (vides hors UML / SysML v1) ; appelée par `capUmlDashCatalog` (88).

## 96-uml-interfaces-budgets.js — 275 lignes

- `capUmlInterfaces` (l. 21) — Interfaces (types des ports) et lignes d'ICD de la lecture UML / SysML v1 affichée (mis en cache).
- `capUmlIcdChecks` (l. 56) — Contrôles 🩺 des interfaces (vue 🗃 Interfaces ; 💚 Santé, 🩺 profil, tableau de bord). @returns {object[]} Sections
- `capUmlSensFlux` (l. 73) — Libellé du sens d'une FlowProperty. @param {string} d - in / out / inout @returns {string}
- `capRenderUmlInterfaces` (l. 78) — Vue 🗃 Interfaces (sous-vue `umlicd`) : interfaces, ICD (une ligne par connecteur entre ports), contrôles.
- `CAP_UML_LIMITE` (l. 114) — Motif des suffixes ou préfixes d'une valeur limite (massMax, mass_limit, maxMass, budgetPower…).
- `capUmlGrandeur` (l. 118) — Clé d'une grandeur d'après le nom d'une valeur : minuscules, sans unité entre crochets ni suffixe de limite (« Mass [kg] », « massMax » → « 
- `capUmlNombre` (l. 126) — Nombre écrit dans une valeur par défaut, ou null. @param {*} v - Valeur @returns {?number}
- `capUmlMultiplicite` (l. 130) — Multiplicité d'une part : borne haute numérique (« 4 », « 1..4 » → 4) ; « * » → borne basse, marquée indéterminée.
- `capUmlBudgets` (l. 140) — Grandeurs et valeurs numériques des blocs de la lecture UML / SysML v1 affichée (mis en cache) ; une grandeur n'est gardée que si plusieurs 
- `capUmlBudgetArbre` (l. 171) — Arbre de budget d'une grandeur à partir d'un bloc : valeur propre, cumul des parts (× multiplicités), total retenu, limite, marge ; branches
- `capUmlBudgetRacines` (l. 191) — Racines proposées pour une grandeur : blocs dont l'arbre contient la grandeur et qui ne sont la part d'aucun autre bloc qui la contient.
- `capUmlBudgetChecks` (l. 201) — Contrôles 🩺 des budgets, toutes grandeurs et racines confondues (vue ⚖ Budgets ; 💚 Santé, 🩺 profil). @returns {object[]} Sections
- `capRenderUmlBudgets` (l. 230) — Vue ⚖ Budgets (sous-vue `umlbudget`) : grandeurs, arbre de cumul d'une grandeur depuis un bloc, contrôles.
- `capUmlIbDashCatalog` (l. 268) — Indicateurs 🗃 et ⚖ du 📐 tableau de bord (vides hors UML / SysML v1) ; appelée par `capUmlDashCatalog` (88).

## 97-uml-parametrique-logiciel.js — 305 lignes

- `CAP_UML_DIT_MAX` (l. 18) — Seuils fixes des contrôles logiciels : profondeur d'héritage et couplage au-delà desquels une classe est signalée.
- `CAP_UML_EQ_MOTS` (l. 20) — Noms reconnus dans une équation sans être des paramètres (fonctions et constantes usuelles, mots-clés).
- `capUmlEstBlocContrainte` (l. 23) — Vrai pour un bloc de contrainte SysML. @param {?object} e - Élément du lecteur @returns {boolean}
- `capUmlParametrique` (l. 30) — Blocs de contrainte, usages, liaisons et contraintes UML de la lecture affichée (mis en cache).
- `capUmlParChecks` (l. 71) — Contrôles 🩺 de la paramétrique et des contraintes (vue 🔒 ; 💚 Santé, 🩺 profil). @returns {object[]} Sections
- `CAP_UML_CT_NATURES` (l. 92) — Natures d'une contrainte UML, dans l'ordre des puces de l'onglet 🔒 Contraintes : [clé, libellé, info-bulle].
- `capUmlContrainteNature` (l. 104) — Nature et résumé lisible du texte d'une contrainte : une expression structurée de Cameo (XML « StructuredExpression », souvent des
- `capUmlXmlJoli` (l. 120) — Met en forme un texte XML sur plusieurs lignes, en retrait (une balise par ligne), pour l'afficher dans un bloc repliable.
- `capRenderUmlParametrique` (l. 127) — Vue 🔒 Paramétrique & contraintes (sous-vue `umlpar`) : blocs de contrainte, liaisons, contraintes, contrôles.
- `capUmlLogiciel` (l. 176) — Classes, interfaces, paquetages et déploiement UML de la lecture affichée, avec métriques et cycles (mis en cache).
- `capUmlSoftChecks` (l. 233) — Contrôles 🩺 du logiciel UML (vue 📦 Paquetages & classes ; 💚 Santé, 🩺 profil). @returns {object[]} Sections
- `capRenderUmlLogiciel` (l. 262) — Vue 📦 Paquetages & classes (sous-vue `umlsoft`) : paquetages (dépendances, métriques de Martin), classes (métriques), déploiement, contrôle
- `capUmlPlDashCatalog` (l. 298) — Indicateurs 🔒 et 📦 du 📐 tableau de bord (vides hors UML / SysML v1) ; appelée par `capUmlDashCatalog` (88).

## 98-uml-regles-aide.js — 165 lignes

- `CAP_UML_IMPACTS` (l. 10) — Niveaux d'impact réel d'une règle : clé → [pastille, libellé, info-bulle, gravité 🩺 (`capDiagHtml`)].
- `CAP_UML_REGLES_AIDE` (l. 17) — Fiches écrites : code de la règle → [impact, ce que dit la règle, cause probable, est-ce grave ?, correction].
- `capUmlRegleFiche` (l. 117) — Fiche d'une règle : écrite (`CAP_UML_REGLES_AIDE`) ou générique (intitulé du catalogue du lecteur, impact déduit : UAF et règles
- `capUmlRegleOrigine` (l. 128) — Origine d'une règle d'après son code : UML, SysML, UAF ou Arcature. @param {string} c - Code @returns {string}
- `capUmlRegleImpact` (l. 131) — Impact réel d'une règle (`incoh`, `verif`, `forme`). @param {string} code - Code @returns {string}
- `capUmlImpactBadge` (l. 134) — Pastille d'impact (🔴 / 🟡 / 🟢 et libellé). @param {string} k - Impact @param {boolean} [court] - Pastille seule @returns {string} HTML
- `capUmlFicheHtml` (l. 141) — Fiche HTML d'une règle (Σ Répartition par règle, panneau de détail) : ce que dit la règle, cause probable, est-ce grave, correction,
- `capUmlParImpact` (l. 153) — Diagnostics comptés par impact réel (règles désactivées exclues, `capSysmlDiagnostics`, 87).
- `capUmlImpactTexte` (l. 162) — Résumé court par impact, pour l'Accueil et les messages (« 3 incohérence(s) · 12 à vérifier · 40 écart(s) de forme »).

## 99-uml-diagrammes-calcules.js — 405 lignes

- `CAP_UML_STM_COL` (l. 15) — Couleurs du diagramme calculé des machines à états (fond blanc dans tous les thèmes, comme les 🎬 Scénarios).
- `capUmlSeqLayout` (l. 22) — Mise en page d'une interaction UML pour `capScenarioSvg` (49) : colonnes des lignes de vie, ordonnées des événements dans
- `capUmlSeqSvg` (l. 84) — Diagramme de séquence calculé d'une interaction (dessin des 🎬 Scénarios, 49), mis en cache.
- `capUmlStmTaillePseudo` (l. 94) — Dimensions [largeur, hauteur] d'un pseudo-état dessiné. @param {string} g - Nature (`capUmlEtats`) @returns {number[]}
- `capUmlStmEtiquette` (l. 101) — Étiquette d'une transition en trois parties : déclencheur(s), garde, effet. @param {object} t - Transition (`capUmlEtats`)
- `capUmlStmLignes` (l. 107) — Lignes des comportements d'un état (« entry / x », « do / y », « exit / z »). @param {object} s - État @returns {string[]}
- `capUmlStmLayout` (l. 113) — Mise en page d'une machine à états : couches de gauche à droite dans chaque région (plus long chemin depuis les états
- `capUmlStmBord` (l. 192) — Point du bord d'une boîte sur la demi-droite qui va de son centre vers un point (cercle pour les pseudo-états ronds).
- `capUmlStmSvg` (l. 202) — Diagramme calculé d'une machine à états (SVG autonome, fond blanc), mis en cache : cadre « stm », états composites et
- `capUmlDgBarre` (l. 314) — Commandes de zoom et d'export de l'onglet « 🖼 Diagramme calculé ». @param {object} st - État de la vue (zoom) @returns {string} HTML
- `capUmlDgCorps` (l. 322) — Corps de l'onglet « 🖼 Diagramme calculé » : rappel de l'élément, bouton 🔲 vers le diagramme de l'outil, dessin zoomé.
- `capUmlDgBind` (l. 332) — Branche zoom, export, clics (panneau de détail ; référence d'interaction → `onRef`) et déplacement de l'onglet 🖼.
- `capUmlDgExport` (l. 344) — Exporte un diagramme calculé : 'svg', 'png' ou 'clip' (PNG dans le presse-papiers).
- `CAP_UML_APERCU_H` (l. 356) — Hauteur maximale d'un aperçu (px) : au-delà, l'aperçu défile et « 🖼 Ouvrir » donne le dessin complet avec zoom.
- `capUmlApercuTog` (l. 359) — Bouton ▸ / ▾ d'aperçu placé devant le nom d'une ligne de liste. @param {string} id - Machine ou interaction @param {boolean} ouvert - Aperçu
- `capUmlApercuBind` (l. 374) — Aperçus dépliables d'une liste (📋 Machines de 🚦, 📋 Interactions de 🎬) : ▸ devant une ligne insère sous elle le diagramme calculé,
