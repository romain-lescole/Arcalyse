/* ══ 🎓 VISITE GUIDÉE ═══════════════════════════════════════════════════════════════
 * Didacticiel pas à pas, lancé depuis le menu ❓ Aide ▾ (ou l'écran d'accueil) : visite générale de l'outil, ou
 * 🎯 visite de la vue affichée (Relation Map, chaque vue Capella). Chaque étape met en
 * évidence une zone de l'interface (cadre clignotant, reste de l'écran assombri) et l'explique dans une bulle
 * avec ◀ Précédent / Suivant ▶ et ✕ pour quitter (clavier : ← → Entrée, Échap).
 * Les étapes dont la zone n'est pas affichée (modèle non chargé, vue masquée, bouton non épinglé) sont sautées.
 */
/** Étapes de la visite générale : s = sélecteur CSS de la zone (toutes les correspondances visibles sont encadrées
 * ensemble ; one:true = la première seulement ; absent = bulle centrée), t = titre, x = texte HTML (ou fonction
 * qui le renvoie), m = 'loaded' (seulement avec un modèle chargé) ou 'empty' (seulement sans modèle),
 * pre = action préalable (ex. ouvrir une vue), skip = fonction qui renvoie true pour sauter l'étape. */
var CAP_TOUR_STEPS=[
  {t:_L('🎓 Bienvenue dans Arcalyse'),
   x:_L('Cette visite présente les principales zones de l\'outil en quelques étapes.<br>Utilisez <b>Suivant ▶</b> et <b>◀ Précédent</b> (ou les flèches du clavier) ; <b>✕</b> ou <b>Échap</b> pour quitter à tout moment.')},
  {s:'#cap-drop-zone', m:'empty', t:_L('🔷 Ouvrir un modèle'),
   x:_L('Glissez-déposez un fichier ou le dossier du projet n\'importe où sur la page : Capella, SysML v2 ou UML / SysML v1, le format est reconnu. Le fichier est lu sur ce poste : rien n\'est envoyé.')},
  {s:'#cw-cards', m:'empty', t:_L('Une carte par format'),
   x:_L('Chaque carte dit quoi ouvrir (par outil pour UML / SysML v1), ce que vous obtiendrez et ce qui est sans objet ; ses boutons ouvrent le dossier du projet ou des fichiers de ce format. Pour Capella, le dossier du projet charge aussi le .aird et les bibliothèques.')},
  {s:'#cw-astuces', m:'empty', t:_L('💡 Bon à savoir'),
   x:_L('Astuces qui défilent sur les pièges courants (export XMI sans diagrammes, .notation seul, anciens projets d\'EA…) ; ‹ ›, les points et ⏸ pour les parcourir à votre rythme.')},
  {s:'#cw-projet', m:'empty', t:_L('📄 Projet de travail'),
   x:_L('Rouvre une page enregistrée (💾) — même par une version précédente d\'Arcalyse, à partir de la 2.1 : modèle, diagrammes, revue, accueil, vues et réglages sont repris dans cette version.')},
  {s:'#cap-v-home', t:_L('🏠 Accueil'),
   x:_L('Vue ouverte au chargement : informations du projet (en-tête, tâches courantes, cartes réorganisables). <b>❓ Aide ▾ → 🎯 Visite de cette vue</b> la présente en détail.')},
  {s:'#cap-tb-views', t:_L('🧭 Barre des vues'),
   x:_L('Les vues sont rangées par intention : boutons directs (🔲 Diagrammes, ▤ Tableau), trois menus déroulants — <b>🏗 Architecture</b>, <b>✅ Vérifier</b>, <b>💬 Revue & documents</b> — et le champ 🔍 de recherche.')},
  {s:'#cap-v-diag', t:_L('🔲 Diagrammes'),
   x:_L('Les diagrammes du projet (.aird) dessinés comme dans Capella, les diagrammes et vues SysML v2 / UML, avec export en planches.')},
  {s:'#cap-v-table', t:_L('▤ Tableau'),
   x:_L('Tous les éléments du modèle en tableau : onglets de vues, colonnes d\'attributs, de relations et par chemin, tri, filtres, export CSV.')},
  {s:'#cap-v-arch', t:_L('🏗 Architecture'),
   x:_L('Comment le système est construit : fonctions et échanges, composants et interfaces, chaînes et scénarios, modes et états, capacités, données, déploiement ; 🗺 Relation Map et 🌳 arborescence pour explorer le modèle.')},
  {s:'#cap-v-verif', t:_L('✅ Vérifier'),
   x:_L('Le modèle est-il juste et complet ? 💚 Santé du modèle et contrôles, traçabilité inter-couches, exigences, propriétés, contraintes, ⚖ comparaison de versions, statut de revue Capella.')},
  {s:'#cap-v-revue', t:_L('💬 Revue & documents'),
   x:_L('Commentaires de revue (le badge compte ceux qui ne sont pas clos), check-lists et plans de revue, 📑 dossiers à faire relire, 📘 rapports automatiques, tableaux de bord.')},
  {s:'#cap-nav-cfg', t:_L('🔍 Recherche'),
   x:_L('Cherchez une vue, un élément du modèle ou un diagramme (raccourci <b>Ctrl+K</b>) ; sans texte, la liste de toutes les vues : 📌 épingle une vue en bouton direct.')},
  {s:'#cap-nav-lvl', t:_L('Essentiel / Complet'),
   x:_L('<b>Essentiel</b> : les vues les plus utilisées. <b>Complet</b> : ajoute les vues avancées (REC / RPL, catégories d\'échanges, bibliothèques, cartes, index des types, liens) et 📜 Scripts.')},
  {s:'#cap-sidebar', m:'loaded', pre:()=>{ if(currentMode!=='capella') capNavOpen('cards'); }, t:_L('🏷 Types affichés'),
   x:_L('Cochez les types d\'éléments à afficher dans les vues. Le champ du haut filtre la liste.')},
  {s:'#cap-sub-toolbar', m:'loaded', t:_L('🔍 Recherche et filtres'),
   x:_L('Recherche plein texte, filtre par couche ARCADIA (OA, SA, LA, PA…) et export CSV / JSON de la vue affichée.')},
  {s:'#cap-content', m:'loaded', t:_L('▦ Zone de travail'),
   x:_L('La vue choisie s\'affiche ici. Cliquez sur un élément pour ouvrir son panneau de détail (propriétés, relations, liens).')},
  {s:'#b-file-menu', t:_L('📁 Fichier'),
   x:_L('<b>🔷 Ouvrir</b> un autre modèle (remplace l\'actuel) · <b>📄 Ouvrir un projet de travail</b> (page enregistrée, même par une version précédente) · <b>🔄 Charger une mise à jour</b> du modèle (delta puis validation, alerte si ce n\'est pas le même projet) · <b>💾 Enregistrer</b> la page HTML autonome (modèle + interface et vues) · <b>⚙ Enregistrer / Charger l\'interface et les vues</b> (fichier .json sans le modèle, pour réutiliser vos réglages).')},
  {s:'#b-save-direct', t:_L('💾 Enregistrer'),
   x:_L('Enregistre directement la page avec le modèle chargé (<b>Ctrl+S</b>) ; Maj+clic pour « Enregistrer sous ».')},
  {s:'#b-help', t:_L('❓ Aide'),
   x:_L('L\'aide complète et cette visite guidée restent accessibles à tout moment depuis ce menu.')},
  {s:'#b-prefs', t:_L('⚙ Préférences'),
   x:_L('<b>Menus</b> Essentiel ou Complet ; barre en <b>icônes seules</b> ; <b>🎨 thème</b> ; <b>💾 enregistrement automatique</b> (désactivé par défaut, avec fichier de secours) ; format des exports ; 🩺 profil de contrôles ; interface et vues.')},
  {t:_L('✅ C\'est parti !'),
   x:_L('La visite est terminée. Vous pouvez la relancer depuis <b>❓ Aide ▾ → 🎓 Visite guidée</b>.<br>Dans chaque vue, <b>❓ Aide ▾ → 🎯 Visite de cette vue</b> présente ses menus et ce qu\'ils font.')}
];
/** Étapes communes aux sous-vues de 🧭 Explorateur (onglets, types, recherche, couches). */
var CAP_TOUR_EXPLORE=[
  {s:'#cap-elem-tabs', t:_L('🧭 Sous-vues de l\'Explorateur'),
   x:_L('Deux façons de parcourir le modèle : <b>🌳 Arborescence</b> (hiérarchie) et <b>🃏 Cartes</b> (une carte par élément). Le <b>▤ Tableau</b> a son propre bouton dans la barre.')},
  {s:'#cap-sidebar', t:_L('🏷 Types d\'éléments'),
   x:()=>capTourFmt()!=='capella'?_L('Types présents dans le modèle (métaclasses et stéréotypes), rangés par famille : structure, comportement, exigences, organisation (pour ReqIF : spécifications, relations, types). Cochez ceux à afficher ; <b>Tout cocher</b>, <b>Aucun</b> et <b>Défaut</b> règlent la liste d\'un coup. La bordure droite se tire pour élargir le panneau.'):_L('Types présents dans le modèle, rangés par couche ARCADIA (OA, SA, LA, PA, EPBS, transverse). Cochez ceux à afficher ; <b>Tout cocher</b>, <b>Aucun</b> et <b>Défaut</b> règlent la liste d\'un coup. La bordure droite se tire pour élargir le panneau.')},
  {s:'#cap-stat-chips', t:_L('📊 Répartition'),
   x:()=>capTourFmt()!=='capella'?_L('Nombre total d\'éléments du modèle et répartition par famille.'):_L('Nombre total d\'éléments du modèle et répartition par couche.')},
  {s:'#cap-search', t:_L('🔍 Recherche'),
   x:_L('Filtre les éléments affichés par nom, type ou identifiant.')},
  {s:'#cap-tb-layer-grp', t:_L('🧱 Couches'),
   x:()=>capTourFmt()!=='capella'?_L('Limite l\'affichage à une famille (<b>Tous</b> pour les réafficher ; <b>Autres</b> : éléments sans famille). <b>⬇ CSV</b> exporte les éléments affichés.'):_L('Limite l\'affichage à une couche ARCADIA (<b>Tous</b> pour les réafficher). <b>⬇ CSV</b> exporte les éléments affichés.')},
  {s:'#cap-result-count', t:_L('🔢 Résultat'),
   x:_L('Nombre d\'éléments qui passent les filtres (types, recherche, couche).')}
];
/** Étape commune aux vues d'une famille (barre de famille sous la barre principale). */
var CAP_TOUR_FLUX={s:'#cap-flux-tabs', t:_L('🗂 Barre de famille'),
  x:()=>capTourFmt()!=='capella'?_L('Les vues d\'une même famille du menu, réunies : pour <b>🧬 UML / SysML v1</b>, 🧬 Modèle (éléments, liaisons, diagnostics de validation), puis 🧱 Blocs & ports, 🗃 Interfaces, ƒ Activités & flux, 🚦 Machines à états, 🎬 Interactions, 🎯 Cas d\'utilisation, 📦 Paquetages & classes (celles sans données sont grisées). À droite, la pastille 🩺 mène aux contrôles de la vue dans 💚 Santé.'):_L('Les vues d\'une même famille du menu, réunies : pour <b>🧱 Composants & interfaces</b>, une puce par couche (SA, LA, PA comportement, PA nœuds) et 🧩 Ports ; pour <b>ƒ Fonctions & échanges</b> et <b>⚡ Chaînes & scénarios</b>, un sélecteur de <b>couche commun</b>, mémorisé d\'une vue à l\'autre (la couche choisie dans 🧱 est reprise par ƒ). À droite, la pastille 🩺 mène aux contrôles de la vue dans 💚 Santé.')};
/** Rôle de chaque sous-vue de 🔬 Analyses (texte de l'étape « analyse affichée »). */
var CAP_TOUR_ANA_TXT={
  sante:_L('<b>💚 Santé & contrôles</b> : la porte d\'entrée unique des contrôles — score global et par couche (ou par famille hors Capella), puces <b>Vue</b> et case <b>En défaut seulement</b>, et <b>Ouvrir ↗</b> sur chaque ligne pour aller au contrôle dans sa vue. Les pastilles 🩺 des vues mènent ici, filtrées.'),
  trace:_L('<b>🧬 Traçabilité inter-couches</b> : couverture des réalisations OA → SA → LA → PA (fonctions, composants, échanges), chemins de traçabilité et liens, avec les éléments non réalisés.'),
  caps:_L('<b>🎯 Capacités & missions</b> : qui participe à quelle capacité ou mission (acteurs, fonctions, chaînes) et les capacités sans contenu.'),
  states:_L('<b>🚦 Modes & états</b> : machines d\'états, transitions et éléments disponibles dans chaque mode ou état.'),
  diff:_L('<b>⚖ Comparaison de versions</b> : chargez une autre version du même modèle (même format, nom de fichier libre). Le rapport classe les changements en 8 catégories (créations, suppressions, renommages, descriptions, propriétés, liens, déplacements, types), sur 4 niveaux (Synthèse → Complet), et se copie dans Word, Outlook, Teams ou Excel.'),
  reqs:_L('<b>🧾 Exigences</b> : exigences du modèle, éléments qui les satisfont et exigences non couvertes.'),
  pvmt:_L('<b>🎛 Propriétés</b> : propriétés et valeurs (PVMT) appliquées aux éléments.'),
  data:_L('<b>🗃 Données & interfaces</b> : classes, types de données, Exchange Items et interfaces, avec leurs utilisations.'),
  cts:_L('<b>🔒 Contraintes</b> : contraintes du modèle et éléments contraints.'),
  sysml:_L('<b>🧩 SysML v2</b> : éléments, liaisons et diagnostics du modèle SysML v2 lu par le lecteur d\'Arcature.'),
  reqif:_L('<b>📑 ReqIF</b> : les exigences d\'un fichier .reqif ou d\'une archive .reqifz — document de chaque spécification (chapitres numérotés, textes et images, valeurs des attributs), relations, types, pièces jointes, contrôles.'),
  variants:_L('<b>🎚 Variantes (150 %)</b> : variantes d\'un modèle 150 % (add-on Filtering de Capella, propriétés PVMT ou pure::variants) — 📊 avancement de chaque variante, ✅ reste à faire, ▦ éléments × variantes, 🏷 critères et variantes, 🩺 contrôles de cohérence.'),
  status:_L('<b>🔖 Statut de revue</b> : statut Capella (DRAFT, TO BE REVIEWED, REVIEWED…) et commentaire de revue de chaque élément — liste, répartition, contrôles ; pont vers 💬 Revue.'),
  cats:_L('<b>🏷 Catégories d\'échanges</b> : échanges classés par ExchangeCategory, ComponentExchangeCategory ou PhysicalLinkCategory, taux de catégorisation ; une catégorie filtre les vues de flux.'),
  rec:_L('<b>📦 REC / RPL</b> : éléments réutilisables (REC) et leurs répliques (RPL), comparés élément par élément : manquants, ajoutés, renommés, types différents.'),
  libs:_L('<b>📚 Bibliothèques</b> : références vers d\'autres fichiers .capella, par bibliothèque et par référence ; chargez une bibliothèque pour résoudre ses éléments.'),
  deploy:_L('<b>🖧 Déploiement & EPBS</b> : comportements déployés sur les nœuds physiques, Configuration Items de l\'EPBS et ce qu\'ils réalisent, échanges entre nœuds non reliés.'),
  xlay:_L('<b>⇶ Liens entre couches</b> : graphe des réalisations OA → SA → LA → PA → EPBS, par élément ou par catégorie ; exports SVG, PNG, CSV.'),
  uml:_L('<b>🧬 UML / SysML v1</b> : modèle lu par le lecteur d\'Arcature (.uml + .notation, .xmi, .mdzip, .qea) — éléments, liaisons, diagnostics de validation (UML 2.5.1, SysML 1.7, UAF 1.2), fichiers référencés non lus. Les autres vues de la famille sont dans la barre ci-dessus.'),
  umlblk:_L('<b>🧱 Blocs & ports</b> : blocs SysML (et composants UML à ports) dessinés comme les composants de Capella, ports en notation SysML (forme = genre, flèche et couleur = sens) — connecteurs, ItemFlow, allocations ; ◎ Voisinage : un bloc et ses voisins ; clic sur un bloc distant : aller à son bloc.'),
  umlact:_L('<b>ƒ Activités & flux</b> : une activité en ⇶ couloirs par porteur, actions dans l\'ordre du flux, flux d\'objets et de contrôle, nœuds de contrôle ; ou les actions dessinées comme les fonctions de Capella (◧ Vue Blocs).'),
  umlreq:_L('<b>🧾 Exigences SysML</b> : «Requirement» et stéréotypes dérivés — identifiant, texte, contenance, satisfy / verify / deriveReqt / refine / trace, couverture directe ou indirecte.'),
  umlstm:_L('<b>🚦 Machines à états</b> : états, transitions (déclencheur, garde, effet), états inatteignables ou sans issue, signaux attendus mais jamais émis.'),
  umlseq:_L('<b>🎬 Interactions</b> : lignes de vie, messages dans l\'ordre, fragments combinés ; messages sans signature ou entre parts qu\'aucun connecteur ne relie.'),
  umlucs:_L('<b>🎯 Cas d\'utilisation</b> : acteurs (directs, ou atteints par inclusion / extension), sujet, comportements et exigences de chaque cas.'),
  umltrace:_L('<b>⇶ Traçabilité par niveaux</b> : SysML v1 n\'a pas de couches ; chaque élément tracé est classé par niveau (exigences, cas d\'utilisation, fonctionnel, logique, physique) et ses liens vers le haut et le bas sont suivis.'),
  umlicd:_L('<b>🗃 Interfaces (ICD)</b> : types des ports (InterfaceBlock, Interface) avec leurs FlowProperty et opérations, et l\'ICD des connecteurs entre ports (compatibilité des deux bouts).'),
  umlbudget:_L('<b>⚖ Budgets</b> : une grandeur (masse, puissance, coût…) cumulée sur l\'arbre des parts, multiplicités comprises, comparée à sa limite.'),
  umlpar:_L('<b>🔒 Paramétrique & contraintes</b> : blocs de contrainte (équations, paramètres), leurs usages et liaisons aux valeurs (BindingConnector), contraintes UML.'),
  umlsoft:_L('<b>📦 Paquetages & classes</b> : UML logiciel — dépendances et cycles entre paquetages (métriques de Martin), classes (héritage, couplage), déploiement.')
};
/** Présentations proposées par une sous-vue d'analyse (étape « 🖼 Présentations » de la visite de 🔬 Analyses), par `capAnaSub` ;
 * l'étape est sautée pour une sous-vue absente de la table ou sans boutons de présentation affichés. */
var CAP_TOUR_ANA_PRES={
  trace:_L('<b>▦ Couverture</b> : pour chaque passage de couche (OA → SA → LA → PA → EPBS) et chaque catégorie, éléments réalisés et réalisants · <b>⛓ Chemins de traçabilité</b> : chaque élément suivi d\'une couche à l\'autre · <b>🔗 Liens</b> : tous les liens de réalisation.'),
  caps:_L('<b>▣ Cartes</b> : une carte par capacité ou mission, rangées par couche (fonctions, chaînes, acteurs impliqués) · <b>▦ Matrice</b> : capacités × acteurs / composants, × fonctions, × chaînes, ou missions × capacités · <b>🩺 Contrôles</b> : capacités sans contenu, missions sans capacité…'),
  states:_L('<b>◈ Machines à états</b> : une carte par machine (modes, états, transitions), avec son porteur et sa couche · <b>▦ Fonctions × états</b> : les fonctions disponibles dans chaque mode ou état · <b>🩺 Contrôles</b>.'),
  reqs:_L('<b>📋 Liste</b> : identifiant, nom, type, texte, attributs, éléments et exigences liés · <b>▦ Couverture</b> : exigences liées ou non au modèle · <b>🩺 Contrôles</b>.'),
  pvmt:_L('<b>▦ Grille par groupe</b> : une ligne par élément, une colonne par propriété du groupe choisi · <b>Σ Synthèse</b> : chaque propriété, ses valeurs et les éléments qui la portent · <b>📖 Définitions</b> : domaines, groupes et propriétés définis · <b>🩺 Contrôles</b>.'),
  data:_L('<b>📦 Exchange Items</b> : mécanisme, éléments portés, échanges fonctionnels et de composants qui les transportent · <b>🔌 Interfaces</b> : leurs Exchange Items et les ports qui les fournissent ou les requièrent · <b>🧱 Classes & types</b> : classes, types de données et leurs utilisations · <b>🩺 Contrôles</b>.'),
  cts:_L('<b>📋 Liste</b> : contrainte, rôle, expression et langage, éléments contraints, propriétaire · <b>🩺 Contrôles</b>.'),
  status:_L('<b>📋 Liste</b> : élément, type, statut Capella et commentaire de revue · <b>▦ Répartition</b> : nombre d\'éléments par statut · <b>🩺 Contrôles</b>.'),
  cats:_L('<b>🏷 Catégories</b> : une ligne par catégorie d\'échanges, avec ses échanges · <b>⇆ Échanges</b> : les échanges et leurs catégories · <b>🩺 Contrôles</b> : échanges sans catégorie, catégories vides…'),
  rec:_L('<b>🧬 Répliques</b> : chaque RPL, son REC et sa conformité (manquants, ajoutés, types, renommés) · <b>📦 REC</b> : les éléments réutilisables et leurs répliques · <b>⇄ Comparaison</b> : une réplique comparée élément par élément à son REC · <b>🩺 Contrôles</b>.'),
  libs:_L('<b>📚 Bibliothèques</b> : les fichiers .capella référencés, chargés ou non · <b>🔗 Références</b> : chaque référence externe, l\'élément et l\'attribut qui la portent, sa cible · <b>🩺 Contrôles</b>.'),
  deploy:_L('<b>🖧 Déploiement</b> : chaque nœud, les comportements qui y sont déployés et leurs fonctions, puis les comportements non déployés · <b>🧰 EPBS</b> : les Configuration Items et ce qu\'ils réalisent · <b>🩺 Contrôles</b> : échanges entre nœuds non reliés…'),
  xlay:_L('<b>◎ À partir d\'un élément</b> : le graphe des réalisations d\'un élément choisi, couche par couche · <b>▦ Toute une catégorie</b> : toutes les réalisations d\'une catégorie (fonctions, composants, échanges…).'),
  sysml:_L('<b>🧩 Éléments</b> : un élément par ligne (famille, genre, nom, déclaration, fichier…) · <b>🔗 Liaisons</b> : typage, spécialisation, satisfy, allocate… · <b>🩺 Diagnostics</b> : les diagnostics du lecteur.'),
  uml:_L('<b>🧩 Éléments</b> : un élément par ligne (famille, type, métaclasse, nom, propriétaire, fichier…) · <b>🔗 Liaisons</b> : les relations lues (typage, généralisation, satisfy, allocate…) · <b>🩺 Diagnostics</b> : la validation du modèle.'),
  sante:_L('<b>📋 Contrôles</b> : un contrôle par ligne, avec sa vue, sa gravité et son nombre de lignes · <b>▦ Par vue</b> : contrôles par vue (et par couche pour Capella) · <b>📈 Historique</b> : le score de chaque calcul, gardé dans la page.'),
  variants:_L('<b>🔀 Critères → variantes</b> : quels critères chaque variante retient, formules des variantes composées (∪ OU, ∩ ET, ∖ SAUF) en clair, éléments × critères et combinaisons de critères, anomalies · <b>🧱 Blocs 150 %</b> : composants d\'une couche avec leurs fonctions et échanges, communs en trait plein, variables en tirets avec leurs critères ; une variante choisie estompe le reste · <b>📈 Vue d\'ensemble</b> : socle commun, part partagée et part exclusive de chaque variante, maturité par mesure · <b>📊 Avancement</b> : une ligne par variante, une barre par mesure (cliquez-la pour le reste à faire) · <b>✅ Reste à faire</b> · <b>▦ Éléments × variantes</b> : présence de chaque élément, filtrée par genre (propre, partagé, commun…) et par variante (✔ exigée, ✖ exclue) · <b>🏷 Critères & variantes</b> : sources, ✚ nouvelle variante, propriétés PVMT, fichiers pure::variants · <b>🩺 Contrôles</b>.'),
  umlblk:_L('<b>◧ Vue Blocs</b> : blocs dessinés avec leurs ports · <b>◎ Voisinage</b> : un bloc au centre, ses voisins de part et d\'autre · <b>≡ Vue Ligne</b> : un connecteur par ligne · <b>▦ Matrice</b> : bloc × bloc · <b>🩺 Contrôles</b> : ports sans connecteur, connecteurs incohérents…'),
  umlact:_L('<b>⇶ Couloirs</b> : une activité, un couloir par porteur · <b>◧ Vue Blocs</b> : actions dessinées avec leurs pins · <b>≡ Vue Ligne</b> : un flux par ligne · <b>▦ Matrice</b> : action × action · <b>🩺 Contrôles</b> : pins sans flux, actions isolées…'),
  reqif:_L('<b>📄 Document</b> : plan à gauche, exigences dans l\'ordre, images des textes · <b>▤ Exigences</b> : une colonne par attribut, ▤ Ouvrir dans ▤ Tableau · <b>🔗 Relations</b> par type · <b>🧩 Types</b> · <b>🖼 Pièces jointes</b> (absentes signalées) · <b>🩺 Contrôles</b>.'),
  umlreq:_L('<b>📋 Liste</b> · <b>🌳 Arbre</b> (contenance) · <b>📊 Couverture</b> (satisfaites, vérifiées, filtres) · <b>▦ Matrice</b> exigence × élément · <b>🩺 Contrôles</b>.'),
  umlstm:_L('<b>📋 Machines</b> · <b>🔎 États & transitions</b> d\'une machine · <b>🖼 Diagramme calculé</b> (redessiné à partir du modèle : composites, régions, pseudo-états) · <b>▦ Matrice</b> état × état · <b>🩺 Contrôles</b>. 🔲 ouvre le diagramme de la machine quand le fichier en a un.'),
  umlseq:_L('<b>📋 Interactions</b> · <b>🔎 Messages</b> d\'une interaction, dans l\'ordre · <b>🖼 Diagramme calculé</b> (séquence redessinée : exécutions, fragments alt / opt / loop / par, références) · <b>▦ Matrice</b> ligne de vie × ligne de vie · <b>🩺 Contrôles</b>.'),
  umlucs:_L('<b>📋 Liste</b> des cas · <b>▦ Matrice acteurs</b> (cas × acteur) · <b>🩺 Contrôles</b> : cas sans acteur ou sans comportement, acteurs sans cas, inclusions cycliques.'),
  umltrace:_L('<b>⇶ Graphe</b> des niveaux · <b>📋 Chemins</b> · <b>📊 Couverture</b> par niveau · <b>🩺 Contrôles</b> : éléments sans lien vers le haut ou le bas.'),
  umlicd:_L('<b>📋 Interfaces</b> · <b>▤ ICD</b> : une ligne par connecteur entre ports (bloc, port, interface, flux) · <b>🩺 Contrôles</b>.'),
  umlbudget:_L('<b>📋 Grandeurs</b> · <b>🌳 Cumul</b> sur l\'arbre des parts (choix de la grandeur et de la racine) · <b>🩺 Contrôles</b> : dépassements, unités mêlées.'),
  umlpar:_L('<b>📋 Blocs de contrainte</b> · <b>🔗 Liaisons</b> des paramètres · <b>🔒 Contraintes</b> UML · <b>🩺 Contrôles</b> : paramètres non liés, unités différentes…'),
  umlsoft:_L('<b>📦 Paquetages</b> (instabilité, abstraction, cycles) · <b>🧮 Classes</b> · <b>🖧 Déploiement</b> · <b>🩺 Contrôles</b>.')
};
/** Étapes propres à une sous-vue de 🔬 Analyses (clé `capAnaSub`), insérées après ses présentations ; zones cherchées dans la sous-vue affichée. */
var CAP_TOUR_ANA_PLUS={
  trace:[
    {s:'#ana-box p.ana-help', one:true, t:_L('▼ ▲ Lecture'), x:_L('<b>▼ réalisés</b> : éléments de la couche haute réalisés par au moins un élément de la couche basse ; <b>▲ réalisants</b> : éléments de la couche basse qui réalisent un élément de la couche haute. Un clic sur une cellule liste les éléments non tracés.')},
    {s:'#ana-box .cap-chx-opt', t:_L('☑ Options'), x:_L('<b>Fonctions feuilles</b> : les fonctions mères (conteneurs) sont ignorées. <b>Inclure les TransfoLink</b> : compter aussi les liens créés par les transitions automatiques de Capella.')}],
  caps:[
    {s:'#ana-box #ana-cp-mx', t:_L('▦ Croisement'), x:_L('Ce que la matrice croise : capacités × acteurs / composants, × fonctions, × chaînes, ou missions × capacités.')},
    {s:'#ana-box #ana-cp-q', t:_L('🔍 Recherche'), x:_L('Filtre les cartes par nom de capacité ou de mission.')}],
  status:[
    {s:'#ana-box p.ana-help', one:true, t:_L('📊 Avancement'), x:_L('Nombre d\'éléments qui ont un statut parmi les éléments nommés, et combien portent un commentaire de revue.')},
    {s:'#ana-box [data-xs]', t:_L('🧹 Filtres'), x:_L('Par statut (brouillon, en attente, revu, refusé…), par type d\'élément, avec ou sans commentaire de revue Capella.')},
    {s:'#ana-box [data-strev]', one:true, t:_L('💬 Vers la Revue'), x:_L('Crée un commentaire 💬 Revue sur l\'élément, à partir de son statut et de son commentaire Capella.')}],
  reqs:[
    {s:'#ana-box p.ana-help', one:true, t:_L('📊 Couverture'), x:_L('Nombre d\'exigences et part de celles liées au modèle.')},
    {s:'#ana-box [data-xs]', t:_L('🧹 Filtres'), x:_L('Par famille (Requirements Viewpoint, exigences Capella), par type d\'exigence, par valeur d\'attribut, liées ou non au modèle.')}],
  pvmt:[
    {s:'#ana-box [data-xs="grp"]', t:_L('🎛 Groupe'), x:_L('Le groupe de propriétés montré par la grille (« domaine › groupe »), ou les propriétés simples.')}],
  cats:[
    {s:'#ana-box [data-ecgo]', one:true, t:_L('▸ Vers la vue de flux'), x:_L('Ouvre la vue de flux (ƒ⇆, 🔀, 🔌) filtrée sur cette catégorie.')}],
  rec:[
    {s:'#ana-box p.ana-help', one:true, t:_L('📊 Conformité'), x:_L('Nombre de répliques et part de celles conformes à leur REC ; ⇄ sur une ligne ouvre sa comparaison.')}],
  deploy:[
    {s:'#ana-box p.ana-help', one:true, t:_L('📊 Synthèse'), x:_L('Nœuds, comportements déployés ou non, échanges de composants entre nœuds qu\'aucun lien physique ne relie.')}],
  variants:[
    {s:'#ana-box .var-gr-dessin', t:_L('🧱 Blocs 150 %'), x:_L('Les composants de la couche choisie, imbriqués comme dans le modèle, avec leurs fonctions allouées et les échanges. <b>Trait plein</b> : commun à toutes les variantes ; <b>tirets</b> : variable, avec les pastilles de ses critères ; <b>hachures</b> : retenu par aucune variante ; <b>cercle rouge</b> : fonction présente sans aucun de ses composants. Choisissez une variante : ce qui n\'en fait pas partie s\'estompe. Clic sur un bloc : son détail.')},
    {s:'#ana-box [data-vsrc]', t:_L('🧩 Source des variantes'), x:_L('Où lire les variantes : add-on Filtering de Capella, propriétés PVMT ou fichiers pure::variants (une source à la fois).')}],
  xlay:[
    {s:'#ana-box #xl-q', t:_L('🔍 Élément de départ'), x:_L('Cherchez la fonction, la chaîne, le composant ou l\'échange dont suivre les réalisations.')},
    {s:'#ana-box #xl-dir, #ana-box .xl-opt', t:_L('⇅ Sens et contenu'), x:_L('Réalisations vers le haut, vers le bas ou les deux ; <b>Fonctions des chaînes</b> : sous chaque chaîne, ses fonctions et leurs liens.')},
    {s:'#ana-box [data-xl-x]', t:_L('⬇ Exports'), x:_L('Le graphe en SVG ou PNG, ses liens en CSV ; 📑 au dossier de relecture, 📐 au tableau de bord.')}],
  sysml:[
    {s:'#ana-box [data-syfam]', t:_L('🏷 Familles'), x:_L('Une puce par famille (structure, comportement, exigences, organisation) avec son nombre d\'éléments : clic pour n\'en garder qu\'une.')}],
  uml:[
    {s:'#ana-box [data-syfam]', t:_L('🏷 Familles'), x:_L('Une puce par famille (structure, comportement, exigences, organisation) avec son nombre d\'éléments : clic pour n\'en garder qu\'une ; <b>Toutes familles</b> les réaffiche.')},
    {s:'#ana-box [data-xs="type"]', t:_L('🧩 Type'), x:_L('Limite la liste à un type (stéréotype SysML ou métaclasse UML), avec le nombre d\'éléments de chacun.')},
    {s:'#ana-box [data-xv="diag"]', t:_L('🩺 Diagnostics'), x:_L('La validation d\'Arcature : contraintes d\'UML 2.5.1, de SysML 1.7 et d\'UAF 1.2, classées par impact — 🔴 incohérence, 🟡 à vérifier, 🟢 écart de forme. Chaque règle a sa fiche (ce qu\'elle dit, cause probable, gravité, correction). Les diagnostics comptent dans 💚 Santé.')}],
  sante:[
    {s:'#ana-box p.ana-help', one:true, t:_L('💯 Score'), x:_L('Score sur 100 : chaque ligne en défaut pèse selon sa gravité (ℹ, ⚠, ✖), rapportée au nombre d\'éléments nommés du modèle ; niveau atteint et rappel de la formule. Chaque calcul est noté dans 📈 Historique.')},
    {s:'#ana-box .sante-vues', t:_L('▦ Vue et défauts'), x:_L('Une puce par vue qui a des contrôles, avec son nombre de contrôles en défaut : clic pour ne garder que cette vue. <b>En défaut seulement</b> masque les contrôles sans ligne et trie les autres du plus fréquent au moins fréquent.')},
    {s:'#ana-box [data-sgo]', one:true, t:_L('Ouvrir ↗'), x:_L('Ouvre l\'onglet 🩺 Contrôles de la vue concernée, sur ce contrôle, pour en voir les lignes.')},
    {s:'#ana-box [onclick="capChkDialog()"]', t:_L('🩺 Profil'), x:_L('Le profil des contrôles : activer ou désactiver un contrôle, changer sa gravité et son poids dans le score, régler les seuils ; il s\'enregistre avec la page et s\'exporte en .json.')}],
  umltrace:[
    {s:'#ana-box p.ana-help', one:true, t:_L('⇶ Niveaux'), x:_L('Chaque élément tracé reçoit un niveau d\'après son genre : exigences, cas d\'utilisation, fonctionnel, logique, physique. Les liens satisfy, verify, deriveReqt, refine, trace, allocate et les réalisations relient les niveaux : un élément d\'un niveau intermédiaire devrait être relié vers le haut et vers le bas.')}],
  umlreq:[
    {s:'#ana-box p.ana-help', one:true, t:_L('📊 Couverture'), x:_L('Nombre d\'exigences et de feuilles, part des feuilles satisfaites et vérifiées (directement, ou par une exigence qui en dérive).')},
    {s:'#ana-box [data-xs="etat"]', t:_L('✔ État'), x:_L('Ne garde que les exigences non satisfaites, satisfaites, non vérifiées ou vérifiées.')}],
  umlpar:[
    {s:'#ana-box [data-xv="bind"]', t:_L('🔗 Liaisons'), x:_L('Chaque paramètre d\'un usage de bloc de contrainte et la valeur à laquelle un BindingConnector le lie ; un paramètre sans liaison est signalé dans 🩺 Contrôles, comme des unités différentes de part et d\'autre.')}],
  umlblk:[
    {s:'#ana-box #ub-grp', t:_L('🎯 Contexte'), x:_L('Le bloc de contexte dont les parts et les connecteurs sont montrés (nombre de connecteurs entre parenthèses), ou tous.')},
    {s:'#ana-box #ub-name, #ana-box #ub-ex', t:_L('🔍 Filtres'), x:_L('Filtre par nom de bloc, puis par connecteur ou objet transporté (ItemFlow).')}],
  umlact:[
    {s:'#ana-box #ub-grp', t:_L('🎯 Activité'), x:_L('L\'activité montrée (la plus fournie au départ), ou toutes.')},
    {s:'#ana-box #ub-name, #ana-box #ub-ex, #ana-box [data-cfmb]', t:_L('🔍 Filtres'), x:_L('Filtre par nom d\'action, par flux ou type d\'objet, par genre de nœud et de flux (objet, contrôle).')}],
  umlstm:[
    {s:'#ana-box [data-sel], #ana-box [data-dg]', t:_L('🔎 🖼 Sur chaque machine'), x:_L('🔎 ouvre ses états et ses transitions, 🖼 son diagramme calculé (redessiné à partir du modèle).')}],
  umlseq:[
    {s:'#ana-box [data-sel], #ana-box [data-dg]', t:_L('🔎 🖼 Sur chaque interaction'), x:_L('🔎 ouvre ses messages dans l\'ordre, 🖼 son diagramme de séquence calculé.')}],
  umlbudget:[
    {s:'#ana-box [data-xs="g"], #ana-box [data-xs="r"]', t:_L('⚖ Grandeur et racine'), x:_L('La grandeur cumulée (masse, puissance…, avec son nombre de valeurs) et le bloc racine de l\'arbre des parts.')}]
};
/** @returns {string} nom de la sous-vue de 🔬 Analyses affichée (menu ❓ Aide ▾ → 🎯 Visite de cette vue) */
function capTourAnaLabel(){
  const it=typeof CAP_NAV_ITEMS!=='undefined'&&CAP_NAV_ITEMS.find(i=>i.k==='ana:'+capAnaSub);
  return it?it.l:_L('🔬 Analyses');
}
/**
 * Visite de la sous-vue de 🔬 Analyses affichée : la vue elle-même, sa barre de famille, ses présentations, ses étapes propres
 * (`CAP_TOUR_ANA_PLUS`), recherche, exports, résultat, contrôles, puis les autres analyses du format.
 * @returns {Object[]} étapes
 */
function capTourAnaSteps(){
  const sub=capAnaSub, plus=CAP_TOUR_ANA_PLUS[sub]||[], propres=new Set(['uml','sante']);
  return [
    {s:'#cap-flux-tabs .phl-toggle-btn.active, #cap-tb-views .cap-nav-grp.active', one:true, t:capTourAnaLabel(), x:()=>CAP_TOUR_ANA_TXT[capAnaSub]||_L('Analyse en cours.')},
    CAP_TOUR_FLUX,
    {s:'#ana-box [data-pv], #ana-box [data-xv], #ana-box [data-trv], #ana-box [data-cpv], #ana-box [data-smv], #ana-box [data-xl-mode]', t:_L('🖼 Présentations'), x:()=>CAP_TOUR_ANA_PRES[capAnaSub]||_L('Les présentations de l\'analyse affichée.'), skip:()=>!CAP_TOUR_ANA_PRES[capAnaSub]},
    ...plus,
    {s:'#ana-box .phl-filter-bar', one:true, skip:()=>!!(CAP_TOUR_ANA_PRES[capAnaSub]||CAP_TOUR_ANA_PLUS[capAnaSub]), t:_L('🧰 Options'), x:_L('Présentations, filtres et export CSV propres à l\'analyse affichée.')},
    {s:'#ana-box [data-xl], #ana-box [data-cpl], #ana-box [data-sml]', t:_L('🧱 Couche'), x:_L('Limite la vue à une couche ARCADIA, avec le nombre d\'éléments de chacune ; <b>Toutes</b> les réaffiche.')},
    {s:'#ana-box [data-xq]', t:_L('🔍 Recherche'), x:_L('Filtre les lignes de la présentation affichée ; le compteur à côté donne le nombre de lignes gardées.')},
    {s:'#ana-box [data-xcsv], #ana-box #ub-csv, #ana-box #ub-html, #ana-box #ub-html-all, #ana-tr-csv, #ana-cp-csv, #ana-sm-csv', t:_L('⬇ Exports'), x:_L('<b>⬇ CSV</b> (ou Excel, selon ⚙ Préférences) de la présentation affichée ; <b>⬇ HTML</b> : rapport de la vue, ou de toutes les vues de la famille.')},
    {s:'#ana-recalc', t:_L('↻ Recalculer'), x:_L('Les résultats sont gardés en mémoire ; ce bouton les recalcule (utile après une mise à jour du modèle).')},
    {s:'#ana-box .cap-tf-scroll, #ana-box .ud-liste, #ana-box #ub-main, #ana-box table, #ana-box .phl-comp-card', one:true, t:_L('📋 Résultat'), x:_L('Les tableaux se filtrent (champ <i>Filtrer…</i> sous les titres) et se redimensionnent ; clic sur un élément pour ouvrir son détail.')},
    {s:'#ana-box [data-xv="diag"], #ana-box [data-pv="diag"], #ana-box [data-cpv="diag"], #ana-box [data-smv="checks"]', skip:()=>propres.has(capAnaSub), t:_L('🩺 Contrôles'), x:_L('Les contrôles de la vue : chacun compte dans 💚 Santé & contrôles, et le 🩺 profil règle sa gravité ou le désactive.')},
    {s:'#cap-tb-views .cap-nav-grp', t:_L('🔬 Les autres analyses'), x:()=>capTourAnaIntro()||_L('Les analyses s\'ouvrent par les menus 🏗 Architecture et ✅ Vérifier (ou 🔍 Ctrl+K) : traçabilité inter-couches, capacités & missions, modes & états, comparaison de versions, exigences, propriétés, données & interfaces, contraintes.')}
  ];
}

/** Visite 🗺 Relation Map : si aucun élément n'est au centre du graphe, en choisit un qui donne un visuel lisible —
 * la racine de l'arborescence si son graphe compte entre 6 et 60 nœuds, sinon le premier élément très relié
 * qui tient dans cette fourchette (à défaut, le plus proche) ; le graphe est ensuite ajusté à la fenêtre. */
function capTourRmCtx(){
  if(S.ctx&&MODEL.elements.some(e=>e.id===S.ctx)) return;
  const deg={}; MODEL.relations.forEach(r=>{ deg[r.src]=(deg[r.src]||0)+1; deg[r.tgt]=(deg[r.tgt]||0)+1; });
  const cands=[...MODEL.elements.filter(e=>!e.parentEl), ...MODEL.elements.filter(e=>deg[e.id]).sort((a,b)=>deg[b.id]-deg[a.id]).slice(0,40)];
  const size=id=>{ S.ctx=id; try{ const t=buildTreeData(); return t?d3.hierarchy(t).descendants().length:0; }catch(e){ return 0; } };
  let best=null, gap=Infinity;
  for(const e of cands){ const n=size(e.id), g=n<6?6-n:n>60?n-60:0;
    if(g<gap){ gap=g; best=e; } if(!g) break; }
  S.ctx=null;
  if(best){ setCtx(best.id); setTimeout(()=>document.getElementById('b-fit')?.click(),50); }
}

/* ── ⚖ Comparaison de versions ───────────────────────────────────────────── */

/** Montre un onglet de ⚖ Comparaison de versions pour une étape de sa visite. @param {string} v - 'modele' ou 'diag' */
function capTourDiffVue(v){
  if(_capDg.vue===v) return;
  const b=document.querySelector(`#cap-view-analyses [data-dgv="${v}"]`); if(b) b.click(); else _capDg.vue=v;
}
/** @returns {boolean} vrai si l'onglet 🔲 Diagrammes de la comparaison a deux versions à comparer */
function capTourDiffDg(){ const R=typeof capDgComparer==='function'?capDgComparer():null; return !!(R&&R.ref); }
/** Visite de ⚖ Comparaison de versions (🎓 de son en-tête, ou 🎯 Visite de cette vue) : chargement, versions, rapport, diagrammes. */
var CAP_TOUR_DIFF=[
  {pre:()=>capTourDiffVue('modele'), t:_L('⚖ Comparaison de versions'),
   x:()=>_L('Compare le modèle affiché à une autre version du même modèle — .capella, .mdzip, .xmi, .uml, .sysml, .kpar, .reqif… —, même enregistrée sous un autre nom : les éléments sont appariés par leur identifiant. Deux onglets : le <b>rapport</b> des changements et les <b>diagrammes</b> modifiés.')+(capDiffDoc?'':_L('<br><i>Aucune autre version n\'est chargée : les étapes du rapport et des diagrammes apparaîtront quand elle le sera.</i>'))},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses .ana-diff-load', t:_L('📂 Charger une autre version'),
   x:_L('Choisissez le fichier de l\'autre version, dans le format du modèle affiché (un fichier d\'un autre format est refusé) ; son nom peut être différent. Pour UML, les fichiers annexes (.notation…) sont repris de l\'ouverture. Après une 🔄 mise à jour du modèle, la version remplacée est déjà chargée ici.')},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses .ana-diff-file', t:_L('🏷 Les deux versions'),
   x:_L('À gauche l\'<b>ancienne version</b> (la référence), à droite la <b>nouvelle</b> : nom du fichier, outil d\'origine, nombre d\'éléments et de diagrammes, date du fichier.')},
  {pre:()=>capTourDiffVue('modele'), s:'#ana-df-swap', skip:()=>!capDiffDoc, t:_L('⇄ Inverser'),
   x:_L('Par défaut, la version chargée est l\'ancienne. ⇄ en fait la nouvelle : utile quand le modèle affiché est la version d\'avant. ⇄ Avant / après suit ce sens.')},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses .dg-tabs', t:_L('🗂 Deux onglets'),
   x:_L('<b>🔷 Modèle</b> : le rapport des changements des éléments. <b>🔲 Diagrammes</b> : diagrammes ajoutés, supprimés, renommés, modifiés, ou touchés par les changements du modèle.')},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses .dr-bar', one:true, skip:()=>!capDiffDoc, t:_L('📊 Niveau et préréglages'),
   x:_L('<b>Synthèse</b> (compteurs par catégorie, couche, famille), <b>Simple</b> (une phrase par changement), <b>Détaillé</b> (chaque propriété avant → après), <b>Complet</b> (avec identifiants et chemins). Préréglages : 📰 Notes de version, 🔍 Revue, 🛠 Audit.')},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses [data-cat], #dr-fam, #dr-q, #dr-by', skip:()=>!capDiffDoc, t:_L('🧹 Catégories et filtres'),
   x:_L('8 catégories à cocher (créations, suppressions, renommages, descriptions, propriétés, liens, déplacements, types), couches, famille de types, recherche, regroupement (catégorie, couche, famille, élément parent). « Rattacher le technique » range allocations, réalisations, valeurs… sous l\'élément qu\'elles concernent.')},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses .dr-actions', skip:()=>!capDiffDoc, t:_L('📋 Copier et exporter'),
   x:_L('Le rapport tel qu\'affiché (niveau, filtres, lignes décochées) : 📋 Copier mis en forme pour Word, Outlook ou Teams (ou en texte brut, en tableau), ⬇ CSV (une ligne par propriété changée), ⬇ HTML autonome, 🖨 Imprimer ou PDF.')},
  {pre:()=>capTourDiffVue('modele'), s:'#cap-view-analyses .dr-report', skip:()=>!capDiffDoc, t:_L('📄 Rapport'),
   x:_L('Une ligne par changement : la case à gauche l\'exclut de la copie et des exports, ↗ ouvre l\'élément dans le panneau de détail.')},
  {pre:()=>capTourDiffVue('diag'), s:'#cap-view-analyses .dg-head', skip:()=>capTourFmt()!=='capella', t:_L('🔲 .aird de référence'),
   x:_L('Pour Capella, les diagrammes sont dans le .aird : celui du modèle affiché est comparé à un <b>.aird de référence</b> (📂 Charger…), gardé de lui-même quand le .aird est relu ou remplacé après une 🔄 mise à jour.')},
  {pre:()=>capTourDiffVue('diag'), s:'#cap-view-analyses .dg-chips', skip:()=>!capDgComparer(), t:_L('🔲 Diagrammes'),
   x:()=>(capTourFmt()==='capella'?'':_L('Les diagrammes des deux versions du fichier, appariés par identifiant. '))+_L('Un compteur par état (clic : filtrer) : ➕ nouveaux, ➖ supprimés, ✎ renommés, 🧩 contenu modifié (éléments ajoutés ou retirés), 🎨 mise en page / style, ⚠ éléments absents du modèle, 🔷 touchés par le modèle (ils montrent un élément modifié).')},
  {pre:()=>capTourDiffVue('diag'), s:'#dg-filtre, #dg-q', skip:()=>!capDgComparer(), t:_L('🔍 Filtre'),
   x:_L('Par défaut, les <b>diagrammes à regarder</b> (ceux qui ont changé) ; ou tous, ou un seul état. Recherche par nom ou type.')},
  {pre:()=>capTourDiffVue('diag'), s:'#cap-view-analyses .dg-t .dg-tog', one:true, skip:()=>!capTourDiffDg(), t:_L('▸ Détail'),
   x:_L('Déplie un diagramme : éléments ajoutés au diagramme ou retirés, éléments absents du modèle, éléments modifiés dans le modèle (clic : leur détail).')},
  {pre:()=>capTourDiffVue('diag'), s:'#cap-view-analyses .dg-act', one:true, skip:()=>!capTourDiffDg(), t:_L('🔲 Ouvrir · ⇄ Avant / après'),
   x:_L('<b>🔲 Ouvrir</b> : le diagramme dans 🔲 Diagrammes. <b>⇄ Avant / après</b> : ses écarts entre les deux versions, en ◐ fondu ou ◧ volet, avec la surbrillance des éléments ajoutés, retirés, déplacés, renommés.')},
  {pre:()=>capTourDiffVue('diag'), s:'#cap-view-analyses [data-dg="revue"]', skip:()=>!capTourDiffDg(), t:_L('⇄ Passer en revue'),
   x:_L('Ouvre le premier diagramme de la liste en avant / après ; dans sa barre, ⏮ ⏭ passent au diagramme précédent ou suivant de la liste et ↩ Comparaison ramène ici.')},
  {pre:()=>capTourDiffVue('diag'), s:'#cap-view-analyses [data-dg="csv"]', skip:()=>!capDgComparer(), t:_L('⬇ CSV'),
   x:_L('La liste des diagrammes avec leurs états et les éléments ajoutés ou retirés.')},
  {pre:()=>capTourDiffVue('modele'), t:_L('✅ À vous'),
   x:_L('Cette visite se relance par 🎓 en haut de la comparaison, ou par ❓ Aide ▾ → 🎯 Visite de cette vue.')}
];

/** Visites contextuelles, par vue : clé = '@rm' ou vue Capella (capCurrentView) ; l = nom de la vue,
 * steps = étapes (même format que CAP_TOUR_STEPS). */
var CAP_TOUR_VIEWS={
  '@rm':{l:_L('🗺 Relation Map'), steps:[
    {pre:()=>capTourRmCtx(), t:_L('🗺 Relation Map'), x:()=>capTourFmt()!=='capella'?_L('Graphe centré sur un <b>élément de contexte</b> : ses voisins sont affichés jusqu\'à la profondeur choisie, selon les relations du modèle cochées (liaisons lues par le lecteur d\'Arcature : contenance, typage, généralisation, satisfy, allocate…).'):_L('Graphe centré sur un <b>élément de contexte</b> : ses voisins sont affichés jusqu\'à la profondeur choisie, selon les relations Capella cochées.')},
    {s:'#b-zi,#b-zo,#b-fit', t:_L('🔍 Zoom'),
     x:_L('<b>＋</b> / <b>－</b> zooment (Ctrl++ / Ctrl+-), <b>⊡ Fit</b> ajuste le graphe à la fenêtre (Ctrl+W). La molette zoome aussi et le fond se déplace à la souris.')},
    {s:'#b-ea,#b-ca', t:_L('↕ Ouvrir / fermer tout'),
     x:_L('Déplie ou replie tous les nœuds du graphe d\'un coup.')},
    {s:'#b-num,#b-leg,#b-rln,#b-cut,#b-single,#b-compact', t:_L('👁 Affichage'),
     x:_L('<b># Nums</b> numérote les relations, <b>◉ Légende</b> affiche la légende, <b>⌁ Relations</b> écrit le nom des relations sur les arêtes, <b>✂ Noms</b> coupe les noms longs, <b>⊙ Unique</b> ne déploie chaque élément qu\'une fois (autres occurrences grisées ↺), <b>⬡ Compact</b> réduit les nœuds.')},
    {s:'#rm-tb-depth,#b-lay-wrap', t:_L('📐 Profondeur & disposition'),
     x:_L('Profondeur de voisinage (1 à 10) et menu de disposition du graphe : → LR, ↓ TB, ← RL, ◉ radiale, ⚡ zigzag.')},
    {s:'#b-exp-wrap', t:_L('⬇ Export'),
     x:_L('Enregistre le graphe en image <b>PNG</b>, <b>JPEG</b> ou <b>SVG</b>, ou ses données en CSV : <b>▦ Arbre par niveaux</b> (une colonne par niveau et par relation) ou <b>⇄ Relations affichées</b> (une ligne par arête).')},
    {s:'#sec-arbo', t:_L('🌳 Arborescence'),
     x:_L('Éléments du modèle qui ont au moins une relation, à leur place hiérarchique (chaînes comprises). <b>Clic</b> = recentrer le graphe sur l\'élément ; <b>clic droit</b> = 🔎 Détail ; le champ filtre la liste ; ⊞ / ⊟ déplient ou replient tout.')},
    {s:'#rm-tabs', t:_L('🗂 Vues'),
     x:_L('Onglets de vues, comme dans ▤ Tableau : chacun retient contexte, profondeur, disposition, filtres et affichage. <b>＋</b> crée une copie, une vue vide ou un préréglage (🧱 Structure, ƒ Fonctionnel, 🔌 Interfaces, 🧬 Traçabilité) ; double-clic pour renommer ; 💾 / 📂 enregistrent ou ouvrent une vue.')},
    {s:'#b-filters', t:_L('⚙ Filtres'),
     x:()=>capTourFmt()!=='capella'?_L('Ouvre le tiroir des filtres au-dessus du graphe : à gauche les <b>types d\'éléments</b>, à droite les <b>critères de relation</b> à suivre ; recherche, ☑ / ☐ tout cocher ou décocher, compteurs cochés / total. × ou Échap le referme.'):_L('Ouvre le tiroir des filtres au-dessus du graphe : à gauche les <b>types d\'éléments</b> (couleur de leur couche ARCADIA), à droite les <b>critères de relation</b> à suivre ; recherche, ☑ / ☐ tout cocher ou décocher, compteurs cochés / total. × ou Échap le referme.')},
    {s:'#graph', t:_L('🕸 Graphe'),
     x:_L('<b>Clic</b> sur un nœud : sélection · <b>double-clic</b> : il devient le contexte · <b>clic droit</b> : menu (🔎 Détail à droite, contexte, développer, réduire, masquer) · <b>survol</b> : ses voisins restent en évidence.')},
    {s:'#legend', t:_L('◉ Légende'), x:_L('Relations présentes dans le graphe affiché et leur nombre ; un clic sur le titre replie ou déplie la légende.')},
    {s:'#panel-close-btn', t:_L('◀ Panneau'), x:_L('Réduit le panneau de gauche pour agrandir le graphe ; ▶ le rouvre.')}
  ]},
  cards:{l:_L('🃏 Cartes'), steps:[...CAP_TOUR_EXPLORE,
    {s:'#cap-view-cards', t:_L('🃏 Cartes'),
     x:()=>capTourFmt()!=='capella'?_L('Une carte par élément, regroupées par famille : type, nom et identifiant. <b>Clic</b> sur une carte : panneau de détail (propriétés, relations, liens).'):_L('Une carte par élément, regroupées par couche : type, nom et identifiant. <b>Clic</b> sur une carte : panneau de détail (propriétés, relations, liens).')}]},
  tree:{l:_L('🌳 Arborescence'), steps:[CAP_TOUR_EXPLORE[0], CAP_TOUR_EXPLORE[1],
    {s:'#cap-tree-bar', t:_L('🌳 Commandes'), x:_L('<b>🔍 Recherche</b> par nom ou type. <b>🌳 Arbre</b> : les résultats restent dans leurs conteneurs, grisés quand ils ne correspondent pas ; <b>☰ Liste</b> : liste à plat triée par nom avec le chemin des conteneurs (300 lignes au plus). <b>⊞ Tout déplier</b> / <b>⊟ Tout réduire</b>, <b>Niveau 1 · 2 · 3</b> pour déplier jusqu\'à une profondeur, <b>⬇ JSON</b> exporte.')},
    {s:'#cap-view-tree', t:_L('🌳 Arborescence'), x:()=>capTourFmt()!=='capella'?_L('Hiérarchie du modèle comme dans l\'outil d\'origine (paquetages, éléments contenus). ▶ déplie un nœud ; clic sur un élément pour ouvrir son détail.'):_L('Hiérarchie du modèle comme dans Capella. ▶ déplie un nœud ; clic sur un élément pour ouvrir son détail.')}]},
  table:{l:_L('▤ Tableau'), steps:[
    {s:'#cap-sidebar', t:_L('🏷 Types et 🎯 portée de l\'onglet'), x:_L('Deux volets en haut du panneau. <b>🏷 Types</b> : types d\'éléments listés dans le tableau, propres à l\'onglet affiché (indépendants des autres vues et des autres onglets) ; un nouvel onglet n\'a aucun type coché. <b>🎯 Portée</b> : le contenu de la fenêtre 🎯 Portée, à portée de main — éléments dont le contenu est listé, ou diagrammes dont les éléments représentés sont listés. Le bouton <b>🏷 ▾</b> de la barre montre aussi les types, en menu.')},
    CAP_TOUR_EXPLORE[CAP_TOUR_EXPLORE.length-1],
    {s:'#cap-table-tabs', t:_L('🗂 Onglets'), x:_L('Chaque onglet garde sa propre vue : types cochés, 🎯 portée, colonnes et leur ordre, filtres, largeurs, tri. <b>+</b> ajoute un onglet (copie des colonnes affichées, sans type coché) ; double-clic pour le renommer ; ✕ le ferme.')},
    {s:'#cap-table-toolbar', t:_L('🧰 Commandes du tableau'),
     x:_L('<b>⊞ Colonnes</b> choisit les colonnes : calculées, par chemin, attributs du fichier et <b>relations</b> (→ cibles / ← sources). <b>🎯 Portée</b> limite les lignes au contenu d\'éléments choisis (paquetages, couches, composants…). <b>☰ Lignes / 🌳 Arbre</b> : en arbre, les lignes sont rangées sous leurs conteneurs ; le menu ▾ règle les conteneurs (compact ou grisés), déplier / réduire et niveaux. <b>✨ Colonne par chemin</b> en calcule une en suivant des relations (metachain), avec aperçu en direct. <b>📋 Copier</b> copie les cellules sélectionnées (clic, clic-glisser, Ctrl / Maj+clic ; Ctrl+C), <b>≡ En ligne</b> règle les cellules multiples, <b>⬇ CSV</b> exporte les colonnes affichées, <b>💾 Sauver vue</b> / <b>📂 Charger vue</b> gardent la configuration de l\'onglet, <b>↺ Réinitialiser</b> revient au départ.')},
    {s:'#cap-table-head', t:_L('↕ En-têtes'), x:_L('<b>Clic</b> sur un titre : tri ▲, puis ▼, puis sans tri. <b>Glisser</b> un titre sur un autre : change l\'ordre des colonnes. Le champ <i>Filtrer…</i> filtre la colonne ; le bord droit d\'un titre se tire pour la largeur.')},
    {s:'#cap-pagination', t:_L('📄 Pages'), x:_L('Navigation de page en page et nombre de lignes par page.')}]},
  matrix:{l:_L('▦ Matrice'), steps:[
    {t:_L('▦ Matrice'), x:_L('Éléments en <b>lignes</b> et en <b>colonnes</b>, reliés par les relations choisies : allocations, échanges, réalisations, exigences, liaisons SysML / UML, relations par chemin. Comme la Dependency Matrix de Catia Magic, en lecture seule.')},
    {s:'#cmx-tabs', t:_L('🗂 Onglets et préréglages'), x:_L('Chaque onglet est une matrice, enregistrée avec la page. <b>+</b> copie l\'onglet affiché, double-clic pour renommer. <b>📚 Préréglages</b> : matrices toutes prêtes pour le format du modèle. <b>💾 / 📂</b> : définition .json d\'un onglet.')},
    {s:'#cmx-crit', t:_L('🎯 Critères'), x:_L('Pour les <b>lignes</b> et les <b>colonnes</b> : types, couches (ou familles) et 🎯 portée. <b>⇄</b> change d\'axes. <b>Critère</b> : relations comptées (＋ Relations…, dont ✨ relation par chemin). <b>Sens</b> et <b>Afficher</b> (avec relations, tous, sans relation). ▾ Critères replie la zone.')},
    {s:'#cmx-bar', t:_L('🧰 Affichage'), x:_L('<b>Grouper</b> par propriétaire ou par couche (groupes repliables), <b>⇅ Tri</b>, cellule en <b>marques</b> ou en <b>nombre</b>, taille, filtres. <b>🎨 Marques</b> : couleur, forme et texte de chaque relation. Exports CSV / Excel et 📋 copie.')},
    {s:'#cmx-grid', t:_L('▦ Grille'), x:_L('Diagonale fléchée de la source vers la cible, nombre de liens en petit, Σ par ligne et par colonne. <b>Survol</b> : croix et liens ; <b>clic</b> sur une cellule : ses liens et le panneau de détail ; clic droit sur un nom : détail, commentaire, portée, masquer. Flèches du clavier et Entrée dans la grille. Les bords du coin se tirent.')},
    {s:'#cmx-status', t:_L('📊 Statut'), x:_L('Dimensions, liens, éléments sans relation masqués (<i>tout afficher</i>, <i>voir les lignes sans relation</i>) et éléments masqués à la main.')}]},
  home:{l:_L('🏠 Accueil'), steps:[
    {pre:()=>capTourHome('projet'), t:_L('🏠 Accueil'), x:_L('La page d\'accueil du projet, ouverte au chargement d\'un modèle ou d\'un projet. Tout ce qui y est saisi est enregistré dans la page (💾).')},
    {s:'#cap-view-home .hm-bar .tb-grp', t:_L('🗂 Deux espaces'), x:_L('<b>🏠 Accueil</b> : 🏠 Projet (informations). <b>💬 Revue & documents</b> (menu du même nom) : ☑ Check-lists & plans de revue, 📑 Faire relire, 📘 Rapports automatiques.')},
    {s:'#cap-view-home .hm-head', t:_L('🔷 En-tête du projet'), x:()=>capTourFmt()!=='capella'?_L('Le format et l\'outil d\'origine du modèle, son nombre d\'éléments et 🔄 Mettre à jour…, puis les <b>fichiers du projet</b> : le modèle, ses diagrammes (ou vues calculées : 🔲 Ouvrir), la validation ou la lecture (diagnostics : Voir) et le contenu par famille (structure, comportement, exigences, organisation). En bas, les vues sans données dans ce modèle.'):_L('Le modèle et ses couches, puis l\'état des <b>diagrammes</b> (.aird chargé, ou « Ajouter… ») et des <b>bibliothèques</b> : un clic sur la pastille déplie leur état (chargée, fichier absent, cibles absentes, jamais utilisée) avec « Charger le fichier… ». En bas, les vues sans données dans ce modèle.')},
    {s:'#cap-view-home .hm-taches', t:_L('🚀 Que voulez-vous faire ?'), x:_L('Six tâches courantes, chacune ouvre la bonne vue : parcourir les diagrammes, vérifier la qualité, préparer une revue, comparer deux versions, sortir un tableau Excel, produire un document. ✕ masque la section (⚙ Disposer les cartes pour la réafficher).')},
    {s:'#cap-view-home [data-a="dispo"]', t:_L('⚙ Disposer les cartes'), x:_L('Réorganisez la page comme un tableau de bord : glissez une carte par ⠿ sur une autre, ⇔ change sa largeur, ✕ la masque (＋ pour la réafficher), ↺ revient à la disposition par défaut.')},
    {s:'#cap-view-home [data-carte="fiche"]', t:_L('📝 Fiche projet'), x:_L('Objet, phase, version, responsable, équipe, notes : à remplir librement.')},
    {s:'#cap-view-home [data-carte="docs"]', t:_L('☑ Raccourcis'), x:_L('Vos check-lists et plans de revue : clic pour les ouvrir, ⧉ pour les ouvrir dans une fenêtre séparée ; <b>✚ Check-list rapide</b> en crée une tout de suite.')},
    {s:'#cap-view-home [data-carte="projet"]', t:_L('🔷 Projet'), x:()=>capTourFmt()!=='capella'?_L('Fichiers, format et outil d\'origine, diagrammes du fichier (ou vues calculées), nombre d\'éléments, dernière mise à jour du modèle (🔄 : en charger une).'):_L('Fichiers, version de Capella, diagrammes chargés (par couche ; clic sur le nom : 🔲 Diagrammes Capella), dernière mise à jour du modèle (🔄 : en charger une).')},
    {s:'#cap-v-revue', t:_L('💬 Revue & documents'), x:_L('Check-lists, plans de revue, dossiers à faire relire et rapports automatiques sont dans l\'autre espace de cette page, ouvert par le menu <b>💬 Revue & documents</b> ; il a sa propre visite (🎓 dans sa barre, ou ❓ Aide ▾ → 🎯 Visite de cette vue).')}]},
  revdoc:{l:_L('💬 Revue & documents'), steps:[
    {pre:()=>capTourHome('docs'), t:_L('💬 Revue & documents'), x:_L('L\'espace des documents du projet : <b>check-lists et plans de revue</b>, <b>dossiers à faire relire</b> (export HTML à commenter ou Word, réimport des retours) et <b>rapports automatiques</b> produits à partir du modèle. Tout est enregistré dans la page (💾) et suit un changement de langue.')},
    {s:'#cap-view-home .hm-bar .tb-grp', t:_L('🗂 Trois onglets'), x:_L('<b>☑ Check-lists & plans de revue</b> · <b>📑 Faire relire</b> · <b>📘 Rapports automatiques</b> (le nombre de documents de chaque onglet est affiché).')},
    {s:'#cap-view-home .hm-bar [data-a="rev"]', t:_L('💬 Commentaires'), x:_L('Ouvre le panneau 💬 Revue : commentaires sur les éléments et les diagrammes, vérification après une mise à jour, rapport, envoi aux relecteurs. Il a sa propre visite (🎓 dans le panneau).')},
    {pre:()=>capTourHome('docs'), s:'#cap-view-home .hm-docs-new', t:_L('✚ Créer une check-list'), x:_L('<b>☑ Nouvelle check-list</b> : choisissez « Vide (à remplir) » (curseur sur le premier point, Entrée : point suivant) ou un modèle ARCADIA (qualité, revues OA, SA, LA, PA). <b>📋 Nouveau plan de revue</b> : vide ou avec les points de contrôle d\'un modèle. <b>📂 Importer…</b> : une check-list enregistrée en .json. Le <b>⧉</b> à droite de chaque check-list l\'ouvre dans une fenêtre séparée.')},
    {s:'#cap-view-home .hm-pal', t:_L('📎 Glisser-déposer'), x:_L('Cherchez un diagramme ou un élément et glissez-le sur un point (il y est lié), sur « ✚ Point » (nouveau point lié), ou sur le périmètre d\'un plan. Clic : l\'ouvrir.')},
    {pre:()=>capTourDoc('docs'), skip:()=>!_capHome.docs.length, s:'#cap-view-home .hm-docs-i [data-a="pop"]', one:true, t:_L('⧉ Fenêtre séparée'), x:_L('Ouvre le document dans sa propre fenêtre (autre écran) : vous pouvez alors y glisser des diagrammes depuis 🔲 Diagrammes et des éléments depuis les vues.')},
    {pre:()=>capTourHome('dos'), s:'#cap-view-home .hm-docs-new [data-da="new"]', t:_L('📑 Faire relire'), x:_L('Un dossier rassemble, chapitre par chapitre, ce qu\'il faut faire relire : descriptions, diagrammes, éléments, texte libre. Il s\'exporte en page HTML à commenter ou en Word ; <b>📥 Réimporter…</b> rattache les retours à leurs blocs et les verse dans 💬 Revue.')},
    {pre:()=>capTourDoc('dos'), skip:()=>!capTourDocs('dos').length, s:'#cap-view-home .dos-ed', one:true, t:_L('🔗 Texte du modèle et clic droit'), x:_L('Un texte libre peut devenir le nom ou la description d\'un élément ou d\'un diagramme, suivi(e) quand le modèle change : glissez l\'élément sur l\'en-tête du bloc ou <b>🔗 Lier…</b>. Le <b>clic droit</b> sur un bloc ou un chapitre propose toutes les commandes (transformer, figer, insérer, convertir, dupliquer, déplacer…).')},
    {pre:()=>capTourDoc('dos'), skip:()=>!capTourDocs('dos').length, s:'#cap-view-home .dos-ed [data-da="html"], #cap-view-home .dos-ed [data-da="docx"], #cap-view-home .dos-ed [data-da="visu"]', t:_L('📤 Exports'), x:_L('<b>👁 Aperçu</b> du rendu, <b>page HTML à commenter</b> (les relecteurs commentent dans leur navigateur) ou <b>Word</b> (commentaires de Word) ; leurs retours se réimportent ici.')},
    {pre:()=>capTourHome('rap'), s:'#cap-view-home .dos-rap', t:_L('📘 Rapports automatiques'), x:()=>capDiagSy()?_L('Sur un modèle SysML ou UML : <b>🧩 Plans SysML à adapter</b> (SSS et SSDD MIL-STD-498 livrés comme modèles réglables). Les plans Capella restent proposés mais se remplissent peu sur ce format. <b>🧩 Mes modèles</b> : vos propres plans, réutilisables (.json).')
      :_L('Plans types remplis à partir du modèle (spécification boîte noire, dossier de conception boîte blanche, SSS et SSDD MIL-STD-498 pour le système ou un sous-système), puis entièrement modifiables ; <b>🧩 Mes modèles</b> : vos propres plans, réutilisables (.json).')},
    {pre:()=>capTourHome('rap'), skip:()=>capRapFormat()==='capella', s:'#cap-view-home [data-da="rap-sss"], #cap-view-home [data-da="rap-ssdd"]', t:_L('🧩 SSS / SSDD à adapter'), x:_L('Crée un modèle SSS ou SSDD pour SysML : numérotation du DID, boucles et contenus déjà réglés, sujet = système le plus probable. Adaptez-le, puis <b>▶ Générer le rapport</b>.')},
    {pre:()=>capTourHome('rap'), s:'#cap-view-home [data-da="rap-new"], #cap-view-home [data-da="rap-import"]', t:_L('✚ Nouveau modèle'), x:_L('Un modèle de rapport prérempli d\'un exemple à adapter (exemple SysML sur un modèle SysML), ou un modèle importé (.json).')},
    {pre:()=>capTourDoc('modele'), skip:()=>!capTourDocs('modele').length, s:'#cap-view-home .dos-sujet', t:_L('🎯 Sujet du rapport'), x:_L('Système ou sous-système décrit : élément englobant des boucles de premier niveau, <code>{sujet}</code> dans les titres. Pour le rapport d\'un sous-système, changez seulement le sujet (📍 Choisir…).')},
    {pre:()=>capTourDoc('modele'), skip:()=>!capTourDocs('modele','"boucle"').length, s:'#cap-view-home .dos-boucle', one:true, t:_L('🔁 Boucle « pour chaque »'), x:_L('Un chapitre répété pour chaque élément trouvé. Type <b>✨ Au choix</b> : famille (blocs, parts, fonctions, ports, exigences…), type ou stéréotype ; <b>portée</b> : tout le modèle, dans un paquetage ou un bloc, contenus dans l\'élément englobant, à son intérieur, reliés par une relation (allocate, satisfy…), atteints par un ✨ chemin. Les boucles s\'imbriquent : parts → fonctions allouées → entrées / sorties.')},
    {pre:()=>capTourDoc('modele'), skip:()=>!capTourDocs('modele','"k":"auto"').length, s:'#cap-view-home .dos-k-auto', one:true, t:_L('⚙ Contenu automatique'), x:_L('Calculé pour l\'élément de la boucle : description, diagrammes, propriétés et valeurs, liens, ports / pins / paramètres (entrées, sorties), connexions, information par chemin, tableau d\'éléments.')},
    {pre:()=>capTourDoc('modele','"type":"gen"'), skip:()=>!capTourDocs('modele','"type":"gen"').length, s:'#cap-view-home .dos-rap-cols', one:true, t:_L('▤ Colonnes au choix'), x:_L('Un tableau d\'éléments « au choix » reçoit ses colonnes : type, description, typé par, identifiant, texte, <b>attribut</b>, <b>relation</b> (satisfaite par, vérifiée par…), <b>✨ chemin</b>.')},
    {pre:()=>capTourDoc('modele'), skip:()=>!capTourDocs('modele').length, s:'#cap-view-home .hm-doc-h [data-da="rap-gen"]', t:_L('▶ Générer le rapport'), x:_L('Crée un rapport ordinaire (modifiable, exportable en HTML ou Word) ; le modèle reste intact et se régénère après une mise à jour du modèle. <b>💾 .json</b> : le réutiliser dans un autre projet.')},
    {t:_L('✅ À vous'), x:_L('Cette visite se relance par <b>🎓</b> dans la barre de 💬 Revue & documents, ou par <b>❓ Aide ▾ → 🎯 Visite de cette vue</b>. Un tutoriel pas à pas est dans l\'aide (📘 Rapports).')}]},
  chains:{l:_L('⚡ Chaînes'), steps:[
    {t:_L('⚡ Chaînes'), x:_L('Chaînes fonctionnelles, processus opérationnels et chemins physiques du modèle, avec leur diagramme.')},
    {s:'#cap-view-chains [data-cf]', t:_L('🏷 Type'), x:_L('Filtre par type de chaîne.')},
    {s:'#cap-view-chains [data-sv]', t:_L('🖼 Présentation'), x:_L('<b>▦ Diagrammes</b> : une carte dépliable par chaîne · <b>🗺 Vue Relation Map</b> : graphe interactif.')},
    {s:'#cap-view-chains [data-lf]', t:_L('🧱 Catégorie'), x:_L('Filtre par couche ARCADIA.')},
    {s:'#cap-view-chains [data-ef],#cap-view-chains [data-chsort]', t:_L('🧹 Contenu et tri'), x:_L('<b>Vides</b> : chaînes sans fonction ni échange (à compléter). Tri par nombre de fonctions.')},
    {s:'#cap-view-chains .cap-chain-legend', t:_L('🎨 Légende'), x:_L('Couleur des fonctions selon qu\'elles sont portées par un acteur, par le système ou non allouées.')},
    {s:'#cap-view-chains .cap-chx-bar', t:_L('📦 Export groupé'), x:_L('Cochez des chaînes (aucune = toutes celles affichées) puis exportez-les en <b>PDF</b>, <b>ZIP</b> d\'images PNG ou SVG, ou <b>HTML</b>. Les cases règlent le contenu (cadre, cartouche, légende, description, annexes), la liste ×1 / ×2 la résolution.')},
    {s:'#cap-view-chains .cap-chain-card', one:true, t:_L('▦ Carte de chaîne'), x:_L('Clic pour déplier le diagramme : fonctions, échanges, entrées / sorties. Le bouton 🗺 l\'ouvre dans la Relation Map.')},
    {s:'#cap-chainmap-wrap', t:_L('🗺 Vue Relation Map'), x:_L('Graphe interactif de la chaîne choisie : dispositions, zoom et export.')},
    {s:'#cap-view-chains [data-act="info"]', t:_L('ℹ Infos'), x:_L('Informations de la chaîne affichée dans le panneau de détail : type, couche, fonctions, échanges, entrées et sorties, porteurs, capacités qui l\'impliquent, description. Aussi dans chaque carte dépliée.')}]},
  compex:{l:_L('🔀 Behavior Exchange'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-compex .cap-mx-hint', t:_L('🎯 Périmètre'), x:_L('Component Exchanges de la couche PA entre Physical Components Behavior, ou entre un Behavior et un acteur (nœud) qui lui est relié. Les échanges SA et LA sont dans 🧱 System / Logical Component, les liens entre nœuds dans 🔌 Physical Link.')},
    {s:'#cap-view-compex .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>◧ Vue Blocs</b> (par défaut) : composants Behavior dessinés comme dans Capella (bleu = système, bleu clair = acteur ; ports UNSET / IN / OUT / INOUT) · <b>≡ Vue Ligne</b> : un échange par ligne · <b>▣ Vue Composant</b> : regroupé par composant · <b>▦ Matrice</b> : composant × composant · <b>🩺 Contrôles</b> : anomalies détectées.')},
    {s:'#cap-view-compex .ana-ak', t:_L('🧩 Nature (Vue Blocs)'), x:_L('Système ou acteurs (double-clic : uniquement ceux-ci), ou un composant et ses sous-composants ; « avec ports » masque les conteneurs.')},
    {s:'#cap-view-compex #cb-main', t:_L('◧ Blocs'), x:_L('Chaque composant Behavior avec ses Component Ports (UNSET plein, IN / OUT avec chevron, INOUT vide), l\'échange et le composant distant (clic : aller à son bloc) ; « ƒ n fonctions ▾ » déplie les fonctions allouées (clic : son bloc dans ƒ⇆ Functional Exchange).')},
    {s:'#cex-counter', t:_L('🔢 Compteur'), x:_L('Échanges affichés après filtres / total.')},
    {s:'#cap-view-compex .cex-dir-btn,#cex-kind-sel', t:_L('⇄ Sens et nature'), x:_L('Filtre par sens de l\'échange (orienté, inversé, bidirectionnel) et par nature (FLOW…).')},
    {s:'#cex-node-input,#cex-name-input', t:_L('🔍 Filtres'), x:_L('Par composant, ou par nom d\'échange, d\'échange fonctionnel ou d\'Exchange Item.')},
    {s:'#cex-exp-csv,#cex-exp-html,#cex-exp-html-all', t:_L('⬇ Exports'), x:_L('CSV de la vue, rapport HTML de la vue, ou rapport HTML autonome avec toutes les vues.')},
    {s:'#cex-main', t:_L('📋 Résultat'), x:_L('Clic sur un composant ou un échange pour ouvrir son détail.')}]},
  csys:{l:_L('🧱 System Component'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-csys .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>◧ Vue Blocs</b> : System Components dessinés comme dans Capella (bleu = système, bleu clair = acteur ; ports UNSET plein, IN / OUT avec chevron, INOUT vide ; clic sur un composant distant = aller à son bloc) · <b>▣ Vue Composant</b> : échanges par composant · <b>≡ Vue Ligne</b> · <b>▦ Matrice</b> · <b>🩺 Contrôles</b>.')},
    {s:'#cap-view-csys #cb-counter', t:_L('🔢 Compteur'), x:_L('Composants (ou échanges) affichés après filtres / total (SA uniquement). Les listes sont paginées par 100.')},
    {s:'#cap-view-csys .ana-ak', t:_L('🧩 Nature'), x:_L('Système ou acteurs (double-clic : uniquement ceux-ci), ou un composant et tous ses sous-composants.')},
    {s:'#cap-view-csys #cb-csv,#cap-view-csys #cb-html,#cap-view-csys #cb-html-all', t:_L('⬇ Exports'), x:_L('CSV (ports ou échanges), rapport HTML de la vue ou de toutes les vues.')},
    {s:'#cap-view-csys #cb-main', t:_L('📋 Résultat'), x:_L('Clic sur un nom pour ouvrir son détail ; clic sur un composant distant pour aller à son bloc ou à sa carte ; « ƒ n fonctions ▾ » déplie les fonctions allouées (clic : son bloc dans ƒ⇆ Functional Exchange).')}]},
  cblk:{l:_L('🧱 Logical Component'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-cblk .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>◧ Vue Blocs</b> : Logical Components dessinés comme dans Capella (bleu = système, bleu clair = acteur ; ports UNSET plein, IN / OUT avec chevron, INOUT vide ; clic sur un composant distant = aller à son bloc) · <b>▣ Vue Composant</b> : échanges par composant · <b>≡ Vue Ligne</b> · <b>▦ Matrice</b> · <b>🩺 Contrôles</b>.')},
    {s:'#cap-view-cblk #cb-counter', t:_L('🔢 Compteur'), x:_L('Composants (ou échanges) affichés après filtres / total (LA uniquement). Les listes sont paginées par 100.')},
    {s:'#cap-view-cblk .ana-ak', t:_L('🧩 Nature'), x:_L('Système ou acteurs (double-clic : uniquement ceux-ci), ou un composant et tous ses sous-composants.')},
    {s:'#cap-view-cblk #cb-csv,#cap-view-cblk #cb-html,#cap-view-cblk #cb-html-all', t:_L('⬇ Exports'), x:_L('CSV (ports ou échanges), rapport HTML de la vue ou de toutes les vues.')},
    {s:'#cap-view-cblk #cb-main', t:_L('📋 Résultat'), x:_L('Clic sur un nom pour ouvrir son détail ; clic sur un composant distant pour aller à son bloc ou à sa carte ; « ƒ n fonctions ▾ » déplie les fonctions allouées (clic : son bloc dans ƒ⇆ Functional Exchange).')}]},
  fex:{l:_L('ƒ⇆ Functional Exchange'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-fex .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>◧ Vue Blocs</b> : fonctions dessinées comme dans Capella (vert = système, bleu = acteur, gris = non allouée ; pins d\'entrée verts à gauche, de sortie orange à droite ; clic sur une fonction distante = aller à son bloc) · <b>≡ Vue Ligne</b> : un échange par ligne · <b>▣ Vue Fonction</b> : regroupé par fonction · <b>▦ Matrice</b> fonction × fonction · <b>🩺 Contrôles</b>.')},
    {s:'#cap-view-fex .ana-ak', t:_L('🧩 Allocation'), x:_L('Fonctions du système, des acteurs ou non allouées (double-clic : uniquement celles-ci), ou d\'un allocataire précis : acteur, système ou sous-système (sous-composants compris) ; en OA, entités et acteurs opérationnels.')},
    {s:'#fex-counter', t:_L('🔢 Compteur'), x:_L('Échanges (ou fonctions en Vue Blocs) affichés après filtres / total. Les listes sont paginées par 100.')},
    {s:'#cap-view-fex .fex-layer-btn', t:_L('🧱 Couche'), x:_L('Filtre par couche ARCADIA (OA, SA, LA, PA).')},
    {s:'#fex-fn-input,#fex-name-input', t:_L('🔍 Filtres'), x:_L('Par fonction, ou par nom d\'échange ou d\'Exchange Item.')},
    {s:'#fex-exp-csv,#fex-exp-html,#fex-exp-html-all', t:_L('⬇ Exports'), x:_L('CSV de la vue, rapport HTML de la vue (toutes les pages), ou rapport HTML autonome avec toutes les vues.')},
    {s:'#fex-main', t:_L('📋 Résultat'), x:_L('Clic sur une fonction ou un échange pour ouvrir son détail.')}]},
  oav:{l:_L('🟨 Operational Analysis'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-oav .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>◧ Vue Blocs</b> : activités opérationnelles dessinées comme dans Capella (blocs jaunes, interactions entrantes à gauche, sortantes à droite ; en haut, l\'entité ou l\'acteur qui porte l\'activité ; clic sur une activité distante = aller à son bloc) · <b>≡ Vue Ligne</b> · <b>▣ Vue Activité</b> · <b>▦ Matrice</b> activité × activité · <b>🩺 Contrôles</b>.')},
    {s:'#cap-view-oav .ana-ak', t:_L('🏢 Allocation'), x:_L('Activités portées par une entité, par un acteur opérationnel ou non allouées (double-clic : uniquement celles-ci), ou par une entité ou un acteur précis.')},
    {s:'#cap-view-oav #fex-fn-input,#cap-view-oav #fex-name-input', t:_L('🔍 Filtres'), x:_L('Par activité, ou par nom d\'interaction ou d\'Exchange Item.')},
    {s:'#cap-view-oav #fex-exp-csv,#cap-view-oav #fex-exp-html,#cap-view-oav #fex-exp-html-all', t:_L('⬇ Exports'), x:_L('CSV des interactions, rapport HTML de la vue ou de toutes les vues.')},
    {s:'#cap-view-oav #fex-main', t:_L('📋 Résultat'), x:_L('Clic sur une activité ou une interaction pour ouvrir son détail.')}]},
  diag:{l:_L('🔲 Diagrammes'), steps:[
    {t:_L('🔲 Diagrammes'), x:()=>!capDiagSy()?_L('Les diagrammes du projet (fichier <b>.aird</b>, à côté du .capella), dessinés comme dans Capella. Lecture seule ; clic sur un élément : son détail.')
      :capSyUml()?_L('Les diagrammes et tableaux <b>enregistrés dans le fichier</b> (Cameo, Enterprise Architect, Papyrus avec le .notation), dessinés par le lecteur d\'Arcature. Même vue que pour Capella : explorateur, carte, ℹ Infos, planches, ⧉ comparaison. Lecture seule ; clic sur un élément : son détail.')
      :capTourFmt()==='reqif'?_L('Un fichier ReqIF n\'a pas de diagrammes : ses exigences se lisent dans 🔬 📑 ReqIF (document, exigences, relations).')
      :_L('Les <b>vues calculées</b> depuis le texte SysML v2 (générale, interconnexion, états, flux d\'actions), disposées automatiquement. Même vue que pour Capella : explorateur, carte, ℹ Infos, planches, ⧉ comparaison. Clic sur un élément : son détail.')},
    {s:'#cdg-ouvrir', t:_L('📂 Ouvrir le .aird'), x:_L('Le sélecteur s\'ouvre dans le dossier du .capella (Edge / Chrome). Vous pouvez aussi déposer le .aird sur la fenêtre, ou ouvrir directement le <b>📁 Dossier du projet</b> depuis l\'écran d\'accueil : le .capella et ses diagrammes sont chargés ensemble.')},
    {s:'#cdg-infos', t:_L('ℹ Infos'), x:_L('Le panneau de détail présente le diagramme ouvert : type, couche, date de modification, description, élément représenté et éléments affichés (cliquables). Aussi par ℹ au survol d\'un diagramme de l\'explorateur.')},
    {s:'#cdg-export', t:_L('⬇ Exporter'), x:_L('Un ou plusieurs diagrammes en <b>planches</b> : en-tête, description, cartouche, annexe des éléments représentés. Les diagrammes se choisissent <b>dans la fenêtre</b> : liste à cocher par couche et type (recherche, cases de groupe), ou diagramme ouvert, affichés par le filtre, tous. PDF (sommaire, signets ; alerte si le fichier risque d\'être lourd), ZIP PNG / SVG ou rapport HTML, avec aperçu ; choisissez le format puis <b>⬇ Exporter</b>.')},
    {s:'#cdg-choix', t:_L('☑ Cases à cocher'), x:_L('Affiche les cases de l\'explorateur (un diagramme, un groupe ou tous) : la même sélection que la liste de la fenêtre ⬇ Exporter…, reprise aussi par les exports du ☷ plan.')},
    {s:'#cdg-filtre,#cdg-classement', t:_L('🔍 Filtre et classement'), x:()=>capDiagSy()?_L('Filtre par nom, genre, sigle ou origine. Classement par <b>genre › origine</b> (par défaut), genre, origine, nom ou <b>🌳 arborescence</b> (chaque diagramme sous son élément porteur).')
      :_L('Filtre par nom, type, sigle ou couche. Classement par <b>couche</b> (par défaut), couche › type de diagramme (OA › OAB…), type, nom ou <b>🌳 arborescence</b> (chaque diagramme sous son élément représenté).')},
    {s:'#cdg-liste .cdg-arbre', t:_L('🗂 Explorateur'), x:_L('Clic sur un en-tête pour replier / déplier le groupe (⊞ / ⊟ : tous). Clic sur un diagramme pour l\'ouvrir ; le diagramme ouvert est encadré.')},
    {s:'#cdg-split', t:_L('↔ Largeur'), x:_L('Glissez ce séparateur pour élargir ou réduire l\'explorateur ; double-clic : largeur d\'origine.')},
    {s:'#cdg-plan', t:_L('☷ Plan du diagramme'), x:_L('Les <b>éléments présents dans le diagramme ouvert</b>, en composition (chaque élément sous celui qui le contient dans le dessin : les ports sous leur fonction), par type, par couche, de A à Z ou en arborescence du modèle. Clic : l\'élément est centré dans le dessin et son détail s\'ouvre. <b>📋</b> copie la liste, <b>⬇ ▾</b> exporte les éléments de ce diagramme ou de tous les diagrammes (CSV ou Excel, colonnes au choix), <b>⧉</b> détache le plan dans une fenêtre séparée. ▾ replie le plan.')},
    {s:'#cdg-carte-zone', t:_L('▣ Carte'), x:_L('Vue d\'ensemble du diagramme ; clic pour s\'y déplacer. ▾ la replie, ⇲ la place dans le diagramme (⇱ la ramène ici).')},
    {s:'#cdg-hote .arcv-centre', skip:()=>capDiagSy(), pre:()=>{ if(!_capDiag.actif){ const r=capDiagReps().find(x=>x.genre!=='tableau'); if(r) capDiagOuvrirUid(r.uid); } },
     t:_L('🖼 Diagramme'), x:_L('Molette ou − / + : zoom · <b>Ajuster</b>, <b>1:1</b> · recherche dans le diagramme (Ctrl+F) · <b>Chaînes et chemins</b> : met une chaîne en évidence · <b>Filtres</b> : ports, étiquettes, catégories d\'échanges · <b>⌒ Ponts</b> : petits arcs aux croisements des liens · <b>Exporter</b> : ce diagramme seul (SVG, PNG, impression).')},
    {s:'#cdg-sy .sy-l1', skip:()=>{ if(!capDiagSy()) return true; const v=_capSyVues.cle&&capSyVue(_capSyVues.cle); return v?!!v.tableau:!capDiagReps().some(r=>r.genre!=='tableau'); }, pre:()=>{ if(capDiagSy()&&!_capSyVues.cle){ const r=capDiagReps().find(x=>x.genre!=='tableau'); if(r) capDiagOuvrirUid(r.uid); } },
     t:_L('🖼 Vue ouverte'), x:_L('Nom et origine de la vue, <b>recherche</b> dans le dessin (Ctrl+F ; Entrée : suivant), <b>◐ thème</b> du dessin (Auto, Clair, Sombre), <b>⬇ ▾</b> exports (SVG, PNG, impression ou PDF, texte), ✕ ferme la vue.')},
    {s:'#cdg-sy .sy-l2', t:_L('🧰 Affichage'), x:_L('<b>📝 Note</b> et calque de 💬 Revue, <b>⧩ filtres</b> (étiquettes des liens, compartiments, liens par genre), zoom − % + (<b>⤢</b> tout voir, <b>1:1</b>, <b>⌖</b> centrer sur l\'élément choisi, touche F), <b>▣</b> carte, <b>🖼 Visuel</b> ou <b>≡ Texte</b> (rendu textuel coloré).')},
    {s:'#cdg-sy .sy-vue-barre', t:_L('▦ Tableau, matrice ou Relation Map de Cameo'), x:_L('Cameo n\'enregistre que la définition de ses tableaux : Arcalyse les recalcule. Tri par clic sur l\'en-tête, filtre, <b>Éléments reliés seulement</b> (matrice), ⊕ / ⊖ (Relation Map), ⬇ CSV, ℹ Infos, <b>▤ Tableau</b> (ouvre ses lignes dans ▤ Tableau), <b>🗺 Relation Map</b>.')}]},
  scen:{l:_L('🎬 Scénarios'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-scen [data-scv]', t:_L('🎬 Diagramme ou contrôles'), x:_L('<b>🎬 Diagramme</b> : diagramme de séquence du scénario choisi · <b>🩺 Contrôles</b> : scénarios vides, messages sans échange, lignes de vie sans élément, scénarios hors capacité, références introuvables.')},
    {s:'#cap-view-scen [data-scl]', t:_L('🧱 Couche et type'), x:_L('Filtre par couche ARCADIA et par type : ES (Exchange Scenario), FS (Functional Scenario), OES / OAS en OA, IS (Interface Scenario).')},
    {s:'#sc-q', t:_L('🔍 Recherche'), x:_L('Par nom de scénario, de capacité ou de ligne de vie.')},
    {s:'#cap-view-scen .sc-list', t:_L('📋 Scénarios'), x:_L('Rangés par couche puis par capacité (clic sur 🎯 : détail de la capacité). Clic sur un scénario pour afficher son diagramme.')},
    {s:'#cap-view-scen .sc-scroll', t:_L('🖼 Diagramme'), x:_L('Redessiné à partir du modèle, façon Capella : lignes de vie (bleu clair = acteur, bleu = composant, vert = fonction), messages, barres d\'activation, fonctions (vert), états (gris clair) et modes (gris foncé), fragments combinés (ALT, OPT, LOOP, PAR…) avec leurs gardes, références « ref » (clic : ouvrir le scénario). Clic sur un élément : son détail. Les noms des lignes de vie restent visibles en haut au défilement.')},
    {s:'#cap-view-scen [data-sce]', t:_L('⬇ Exports'), x:_L('Image PNG, SVG, ou copie de l\'image dans le presse-papiers. − / + : zoom.')}]},
  physlink:{l:_L('🔌 Physical Link'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-physlink .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>◧ Vue Blocs</b> (par défaut) : nœuds dessinés comme dans Capella (jaune = nœud du système, bleu clair = nœud acteur ; ports physiques jaunes ; clic sur un nœud distant = aller à son bloc) · <b>≡ Vue Ligne</b>, <b>▣ Vue Composant</b>, <b>▦ Matrice</b> composant × composant et <b>🩺 Contrôles</b> des liens physiques.')},
    {s:'#cap-view-physlink .ana-ak', t:_L('🖥 Nature (Vue Blocs)'), x:_L('Nœuds du système ou nœuds acteurs (double-clic : uniquement ceux-ci), ou un nœud et ses sous-composants.')},
    {s:'#cap-view-physlink #cb-main', t:_L('◧ Blocs'), x:_L('Chaque nœud (jaune = système, bleu clair = acteur) avec ses ports physiques jaunes, le Physical Link et le nœud distant (clic : aller à son bloc).')},
    {s:'#phl-counter', t:_L('🔢 Compteur'), x:_L('Liens affichés après filtres / total.')},
    {s:'#cap-view-physlink .phl-ce-btn', t:_L('⇢ Component Exchange'), x:_L('Liens qui portent (ou non) des échanges de composants alloués.')},
    {s:'#phl-node-input,#phl-name-input', t:_L('🔍 Filtres'), x:_L('Par composant, ou par nom de lien ou d\'échange.')},
    {s:'#phl-exp-csv,#phl-exp-html,#phl-exp-html-all', t:_L('⬇ Exports'), x:_L('CSV de la vue, rapport HTML de la vue, ou rapport HTML autonome avec toutes les vues.')},
    {s:'#phl-main', t:_L('📋 Résultat'), x:_L('Clic sur un composant ou un lien pour ouvrir son détail.')}]},
  ports:{l:_L('🧩 Ports'), steps:[CAP_TOUR_FLUX,
    {s:'#cap-view-ports .phl-toggle-btn', t:_L('🖼 Présentation'), x:_L('<b>≡ Traçabilité</b> Function Port ↔ Component Port ↔ Physical Port, <b>▣ Par composant</b>, et <b>🩺 Contrôles</b> (ports non alloués, chaînes incomplètes).')},
    {s:'#prt-counter', t:_L('🔢 Compteur'), x:_L('Lignes affichées après filtres / total.')},
    {s:'#prt-q', t:_L('🔍 Recherche'), x:_L('Filtre par fonction, composant, port ou échange. La case voisine ne garde que les chaînes incomplètes.')},
    {s:'#prt-csv', t:_L('⬇ CSV'), x:_L('Exporte le tableau affiché.')},
    {s:'#prt-main', t:_L('📋 Résultat'), x:_L('Les lignes incomplètes sont signalées en couleur. Clic sur un élément pour ouvrir son détail.')}]},
  functions:{l:_L('ƒ Fonctions'), steps:[
    {t:_L('ƒ Fonctions'), x:_L('Toutes les fonctions du modèle, couche par couche : hiérarchie, allocation, traçabilité, métriques et contrôles.')},
    {s:'#cap-view-functions [data-fv]', t:_L('🖼 Présentation'), x:_L('<b>🌳 Hiérarchie</b> · <b>▤ Tableau</b> façon Excel · <b>⛓ Traçabilité</b> entre couches · <b>📊 Métriques</b> · <b>🩺 Contrôles</b> (qualité des noms, fonctions non allouées…).')},
    {s:'#cap-view-functions [data-fl]', t:_L('🧱 Couche'), x:_L('Choisit la couche ARCADIA étudiée (OA, SA, LA, PA).')},
    {s:'#ana-fn-q,#ana-fn-desc,#ana-fn-exp,#ana-fn-col', t:_L('🔍 Recherche et affichage'), x:_L('Filtre par nom ou description ; affiche les descriptions ; ⊞ / ⊟ déplient ou replient la hiérarchie.')},
    {s:'#cap-view-functions .ana-ak,#ana-fn-who', t:_L('🎯 Allocation'), x:_L('Fonctions allouées au système, à un acteur ou non allouées (clic : afficher / masquer, double-clic : uniquement celle-ci) ; la liste choisit un acteur ou un sous-système.')},
    {s:'#ana-fn-csv,#ana-fn-html', t:_L('⬇ Exports'), x:_L('<b>⬇ CSV</b> et <b>📄 Dossier fonctionnel</b> : document HTML avec une section par fonction (description, allocation, échanges, traçabilité).')},
    {s:'#cap-view-functions .phl-filter-bar + *', one:true, t:_L('📋 Résultat'), x:_L('Clic sur une fonction pour ouvrir son détail.')}]},
  get analyses(){ return {l:capTourAnaLabel(), steps:capTourAnaSteps()}; },   // visite propre à la sous-vue affichée (capAnaSub)
  diff:{l:_L('⚖ Comparaison de versions'), steps:CAP_TOUR_DIFF},
  dashboard:{l:_L('📐 Tableau de bord'), steps:[
    {t:_L('📐 Tableau de bord'), x:_L('Pages d\'indicateurs, graphiques et tableaux sur le modèle, à composer soi-même et à imprimer.')},
    {s:'#cap-view-dashboard .dash-tabs', t:_L('🗂 Pages'), x:_L('Une page par tableau de bord ; <b>＋</b> en crée une, ✎ ou double-clic la renomme.')},
    {s:'#dash-edit', t:_L('✏ Modifier'), x:_L('Passe en édition : ajouter des éléments depuis le catalogue d\'indicateurs, les configurer, déplacer et redimensionner. <b>✔ Terminer</b> pour sortir.')},
    {s:'#dash-orient,#dash-print,#dash-html', t:_L('🖨 Impression'), x:_L('Format A4 portrait ou paysage, impression, ou export en page HTML autonome.')},
    {s:'#dash-json,#dash-imp', t:_L('⬇⬆ JSON'), x:_L('Exporte ou importe la définition des tableaux de bord pour les réutiliser sur un autre modèle.')},
    {s:'#cap-view-dashboard .dash-scroll', t:_L('📐 Page'), x:_L('Les éléments du tableau de bord, calculés sur le modèle chargé.')}]}
};
/** 🚀 Bien démarrer, 1er temps (sans modèle) : où ouvrir le fichier. Terminer la visite arme la reprise (2e temps). */
var CAP_TOUR_START=[
  {t:_L('🚀 Bien démarrer'),
   x:_L('Deux temps pour bien démarrer :<br><b>1.</b> ouvrir votre modèle ;<br><b>2.</b> une fois le modèle ouvert, savoir où trouver l\'aide et les tutoriels.')},
  {s:'#cap-drop-zone', m:'empty', t:_L('1 · Ouvrir un modèle'),
   x:_L('Glissez-déposez votre fichier ou le dossier du projet n\'importe où sur la page : Capella, SysML v2 ou UML / SysML v1, le format est reconnu.<br>Le fichier est lu sur ce poste : rien n\'est envoyé.')},
  {s:'#cw-cards', m:'empty', t:_L('… ou partir de votre format'),
   x:_L('Chaque carte dit quoi ouvrir et ce que vous obtiendrez : <b>Capella</b> (le dossier du projet charge aussi le .aird et les bibliothèques), <b>SysML v2</b> (.sysml, .kpar ou un dossier de .sysml), <b>UML / SysML v1</b> (.mdzip de Cameo, .qea d\'Enterprise Architect, .uml + .notation de Papyrus, .xmi).')},
  {s:'#cw-projet', m:'empty', t:_L('… ou reprendre un projet de travail'),
   x:_L('<b>📄 Ouvrir une page de projet…</b> rouvre une page enregistrée avec 💾, même par une version précédente d\'Arcalyse (à partir de la 2.1) : vous choisissez ce qui est repris (modèle, diagrammes, revue, accueil, tableaux de bord, vues, réglages). Pensez ensuite à l\'enregistrer : elle passe dans la nouvelle version.')},
  {s:'#b-help, #cap-nav-dd', m:'empty', pre:()=>capTourHelpMenu(), t:_L('❓ Aide, en haut à droite'),
   x:_L('Le menu <b>❓ Aide ▾</b> reste accessible à tout moment, avec ou sans modèle : <b>📖 Aide complète</b> et <b>🎓 Visite guidée</b>.<br>Une fois le modèle ouvert, il propose aussi <b>🎯 Visite de cette vue</b> pour chaque vue.')},
  {m:'empty', pre:()=>capNavClose(), t:_L('À vous !'),
   x:_L('Cliquez sur <b>Terminer ✓</b>, puis ouvrez votre fichier.<br>Dès que le modèle sera chargé, la visite reprendra pour vous montrer où trouver l\'aide et les tutoriels.')}
];
/** 🚀 Bien démarrer, 2e temps (modèle chargé) : où trouver l'aide et les tutoriels. */
var CAP_TOUR_AFTER=[
  {pre:()=>capNavClose(), t:_L('✅ Modèle ouvert'),
   x:_L('Votre modèle est chargé. Voici où trouver l\'aide et les tutoriels, à tout moment.')},
  {s:'#cap-v-home', pre:()=>capNavClose(), t:_L('🏠 Accueil du projet'),
   x:_L('La vue affichée à l\'ouverture : en-tête et fiche du projet, tâches courantes, contenu, santé et revue du modèle. Revenez-y à tout moment par ce bouton.')},
  {s:'#b-help', pre:()=>capNavClose(), t:_L('❓ Aide'),
   x:_L('L\'aide et toutes les visites guidées sont regroupées dans ce menu.')},
  {s:'#cap-nav-dd', pre:()=>capTourHelpMenu(), t:_L('📚 Aide et tutoriels'),
   x:_L('<b>📖 Aide complète</b> : documentation de toutes les vues.<br><b>🎓 Visite guidée</b> : tour complet de l\'interface.<br><b>🎯 Visite de cette vue</b> : menus et commandes de la vue affichée — disponible dans chaque vue.')},
  {s:'#cap-tb-views', pre:()=>capNavClose(), t:_L('🧭 Et maintenant'),
   x:_L('Choisissez une vue dans cette barre, puis <b>❓ Aide ▾ → 🎯 Visite de cette vue</b> pour la découvrir pas à pas.')}
];
var _capTourResume=false;   // vrai : reprendre « Bien démarrer » (2e temps) au prochain chargement de modèle

var _capTour=null;   // visite en cours : {i, steps} ou null

/** Visite du panneau 💬 Revue (ce n'est pas une vue : lancée par 🎓 dans le panneau ou par ❓ Aide ▾ → 💬 Visite de la revue). */
var CAP_TOUR_REVUE=[
  {pre:()=>capTourRev('list'), t:_L('💬 Revue'), x:_L('Commentaires de revue sur le modèle et les diagrammes : qui commente quoi, criticité, statut, échéance, réponses. Ils sont enregistrés dans la page (💾).')},
  {s:'#cap-v-revue', t:_L('💬 Revue & documents'), x:_L('<b>💬 Commentaires</b> ouvre ou ferme le panneau. Le badge du menu compte les commentaires non clos ; <b>⚠ n</b> signale des commentaires à vérifier après une mise à jour du modèle.')},
  {s:'#crv-panel .crv-tabs', t:_L('🗂 Onglets'), x:_L('<b>💬 Commentaires</b> (liste, filtres) · <b>🔁 Vérifier</b> (après une mise à jour) · <b>📄 Rapport</b> · <b>⚙ Réglages</b>.')},
  {s:'#crv-panel [data-a="new"]', t:_L('✚ Nouveau commentaire'), x:_L('Sur l\'élément du panneau de détail, ou commentaire général. Seul le texte est obligatoire. On commente aussi par <b>clic droit</b> sur un élément dans les vues, depuis le <b>panneau de détail</b> (💬 à côté du nom, de la description, des attributs) et par <b>📝 Note de revue</b> sur un diagramme.')},
  {s:'#crv-panel .crv-filters', one:true, t:_L('🔍 Recherche et filtres'), x:_L('Texte, statut, criticité, personne, portée (diagramme ouvert, élément du panneau de détail, en retard, qui me sont attribués), tri. Clic sur une carte : texte complet, réponses, statut.')},
  {s:'#crv-panel [data-a="dd"]', t:_L('💾 Revue ▾'), x:_L('<b>⬇ Exporter</b> les commentaires (.json), <b>📂 Importer / fusionner</b> une revue (.json ou page de revue ciblée relue), <b>📤 Revue ciblée</b> : page HTML à faire relire par d\'autres personnes.')},
  {s:'#crv-panel [data-a="pop"]', t:_L('⧉ Fenêtre séparée'), x:_L('Ouvre le panneau dans sa propre fenêtre (par exemple sur un autre écran), liée à la page ; la fermer (ou ⧈) le ramène dans la page. Autorisez les fenêtres surgissantes.')},
  {pre:()=>capTourRev('check'), s:'#crv-body', t:_L('🔁 Vérifier'), x:_L('Après un nouveau chargement ou une 🔄 mise à jour : commentaires dont la valeur commentée a changé (avant / maintenant) ou dont l\'élément a disparu. ✔ Valider clôt le commentaire ; ↻ Garder ouvert prend la version actuelle comme référence.')},
  {pre:()=>capTourRev('report'), s:'#crv-body', t:_L('📄 Rapport'), x:_L('Synthèse statut × criticité, <b>📄 Rapport HTML</b> imprimable, <b>⬇ CSV</b>, et <b>📤 Revue ciblée</b> : les relecteurs répondent dans une page autonome, leurs réponses se réimportent ici.')},
  {pre:()=>capTourRev('cfg'), s:'#crv-body', t:_L('⚙ Réglages'), x:_L('Votre nom (auteur des commentaires), participants, champs proposés dans l\'éditeur, calque des notes sur les diagrammes, marque 💬 des éléments commentés.')},
  {pre:()=>capTourRev('list'), t:_L('✅ À vous'), x:_L('Cette visite se relance par <b>🎓</b> en haut du panneau ou par <b>❓ Aide ▾ → 💬 Visite de la revue</b>. L\'aide complète a un onglet 💬 Revue.')} ];
/** Visite de la console 📜 Scripts (ce n'est pas une vue : lancée par 🎓 dans la console ou par ❓ Aide ▾ → 📜 Visite des scripts). */
var CAP_TOUR_SCRIPTS=[
  {pre:()=>capScrToggle(true), t:_L('📜 Scripts (macros)'), x:_L('Des scripts <b>JavaScript</b> parcourent et analysent le modèle affiché par une <b>API</b> (celle d\'Arcature, en lecture seule), comme les macros de Catia Magic ou Python4Capella. Ils tournent isolés : ni page, ni fichier, ni réseau.')},
  {s:'#cap-nav-cfg', t:_L('📜 Ouvrir la console'), x:_L('<b>Alt+4</b>, menu <b>💬 Revue & documents › 📜 Scripts</b> (mode Complet) ou recherche 🔍 « Scripts ».')},
  {s:'#scr-liste', t:_L('📚 Bibliothèque'), x:_L('<b>Exemples</b> fournis (fonctions sans description, non allouées, matrice d\'allocation, statistiques, santé et contrôles, traçabilité, chaînes, exigences, qualité des noms…), scripts du <b>projet</b> et du <b>dossier partagé</b>. Choisir un script l\'affiche dans l\'éditeur.')},
  {s:'#scr-nouveau,#scr-enregistrer,#scr-supprimer,#scr-importer,#scr-exporter,#scr-dossier', t:_L('💾 Enregistrer, importer, exporter'), x:_L('<b>＋</b> nouveau script · <b>💾</b> enregistre dans le projet (gardé dans la 💾 page HTML) ou dans le dossier partagé · <b>🗑</b> supprime · <b>📂</b> importe des fichiers .js · <b>⬇</b> exporte le script affiché · <b>📁</b> dossier de scripts partagé (Chrome / Edge).')},
  {s:'#scr-code', t:_L('✏ Éditeur'), x:_L('Le script. Il voit <code>model</code>, <code>metamodel</code>, <code>analysis</code>, <code>out</code>, <code>ui</code> et <code>console</code>. Par exemple : <code>out.print(model.count())</code> affiche le nombre d\'éléments du modèle. <b>Tab</b> indente, <b>Ctrl+Entrée</b> exécute.')},
  {s:'#scr-executer,#scr-arreter,#scr-effacer', t:_L('▶ Exécuter'), x:_L('<b>▶ Exécuter</b> lance le script sur le modèle affiché (Ctrl+Entrée) ; <b>■ Arrêter</b> interrompt une boucle sans fin ; <b>⌫</b> efface la sortie.')},
  {s:'#scr-sortie', t:_L('📋 Sortie'), x:_L('<code>out.print</code> écrit une ligne, <code>out.table</code> un tableau (bouton <b>⬇ CSV</b>), <code>out.file</code> propose un fichier. Les éléments sont des <b>liens</b> : un clic ouvre le panneau de détail. Une erreur indique la ligne du script (clic : l\'éditeur s\'y place). Les questions du script (<code>ui.ask</code>, <code>ui.choose</code>…) s\'affichent ici.')},
  {s:'.scr-aide', t:_L('📖 Référence'), x:_L('La référence complète de l\'API est dans <code>docs/api/arcalyse.d.ts</code> (autocomplétion VS Code) et <code>docs/api/LISEZMOI.md</code> (recettes) ; l\'aide complète a un onglet 📜 Scripts.')},
  {t:_L('✅ À vous'), x:_L('Cette visite se relance par <b>🎓</b> dans la console ou par <b>❓ Aide ▾ → 📜 Visite des scripts</b>.')} ];
/** Visite du panneau de détail 🔎 (ce n'est pas une vue : lancée par 🎓 dans le panneau ou par ❓ Aide ▾ → 🔎 Visite du panneau de détail). */
var CAP_TOUR_DETAIL=[
  {pre:()=>capTourDetOuvrir(), t:_L('🔎 Panneau de détail'), x:_L('Tout ce que le modèle dit d\'un élément. Il s\'ouvre d\'un <b>clic sur un élément</b> dans n\'importe quelle vue (tableau, liste, diagramme, Relation Map, palette 🔍), à droite de l\'écran ; il partage cette colonne avec le panneau 💬 Revue (onglets 🔎 Propriétés / 💬 Revue en haut). Son bord gauche se tire pour l\'élargir.')},
  {pre:()=>capTourDetOuvrir(), s:'#cap-detail-content > .cap-type-badge, #cap-detail-content > h3', t:_L('🏷 En-tête'), x:_L('Type de l\'élément (et ce que ce type désigne), icône et nom. Un clic sur un nom de lien, partout dans le panneau, ouvre la fiche de cet autre élément : l\'historique ◀ ▶ permet de revenir.')},
  {s:'#cap-detail .crv-det-bar', t:_L('💬 Commenter'), x:_L('Crée un commentaire de 💬 Revue sur l\'élément, sur son nom, sa description ou un attribut (💬 à côté de chacun) : il est vérifié après une mise à jour du modèle (valeur changée, élément disparu).')},
  {s:'#cap-detail .cap-det-tabs', t:_L('🗂 Onglets'), x:_L('Le contenu est rangé en volets, avec leur nombre de sections : <b>📝 Description</b>, <b>📋 Fiche</b>, <b>🔗 Liens</b>, <b>🧭 Sémantique</b>, <b>🔲 Diagrammes</b>, <b>🔬 Analyses</b>, <b>💬 Revue</b>, <b>≡ Tout</b>. Un volet vide est masqué ; l\'onglet choisi est gardé d\'un élément à l\'autre.')},
  {pre:()=>capTourDetTab('fiche'), skip:()=>!capTourDetA('fiche'), s:'#cap-detail .cap-det-pane[data-pane="fiche"]', t:_L('📋 Fiche'), x:_L('Description (mise en forme comme dans l\'outil d\'origine) et attributs de l\'élément : identifiant, propriétés, stéréotypes et leurs valeurs pour SysML / UML.')},
  {pre:()=>capTourDetTab('liens'), skip:()=>!capTourDetA('liens'), s:'#cap-detail .cap-det-pane[data-pane="liens"]', t:_L('🔗 Liens'), x:_L('Références sortantes et entrantes (navigation inverse), propriétaire et éléments contenus, groupés par type et paginés. Clic : ouvrir l\'élément.')},
  {pre:()=>capTourDetTab('sem'), skip:()=>!capTourDetA('sem'), s:'#cap-detail .csb', t:_L('🧭 Sémantique'), x:_L('Navigateur sémantique façon Capella : <b>← éléments qui le référencent</b> · <b>élément courant</b> · <b>éléments qu\'il référence →</b>. Le filtre s\'applique aux trois colonnes ; <b>⤢</b> élargit le panneau pour les voir côte à côte ; un clic recentre sur l\'élément choisi.')},
  {pre:()=>capTourDetTab('diag'), skip:()=>!capTourDetA('diag'), s:'#cap-detail .cap-det-pane[data-pane="diag"]', t:_L('🔲 Diagrammes'), x:_L('Diagrammes où l\'élément est représenté, et ceux dont il est l\'élément représenté ; clic : ouvrir le diagramme, l\'élément mis en évidence.')},
  {pre:()=>capTourDetTab('ana'), skip:()=>!capTourDetA('ana'), s:'#cap-detail .cap-det-pane[data-pane="ana"]', t:_L('🔬 Analyses'), x:_L('Ce que les analyses savent de l\'élément : exigences, propriétés, contraintes, scénarios, statut de revue, catégories d\'échanges, bibliothèques, déploiement ; pour SysML / UML, boutons vers les vues 🧱, 🧾, 🚦, 🎯.')},
  {pre:()=>capTourDetTab('all'), s:'#cap-detail .cap-det-popb', t:_L('⧉ Fenêtre séparée'), x:_L('Ouvre le panneau dans sa propre fenêtre (autre écran) : elle suit l\'élément choisi dans la page ; la fermer le ramène à droite.')},
  {s:'#b-hist-back, #b-hist-fwd', t:_L('◀ ▶ Historique'), x:_L('Chaque élément ouvert est une étape de l\'historique : ◀ / ▶ (ou Alt+← / Alt+→) y reviennent ; clic droit sur ◀ : liste des étapes.')},
  {s:'#cap-detail-close', t:_L('× Fermer'), x:_L('Ferme le panneau ; il se rouvre au prochain clic sur un élément.')},
  {t:_L('✅ À vous'), x:_L('Cette visite se relance par <b>🎓</b> en haut du panneau ou par <b>❓ Aide ▾ → 🔎 Visite du panneau de détail</b>.')} ];
/** Visite de la fenêtre ⚙ Préférences (lancée par 🎓 dans la fenêtre ou par ❓ Aide ▾ → ⚙ Visite des préférences). */
var CAP_TOUR_PREFS=[
  {pre:()=>capTourPref('aff'), s:'#cap-pref-ov .cw-d-box', t:_L('⚙ Préférences'), x:_L('Les réglages de l\'application, rangés par rubrique ; ils sont enregistrés avec la 💾 page HTML. Le menu <b>⚙</b> de la barre donne aussi un accès rapide au niveau des menus et au style de la barre.')},
  {s:'#cap-pref-ov .cap-pref-nav', t:_L('🗂 Rubriques'), x:_L('Affichage, Thème, Suivi du fichier, Enregistrement, Interface et vues, Contrôles et nommage, Exports.')},
  {pre:()=>capTourPref('aff'), s:'#cap-pref-ov .cap-pref-main', t:_L('☰ Affichage'), x:_L('<b>Essentiel</b> (vues les plus utilisées) ou <b>Complet</b> (toutes les vues dans les menus) ; masquer les vues sans données dans le modèle ouvert ; barre en <b>icônes et textes</b> ou en <b>icônes seules</b>.')},
  {pre:()=>capTourPref('theme'), s:'#cap-pref-ov .cap-pref-main', t:_L('🎨 Thème'), x:_L('Sombre, Clair, Office 2007, Contraste ou 🎨 Personnalisé ; <b>Ajuster les couleurs…</b> modifie toutes les couleurs (fonds, textes, statuts, couches ARCADIA) en affichant le contraste.')},
  {pre:()=>capTourPref('suivi'), s:'#cap-pref-ov .cap-pref-main', t:_L('🔄 Suivi du fichier'), x:_L('Détection des nouvelles versions du .capella enregistrées par Capella (périodique, au retour dans la fenêtre) : vous êtes prévenu, rien n\'est appliqué sans validation.')},
  {pre:()=>capTourPref('save'), s:'#cap-pref-ov .cap-pref-main', t:_L('💾 Enregistrement'), x:_L('Enregistrement automatique de la page dans son fichier, seulement si quelque chose a changé, et fichier de secours avec la version précédente (Edge ou Chrome).')},
  {pre:()=>capTourPref('cfg'), s:'#cap-pref-ov .cap-pref-main', t:_L('⚙ Interface et vues'), x:_L('Un fichier .json sans le modèle, pour réutiliser vos réglages (barre, ▤ Tableau, ▦ Matrice, Relation Map, exports, thème…) avec un autre modèle ou les partager ; vous choisissez les parties.')},
  {pre:()=>capTourPref('ctl'), s:'#cap-pref-ov .cap-pref-main', t:_L('🩺 Contrôles et nommage'), x:_L('Le <b>🩺 profil de contrôles</b> (activer, gravité, seuils ; partageable) et les <b>règles de nommage</b> des fonctions (verbes métier acceptés, mots refusés).')},
  {pre:()=>capTourPref('exp'), s:'#cap-pref-ov .cap-pref-main', t:_L('⬇ Exports'), x:_L('Format des boutons ⬇ de toutes les vues : <b>Excel</b> (.xlsx) ou <b>CSV</b> ; 📗 classeur Excel de toutes les analyses.')},
  {s:'#b-prefs', t:_L('⚙ Menu de la barre'), x:_L('Accès rapide : niveau des menus, icônes seules, ⚙ Préférences….')},
  {pre:()=>capTourPref('aff'), t:_L('✅ À vous'), x:_L('Cette visite se relance par <b>🎓</b> en haut de la fenêtre ⚙ Préférences ou par <b>❓ Aide ▾ → ⚙ Visite des préférences</b>.')} ];
/**
 * Visite du panneau de détail : le garde ouvert sur l'élément affiché, sinon l'ouvre sur un élément représentatif
 * (système de la couche LA ou SA pour Capella, système probable pour SysML / UML).
 */
function capTourDetOuvrir(){
  if(!capLoaded) return;
  const det=document.getElementById('cap-detail'), box=document.getElementById('cap-detail-content');
  if(currentMode==='capella'&&det&&det.offsetWidth&&box&&box.innerHTML.trim()) return;
  if(currentMode!=='capella') capShowView(capCurrentView||'home');
  let e=null;
  try{ e=capRapFormat()==='capella'?(capDosOutils().sys('LA')||capDosOutils().sys('SA')):capRapSysteme(); }catch(_){}
  e=e||capAllElements.find(x=>x.attrs.name&&(capGetParentIndex().childrenOf[x.id]||[]).length>2);
  if(e) capOpenDetailById(e.id);
}
/** Volet du panneau de détail présent (onglet visible). @param {string} k - Clé de CAP_DET_TABS @returns {boolean} */
function capTourDetA(k){ const b=document.querySelector(`#cap-detail .cap-det-tab[data-dtab="${k}"]`); return !!b&&getComputedStyle(b).display!=='none'; }
/** Affiche un volet du panneau de détail (sans changer l'onglet retenu). @param {string} k - Clé de CAP_DET_TABS */
function capTourDetTab(k){ capTourDetOuvrir(); const box=document.getElementById('cap-detail-content'); if(box&&capTourDetA(k)||k==='all') capDetTabShow(box, k); }
/** Lance la visite du panneau de détail (modèle chargé). */
function capTourDetail(){ if(!capLoaded){ capToast(_L('Ouvrez d\'abord un modèle.'),{level:'warn'}); return; } capTourDetOuvrir(); capTourStart(CAP_TOUR_DETAIL); }
/** Visite des préférences : fenêtre ⚙ Préférences ouverte sur une rubrique. @param {string} tab - 'aff' | 'theme' | 'suivi' | 'save' | 'cfg' | 'ctl' | 'exp' */
function capTourPref(tab){ capPrefDialog(tab); }
/** Lance la visite de la fenêtre ⚙ Préférences. */
function capTourPrefs(){ capPrefDialog('aff'); capTourStart(CAP_TOUR_PREFS); }

/** Visite de la ⧉ fenêtre de comparaison des diagrammes (fenêtre séparée : la visite s'y déroule ; lancée par 🎓 dans sa barre
 * ou par ❓ Aide ▾ → ⧉ Visite de la fenêtre de comparaison). */
var CAP_TOUR_DGW=[
  {t:_L('⧉ Comparaison de diagrammes'), x:_L('Une fenêtre séparée pour afficher un second diagramme à côté de celui de 🔲 Diagrammes, par exemple sur un autre écran, et les comparer. Il n\'y en a qu\'une : chaque nouvelle demande la réutilise.')},
  {s:'#dgw-choix', t:_L('🔲 Diagramme affiché'), x:_L('Choisissez le diagramme de cette fenêtre, rangés par couche (ou par famille pour SysML / UML). Les tableaux et matrices n\'y sont pas proposés.')},
  {s:'.dgw-barre .tb-grp', t:_L('🔍 Zoom'), x:_L('<b>−</b> / <b>+</b> zooment, le pourcentage indique l\'échelle, <b>⤢ Ajuster</b> remet le diagramme entier dans la fenêtre.')},
  {s:'#dgw-zone', t:_L('🖼 Dessin'), x:_L('<b>Molette</b> : zoom autour du pointeur · <b>glisser</b> : déplacer · <b>clic sur un élément</b> : sa fiche dans le panneau de détail de la page principale.')},
  {t:_L('⧉ L\'ouvrir'), x:_L('Depuis 🔲 Diagrammes : bouton <b>⧉ Comparer</b> de la barre (diagramme ouvert), ou <b>clic droit</b> sur un diagramme de l\'explorateur ou dans le diagramme ouvert. Elle se ferme d\'elle-même quand un autre .aird ou un autre modèle est chargé. Autorisez les fenêtres surgissantes pour la page.')},
  {t:_L('✅ À vous'), x:_L('Cette visite se relance par <b>🎓</b> dans la barre de cette fenêtre ou par <b>❓ Aide ▾ → ⧉ Visite de la fenêtre de comparaison</b>.')} ];
/** Lance la visite de la fenêtre de comparaison : l'ouvre au besoin sur le diagramme ouvert dans 🔲 (sinon le premier), puis s'y déroule. */
async function capTourDgw(){
  if(!capLoaded||!capDiagReps().some(r=>r.genre!=='tableau')){ capToast(_L('Ouvrez d\'abord un modèle et ses diagrammes (🔲 Diagrammes).'),{level:'warn'}); return; }
  let w=capDgwWin();
  if(!w){ const r=capDiagReps().find(x=>x.uid===_capDiag.actif&&x.genre!=='tableau')||capDiagReps().find(x=>x.genre!=='tableau');
    await capDgwOuvrir(r.uid); w=capDgwWin(); if(!w) return; }
  w.focus(); capTourStart(CAP_TOUR_DGW, w);
}

/** Lance la visite de la console 📜 Scripts (modèle chargé). */
function capTourScripts(){ if(!capLoaded){ capToast(_L('Ouvrez d\'abord un modèle.'),{level:'warn'}); return; } capScrToggle(true); capTourStart(CAP_TOUR_SCRIPTS); }

/**
 * Visite de 💬 Revue : panneau ouvert dans la page (ramené s'il est dans sa fenêtre séparée) sur l'onglet présenté.
 * @param {string} tab - 'list' | 'check' | 'report' | 'cfg'
 */
function capTourRev(tab){ const w=capRevPop(); if(w){ w.removeEventListener('pagehide',capRevPopBack); capRevPopBack(); w.close(); } _capRevUi.dd=false; capRevToggle(true, tab); }
/** Lance la visite de 💬 Revue. */
function capTourRevue(){ capTourRev('list'); capTourStart(CAP_TOUR_REVUE); }

/**
 * Visite de 🏠 Accueil : affiche l'onglet présenté par l'étape.
 * @param {string} tab - 'projet' | 'docs' | 'dos' | 'rap'
 */
function capTourHome(tab){ Object.assign(_capHomeUi,{tab, dispo:false}); capHomeRender(); }
/**
 * Documents de 💬 Revue & documents d'une sorte (visite revdoc).
 * @param {string} k - 'dos' (dossiers à faire relire) | 'modele' (🧩 modèles de rapport)
 * @param {string} [contient] - Texte que la définition du document doit contenir (bloc présenté par l'étape)
 * @returns {object[]}
 */
function capTourDocs(k, contient){ return _capHome.dossiers.filter(d=>(k==='modele'?!!d.modele:capDosOnglet(d)==='dos')&&(!contient||JSON.stringify(d.blocs).includes(contient))); }
/**
 * Visite revdoc : affiche l'onglet de la sorte de document présentée, avec un document de cette sorte ouvert s'il y en a un.
 * @param {string} k - 'docs' | 'dos' | 'modele'
 * @param {string} [contient] - Texte que la définition du document ouvert doit contenir, si possible
 */
function capTourDoc(k, contient){
  if(k==='docs'){ capTourHome('docs'); return; }
  Object.assign(_capHomeUi,{tab:k==='modele'?'rap':'dos', dispo:false});
  const cur=capDosCur(), l=capTourDocs(k, contient);
  if(!(cur&&l.includes(cur))&&l.length) _capDosUi.cur=l[0].id;
  capHomeRender();
}

/** Format du modèle affiché, pour les textes des visites : 'capella', 'uml' (UML / SysML v1), 'sysml2' ou 'reqif'. @returns {string} */
function capTourFmt(){
  if(!(typeof capDiagSy==='function'&&capDiagSy())) return 'capella';
  const f=_capSysml.format; return f==='sysml2'?'sysml2':f==='reqif'?'reqif':'uml';
}
/** Première étape de la visite de 🔬 Analyses, hors Capella : les analyses proposées pour le format du modèle. @returns {string} '' pour Capella */
function capTourAnaIntro(){
  const f=capTourFmt(), deb=_L('Les analyses s\'ouvrent par les menus 🏗 Architecture et ✅ Vérifier (ou 🔍 Ctrl+K) ; en mode Essentiel, seules celles qui ont des données dans ce modèle y figurent. ');
  if(f==='uml') return deb+_L('Pour un modèle UML / SysML v1 : la famille 🧬 UML / SysML v1 (modèle, blocs & ports, interfaces, activités, machines à états, interactions, cas d\'utilisation, paquetages), 🧾 exigences SysML, ⇶ traçabilité par niveaux, 🔒 paramétrique & contraintes, ⚖ budgets, 💚 santé & contrôles, ⚖ comparaison de versions.');
  if(f==='sysml2') return deb+_L('Pour un modèle SysML v2 : 🧩 SysML v2 (éléments, liaisons, diagnostics), 💚 santé & contrôles, ⚖ comparaison de versions.');
  if(f==='reqif') return deb+_L('Pour un fichier ReqIF : 📑 ReqIF (document, exigences, relations, types, pièces jointes, contrôles), 💚 santé & contrôles, ⚖ comparaison de versions.');
  return '';
}


/** Clé de la vue affichée pour les visites contextuelles.
 * @returns {string} '@rm', 'revdoc' (espace 💬 Revue & documents de la vue home) ou vue Capella (capCurrentView)
 */
function capTourCtxKey(){
  if(currentMode!=='capella') return '@rm';
  if(capCurrentView==='home'&&typeof _capHomeUi!=='undefined'&&['docs','dos','rap'].includes(_capHomeUi.tab)) return 'revdoc';   // 💬 Revue & documents
  if(capCurrentView==='analyses'&&capAnaSub==='diff') return 'diff';   // ⚖ Comparaison de versions
  return capCurrentView;
}

/** Visite contextuelle de la vue affichée, si elle existe et qu'un modèle est chargé.
 * @returns {Object|null} Entrée de CAP_TOUR_VIEWS ({l, steps}) ou null
 */
function capTourCtx(){
  return capLoaded&&CAP_TOUR_VIEWS[capTourCtxKey()]||null;
}

/** @returns {Window} fenêtre où se déroule la visite en cours (la page, ou une fenêtre séparée comme ⧉ la comparaison de diagrammes) */
function capTourW(){ return _capTour&&_capTour.win&&!_capTour.win.closed?_capTour.win:window; }

/** Éléments affichés désignés par le sélecteur d'une étape.
 * @param {Object} st - Étape
 * @returns {HTMLElement[]} Éléments visibles (le premier seulement si st.one)
 */
function capTourEls(st){
  if(!st.s) return [];
  const W=capTourW(), vis=e=>{ const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&W.getComputedStyle(e).visibility!=='hidden'; };
  const L=[...W.document.querySelectorAll(st.s)].filter(vis);
  return st.one?L.slice(0,1):L;
}

/** Indique si une étape est utilisable (zone affichée, ou bulle centrée).
 * @param {Object} st - Étape
 * @returns {boolean} true si l'étape peut être montrée
 */
function capTourVisible(st){
  if(st.m==='loaded'&&!capLoaded) return false;
  if(st.m==='empty'&&capLoaded) return false;
  if(st.skip&&st.skip()) return false;   // condition propre à l'étape (ex. présentations d'une sous-vue d'analyse)
  if(!st.s||st.pre) return true;   // bulle centrée, ou zone qui apparaît après l'action préalable
  return capTourEls(st).length>0;
}

/** Lance une visite guidée depuis sa première étape.
 * @param {Object[]} [steps] - Étapes (par défaut la visite générale CAP_TOUR_STEPS)
 * @param {Window} [win] - Fenêtre où se déroule la visite (par défaut la page ; ex. ⧉ fenêtre de comparaison, qui reçoit les styles de la page)
 */
function capTourStart(steps, win){
  if(_capTour) capTourEnd();   // une visite à la fois, dans une seule fenêtre
  const W=win&&!win.closed?win:window, D=W.document;
  if(typeof capNavClose==='function') capNavClose();
  document.getElementById('help-ov')&&(document.getElementById('help-ov').style.display='none');
  if(!D.getElementById('cap-tour-spot')){
    const blk=D.createElement('div'); blk.id='cap-tour-block';
    const spot=D.createElement('div'); spot.id='cap-tour-spot';
    const pop=D.createElement('div'); pop.id='cap-tour-pop';
    D.body.append(blk,spot,pop);
    pop.addEventListener('click',e=>{
      const b=e.target.closest('[data-tour]'); if(!b) return;
      ({prev:()=>capTourGo(-1), next:()=>capTourGo(1), end:()=>capTourEnd()})[b.dataset.tour]();
    });
    D.addEventListener('keydown',capTourKey,true);
    W.addEventListener('resize',()=>{ if(_capTour&&capTourW()===W) capTourPlace(); });
    if(W!==window) W.addEventListener('pagehide',()=>{ if(_capTour&&_capTour.win===W) _capTour=null; });   // fenêtre séparée fermée pendant la visite
  }
  _capTour={i:-1, steps:Array.isArray(steps)?steps:CAP_TOUR_STEPS, win:W===window?null:W};
  ['cap-tour-block','cap-tour-spot','cap-tour-pop'].forEach(id=>D.getElementById(id).style.display='block');
  capTourGo(1);
}

/** Lance la visite de la vue affichée (ou la visite générale s'il n'y en a pas). */
function capTourStartView(){
  const v=capTourCtx();
  capTourStart(v?v.steps:CAP_TOUR_STEPS);
}

/** Passe à l'étape suivante ou précédente utilisable (les zones non affichées sont sautées).
 * @param {number} d - +1 (suivante) ou -1 (précédente)
 */
function capTourGo(d){
  if(!_capTour) return;
  const S=_capTour.steps;
  let i=_capTour.i+d;
  while(i>=0&&i<S.length&&!capTourVisible(S[i])) i+=d;
  if(i>=S.length){ const done=_capTour.onDone; capTourEnd(); if(done) done(); return; }
  if(i<0) return;
  _capTour.i=i;
  const st=S[i];
  if(st.pre){ try{ st.pre(); }catch(e){} }
  const el=capTourEls(st)[0];
  if(el&&el.scrollIntoView) el.scrollIntoView({block:'nearest',inline:'nearest'});
  capTourRenderPop();
  // Laisse le temps à l'action préalable (changement de vue) de s'afficher avant de placer le cadre
  capTourW().requestAnimationFrame(()=>capTourPlace());   // fenêtre de la visite (une fenêtre séparée peut être au premier plan)
}

/** Numéros (rang, total) de l'étape courante parmi les étapes utilisables.
 * @returns {{n:number,tot:number,first:boolean,last:boolean}} Position de l'étape courante
 */
function capTourPos(){
  const ok=_capTour.steps.map((s,j)=>j===_capTour.i||capTourVisible(s));
  const n=ok.slice(0,_capTour.i+1).filter(Boolean).length, tot=ok.filter(Boolean).length;
  return {n, tot, first:n===1, last:n===tot};
}

/** Remplit la bulle de l'étape courante (titre, texte, compteur, boutons). */
function capTourRenderPop(){
  const st=_capTour.steps[_capTour.i], p=capTourPos(), pop=capTourW().document.getElementById('cap-tour-pop');
  const x=typeof st.x==='function'?st.x():st.x;
  pop.innerHTML=_L(`<div class="ct-hd"><span class="ct-t">${st.t}</span><span class="ct-x" data-tour="end" title="Quitter la visite (Échap)">✕</span></div>
    <div class="ct-b">${x}</div>
    <div class="ct-ft"><span class="ct-n">Étape ${p.n} / ${p.tot}</span>
      <button class="tbtn" data-tour="prev"${p.first?' disabled':''}>◀ Précédent</button>
      <button class="tbtn ct-next" data-tour="next">${p.last?_L('Terminer ✓'):_L('Suivant ▶')}</button></div>`);
  pop.querySelector('.ct-next').focus({preventScroll:true});
}

/** Place le cadre clignotant sur la zone de l'étape courante et la bulle à côté (ou au centre). */
function capTourPlace(){
  if(!_capTour) return;
  const TW=capTourW(), st=_capTour.steps[_capTour.i], spot=TW.document.getElementById('cap-tour-spot'), pop=TW.document.getElementById('cap-tour-pop');
  const W=TW.innerWidth, H=TW.innerHeight, M=6, G=12;
  // Rectangle englobant toutes les zones de l'étape, limité à l'écran
  let x=Infinity, y=Infinity, x2=-Infinity, y2=-Infinity;
  capTourEls(st).forEach(e=>{ const r=e.getBoundingClientRect();
    x=Math.min(x,r.left); y=Math.min(y,r.top); x2=Math.max(x2,r.right); y2=Math.max(y2,r.bottom); });
  x=Math.max(2,x-M); y=Math.max(2,y-M); x2=Math.min(W-2,x2+M); y2=Math.min(H-2,y2+M);
  if(!(x2-x>4&&y2-y>4)){
    // Bulle centrée : cadre réduit à un point, tout l'écran est assombri
    Object.assign(spot.style,{left:W/2+'px',top:H/2+'px',width:'0px',height:'0px'}); spot.classList.add('ct-none');
    pop.style.left=Math.max(8,(W-pop.offsetWidth)/2)+'px'; pop.style.top=Math.max(8,(H-pop.offsetHeight)/2)+'px';
    return;
  }
  spot.classList.remove('ct-none');
  Object.assign(spot.style,{left:x+'px',top:y+'px',width:(x2-x)+'px',height:(y2-y)+'px'});
  // Bulle : en dessous, sinon au-dessus, sinon à droite, sinon à gauche, sinon à l'intérieur de la zone
  const pw=pop.offsetWidth, ph=pop.offsetHeight;
  let left, top;
  if(y2+G+ph<=H-8){ top=y2+G; left=x; }
  else if(y-G-ph>=8){ top=y-G-ph; left=x; }
  else if(x2+G+pw<=W-8){ left=x2+G; top=y; }
  else if(x-G-pw>=8){ left=x-G-pw; top=y; }
  else { left=x+(x2-x-pw)/2; top=y+(y2-y-ph)/2; }
  pop.style.left=Math.max(8,Math.min(left,W-pw-8))+'px';
  pop.style.top=Math.max(8,Math.min(top,H-ph-8))+'px';
}

/** Raccourcis clavier pendant la visite : ← → Entrée pour naviguer, Échap pour quitter.
 * @param {KeyboardEvent} e - Événement clavier (écouté en phase de capture)
 */
function capTourKey(e){
  if(!_capTour) return;
  const a={ArrowRight:()=>capTourGo(1), ArrowLeft:()=>capTourGo(-1), Escape:()=>capTourEnd(),
    Enter:()=>capTourW().document.querySelector('#cap-tour-pop .ct-next')?.click()}[e.key];
  if(!a) return;
  e.preventDefault(); e.stopPropagation(); a();
}

/** Quitte la visite guidée et retire la mise en évidence. */
function capTourEnd(){
  if(_capTour&&(_capTour.steps===CAP_TOUR_AFTER||_capTour.steps===CAP_TOUR_START)) capNavClose();
  const D=capTourW().document;
  _capTour=null;
  ['cap-tour-block','cap-tour-spot','cap-tour-pop'].forEach(id=>{ const el=D.getElementById(id); if(el) el.style.display='none'; });
}

/** Ouvre le menu ❓ Aide ▾ (s'il n'est pas déjà ouvert) pour l'étape qui le présente. */
function capTourHelpMenu(){
  const dd=document.getElementById('cap-nav-dd'), b=document.getElementById('b-help');
  if(b&&!(dd&&dd.style.display!=='none'&&dd.dataset.g==='help')) capNavMenu('help', b);
}

/** Lance « 🚀 Bien démarrer » : sans modèle, montre où ouvrir le fichier et arme la reprise après chargement ;
 * avec un modèle déjà chargé, passe directement au 2e temps (aide et tutoriels). */
function capTourStartHere(){
  if(capLoaded){ capShowWelcome(false); capTourStart(CAP_TOUR_AFTER); return; }
  capTourStart(CAP_TOUR_START);
  _capTour.onDone=()=>{ _capTourResume=true; };   // ✕ ou Échap : pas de reprise
}

/** Reprend « 🚀 Bien démarrer » (2e temps) après le chargement d'un modèle, si la reprise a été armée. */
function capTourResumeAfterLoad(){
  if(!_capTourResume) return;
  _capTourResume=false;
  setTimeout(()=>{ if(capLoaded&&!_capTour) capTourStart(CAP_TOUR_AFTER); }, 600);
}

// Bouton « 🚀 Bien démarrer » de l'écran d'accueil
document.getElementById('cw-start')?.addEventListener('click',ev=>{ ev.preventDefault(); ev.stopPropagation(); capTourStartHere(); });
// Lien « 🎓 Visite guidée » de l'écran d'accueil (sans déclencher l'ouverture du sélecteur de fichier)
document.getElementById('cw-tour-link')?.addEventListener('click',ev=>{ ev.preventDefault(); ev.stopPropagation(); capTourStart(); });
