/* ── 6. TABLEAU DE BORD PERSONNALISABLE ─────────────────────────────── */
/** Palette catégorielle à ordre fixe (contrôlée pour le daltonisme), déclinée pour thèmes clairs et sombres. */
const CAP_DASH_PAL={light:['#2a78d6','#eb6834','#1baf7a','#eda100','#e87ba4','#008300','#4a3aa7','#e34948'],
  dark:['#3987e5','#d95926','#199e70','#c98500','#d55181','#008300','#9085e9','#e66767']};
/** Couleurs des natures d'allocation (identiques au filtre « Allocation » de ƒ Fonctions). */
const CAP_DASH_AK={sys:'#3fb950',act:'#58a6ff',mix:'#a371f7',none:'#8b949e'};
/** Représentations proposées selon la forme de l'indicateur : [clé, libellé, largeur, hauteur par défaut]. */
const CAP_DASH_VIZ={
  n:[['kpi',_L('Indicateur chiffré'),1,1],['trend',_L('📈 Évolution (versions)'),2,2]],
  pct:[['kpi',_L('Indicateur chiffré'),1,1],['gauge',_L('Jauge'),1,2],['trend',_L('📈 Évolution (versions)'),2,2]],
  series:[['hbar',_L('Barres horizontales'),2,2],['bar',_L('Barres verticales'),2,2],['donut',_L('Anneau'),2,2],['table',_L('Tableau'),2,2],['kpi',_L('Total'),1,1]],
  multi:[['stack',_L('Barres empilées'),2,2],['group',_L('Barres groupées'),2,2],['table',_L('Tableau'),2,2]],
  table:[['table',_L('Tableau'),4,2]],
  text:[['text',_L('Texte libre'),2,1]],
  diag:[['img',_L('Image du diagramme'),2,3]],
  xlay:[['img',_L('Image'),4,3]]};
/** Libellés courts des formes d'indicateurs (badges du catalogue). */
const CAP_DASH_KIND={n:_L('nombre'),pct:'%',series:_L('répartition'),multi:_L('croisé'),table:_L('liste'),text:_L('texte'),diag:_L('diagramme'),xlay:_L('vue')};

/** Couleur de la i-ème série dans la palette du thème courant (au-delà de 8 : gris « Autres »).
 * @param {number} i - Rang de la série
 * @returns {string} Couleur hexadécimale
 */
function capDashColor(i){ const p=CAP_DASH_PAL[capIsLight()?'light':'dark']; return i<p.length?p[i]:'#8b949e'; }
/** Mots-clés cachés des indicateurs (🔍 recherche du catalogue), par préfixe de clé : partie avant le premier point,
 * ou « chk.<x> » → <x> (et ceux de « chk »), puis par clé complète d'indicateur. Jamais affichés ni traduits : synonymes
 * français ET anglais, sigles, outils.
 * Tout nouveau préfixe d'indicateur y reçoit ses mots-clés (règle 12 du CLAUDE.md). */
const CAP_DASH_MOTS={
  mdl:'modèle model éléments elements types relations complétude completeness description documentation couverture coverage',
  fn:'fonctions functions fonction function activités activities décrites décrits described allocation allouées allocated feuilles leaves profondeur depth nommage naming noms names sous-système subsystem',
  ch:'chaînes chains chaîne chain chaîne fonctionnelle functional chain processus opérationnel operational process chemin physique physical path étapes steps',
  ce:'component exchanges échanges de composants composants interfaces ports orientation sens direction kind délégation delegation',
  pl:'physical links liens physiques câbles cables câblage wiring nœuds nodes ports physiques physical ports',
  pt:'ports function ports component ports physical ports allocation de ports port allocation fp cp pp',
  tr:'traçabilité traceability réalisation realization réalisés realized couches layers transition oa sa la pa epbs justification',
  cap:'capacités capabilities capacité capability missions mission cas d\'utilisation use case scénarios acteurs actors',
  sm:'modes états states machines à états state machines transitions mode state',
  chk:'contrôles checks vérification validation erreurs errors avertissements warnings qualité quality santé health anomalies',
  rq:'exigences requirements exigence requirement reqif doors polarion couverture coverage satisfy verify spécifications specifications',
  pv:'propriétés properties pvmt valeurs values property values extensions stéréotypes stereotypes',
  dm:'données data interfaces exchange items éléments échangés classes types de données datatypes modèle de données data model',
  ct:'contraintes constraints contrainte constraint expressions règles rules',
  fex:'functional exchanges échanges fonctionnels flux flows exchange items fonctions functions operational analysis interactions',
  cb:'composants components blocs blocks system component logical component behavior exchange physical link ports',
  sc:'scénarios scenarios séquence sequence diagrammes de séquence sequence diagrams messages es is fs',
  dg:'diagrammes diagrams aird vues views sirius représentations representations',
  st:'statut status revue review progress status avancement progression draft brouillon validé',
  sante:'santé health score contrôles checks historique history qualité quality',
  var:'150% modèle 150 variantes variants variante variant variabilité variability ligne de produits product line plp filtering pure::variants purevariants pvmt critères criteria configuration configurations options',
  ec:'catégories categories catégories d\'échanges exchange categories échanges exchanges classement',
  lib:'bibliothèques libraries bibliothèque library références externes external references réutilisation reuse',
  rec:'rec rpl catalogue catalog répliques replicas réutilisation reuse patterns modèles réutilisables',
  dep:'déploiement deployment epbs configuration items ci nœuds nodes comportements behaviors hébergement',
  mx:'matrice matrix matrices croisé cross relations dsm n2',
  sy:'sysml v2 sysml2 kerml textuel textual vues views part def',
  uml:'uml sysml v1 sysml1 cameo papyrus enterprise architect rhapsody xmi blocs blocks exigences requirements activités états interactions cas d\'utilisation budgets paramétrique',
  rev:'revue review commentaires comments remarques relecture relecteurs reviewers statut criticité responsable assignee retard overdue',
  cl:'check-lists checklists check-list checklist plans de revue review plans points cochés progression avancement',
  diff:'comparaison comparison versions version diff différences differences écarts changements changes évolution delta',
  // clés complètes : mots propres à un indicateur
  'mdl.desc':'non documentés undocumented sans description fonctions composants échanges', 'mdl.descpct':'non documentés undocumented sans description',
  'mdl.diag':'aird présence presence représentés shown non dessinés', 'mdl.diagvis':'aird visibles visible masqués hidden hide filtrés filtered dessin drawing',
  'mdl.masques':'aird masqués hidden hide filtrés filtered invisibles invisible cachés présence presence', 'mdl.horsdiag':'aird présence presence orphelins absents manquants missing non dessinés',
  'rev.late':'échéance due date délai deadline'
};
/** Normalise un texte de recherche du catalogue : sans accents ni casse, « 150 % » = « 150% », espaces réduites.
 * @param {string} s - Texte
 * @returns {string} Texte normalisé
 */
function capDashNorm(s){ return capPalNorm(s).replace(/(\d)\s+%/g,'$1%').replace(/\s+/g,' '); }
/** Mots-clés cachés d'un indicateur : ceux de son préfixe, ceux des contrôles pour « chk.<x> », ceux de sa clé complète, puis
 * l'option `mots` de `add` (mots calculés : noms d'onglets…).
 * @param {object} m - Indicateur du catalogue
 * @returns {string} Mots-clés
 */
function capDashMots(m){ const p=String(m.id).split('.'), k=p[0]==='chk'&&p[1]?p[1]:p[0];
  return [CAP_DASH_MOTS[k]||'', p[0]==='chk'?CAP_DASH_MOTS.chk:'', p.length>1&&CAP_DASH_MOTS[m.id]||'', m.mots||''].join(' '); }
/** Vrai si un indicateur répond à la recherche : chaque mot tapé, dans n'importe quel ordre, se trouve dans son libellé,
 * sa catégorie, son info-bulle ou ses mots-clés cachés.
 * @param {object} m - Indicateur du catalogue
 * @param {string} q - Recherche
 * @returns {boolean}
 */
function capDashTrouve(m,q){ const mots=capDashNorm(q).trim().split(' ').filter(Boolean); if(!mots.length) return true;
  const t=capDashNorm(m.l+' '+m.g+' '+(m.d||'')+' '+capDashMots(m)); return mots.every(w=>t.includes(w)); }
/** Préfixes de clés des indicateurs calculés par les moteurs de Capella (couches ARCADIA, fonctions, échanges…), retirés
 * du catalogue pour un modèle d'un autre format. */
const CAP_DASH_CAPELLA=new Set(['fn','ch','ce','pl','pt','tr','cap','sm','chk','fex','cb','sc','dg','st','var','ec','lib','rec','dep','pv','dm','ct','rq']);
/** Indicateurs génériques de préfixe Capella-seul… ou l'inverse : clés traitées à part. */
const CAP_DASH_CAPELLA_CLES=new Set(['mdl.layer','mdl.rels']);
/**
 * Vrai si un indicateur a un sens pour le format du modèle ouvert : option `fmt` de `add` s'il la porte, sinon d'après
 * le préfixe de sa clé (« uml. » : UML / SysML v1, « sy. » : SysML v2, moteurs de Capella : Capella) ; les autres
 * (modèle, santé, revue, check-lists, comparaison, matrice…) valent pour tous.
 * @param {object} m - Indicateur
 * @param {string} f - Format (capRapFormat : 'capella', 'sysml2', 'uml', 'reqif')
 * @returns {boolean}
 */
function capDashPourFormat(m, f){
  if(m.fmt) return [].concat(m.fmt).includes(f);
  const p=String(m.id).split('.')[0];
  if(p==='uml') return f==='uml';
  if(p==='sy') return f==='sysml2';
  if(CAP_DASH_CAPELLA.has(p)||CAP_DASH_CAPELLA_CLES.has(m.id)) return f==='capella';
  return true;
}
/** Formes du catalogue sans valeur calculée (texte libre, diagramme, vue) : jamais grisées ni résumées. */
const CAP_DASH_SANS_VALEUR=new Set(['text','diag','xlay']);
/**
 * Valeur d'un indicateur déjà calculée, sans la calculer.
 * @param {object} m - Indicateur du catalogue
 * @returns {object|null|undefined} valeur, null (aucune donnée) ou undefined (pas encore calculée ; toujours pour un indicateur live)
 */
function capDashConnue(m){ const k='dv:'+m.id; return !m.live&&(k in _capAnaCache)?_capAnaCache[k]:undefined; }
/**
 * Résumé court de la valeur d'un indicateur pour le catalogue et Ctrl+K : nombre, taux, plage de taux, total — pour une
 * répartition non additive, option `resume` de `add` : 'max', 'plage' (min–max) ou 'dernier' —, lignes.
 * @param {object} m - Indicateur du catalogue
 * @param {?object} v - Valeur (capDashValue)
 * @returns {string} Résumé ('' si aucune valeur)
 */
function capDashResume(m,v){
  if(!v||CAP_DASH_SANS_VALEUR.has(m.kind)) return '';
  const nb=x=>(+x||0).toLocaleString(typeof CAP_LANG!=='undefined'&&CAP_LANG==='en'?'en-GB':'fr-FR'), somme=l=>l.reduce((s,x)=>s+(+x||0),0);
  if(m.kind==='n') return nb(v.n);
  if(m.kind==='pct') return v.v+' %';
  if(m.kind==='series'){ const c=v.cats||[]; const xs=c.map(x=>+x.v||0), a=Math.min(...xs), b=Math.max(...xs);
    if(!v.pct) return m.resume==='max'?'max '+nb(b):m.resume==='plage'?(a===b?nb(a):nb(a)+'–'+nb(b)):m.resume==='dernier'?nb(xs[xs.length-1]):'Σ '+nb(somme(xs));
    return a===b?a+' %':`${a}–${b} %`; }
  if(m.kind==='multi') return 'Σ '+nb(somme((v.series||[]).flatMap(s=>s.vals)));
  if(m.kind==='table') return _L(`${(v.rows||[]).length} ligne(s)`);
  return '';
}
/**
 * Calcule en arrière-plan, par tranches courtes (la page reste réactive), les valeurs d'indicateurs du catalogue.
 * @param {object[]} ms - Indicateurs à calculer
 * @param {Function} chaque - Appelée pour chacun (indicateur, valeur)
 * @param {Function} fin - Appelée une fois tout calculé
 * @param {Function} actif - Faux si l'affichage a disparu : le calcul s'arrête
 */
function capDashCalculerFond(ms, chaque, fin, actif){
  let i=0;
  const tranche=()=>{ if(!actif()) return; const t0=performance.now();
    while(i<ms.length&&performance.now()-t0<30){ const m=ms[i++]; chaque(m, capDashValue(m)); }
    if(i<ms.length) setTimeout(tranche, 0); else fin(); };
  setTimeout(tranche, 0);
}
/* ── 📈 Historique des indicateurs d'une version du modèle à l'autre ───────
   Un relevé des indicateurs chiffrés (nombre, taux ; hors indicateurs live) par version du modèle, gardé avec la 💾 page
   (`_capHome.indic`, comme l'historique de 💚 Santé) ; même version (clé `capSanteCle`) : relevé remplacé. */
/** Versions gardées au plus dans l'historique des indicateurs. */
const CAP_DASH_HIST_MAX=12;
/** @returns {object[]} Historique des indicateurs [{date, nom, cle, v:{clé: valeur}}], du plus ancien au plus récent */
function capDashHisto(){ return typeof _capHome!=='undefined'&&_capHome?(_capHome.indic||(_capHome.indic=[])):[]; }
/** Clé de la version du modèle affichée (gardée le temps du cache des analyses) : celle de 💚 Santé (fichier, éléments,
 * liens) complétée d'une empreinte des noms et des descriptions, pour qu'une version qui ne change que des textes compte.
 * @returns {string} Clé */
function capDashCleVersion(){
  if(_capAnaCache.dashCle) return _capAnaCache.dashCle;
  let h=0; for(const e of capAllElements){ const s=(e.attrs.name||'')+'\u0001'+(e.attrs.description||''); for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; }
  return (_capAnaCache.dashCle=capSanteCle()+'|'+(h>>>0).toString(36));
}
/**
 * Valeur d'un indicateur gardée dans l'historique : nombre ou taux, sinon null.
 * @param {object} m - Indicateur
 * @param {?object} v - Valeur
 * @returns {?number}
 */
function capDashHistoScalaire(m,v){ if(!v) return null; if(m.kind==='n') return +v.n; if(m.kind==='pct') return +v.v; return null; }
/**
 * Note le relevé de la version affichée (même version : relevé remplacé ; au plus CAP_DASH_HIST_MAX versions).
 * @param {Map<string,?number>} vals - Valeurs par clé d'indicateur
 * @returns {boolean} Vrai si l'historique a changé
 */
function capDashHistoNoter(vals){
  const H=capDashHisto(), cle=capDashCleVersion(), v={}; vals.forEach((x,k)=>{ if(x!=null&&isFinite(x)) v[k]=x; });
  const e={date:new Date().toISOString(), nom:capCurrentFileName||'', cle, v}, i=H.findIndex(x=>x.cle===cle);
  if(i>=0){ if(JSON.stringify(H[i].v)===JSON.stringify(v)) return false; e.date=H[i].date; H[i]=e; } else H.push(e);
  while(H.length>CAP_DASH_HIST_MAX) H.shift();
  if(typeof capHomeSave==='function') capHomeSave();
  return true;
}
/**
 * Calcule en arrière-plan les indicateurs chiffrés et note le relevé de la version affichée (une fois par chargement).
 * @param {Function} [apres] - Appelée si l'historique a changé (redessin)
 */
function capDashHistoPlanifier(apres){
  if(!capLoaded||_capAnaCache.dashHist) return; _capAnaCache.dashHist=1;
  const ms=capDashCatalog().filter(m=>(m.kind==='n'||m.kind==='pct')&&!m.live), vals=new Map();
  capDashCalculerFond(ms, (m,v)=>vals.set(m.id, capDashHistoScalaire(m,v)), ()=>{ if(capDashHistoNoter(vals)&&apres) apres(); }, ()=>capLoaded);
}
/**
 * Relevé de la version précédente qui porte un indicateur (la plus récente des autres versions).
 * @param {string} id - Clé de l'indicateur
 * @returns {?object} Relevé {date, nom, v} ou null
 */
function capDashPrecedent(id){ const H=capDashHisto(), cle=capDashCleVersion(); for(let i=H.length-1;i>=0;i--) if(H[i].cle!==cle&&H[i].v[id]!=null) return H[i]; return null; }
/**
 * Écart avec la version précédente, sous la valeur d'un nombre ou d'un taux (couleur selon l'objectif s'il y en a un).
 * @param {object} m - Indicateur
 * @param {number} cur - Valeur actuelle
 * @param {object} w - Élément (w.obj)
 * @returns {string} HTML ('' sans version précédente)
 */
function capDashDelta(m, cur, w){
  const p=_capDashPorteeS?null:capDashPrecedent(m.id); if(!p) return '';   // historique : tout le modèle
  const d=Math.round((cur-p.v[m.id])*10)/10, u=m.kind==='pct'?(Math.abs(d)>1?_L(' pts'):_L(' pt')):'', o=w&&w.obj;
  const mieux=!o||!d?null:m.kind==='n'?(o.sens==='max'?d<0:o.sens==='min'?d>0:null):(o.sens==='bas'?d<0:d>0);
  const c=mieux==null?'var(--c-dim)':mieux?'#3fb950':'#f85149';
  return `<span class="dash-delta" style="color:${c}" title="${capEsc(_L(`Version précédente : ${p.nom} (${capSanteDate(p.date)}) — ${p.v[m.id]}`))}">${d>0?'▲ +':d<0?'▼ ':'='}${d?(+d).toLocaleString('fr-FR')+u:''} ${_L('depuis la version précédente')}</span>`;
}
/**
 * 📈 Évolution d'un nombre ou d'un taux d'une version à l'autre (représentation « trend ») : courbe et valeurs.
 * @param {object} m - Indicateur
 * @param {number} W - Largeur
 * @param {number} H - Hauteur
 * @param {object} w - Élément (w.obj : niveaux des points d'un taux)
 * @returns {string} SVG ou message
 */
function capDashTrendDraw(m, W, H, w){
  const L=capDashHisto().filter(e=>e.v[m.id]!=null);
  if(L.length<2) return `<div class="dash-empty">${_L('Une seule version relevée : l\'évolution apparaîtra quand une autre version du modèle sera ouverte dans ce projet.')}</div>`;
  const xs=L.map(e=>e.v[m.id]), pct=m.kind==='pct', lo=pct?0:Math.min(...xs), hi=pct?100:Math.max(...xs), span=hi-lo||1, pad=22, bas=H-28;
  const X=i=>pad+i*(W-2*pad)/(L.length-1), Y=v=>12+(bas-12)*(1-(v-lo)/span), fmt=v=>(+v).toLocaleString('fr-FR')+(pct?' %':'');
  const pts=L.map((e,i)=>`${X(i).toFixed(1)},${Y(e.v[m.id]).toFixed(1)}`).join(' ');
  return `<svg width="${W}" height="${H}" role="img"><line x1="${pad}" x2="${W-pad}" y1="${bas}" y2="${bas}" stroke="var(--c-border)"/>`+
    `<polyline points="${pts}" fill="none" stroke="var(--c-accent)" stroke-width="2"/>`+
    L.map((e,i)=>{ const v=e.v[m.id], c=pct?capDashLevel(v, w&&w.obj).c:'var(--c-accent)';
      return `<g class="dash-mk"><title>${capEsc(e.nom)} — ${capSanteDate(e.date)} : ${fmt(v)}</title><circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="${c}"/>`+
        `<text x="${X(i)}" y="${Y(v)-8}" text-anchor="middle" style="font-size:10px;fill:var(--c-text)">${fmt(v)}</text>`+
        `<text x="${X(i)}" y="${bas+14}" text-anchor="middle" style="font-size:9px;fill:var(--c-dim)">${capEsc(new Date(e.date).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}))}</text></g>`; }).join('')+`</svg>`;
}
/** Indicateurs affichés au plus dans la recherche Ctrl+K du menu ☰. */
const CAP_DASH_PAL_MAX=6;
/** Indicateur demandé depuis Ctrl+K, ouvert au prochain rendu du tableau de bord (clé du catalogue, ou null). */
var _capDashPend=null;
/**
 * Section « 📐 Indicateurs » de la recherche Ctrl+K du menu ☰ (41, 67) : indicateurs du catalogue trouvés par
 * `capDashTrouve` (mots-clés cachés compris), ceux dont le libellé contient le plus de mots tapés en premier.
 * @param {string} q - Recherche
 * @returns {string} HTML ('' sans modèle, sans recherche ou sans résultat)
 */
function capDashPalHtml(q){
  if(!q||!q.trim()||typeof capLoaded==='undefined'||!capLoaded) return '';
  let l; try{ l=capDashCatalog().filter(m=>!['text','diag','xlay'].includes(m.kind)&&capDashTrouve(m,q)); }catch(e){ console.warn('Indicateurs Ctrl+K',e); return ''; }
  if(!l.length) return '';
  const mots=capDashNorm(q).trim().split(' '), vus=m=>{ const t=capDashNorm(m.l+' '+m.g); return mots.filter(w=>t.includes(w)).length; };
  l=l.map((m,i)=>({m,i,s:vus(m)})).sort((a,b)=>b.s-a.s||a.i-b.i).map(x=>x.m);
  // Valeurs des premiers (calculées au plus 150 ms, puis gardées en cache) : ceux sans données passent après, grisés
  const t0=performance.now(), val=new Map();
  l.slice(0,2*CAP_DASH_PAL_MAX).forEach(m=>{ const c=capDashConnue(m); val.set(m.id, c!==undefined||performance.now()-t0>150?c:capDashValue(m)); });
  l=l.map((m,i)=>({m,i,v:val.get(m.id)===null?1:0})).sort((a,b)=>a.v-b.v||a.i-b.i).map(x=>x.m);
  const esc=capEsc, rows=l.slice(0,CAP_DASH_PAL_MAX).map(m=>{ const v=val.get(m.id), vide=v===null, r=capDashResume(m,v);
    return `<div class="ctx-i cap-nav-it cap-pal-it${vide?' cap-pal-vide':''}" data-pal="dash" data-id="${esc(m.id)}" title="${vide?esc(_L('Aucune donnée dans ce modèle'))+' — ':''}${esc(m.d||m.l)}">`+
      `<span>📐 ${esc(m.l)}${r?` <b class="cap-pal-v">${esc(r)}</b>`:''} <span class="cap-nav-g">${esc(m.g)} · ${esc(CAP_DASH_KIND[m.kind]||'')}${vide?' · '+esc(_L('sans données')):''}</span></span></div>`; }).join('');
  return _L('<div class="cap-nav-h">📐 Indicateurs</div>')+rows+
    (l.length>CAP_DASH_PAL_MAX?_L(`<div class="cap-nav-hint">… et ${l.length-CAP_DASH_PAL_MAX} autre(s) dans le catalogue du 📐 Tableau de bord</div>`):'');
}
/**
 * Ouvre le 📐 Tableau de bord en modification, l'indicateur choisi (Ctrl+K) placé en fin de page et réglé dans le
 * panneau de gauche : ✔ Ajouter dans la grille pour le garder, Annuler sinon.
 * @param {string} id - Clé de l'indicateur
 */
function capDashOuvrirIndicateur(id){ _capDashPend=id; capShowView('dashboard'); }
/** Largeur par défaut et bornes (px) du panneau de gauche du tableau de bord (catalogue et réglages d'un élément). */
const CAP_DASH_SIDE_W={def:370, min:260, max:900};
/** Largeur du panneau de gauche : celle réglée par l'utilisateur (`_capNav.dashSideW`, 💾 page et ⚙ Interface et vues), sinon par défaut.
 * @returns {number} Largeur (px) */
function capDashSideW(){ const w=+(typeof _capNav!=='undefined'&&_capNav.dashSideW)||CAP_DASH_SIDE_W.def; return Math.max(CAP_DASH_SIDE_W.min, Math.min(CAP_DASH_SIDE_W.max, w)); }
/**
 * Poignée entre le panneau de gauche et la grille : glisser pour régler la largeur (au plus 60 % de la vue), double-clic
 * pour revenir à la largeur par défaut, ← → au clavier (Maj : par 100 px). La grille se redessine d'elle-même (ResizeObserver).
 * @param {HTMLElement} box - Conteneur de la vue
 */
function capDashSideSplit(box){
  const sp=box.querySelector('.dash-side-split'), aside=box.querySelector('.dash-side'), lay=box.querySelector('.dash-lay'); if(!sp||!aside||!lay) return;
  const borne=w=>Math.round(Math.max(CAP_DASH_SIDE_W.min, Math.min(CAP_DASH_SIDE_W.max, lay.clientWidth*0.6, w)));
  const poser=(w, garder)=>{ w=borne(w); aside.style.width=w+'px'; _capNav.dashSideW=w; if(garder) capNavSave(); };
  sp.onpointerdown=e=>{ if(e.button!==0) return; e.preventDefault(); sp.setPointerCapture(e.pointerId); sp.classList.add('on');
    const x0=e.clientX, w0=aside.getBoundingClientRect().width;
    sp.onpointermove=ev=>poser(w0+ev.clientX-x0);
    sp.onpointerup=sp.onpointercancel=()=>{ sp.onpointermove=sp.onpointerup=sp.onpointercancel=null; sp.classList.remove('on'); poser(aside.getBoundingClientRect().width, true); }; };
  sp.ondblclick=()=>{ delete _capNav.dashSideW; aside.style.width=CAP_DASH_SIDE_W.def+'px'; capNavSave(); };
  sp.onkeydown=e=>{ const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0; if(!d) return; e.preventDefault(); poser(aside.getBoundingClientRect().width+d*(e.shiftKey?100:20), true); };
}
/** Taux arrondi d'éléments vérifiant un prédicat.
 * @param {Array} arr - Population
 * @param {Function} pred - Prédicat
 * @returns {{v:number,num:number,den:number}|null} Pourcentage, numérateur, dénominateur (null si population vide)
 */
function capDashPct(arr,pred){ const den=arr.length; if(!den) return null; const oui=[], non=[]; arr.forEach(x=>{ const id=capDashIdDe(x); (pred(x)?oui:non).push(id); });
  const num=oui.length, r={v:Math.round(100*num/den),num,den}; if(oui.concat(non).some(Boolean)){ r.ids=oui.filter(Boolean); r.non=non.filter(Boolean); }   // éléments retenus : détail au clic
  return r; }
/**
 * Identifiant d'élément d'un objet compté par un indicateur (élément, fonction, échange, port… ou identifiant).
 * @param {*} x - Objet
 * @returns {string} Identifiant ('' s'il n'y en a pas)
 */
function capDashIdDe(x){ if(!x) return ''; if(typeof x==='string') return x; return x.id||x.linkId||x.$el||(x.el&&x.el.id)||''; }
/**
 * Éléments des lignes d'un contrôle 🩺 (HTML de capDiagHtml : premier élément cliquable de chaque ligne).
 * @param {string[]} items - Lignes
 * @returns {string[]} Identifiants (sans doublon)
 */
function capDashIdsItems(items){ const s=new Set(); (items||[]).forEach(h=>{ const m=String(h).match(/capOpenDetail(?:ById)?\('([^']+)'/); if(m) s.add(m[1]); }); return [...s]; }
/** Compte les éléments par clé (une ou plusieurs clés par élément) et trie par effectif décroissant.
 * @param {Array} items - Éléments
 * @param {Function} keysFn - Renvoie une clé ou un tableau de clés
 * @returns {{l:string,v:number}[]} Catégories
 */
function capDashCount(items,keysFn){
  const m=new Map(), I=new Map(); items.forEach(x=>{ let k=keysFn(x); if(!Array.isArray(k)) k=[k]; const id=capDashIdDe(x);
    k.forEach(y=>{ if(y==null||y==='') return; m.set(y,(m.get(y)||0)+1); if(id){ if(!I.has(y)) I.set(y,[]); I.get(y).push(id); } }); });
  return [...m].map(([l,v])=>I.has(l)?{l,v,ids:I.get(l)}:{l,v}).sort((a,b)=>b.v-a.v);   // éléments de chaque catégorie : détail au clic
}

/** Catalogue de tous les indicateurs disponibles pour le modèle ouvert (fonctions, chaînes, interfaces,
 * ports, traçabilité, capacités, états, contrôles). Chaque entrée : {g:groupe, id, l:libellé, kind, f:calcul, d:aide}.
 * Les valeurs sont calculées à la demande (capDashValue) et mises en cache jusqu'au prochain ↻ Recalculer.
 * @returns {object[]} Indicateurs
 */
function capDashCatalog(){
  if(_capAnaCache.dashCat) return _capAnaCache.dashCat;
  const C=[], add=(g,id,l,kind,f,d,o)=>C.push({g,id,l,kind,f,d:d||'',...(o||{})});   // o.live : valeur recalculée à chaque affichage (données hors modèle : revue, check-lists…) ; o.mots : mots-clés cachés de la recherche ; o.resume : 'max' | 'plage' | 'dernier' pour une répartition non additive (résumé du catalogue, au lieu du total) ; o.fmt : format(s) où l'indicateur a un sens (sinon d'après le préfixe de la clé, capDashPourFormat)
  const LC=k=>(CAP_LAYERS[k]||{}).color||'#8b949e';
  const F=capComputeFunctions(), layers=CAP_ANA_LAYERS.filter(k=>F.list.some(f=>f.layer===k));
  const fnsOf=k=>F.list.filter(f=>f.layer===k), leaves=fs=>fs.filter(f=>f.leaf);
  const natural=cats=>({cats,order:'natural'});
  const idsN=(ind,fs)=>ind.k==='n'?fs.map(f=>f.id):ind.k==='leaf'?leaves(fs).map(f=>f.id):undefined;   // éléments comptés d'un nombre de fonctions (détail au clic)

  // Modèle
  add(_L('Modèle'),'mdl.n',_L('Éléments du modèle'),'n',()=>({n:capAllElements.length, ids:capAllElements.map(e=>e.id)}));
  add(_L('Modèle'),'mdl.layer',_L('Éléments du modèle par couche'),'series',()=>natural([...CAP_ANA_LAYERS,'Shared'].map(k=>{ const l=capAllElements.filter(e=>e.layer===k); return {l:k==='Shared'?_L('Transverse'):k,v:l.length,c:LC(k),ids:l.map(e=>e.id)}; }).filter(x=>x.v)));
  add(_L('Modèle'),'mdl.types',_L('Types d\'éléments les plus représentés'),'series',()=>({cats:capDashCount(capAllElements,e=>capAnaHuman(e.typeName))}));
  add(_L('Modèle'),'mdl.rels',_L('Relations Capella par type'),'series',()=>{ const L=capLinksData||(capLinksData=capComputeLinks()); return {cats:CAP_LINK_SECTIONS.map(s=>({l:s.humanLabel,v:(L[s.key]||[]).length})).filter(x=>x.v).sort((a,b)=>b.v-a.v)}; });

  // Fonctions : indicateurs par couche
  const IND=[
    {k:'n', l:'nombre', kind:'n', f:fs=>fs.length},
    {k:'leaf', l:_L('feuilles'), kind:'n', f:fs=>leaves(fs).length},
    {k:'depth', l:_L('profondeur maximale'), kind:'n', f:fs=>fs.reduce((m,f)=>Math.max(m,f.depth),0)},
    {k:'desc', l:_L('taux de description'), kind:'pct', f:fs=>capDashPct(fs.filter(f=>f.parentId),f=>f.desc), d:_L('Fonctions (hors racine) ayant une description')},
    {k:'alloc', l:_L('feuilles allouées'), kind:'pct', f:fs=>capDashPct(leaves(fs),f=>f.alloc.length)},
    {k:'fe', l:_L('feuilles avec échanges'), kind:'pct', f:fs=>capDashPct(leaves(fs),f=>f.fesIn.length+f.fesOut.length)},
    {k:'trace', l:_L('feuilles tracées'), kind:'pct', f:fs=>capDashPct(leaves(fs),f=>f.realizes.length||f.realizedBy.length), d:_L('Feuilles qui réalisent ou sont réalisées par une autre couche')},
    {k:'chain', l:_L('feuilles dans une chaîne'), kind:'pct', f:fs=>capDashPct(leaves(fs),f=>f.chains.length)},
    {k:'cap', l:_L('feuilles dans une capacité'), kind:'pct', f:fs=>capDashPct(leaves(fs),f=>f.caps.length)},
    {k:'nq', l:_L('noms conformes'), kind:'pct', f:fs=>capDashPct(fs.filter(f=>f.parentId),f=>!capFnNQ(f).issues.length), d:_L('Règles de ✍ Qualité des noms')}];
  IND.forEach(ind=>add(_L('Fonctions'),'fn.L.'+ind.k,_L(`Fonctions — ${ind.l} (comparaison des couches)`),'series',()=>({pct:ind.kind==='pct',order:'natural',
    cats:layers.map(k=>{ const r=ind.f(fnsOf(k)); if(r==null) return null; return ind.kind==='pct'?{l:k,v:r.v,c:LC(k),tip:`${r.num} / ${r.den}`, ids:r.ids, non:r.non}:{l:k,v:r,c:LC(k),ids:idsN(ind,fnsOf(k))}; }).filter(Boolean)}),ind.d,ind.k==='depth'?{resume:'max'}:null));   // profondeur : résumée par son maximum
  const AKL=[['sys',_L('Système')],['act',_L('Acteurs')],['mix',_L('Système + acteur')],['none',_L('Non allouées')]];
  add(_L('Fonctions'),'fn.ak',_L('Fonctions — nature de l\'allocation des feuilles, par couche'),'multi',()=>({cats:layers,
    series:AKL.map(([x,l])=>({l,c:CAP_DASH_AK[x],vals:layers.map(k=>leaves(fnsOf(k)).filter(f=>capFnAllocKind(f)===x).length)})).filter(s=>s.vals.some(v=>v))}));
  const NQL={ing:_L('Forme en -ing en tête'),noun:_L('Nom d\'action en tête'),noverb:_L('Pas de verbe en tête'),vague:_L('Verbe vague'),case:_L('Minuscule en tête'),space:_L('Espaces superflus'),punct:_L('Ponctuation finale'),long:_L('Nom trop long'),short:_L('Un seul mot')};
  add(_L('Fonctions'),'fn.nq',_L('Fonctions — problèmes de nommage par nature'),'series',()=>({cats:capDashCount(F.list.filter(f=>f.parentId),f=>capFnNQ(f).issues.map(i=>NQL[i.code]||i.code))}));
  add(_L('Fonctions'),'fn.top',_L('Fonctions les plus connectées'),'table',()=>({cols:[_L('Couche'),'N°',_L('Fonction'),_L('Échanges')],
    rows:F.list.filter(f=>f.fesIn.length+f.fesOut.length).sort((a,b)=>(b.fesIn.length+b.fesOut.length)-(a.fesIn.length+a.fesOut.length)).slice(0,30).map(f=>[f.layer,f.num,f.name,f.fesIn.length+f.fesOut.length])}));
  layers.forEach(k=>{
    const g=_L('Fonctions ')+k;
    IND.forEach(ind=>add(g,`fn.${k}.${ind.k}`,_L(`Fonctions ${k} — ${ind.l}`),ind.kind,()=>{ const r=ind.f(fnsOf(k)); return ind.kind==='pct'?r:{n:r, ids:idsN(ind,fnsOf(k))}; },ind.d));
    add(g,`fn.${k}.ak`,_L(`Fonctions ${k} — nature de l'allocation (feuilles)`),'series',()=>natural(AKL.map(([x,l])=>{ const fs=leaves(fnsOf(k)).filter(f=>capFnAllocKind(f)===x); return {l,v:fs.length,c:CAP_DASH_AK[x],ids:fs.map(f=>f.id)}; }).filter(x=>x.v)));
    add(g,`fn.${k}.who`,_L(`Fonctions ${k} — par allocataire`),'series',()=>({cats:capDashCount(fnsOf(k),f=>f.alloc.map(a=>(a.actor?'👤 ':'')+a.name))}));
    if(k==='LA'||k==='PA') add(g,`fn.${k}.sub`,_L(`Fonctions ${k} — par sous-système`),'series',()=>({cats:capDashCount(fnsOf(k),f=>[...new Set(capFnSubsystems(f).map(p=>p.split(' › ')[0]))])}),_L('Premier niveau sous le système'));
    add(g,`fn.${k}.lvl`,_L(`Fonctions ${k} — par niveau de profondeur`),'series',()=>{ const m=new Map(); fnsOf(k).forEach(f=>{ if(!m.has(f.depth)) m.set(f.depth,[]); m.get(f.depth).push(f.id); }); return natural([...m].sort((a,b)=>a[0]-b[0]).map(([d,l])=>({l:_L('Niveau ')+d,v:l.length,ids:l}))); });
  });

  // Chaînes
  const CH=()=>capChainsData||(capChainsData=capComputeChains());
  add(_L('Chaînes'),'ch.n',_L('Nombre de chaînes'),'n',()=>({n:CH().length, ids:CH().map(c=>c.id), sub:_L(`dont ${CH().filter(capChainIsEmpty).length} vide(s)`)}));
  add(_L('Chaînes'),'ch.type',_L('Chaînes par type'),'series',()=>natural(Object.keys(CAP_CHAIN_LABELS).map(t=>{ const l=CH().filter(c=>c.type===t); return {l:CAP_CHAIN_LABELS[t],v:l.length,c:CAP_CHAIN_COLORS[t],ids:l.map(c=>c.id)}; }).filter(x=>x.v)));
  add(_L('Chaînes'),'ch.layer',_L('Chaînes par couche'),'series',()=>natural(CAP_CHAIN_LAYER_ORDER.map(k=>{ const l=CH().filter(c=>c.layer===k); return {l:k==='?'?_L('Non classées'):k,v:l.length,c:LC(k),ids:l.map(c=>c.id)}; }).filter(x=>x.v)));
  add(_L('Chaînes'),'ch.empty',_L('Chaînes vides / non vides'),'series',()=>{ const nv=CH().filter(c=>!capChainIsEmpty(c)), vi=CH().filter(capChainIsEmpty);
    return natural([{l:_L('Non vides'),v:nv.length,c:'#3fb950',ids:nv.map(c=>c.id)},{l:_L('Vides'),v:vi.length,c:'#8b949e',ids:vi.map(c=>c.id)}].filter(x=>x.v)); });
  add(_L('Chaînes'),'ch.full',_L('Chaînes non vides'),'pct',()=>capDashPct(CH(),c=>!capChainIsEmpty(c)));
  add(_L('Chaînes'),'ch.avg',_L('Étapes par chaîne (moyenne)'),'n',()=>{ const ne=CH().filter(c=>!capChainIsEmpty(c)); return ne.length?{n:+(ne.reduce((s,c)=>s+c.graph.nodes.length,0)/ne.length).toFixed(1),sub:_L('chaînes non vides')}:null; });
  add(_L('Chaînes'),'ch.kind',_L('Étapes des chaînes par nature d\'allocation'),'series',()=>{ const all=CH().flatMap(c=>c.type==='PhysicalPath'?[]:c.graph.nodes);
    return natural([['system',_L('Système'),'sys'],['actor',_L('Acteurs'),'act'],['none',_L('Non allouées'),'none']].map(([k,l,c])=>({l,v:all.filter(n=>n.kind===k).length,c:CAP_DASH_AK[c]})).filter(x=>x.v)); });
  add(_L('Chaînes'),'ch.top',_L('Chaînes les plus longues'),'table',()=>({cols:[_L('Chaîne'),'Type',_L('Couche'),_L('Étapes'),_L('Échanges')],
    rows:[...CH()].sort((a,b)=>b.graph.nodes.length-a.graph.nodes.length).slice(0,30).map(c=>[c.name,CAP_CHAIN_LABELS[c.type]||c.type,c.layer,c.graph.nodes.length,c.graph.edges.length])}));

  // Component Exchanges
  const CE=()=>_capAnaCache.dashCE||(_capAnaCache.dashCE=capComputeCompExchanges());
  const DIRL={fwd:_L('→ Orienté'),rev:_L('← Inversé'),bi:_L('⇄ Bidirectionnel'),unset:_L('? Non orienté')};
  add(_L('Component Exchanges'),'ce.n',_L('Nombre de Component Exchanges'),'n',()=>({n:CE().length, ids:CE().map(capDashIdDe)}));
  add(_L('Component Exchanges'),'ce.kind',_L('Component Exchanges par kind'),'series',()=>({cats:capDashCount(CE(),x=>x.kind||'UNSET')}));
  add(_L('Component Exchanges'),'ce.dir',_L('Sens des Component Exchanges'),'series',()=>({cats:capDashCount(CE(),x=>x.warn?_L('⚠ Incohérent'):DIRL[x.dir]||x.dir)}));
  add(_L('Component Exchanges'),'ce.layer',_L('Component Exchanges par couche'),'series',()=>natural(CAP_ANA_LAYERS.map(k=>({l:k,v:CE().filter(x=>x.layer===k).length,c:LC(k)})).filter(x=>x.v)));
  add(_L('Component Exchanges'),'ce.fe',_L('Component Exchanges avec FE alloué'),'pct',()=>capDashPct(CE(),x=>x.fes.length));
  add(_L('Component Exchanges'),'ce.orph',_L('Ports de composant orphelins'),'n',()=>({n:(CE().allPorts||[]).filter(p=>!p.connected).length,sub:_L('ComponentPort sans exchange')}));
  add(_L('Component Exchanges'),'ce.papl',_L('CE de couche PA sans Physical Link'),'n',()=>({n:CE().filter(x=>x.layer==='PA'&&x.kind!=='DELEGATION'&&!x.pls.length).length}));
  add(_L('Component Exchanges'),'ce.comp',_L('Component Exchanges par composant'),'series',()=>({cats:capDashCount(CE(),x=>[...new Set([x.src.pcName,x.tgt.pcName])])}),'',{resume:'plage'});   // un échange compte pour ses deux composants

  // Physical Links
  const PL=()=>_capAnaCache.dashPL||(_capAnaCache.dashPL=capComputePhysLinks());
  add(_L('Physical Links'),'pl.n',_L('Nombre de Physical Links'),'n',()=>({n:PL().length, ids:PL().map(capDashIdDe)}));
  add(_L('Physical Links'),'pl.layer',_L('Physical Links par couche'),'series',()=>natural(CAP_ANA_LAYERS.map(k=>({l:k,v:PL().filter(x=>x.layer===k).length,c:LC(k)})).filter(x=>x.v)));
  add(_L('Physical Links'),'pl.ce',_L('Physical Links portant un CE'),'pct',()=>capDashPct(PL(),x=>x.ces.length));
  add(_L('Physical Links'),'pl.orph',_L('Ports physiques sans lien'),'n',()=>({n:(PL().allPorts||[]).filter(p=>!p.connected).length}));
  add(_L('Physical Links'),'pl.nocp',_L('Ports physiques sans Component Port'),'n',()=>({n:(PL().allPorts||[]).filter(p=>!(p.cps||[]).length).length}));
  add(_L('Physical Links'),'pl.comp',_L('Physical Links par composant'),'series',()=>({cats:capDashCount(PL(),x=>[...new Set([x.src.pcName,x.tgt.pcName])])}),'',{resume:'plage'});

  // Ports
  const PT=()=>capComputePortLinks();
  add(_L('Ports'),'pt.fp',_L('Function Ports alloués à un Component Port'),'pct',()=>capDashPct(Object.values(PT().fps||{}),p=>p.cps.length));
  add(_L('Ports'),'pt.cp',_L('Component Ports (PA) alloués à un port physique'),'pct',()=>capDashPct(Object.values(PT().cps||{}).filter(p=>p.layer==='PA'),p=>(p.pps||[]).length));
  add(_L('Ports'),'pt.pp',_L('Ports physiques portant un Component Port'),'pct',()=>capDashPct(Object.values(PT().pps||{}),p=>p.cps.length));

  // Traçabilité
  const TR=()=>capComputeTrace(false,true), COV=()=>_capAnaCache.dashCov||(_capAnaCache.dashCov=capTraceCoverage(TR()));
  add(_L('Traçabilité'),'tr.n',_L('Liens de réalisation'),'n',()=>({n:TR().links.length}));
  add(_L('Traçabilité'),'tr.tab',_L('Couverture de traçabilité (▼ réalisés · ▲ réalisants)'),'table',()=>{ const cells=COV(), pas=[...new Set(cells.map(c=>c.hi+'→'+c.lo))];
    const used=pas.filter(p=>cells.some(c=>c.hi+'→'+c.lo===p&&c.used)); if(!used.length) return null;
    const P=(a,b)=>a.length?Math.round(100*a.length/b.length)+' %':'—';
    return {cols:[_L('Catégorie'),...used],rows:CAP_TRACE_CATS.filter(k=>cells.some(c=>c.cat===k.k&&c.used)).map(k=>[k.label,...used.map(p=>{ const c=cells.find(x=>x.cat===k.k&&x.hi+'→'+x.lo===p); return c&&c.used?`▼ ${P(c.upOk,c.upAll)} · ▲ ${P(c.loOk,c.loAll)}`:'—'; })])}; });
  try{
    const cells=COV();
    CAP_TRACE_CATS.filter(k=>cells.some(c=>c.cat===k.k&&c.used)).forEach(k=>{
      const mk=(dir,lab)=>add(_L('Traçabilité'),`tr.${dir}.${k.k}`,_L(`Traçabilité — ${k.label} : % ${lab} par passage`),'series',()=>({pct:true,order:'natural',cats:COV().filter(c=>c.cat===k.k&&c.used).map(c=>{
        const a=dir==='dn'?c.upOk:c.loOk, b=dir==='dn'?c.upAll:c.loAll; return b.length?{l:c.hi+'→'+c.lo,v:Math.round(100*a.length/b.length),tip:`${a.length} / ${b.length}`,c:LC(dir==='dn'?c.hi:c.lo)}:null; }).filter(Boolean)}),
        dir==='dn'?_L('Éléments de la couche haute réalisés par la couche basse'):_L('Éléments de la couche basse qui réalisent la couche haute'));
      mk('dn',_L('réalisés ▼')); mk('up',_L('réalisants ▲'));
    });
  }catch(e){ console.warn('Tableau de bord : traçabilité indisponible',e); }

  // Capacités & missions
  const CP=()=>capComputeCapabilities(), nonMis=()=>CP().filter(c=>c.type!=='Mission');
  add(_L('Capacités'),'cap.n',_L('Capacités et missions'),'n',()=>({n:CP().length, ids:CP().map(c=>c.id)}));
  add(_L('Capacités'),'cap.type',_L('Capacités par type'),'series',()=>({cats:capDashCount(CP(),c=>capAnaHuman(c.type))}));
  add(_L('Capacités'),'cap.layer',_L('Capacités par couche'),'series',()=>natural(CAP_ANA_LAYERS.map(k=>({l:k,v:CP().filter(c=>c.layer===k).length,c:LC(k)})).filter(x=>x.v)));
  add(_L('Capacités'),'cap.fn',_L('Capacités décrites par des fonctions ou chaînes'),'pct',()=>capDashPct(nonMis(),c=>c.fns.length||c.chains.length));
  add(_L('Capacités'),'cap.chk',_L('Contrôles des capacités'),'series',()=>({cats:[
    {l:_L('Sans fonction ni chaîne'), sev:'info', v:nonMis().filter(c=>!c.fns.length&&!c.chains.length).length},
    {l:_L('Sans acteur ni composant'), sev:'info', v:CP().filter(c=>!c.actors.length).length},
    {l:_L('Sans scénario'), sev:'info', v:nonMis().filter(c=>!c.scen.length).length},
    {l:_L('Missions sans capacité'),v:CP().filter(c=>c.type==='Mission'&&!c.exploits.length).length}].filter(x=>x.v)}));

  // Modes & états
  const SM=()=>capComputeStates(), real=sm=>sm.states.filter(s=>!s.pseudo&&!s.final);
  add(_L('Modes & états'),'sm.n',_L('Machines à états'),'n',()=>({n:SM().sms.length,ids:SM().sms.map(m=>m.id),sub:_L(`${SM().sms.reduce((s,m)=>s+real(m).length,0)} états/modes · ${SM().sms.reduce((s,m)=>s+m.trans.length,0)} transitions`)}));
  add(_L('Modes & états'),'sm.owner',_L('États et modes par machine'),'series',()=>({cats:SM().sms.map(m=>({l:m.owner&&m.owner.name?m.owner.name:m.name,v:real(m).length})).filter(x=>x.v).sort((a,b)=>b.v-a.v)}));
  add(_L('Modes & états'),'sm.chk',_L('Contrôles des machines à états'),'series',()=>{ const t={noInit:0,unreach:0,deadEnd:0,noTrig:0}; SM().sms.forEach(m=>{ const c=capStateChecks(m); Object.keys(t).forEach(k=>t[k]+=c[k].length); });
    return {cats:[{l:_L('Régions sans état initial'),v:t.noInit},{l:_L('États inatteignables'),v:t.unreach},{l:_L('États sans issue'), sev:'info', v:t.deadEnd},{l:_L('Transitions sans déclencheur'), sev:'info', v:t.noTrig}].filter(x=>x.v)}; });

  // Contrôles
  const secs=s=>({cats:capChkFilter(s).filter(x=>x.sev!=='info').map(x=>({l:x.title,v:(x.items||[]).length,ids:capDashIdsItems(x.items)})).filter(x=>x.v).sort((a,b)=>b.v-a.v)});   // 🩺 profil (14) : contrôles désactivés et ℹ exclus
  add(_L('Contrôles'),'chk.fn',_L('Contrôles des fonctions'),'series',()=>secs(capFnChecks(F,'all')));
  add(_L('Contrôles'),'chk.pt',_L('Contrôles des ports'),'series',()=>secs(capPortsDiagSections(PT())));
  add(_L('Contrôles'),'chk.ce',_L('Contrôles des Component Exchanges'),'series',()=>({cats:[
    {l:_L('Sans Functional Exchange'), sev:'info', v:CE().filter(x=>!x.fes.length).length},{l:_L('Ports orphelins'), sante:false, v:(CE().allPorts||[]).filter(p=>!p.connected).length},
    {l:_L('Orientations incohérentes'), sev:'err', sante:false, v:CE().filter(x=>x.warn).length},{l:_L('Non orientés'),v:CE().filter(x=>x.dir==='unset').length},
    {l:_L('PA sans Physical Link'), sev:'info', sante:false, v:CE().filter(x=>x.layer==='PA'&&x.kind!=='DELEGATION'&&!x.pls.length).length}].filter(x=>x.v)}));
  add(_L('Contrôles'),'chk.pl',_L('Contrôles des Physical Links'),'series',()=>({cats:[
    {l:_L('Sans Component Exchange'), sev:'info', v:PL().filter(x=>!x.ces.length).length},{l:_L('Ports physiques sans lien'),v:(PL().allPorts||[]).filter(p=>!p.connected).length},
    {l:_L('Ports physiques sans Component Port'), sev:'info', sante:false, v:(PL().allPorts||[]).filter(p=>!(p.cps||[]).length).length},{l:_L('CE (PA) non alloués'), sev:'info', v:(PL().unallocCEs||[]).length}].filter(x=>x.v)}));
  add(_L('Contrôles'),'chk.sum',_L('Synthèse des contrôles par domaine'),'series',()=>{ const tot=id=>{ const m=C.find(x=>x.id===id), v=m&&capDashValue(m); return v?v.cats.reduce((s,c)=>s+c.v,0):0; };
    return {cats:[[_L('Fonctions'),'chk.fn'],[_L('Ports'),'chk.pt'],[_L('Component Exchanges'),'chk.ce'],[_L('Physical Links'),'chk.pl'],[_L('Chaînes'),'chk.ch'],[_L('Capacités'),'cap.chk'],[_L('Modes & états'),'sm.chk'],[_L('Exigences'),'rq.chk'],[_L('Propriétés'),'pv.chk'],[_L('Données & interfaces'),'dm.chk'],[_L('Contraintes'),'ct.chk'],[_L('Catégories d\'échanges'),'chk.ec'],[_L('Bibliothèques'),'chk.lib'],[_L('REC / RPL'),'chk.rec'],[_L('Déploiement & EPBS'),'chk.dep']].map(([l,id])=>({l,v:tot(id)})).filter(x=>x.v).sort((a,b)=>b.v-a.v)}; },_L('Nombre total de constats par domaine'));

  capXtDashCatalog(add, LC);
  capFexDashCatalog(add, LC);
  capCbDashCatalog(add, LC);
  capScDashCatalog(add, LC);
  capDgDashCatalog(add, LC);
  capStDashCatalog(add, LC);   // 🔖 statut de revue Capella (68)
  capVarDashCatalog(add);   // 🎚 variantes du modèle 150 % (103)
  capSanteDashCatalog(add, LC);   // 💚 santé du modèle (69)
  capChDashCatalog(add);   // ⚡ contrôles des chaînes (70)
  capEcDashCatalog(add, LC);   // 🏷 catégories d'échanges (71)
  capLibDashCatalog(add);   // 📚 bibliothèques (72)
  capRecDashCatalog(add);   // 📦 REC / RPL (73)
  capDepDashCatalog(add);   // 🖧 déploiement & EPBS (74)
  if(typeof capSyDashCatalog==='function') capSyDashCatalog(add);   // 🧩 SysML v2 (87)
  if(typeof capMxDashCatalog==='function') capMxDashCatalog(add);   // ▦ Matrice : un indicateur par onglet (90)
  capIndDashCatalog(add);   // complétude du modèle, 💬 revue, ☑ check-lists, ⚖ comparaison (109)

  add(_L('Mise en page'),'txt',_L('Texte libre (titre, commentaire)'),'text',()=>({}));
  add(_L('Diagrammes et vues'),'diag',_L('🔲 Diagramme Capella'),'diag',()=>({}));
  add(_L('Diagrammes et vues'),'xlay',_L('⇶ Liens entre couches'),'xlay',()=>({}));
  const fmt=capRapFormat();   // indicateurs propres à un autre format retirés (UML sur un Capella, ReqIF sur un SysML…)
  return _capAnaCache.dashCat=C.filter(m=>capDashPourFormat(m, fmt));
}
/** Valeur (mise en cache) d'un indicateur du catalogue ; null si le modèle ne contient pas la donnée.
 * @param {object} m - Indicateur
 * @returns {object|null} Valeur selon sa forme
 */
function capDashValue(m){
  const k='dv:'+m.id; if(!m.live&&k in _capAnaCache) return _capAnaCache[k];
  let v=null; try{ v=m.f(); }catch(e){ console.warn('Indicateur',m.id,e); v=null; }
  if(v&&v.cats&&!v.cats.length) v=null; if(v&&v.rows&&!v.rows.length) v=null; if(v&&v.series&&!v.series.length) v=null;
  return m.live?v:(_capAnaCache[k]=v);
}

/* Rendu des représentations (SVG dessiné à la main, aux dimensions réelles du cadre) */
/** Échappe un texte et le tronque pour une étiquette de graphique.
 * @param {string} s - Texte
 * @param {number} n - Longueur maximale
 * @returns {string} Texte échappé
 */
function capDashCut(s,n){ s=String(s); return capEsc(s.length>n?s.slice(0,Math.max(1,n-1))+'…':s); }
/** Niveau d'un pourcentage : bon (≥ 90), à surveiller (≥ 50), faible.
 * Seuils réglables par élément du tableau de bord (`w.obj` : {bon, moyen, sens:'haut'|'bas'}) ; « bas » : plus le taux
 * est faible, mieux c'est (taux d'anomalies…).
 * @param {number} v - Pourcentage
 * @param {?object} [o] - Objectif de l'élément (défaut : bon ≥ 90, à surveiller ≥ 50)
 * @returns {{c:string,i:string,l:string}} Couleur, icône, libellé
 */
function capDashLevel(v,o){
  const bas=o&&o.sens==='bas', bon=o&&o.bon!=null&&o.bon!==''?+o.bon:bas?10:90, moy=o&&o.moyen!=null&&o.moyen!==''?+o.moyen:bas?50:50;
  const B={c:'#3fb950',i:'✔',l:_L('bon')}, M={c:'#d29922',i:'▲',l:_L('à surveiller')}, F={c:'#f85149',i:'✖',l:_L('faible')};
  return bas?(v<=bon?B:v<=moy?M:F):(v>=bon?B:v>=moy?M:F);
}
/**
 * Réglage de l'objectif d'un élément dans le panneau de gauche : seuils d'un taux (plus haut ou plus bas = mieux), ou
 * cible d'un nombre (au plus / au moins). Rien pour les autres formes.
 * @param {object} m - Indicateur
 * @param {object} w - Élément du tableau de bord (w.obj)
 * @returns {string} HTML (lignes du formulaire)
 */
function capDashObjHtml(m,w){
  const o=w.obj||{}, esc=capEsc, val=CAP_DASH_SANS_VALEUR.has(m.kind)?null:capDashValue(m), num=(id,v,ph)=>`<input id="${id}" type="number" min="0" class="phl-filter-input" style="width:64px" value="${v==null?'':esc(v)}" placeholder="${ph}">`;
  if(m.kind==='pct'||(m.kind==='series'&&val&&val.pct)){
    const bas=o.sens==='bas';
    return `<label>${_L('Objectif')}</label><span><select id="dash-os" class="phl-filter-input" style="width:auto"><option value="">${_L('Plus haut = mieux (défaut)')}</option><option value="haut"${o.sens==='haut'?' selected':''}>${_L('Plus haut = mieux')}</option><option value="bas"${bas?' selected':''}>${_L('Plus bas = mieux')}</option></select></span>`+
      `<label></label><span>✔ ${bas?'≤':'≥'} ${num('dash-ob',o.bon,bas?10:90)} %  ▲ ${bas?'≤':'≥'} ${num('dash-om',o.moyen,50)} %</span>`;
  }
  if(m.kind==='n') return `<label>${_L('Objectif')}</label><span><select id="dash-os" class="phl-filter-input" style="width:auto"><option value="">${_L('Aucun')}</option><option value="max"${o.sens==='max'?' selected':''}>${_L('Au plus')}</option><option value="min"${o.sens==='min'?' selected':''}>${_L('Au moins')}</option></select> ${num('dash-oc',o.cible,'')}</span>`;
  return '';
}
/**
 * Objectif d'un nombre (`w.obj` : {cible, sens:'max'|'min'}) : atteint ou non.
 * @param {number} n - Valeur
 * @param {?object} o - Objectif de l'élément
 * @returns {?{c:string,i:string,l:string}} État (null sans objectif)
 */
function capDashCible(n,o){
  if(!o||o.cible==null||o.cible===''||!['max','min'].includes(o.sens)) return null;
  const ok=o.sens==='max'?n<=+o.cible:n>=+o.cible, t=(o.sens==='max'?'≤ ':'≥ ')+(+o.cible).toLocaleString('fr-FR');
  return ok?{c:'#3fb950',i:'✔',l:_L(`objectif ${t} atteint`)}:{c:'#f85149',i:'✖',l:_L(`objectif ${t} non atteint`)};
}
/** Prépare les catégories d'une répartition : tri, limite d'affichage et regroupement en « Autres ».
 * @param {object} val - Valeur {cats, order, pct}
 * @param {object} w - Élément du tableau de bord (top, sort)
 * @returns {object[]} Catégories prêtes à dessiner
 */
function capDashCats(val,w){
  let cats=val.cats.map(c=>({...c}));
  if((w.sort||(val.order==='natural'?'natural':'value'))==='value') cats.sort((a,b)=>b.v-a.v);
  const top=+w.top||0;
  if(top&&cats.length>top){ const rest=cats.slice(top); cats=cats.slice(0,top); if(!val.pct) cats.push({l:_L(`Autres (${rest.length})`),v:rest.reduce((s,c)=>s+c.v,0),c:'#8b949e',other:true,ids:rest.some(c=>c.ids)?rest.flatMap(c=>c.ids||[]):undefined}); }
  return cats;
}
/**
 * 🔎 Éléments derrière une valeur du tableau de bord (clic sur une barre, une part, une ligne ou un chiffre) : fenêtre
 * avec la liste (taux : éléments hors critère puis comptés), filtre, ouverture d'un élément dans le panneau de détail,
 * ▤ Ouvrir dans ▤ Tableau (onglet à lignes données), 📋 Copier (élément, type, couche).
 * @param {object} w - Élément du tableau de bord
 * @param {object} m - Indicateur
 * @param {string} i - Rang de la catégorie dessinée, ou 'k' pour le chiffre
 */
function capDashDetailOuvrir(w, m, i){
  const D=_capDashDessin[w.id]; if(!D) return;
  const c=i==='k'?D.k:D[+i]; if(!c) return;
  const ok=id=>!!(capLoaded&&capGetElementById_(id)), uniq=l=>[...new Set((l||[]).filter(ok))];
  const listes=(c.non&&c.non.length?[{k:'non', l:_L('✖ Hors critère'), ids:uniq(c.non)}]:[]).concat(c.ids&&c.ids.length?[{k:'ids', l:c.non?_L('✔ Comptés'):_L('Éléments'), ids:uniq(c.ids)}]:[]).filter(x=>x.ids.length);
  if(!listes.length){ capToast(_L('Aucun élément du modèle derrière cette valeur.')); return; }
  document.querySelectorAll('.dash-drill').forEach(x=>x.remove());
  const titre=capDashTitre(w,m)+(c.l&&i!=='k'?' › '+c.l:''), esc=capEsc, st={tab:0, q:''};
  const el=document.createElement('div'); el.className='dash-drill'; el.setAttribute('role','dialog'); el.setAttribute('aria-label', titre);
  const rendre=()=>{ const L=listes[st.tab], q=capDashNorm(st.q).trim(), mots=q?q.split(' '):[];
    const els=L.ids.map(capGetElementById_).filter(e=>!mots.length||mots.every(x=>capDashNorm((e.attrs.name||'')+' '+capAnaHuman(e.typeName)+' '+(e.layer||'')).includes(x)));
    const MAX=500, ligne=e=>`<div class="dash-drill-i" data-id="${esc(e.id)}" title="${esc(_L('Ouvrir dans le panneau de détail'))}">${typeof capIcoType==='function'?capIcoType(e.typeName,13):''}<span>${esc(e.attrs.name||_L('(sans nom)'))}</span><em>${esc(capAnaHuman(e.typeName))}${e.layer&&e.layer!=='?'?' · '+esc(e.layer):''}</em></div>`;
    el.innerHTML=`<div class="dash-drill-h"><b>🔎 ${esc(titre)}</b><span style="flex:1"></span><button class="cap-lf-btn" data-x title="${_L('Fermer (Échap)')}">✕</button></div>`+
      `<div class="dash-drill-b">${listes.map((x,j)=>`<button class="cap-lf-btn${j===st.tab?' active':''}" data-t="${j}">${esc(x.l)} (${x.ids.length})</button>`).join('')}<span style="flex:1"></span>`+
      `<button class="cap-lf-btn" data-tab title="${_L('Ouvrir ces éléments dans un onglet de ▤ Tableau (colonnes, filtres, export)')}">${_L('▤ Ouvrir dans ▤ Tableau')}</button><button class="cap-lf-btn" data-cp title="${_L('Copier la liste (élément, type, couche) : à coller dans un tableur')}">${_L('📋 Copier')}</button></div>`+
      `<input class="phl-filter-input dash-drill-q" placeholder="${_L('🔍 Filtrer (nom, type, couche)…')}" value="${esc(st.q)}">`+
      `<div class="dash-drill-l">${els.slice(0,MAX).map(ligne).join('')||`<div class="ana-dim" style="padding:8px">${_L('Aucun élément.')}</div>`}${els.length>MAX?`<div class="ana-dim" style="padding:6px">${_L(`… et ${els.length-MAX} autre(s) : ▤ Ouvrir dans ▤ Tableau pour tout voir`)}</div>`:''}</div>`;
    el.querySelector('[data-x]').onclick=fermer;
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ st.tab=+b.dataset.t; rendre(); });
    el.querySelector('[data-tab]').onclick=()=>{ capDashVersTableau(titre+(listes.length>1?' — '+listes[st.tab].l.replace(/^\S+\s/,''):''), listes[st.tab].ids); fermer(); };
    el.querySelector('[data-cp]').onclick=()=>capClipCopy([[_L('Élément'), 'Type', _L('Couche')], ...els.map(e=>[e.attrs.name||'', capAnaHuman(e.typeName), e.layer||''])], ()=>capToast(_L(`✔ ${els.length} élément(s) copié(s)`)));   // texte tabulé + HTML (52)
    const champ=el.querySelector('.dash-drill-q'); champ.oninput=()=>{ st.q=champ.value; const p=champ.selectionStart; rendre(); const n=el.querySelector('.dash-drill-q'); n.focus(); n.setSelectionRange(p,p); };
    el.querySelectorAll('.dash-drill-i').forEach(x=>x.onclick=()=>{ fermer(); capOpenDetailById(x.dataset.id); }); };
  const touche=e=>{ if(e.key==='Escape'){ e.stopPropagation(); fermer(); } };
  function fermer(){ el.remove(); document.removeEventListener('keydown', touche, true); }
  document.addEventListener('keydown', touche, true);
  document.body.appendChild(el); rendre(); el.querySelector('.dash-drill-q').focus();
}
/**
 * Ouvre une liste d'éléments dans un nouvel onglet de ▤ Tableau (lignes données, types présents).
 * @param {string} nom - Nom de l'onglet
 * @param {string[]} ids - Éléments
 */
function capDashVersTableau(nom, ids){
  ids=ids.filter(id=>capGetElementById_(id)); if(!ids.length) return;
  capTableTabsEnsure(); capTableSyncToTab();
  const tab=capTableTabNew(nom.length>60?nom.slice(0,59)+'…':nom);
  Object.assign(tab, {types:[...new Set(ids.map(id=>capGetElementById_(id).typeName))], lignes:ids, source:{cle:'dash', nom, type:_L('Tableau de bord')}});
  capTableTabs.push(tab); capTableTabIdx=capTableTabs.length-1; capTableSyncFromTab(); capPage=0;
  if(capCurrentView==='table') capRenderTable(); else capNavOpen('table');
  capToast(_L(`✔ ${ids.length} élément(s) ouverts dans ▤ Tableau`));
}
/* ── 🎯 Portée d'une page : couche (ou famille) ou élément (sous-système…) ─────────────────
   Les valeurs qui portent leurs éléments (`ids`, `non`) sont recomptées sur les éléments de la portée ; les autres restent
   calculées sur tout le modèle et le disent (⊘). Rien n'est recalculé par les moteurs : la portée filtre leurs résultats. */
/** Portée de la page en cours de dessin (ensemble d'identifiants, ou null : tout le modèle). */
var _capDashPorteeS=null;
/**
 * Éléments de la portée d'une page : ceux de la couche (Capella : celle de l'élément, sinon de son premier ancêtre rangé
 * dans une couche) ou de la famille (autres formats), ou l'élément choisi,
 * tout ce qu'il contient et, pour un composant Capella, les fonctions allouées à lui, à ses sous-composants et aux
 * composants déployés sur lui (avec ce qu'elles contiennent : ports…).
 * @param {object} dash - Page {portee:{k:'couche', v} | {k:'el', id, nom}}
 * @returns {?Set<string>} Identifiants, ou null (tout le modèle, ou élément introuvable)
 */
function capDashPorteeSet(dash){
  const p=dash&&dash.portee; if(!p||!capLoaded) return null;
  const cle='dashPortee:'+JSON.stringify(p); if(_capAnaCache[cle]) return _capAnaCache[cle];
  let S=null;
  if(p.k==='couche'){ const cap=capRapFormat()==='capella', P=capGetParentIndex().parentOf, couche=e=>{   // Capella : couche du premier ancêtre rangé dans une couche (chaînes dans des fonctions…)
      if(!cap) return capGroupeExplo(e, false); for(let x=e, n=0; x&&n<60; x=capGetElementById_(P[x.id]), n++) if(CAP_ANA_LAYERS.includes(x.layer)) return x.layer; return e.layer; };
    S=new Set(capAllElements.filter(e=>couche(e)===p.v).map(e=>e.id)); }
  else if(p.k==='el'&&capGetElementById_(p.id)){
    const C=capGetParentIndex().childrenOf; S=new Set();
    const ajout=id=>{ const pile=[id]; while(pile.length){ const x=pile.pop(); if(S.has(x)) continue; S.add(x); (C[x]||[]).forEach(k=>pile.push(k)); } };
    ajout(p.id);
    if(capRapFormat()==='capella'&&typeof capRapFonctionsDe==='function') capRapFonctionsDe(p.id, capComputeFunctions()).forEach(ajout);
  }
  return (_capAnaCache[cle]=S);
}
/** Libellé de la portée d'une page. @param {object} dash - Page @returns {string} Libellé ('' : tout le modèle) */
function capDashPorteeLib(dash){ const p=dash&&dash.portee; return !p?'':p.k==='couche'?p.v:(p.nom||p.id); }
/**
 * Valeur d'un indicateur restreinte à une portée : nombres, taux et répartitions recomptés sur leurs éléments ; une
 * valeur sans éléments reste celle de tout le modèle, marquée `global`.
 * @param {object} m - Indicateur
 * @param {?object} v - Valeur sur tout le modèle
 * @param {?Set<string>} S - Portée (null : aucune)
 * @returns {?object} Valeur (null si plus rien dans la portée)
 */
function capDashRestreindre(m, v, S){
  if(!v||!S||CAP_DASH_SANS_VALEUR.has(m.kind)) return v;
  const f=l=>(l||[]).filter(id=>S.has(id)), porte=x=>x&&typeof x==='object'&&(x.ids||x.non);
  const taux=(c,a,b)=>{ const den=a.length+b.length; return den?Object.assign({}, c, {v:Math.round(100*a.length/den), num:a.length, den, ids:a, non:b}):null; };
  if(m.kind==='n') return porte(v)?Object.assign({}, v, {n:f(v.ids).length, ids:f(v.ids), sub:''}):Object.assign({}, v, {global:true});
  if(m.kind==='pct') return porte(v)?taux(v, f(v.ids), f(v.non)):Object.assign({}, v, {global:true});
  if(m.kind==='series'){ if(!(v.cats||[]).some(porte)) return Object.assign({}, v, {global:true});
    const cats=v.cats.map(c=>{ if(!porte(c)) return null; if(v.pct){ const r=taux(c, f(c.ids), f(c.non)); return r&&Object.assign(r, {tip:`${r.num} / ${r.den}`}); }
      const a=f(c.ids); return a.length?Object.assign({}, c, {v:a.length, ids:a}):null; }).filter(Boolean);
    return cats.length?Object.assign({}, v, {cats}):null; }
  return Object.assign({}, v, {global:true});
}
/**
 * Valeur d'un indicateur pour une page (portée appliquée).
 * @param {object} m - Indicateur
 * @param {object} [dash] - Page (défaut : la portée de la page en cours de dessin)
 * @returns {?object} Valeur
 */
function capDashValeurPage(m, dash){ return capDashRestreindre(m, capDashValue(m), dash?capDashPorteeSet(dash):_capDashPorteeS); }
/**
 * Liste « 🎯 Portée » de la barre du tableau de bord : tout le modèle, chaque couche (ou famille), l'élément choisi,
 * « Choisir un élément… ».
 * @param {object} dash - Page
 * @returns {string} HTML
 */
function capDashPorteeSelect(dash){
  const p=dash.portee, esc=capEsc, G=capGroupesExplo().filter(g=>capAllElements.some(e=>capGroupeExplo(e)===g.k));
  return `<label class="dash-portee" title="${_L('Limiter les indicateurs de cette page à une couche, une famille ou un élément (sous-système…) et à ce qu\'il contient ; ⊘ : indicateur calculé sur tout le modèle')}">🎯 <select id="dash-portee" class="phl-filter-input" style="width:auto">`+
    `<option value="">${_L('Tout le modèle')}</option>`+G.map(g=>`<option value="c:${esc(g.k)}"${p&&p.k==='couche'&&p.v===g.k?' selected':''}>${esc(g.label||g.court)}</option>`).join('')+
    (p&&p.k==='el'?`<option value="el" selected>◆ ${esc(p.nom||p.id)}</option>`:'')+`<option value="choisir">${_L('◆ Choisir un élément…')}</option></select></label>`;
}
/** Catégories dessinées par élément du tableau de bord (clé de l'élément → catégories, ou {kpi} pour un chiffre) : le clic
 * sur une marque les relit pour ouvrir la liste de ses éléments (capDashDetailOuvrir). */
var _capDashDessin={};
/**
 * Attributs d'une marque cliquable (catégorie qui porte des éléments).
 * @param {object} w - Élément du tableau de bord
 * @param {object} c - Catégorie dessinée
 * @param {number|string} i - Rang dans les catégories dessinées, ou 'k' pour un chiffre
 * @returns {string} Attributs (vide si rien à détailler)
 */
function capDashClic(w,c,i){ return c&&((c.ids&&c.ids.length)||(c.non&&c.non.length))?` data-dash-i="${i}" data-dash-w="${capEsc(w.id||'')}" tabindex="0" role="button"`:''; }
/** Dessine le contenu d'un élément du tableau de bord.
 * @param {object} w - Élément {m, v, top, sort, txt}
 * @param {object} m - Indicateur du catalogue (ou undefined)
 * @param {number} W - Largeur disponible (px)
 * @param {number} H - Hauteur disponible (px)
 * @returns {string} HTML / SVG
 */
function capDashDraw(w,m,W,H){
  if(m&&(m.kind==='diag'||m.kind==='xlay')) return capDashImgDraw(w,m);
  if(w.v==='text') return `<div class="dash-txt${(w.txt||'').length<90&&!(w.txt||'').includes('\n')?' dash-h':''}">${capEsc(w.txt||'')||_L('<span class="ana-dim">Texte vide — ⚙ pour le modifier.</span>')}</div>`;
  if(!m) return _L('<div class="dash-empty">Indicateur indisponible pour ce modèle.</div>');
  const val=capDashValeurPage(m); if(!val) return _capDashPorteeS?_L('<div class="dash-empty">Rien dans la portée de cette page.</div>'):_L('<div class="dash-empty">Aucune donnée dans ce modèle.</div>');
  if(val.global&&_capDashPorteeS&&!w._glob){ const r=capDashDraw(Object.assign({}, w, {_glob:1}), m, W, H-16);   // indicateur sans éléments : valeur de tout le modèle
    return `<div class="dash-glob" title="${_L('Cet indicateur ne connaît pas ses éléments : valeur calculée sur tout le modèle, sans la portée de la page')}">⊘ ${_L('tout le modèle')}</div>`+r; }
  const esc=capEsc, dim='var(--c-dim)', txt='var(--c-text)', surf='var(--c-bg2)';
  const fmt=(v,pct)=>pct?v+' %':(+v).toLocaleString('fr-FR');
  W=Math.max(120,W); H=Math.max(60,H);
  if(w.v==='trend'&&(m.kind==='n'||m.kind==='pct')) return capDashTrendDraw(m, W, H, w);   // 📈 évolution d'une version à l'autre
  if(m.kind==='n'){ const ob=capDashCible(val.n, w.obj), dl=capDashDelta(m, val.n, w);
    _capDashDessin[w.id]={k:val};
    return `<div class="dash-kpi"${capDashClic(w,val,'k')}><b${ob?` style="color:${ob.c}"`:''}>${fmt(val.n)}</b>${val.sub||ob||dl?`<span>${val.sub?esc(val.sub):''}${ob?`<span class="dash-st" style="color:${ob.c}">${ob.i} ${esc(ob.l)}</span>`:''}${dl}</span>`:''}</div>`; }
  if(m.kind==='pct'){
    const lv=capDashLevel(val.v, w.obj), ck=capDashClic(w,val,'k'); _capDashDessin[w.id]={k:val};
    if(w.v==='gauge'){ const r=Math.max(16,Math.min(W/2-8,H-40)), cx=W/2, cy=r+6, a=Math.PI*(1-val.v/100), x=cx+r*Math.cos(a), y=cy-r*Math.sin(a), sw=Math.max(8,r/5);
      return `<svg width="${W}" height="${cy+30}" role="img"${ck}><title>${val.num} / ${val.den}</title>
        <path d="M${cx-r},${cy} A${r},${r} 0 0 1 ${cx+r},${cy}" fill="none" stroke="var(--c-bg4)" stroke-width="${sw}" stroke-linecap="round"/>
        ${val.v>0?`<path d="M${cx-r},${cy} A${r},${r} 0 0 1 ${x.toFixed(1)},${y.toFixed(1)}" fill="none" stroke="${lv.c}" stroke-width="${sw}" stroke-linecap="round"/>`:''}
        <text x="${cx}" y="${cy-4}" text-anchor="middle" style="font-size:${Math.max(14,r/2.4)}px;font-weight:700;fill:${txt}">${val.v} %</text>
        <text x="${cx}" y="${cy+20}" text-anchor="middle" style="font-size:11px;fill:${dim}">${val.num} / ${val.den} · ${lv.i} ${lv.l}</text></svg>`; }
    return `<div class="dash-kpi"${ck}><b>${val.v} %</b><span>${val.num} / ${val.den}<span class="dash-st" style="color:${lv.c}">${lv.i} ${lv.l}</span>${capDashDelta(m, val.v, w)}</span></div>`;
  }
  if(m.kind==='table'||w.v==='table'){
    let cols, rows;
    if(m.kind==='table'){ cols=val.cols; rows=val.rows; }
    else if(m.kind==='multi'){ cols=['',...val.series.map(s=>s.l)]; rows=val.cats.map((c,i)=>[c,...val.series.map(s=>s.vals[i])]); }
    else { const cats=capDashCats(val,w), tot=val.cats.reduce((s,c)=>s+c.v,0); _capDashDessin[w.id]=cats; cols=[_L('Catégorie'),val.pct?_L('Taux'):_L('Nombre'),...(val.pct?[_L('Détail')]:['Part'])]; rows=cats.map(c=>[c.l,fmt(c.v,val.pct),val.pct?(c.tip||''):(tot?Math.round(100*c.v/tot)+' %':'')]); }
    const RH=19, all=Math.floor((H-RH)/RH), fit=rows.length>all?Math.max(1,Math.floor((H-RH-16)/RH)):rows.length, more=rows.length-fit; rows=rows.slice(0,fit);
    const len=cols.map((c,i)=>Math.min(40,Math.max(3,String(c).length*0.8,...rows.map(r=>String(r[i]??'').length)))), lt=len.reduce((s,x)=>s+x,0);
    return `<table class="dash-tbl"><colgroup>${len.map(x=>`<col style="width:${(100*x/lt).toFixed(1)}%">`).join('')}</colgroup><thead><tr>${cols.map(c=>`<th title="${esc(c)}">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r,j)=>`<tr${m.kind==='series'?capDashClic(w,(_capDashDessin[w.id]||[])[j],j):''}>${r.map((x,i)=>`<td title="${esc(x)}"${i&&typeof x==='number'?' style="text-align:right"':''}>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>${more?_L(`<div class="dash-more">… et ${more} autre(s) ligne(s) — agrandir le cadre pour tout voir</div>`):''}`;
  }
  if(m.kind==='series'){
    const cats=capDashCats(val,w), tot=val.cats.reduce((s,c)=>s+c.v,0), one=!cats.some(c=>c.c&&!c.other);
    const niv=val.pct&&w.obj;   // taux avec objectif : chaque catégorie prend la couleur de son niveau
    const col=(c,i)=>niv&&!c.other?capDashLevel(c.v, w.obj).c:c.c||(one?capDashColor(0):capDashColor(i));
    if(w.v==='kpi') return _L(`<div class="dash-kpi"><b>${fmt(tot)}</b><span>${val.cats.length} catégorie(s)</span></div>`);
    if(w.v==='donut'){
      const r=Math.max(24,Math.min(H,W*0.45)/2-4), sw=Math.max(10,r*0.38); let a0=-Math.PI/2; const arcs=[]; _capDashDessin[w.id]=cats;
      cats.forEach((c,i)=>{ const frac=tot?c.v/tot:0; if(!frac) return; const a1=a0+frac*2*Math.PI, big=a1-a0>Math.PI?1:0, rr=r-sw/2;
        const p=frac>=0.9999?`M${r},${r-rr} A${rr},${rr} 0 1 1 ${r-0.01},${r-rr}`:`M${r+rr*Math.cos(a0)},${r+rr*Math.sin(a0)} A${rr},${rr} 0 ${big} 1 ${r+rr*Math.cos(a1)},${r+rr*Math.sin(a1)}`;
        arcs.push(`<path class="dash-mk"${capDashClic(w,c,i)} d="${p}" fill="none" stroke="${c.other?'#8b949e':i<8?(c.c||capDashColor(i)):'#8b949e'}" stroke-width="${sw}"><title>${esc(c.l)} : ${fmt(c.v)} (${Math.round(100*frac)} %)</title></path>`); a0=a1; });
      return `<div style="display:flex;gap:12px;align-items:center;height:100%"><svg width="${2*r}" height="${2*r}" style="flex:none" role="img">${arcs.join('')}
        <text x="${r}" y="${r+5}" text-anchor="middle" style="font-size:${Math.max(12,r/3)}px;font-weight:700;fill:${txt}">${fmt(tot)}</text></svg>
        <div class="dash-leg" style="flex-direction:column;flex-wrap:nowrap;overflow:hidden;max-height:${H}px;min-width:0">${cats.slice(0,Math.max(1,Math.floor(H/16))).map((c,i)=>`<span title="${esc(c.l)}"><i style="background:${c.other?'#8b949e':i<8?(c.c||capDashColor(i)):'#8b949e'}"></i>${capDashCut(c.l,28)} <b style="color:${txt}">${fmt(c.v)}</b> · ${tot?Math.round(100*c.v/tot):0} %</span>`).join('')}</div></div>`;
    }
    const max=val.pct?100:Math.max(1,...cats.map(c=>c.v));
    if(w.v==='bar'){
      let vc=cats; const maxB=Math.max(2,Math.floor(W/22));
      if(vc.length>maxB){ const rest=vc.slice(maxB-1); vc=vc.slice(0,maxB-1); if(!val.pct) vc.push({l:_L(`Autres (${rest.length})`),v:rest.reduce((s,c)=>s+c.v,0),c:'#8b949e',other:true}); }
      if(vc!==cats){ cats.length=0; cats.push(...vc); } _capDashDessin[w.id]=cats; const max=val.pct?100:Math.max(1,...cats.map(c=>c.v));
      const n=cats.length, bw=Math.min(60,(W-10)/n), ch=H-34, x0=(W-bw*n)/2;
      return `<svg width="${W}" height="${H}" role="img"><line x1="0" x2="${W}" y1="${ch+12}" y2="${ch+12}" stroke="var(--c-border)"/>${cats.map((c,i)=>{ const h=Math.max(c.v?2:0,ch*c.v/max), x=x0+i*bw+2;
        return `<g class="dash-mk"${capDashClic(w,c,i)}><title>${esc(c.l)} : ${fmt(c.v,val.pct)}${c.tip?' ('+esc(c.tip)+')':''}</title><rect x="${x}" y="${ch+12-h}" width="${bw-4}" height="${h}" rx="3" fill="${col(c,i)}"/>
          <text x="${x+(bw-4)/2}" y="${ch+8-h}" text-anchor="middle" style="font-size:10px;fill:${txt}">${fmt(c.v,val.pct)}</text>
          <text x="${x+(bw-4)/2}" y="${ch+26}" text-anchor="middle" style="font-size:10px;fill:${dim}">${capDashCut(c.l,Math.max(3,Math.floor(bw/6)))}</text></g>`; }).join('')}</svg>`;
    }
    let hc=cats; const maxRows=Math.max(1,Math.floor(H/14));
    if(hc.length>maxRows){ const rest=hc.slice(maxRows-1); hc=hc.slice(0,maxRows-1); if(!val.pct) hc.push({l:_L(`Autres (${rest.length})`),v:rest.reduce((s,c)=>s+c.v,0),c:'#8b949e',other:true}); }
    const rh=Math.min(24,H/hc.length), fs=Math.max(9,Math.min(11,rh-4)), lw=Math.min(W*0.42,200), bmax=Math.max(10,W-lw-56), hmax=val.pct?100:Math.max(1,...hc.map(c=>c.v));
    _capDashDessin[w.id]=hc;
    return `<svg width="${W}" height="${Math.floor(hc.length*rh)}" role="img">${hc.map((c,i)=>{ const y=i*rh, bwid=Math.max(c.v?2:0,bmax*c.v/hmax), ty=y+rh/2+fs/2-1;
      return `<g class="dash-mk"${capDashClic(w,c,i)}><title>${esc(c.l)} : ${fmt(c.v,val.pct)}${c.tip?' ('+esc(c.tip)+')':''}</title>
        <text x="${lw-6}" y="${ty}" text-anchor="end" style="font-size:${fs}px;fill:${dim}">${capDashCut(c.l,Math.floor(lw/(fs*0.56)))}</text>
        <rect x="${lw}" y="${y+Math.max(1,rh*0.18)}" width="${bwid}" height="${Math.max(2,rh*0.64)}" rx="3" fill="${col(c,i)}"/>
        <text x="${lw+bwid+5}" y="${ty}" style="font-size:${fs}px;fill:${txt}">${fmt(c.v,val.pct)}</text></g>`; }).join('')}</svg>`;
  }
  if(m.kind==='multi'){
    const S=val.series, n=val.cats.length, leg=`<div class="dash-leg">${S.map((s,i)=>`<span><i style="background:${s.c||capDashColor(i)}"></i>${esc(s.l)}</span>`).join('')}</div>`;
    const legW=S.reduce((s,x)=>s+x.l.length*6.3+26,0), legH=Math.ceil(legW/Math.max(60,W))*17+2;
    const ch=Math.max(20,H-legH-36), gw=Math.min(90,(W-10)/n), x0=(W-gw*n)/2, base=ch+16;
    const tots=val.cats.map((_,j)=>S.reduce((s,x)=>s+x.vals[j],0));
    const max=w.v==='group'?Math.max(1,...S.flatMap(s=>s.vals)):Math.max(1,...tots);
    const body=val.cats.map((cat,j)=>{
      if(w.v==='group'){ const bw=(gw-8)/S.length;
        return S.map((s,i)=>{ const h=Math.max(s.vals[j]?2:0,ch*s.vals[j]/max), x=x0+j*gw+4+i*bw; return `<rect class="dash-mk" x="${x}" y="${base-h}" width="${Math.max(1,bw-2)}" height="${h}" rx="2" fill="${s.c||capDashColor(i)}"><title>${esc(cat)} · ${esc(s.l)} : ${fmt(s.vals[j])}</title></rect>`; }).join('')
          +`<text x="${x0+j*gw+gw/2}" y="${base+14}" text-anchor="middle" style="font-size:10px;fill:${dim}">${capDashCut(cat,Math.floor(gw/6))}</text>`; }
      let y=base; const x=x0+j*gw+6, bw=gw-12;
      return S.map((s,i)=>{ const h=ch*s.vals[j]/max; if(!h) return ''; y-=h; return `<rect class="dash-mk" x="${x}" y="${y}" width="${bw}" height="${Math.max(0,h-1.5)}" rx="2" fill="${s.c||capDashColor(i)}"><title>${esc(cat)} · ${esc(s.l)} : ${fmt(s.vals[j])} (${tots[j]?Math.round(100*s.vals[j]/tots[j]):0} %)</title></rect>`; }).join('')
        +`<text x="${x+bw/2}" y="${y-4}" text-anchor="middle" style="font-size:10px;fill:${txt}">${fmt(tots[j])}</text><text x="${x+bw/2}" y="${base+14}" text-anchor="middle" style="font-size:10px;fill:${dim}">${capDashCut(cat,Math.floor(gw/6))}</text>`;
    }).join('');
    return `${leg}<svg width="${W}" height="${ch+32}" role="img"><line x1="0" x2="${W}" y1="${base}" y2="${base}" stroke="var(--c-border)"/>${body}</svg>`;
  }
  return '';
}

/* Stockage : un bloc JSON dans la page, conservé par la 💾 Page HTML */
var capDashStore=(()=>{ try{ const el=document.getElementById('cap-dashboards'); return el?JSON.parse(el.textContent):null; }catch(e){ return null; } })();
/** Enregistre les tableaux de bord dans la page (bloc JSON repris par la 💾 Page HTML). */
function capDashSave(){
  let el=document.getElementById('cap-dashboards');
  if(!el){ el=document.createElement('script'); el.type='application/json'; el.id='cap-dashboards'; document.head.appendChild(el); }
  el.textContent=JSON.stringify(capDashStore).replace(/</g,'\\u003c');
}
/** Identifiant court et unique pour un tableau de bord ou un élément. */
function capDashUid(){ return 'd'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
/**
 * ✨ Tableaux de bord types, proposés selon le format du modèle ouvert (`fmts`, vide : tous). Chaque élément :
 * [clé de l'indicateur, représentation, largeur, hauteur, options] ; les indicateurs absents du catalogue (autre format)
 * sont omis, une représentation impossible pour la forme de l'indicateur est remplacée par la première permise.
 * @returns {{k:string, l:string, d:string, fmts:string[], cles:string[], ws:Function}[]} Types (cles : indicateurs dont
 *   au moins un doit avoir des données pour que le type soit proposé sans réserve)
 */
function capDashTypes(){
  const T=(t)=>['txt','text',4,1,{txt:t}], nom=()=>(cap_xmlDoc&&cap_xmlDoc.documentElement.getAttribute('name'))||capCurrentFileName||'';
  const main=()=>{ const F=capComputeFunctions(); return ['SA','LA','PA','OA'].find(k=>F.list.some(f=>f.layer===k))||'SA'; };
  return [
    {k:'synthese', l:_L('📊 Synthèse du modèle'), d:_L('Chiffres clés, fonctions, chaînes, échanges, traçabilité, contrôles'), fmts:['capella'], cles:['mdl.n'],
      ws:()=>[T(_L('Synthèse du modèle — ')+nom()), ['mdl.n','kpi',1,1],['fn.L.n','kpi',1,1,{t:_L('Fonctions (toutes couches)')}],['ch.n','kpi',1,1],['ce.n','kpi',1,1],
        ['mdl.layer','bar',2,2],['fn.ak','stack',2,2],['fn.L.desc','bar',2,2],['ch.empty','donut',2,2],
        [`fn.${main()}.alloc`,'gauge',1,2],[`fn.${main()}.trace`,'gauge',1,2],['ce.dir','donut',2,2],['chk.sum','hbar',2,2],['tr.tab','table',2,2]]},
    {k:'jalon', l:_L('🏁 Revue de jalon — complétude'), d:_L('Descriptions, présence sur les diagrammes, traçabilité, allocation, santé et contrôles, avec objectifs'), fmts:['capella'], cles:['mdl.descpct'],
      ws:()=>[T(_L('Revue de jalon — ')+nom()), ['sante.score','gauge',1,2,{obj:{bon:80,moyen:60}}],['mdl.descpct','gauge',1,2,{obj:{bon:80,moyen:50}}],['sante.err','kpi',1,1,{obj:{sens:'max',cible:0}}],['sante.pts','kpi',1,1],
        ['mdl.desc','hbar',2,2,{obj:{bon:80,moyen:50}}],['mdl.diag','hbar',2,2,{obj:{bon:90,moyen:60}}],['fn.L.trace','bar',2,2,{obj:{bon:90,moyen:60}}],['fn.L.alloc','bar',2,2,{obj:{bon:100,moyen:80}}],
        ['rq.cov','gauge',1,2,{obj:{bon:90,moyen:60}}],['chk.sum','hbar',3,2],['tr.tab','table',4,2],['mdl.horsdiag','table',4,2]]},
    {k:'revue', l:_L('💬 Avancement de la revue'), d:_L('Commentaires (statut, criticité, responsables, retards), check-lists, statut de revue, changements depuis la version comparée'), fmts:[], cles:['rev.n','cl.pct','diff.n','st.n'],
      ws:()=>[T(_L('Avancement de la revue — ')+nom()), ['rev.n','kpi',1,1],['rev.late','kpi',1,1,{obj:{sens:'max',cible:0}}],['rev.chk','kpi',1,1],['rev.clos','gauge',1,2,{obj:{bon:90,moyen:50}}],
        ['rev.st','donut',2,2],['rev.crit','bar',2,2],['rev.who','hbar',2,2],['cl.doc','hbar',2,2,{obj:{bon:100,moyen:50}}],['cl.pct','gauge',1,2,{obj:{bon:100,moyen:50}}],
        ['st.pct','gauge',1,2],['st.cls','donut',2,2],['diff.cat','hbar',2,2],['diff.fam','hbar',2,2]]},
    {k:'variantes', l:_L('🎚 Modèle 150 % — variantes'), d:_L('Variantes, éléments marqués, avancement de chaque variante, contrôles'), fmts:['capella','uml'], cles:['var.n'],
      ws:()=>[T(_L('Modèle 150 % — ')+nom()), ['var.n','kpi',1,1],['var.marq','kpi',1,1],['var.els','bar',2,2],
        ['var.alloc','hbar',2,2,{obj:{bon:100,moyen:80}}],['var.real','hbar',2,2,{obj:{bon:100,moyen:80}}],['var.fe','hbar',2,2,{obj:{bon:100,moyen:80}}],['chk.var','hbar',2,2]]},
    {k:'sysml', l:_L('🧩 Modèle SysML v2'), d:_L('Éléments par famille et métaclasse, liaisons, vues, diagnostics, complétude'), fmts:['sysml2'], cles:['sy.n'],
      ws:()=>[T(_L('Modèle SysML v2 — ')+nom()), ['sy.n','kpi',1,1],['sante.score','kpi',1,1],['sante.err','kpi',1,1,{obj:{sens:'max',cible:0}}],['mdl.descpct','kpi',1,1,{obj:{bon:80,moyen:50}}],
        ['sy.fam','donut',2,2],['sy.type','hbar',2,2],['sy.rel','hbar',2,2],['sy.vues','bar',2,2],['sy.diag','bar',2,2],['mdl.desc','hbar',2,2,{obj:{bon:80,moyen:50}}],['mdl.diag','hbar',2,2],['mdl.horsdiag','table',4,2]]},
    {k:'uml', l:_L('🧬 Modèle UML / SysML v1'), d:_L('Éléments, liaisons, diagrammes, exigences SysML, blocs et ports, écarts à la norme, complétude'), fmts:['uml'], cles:['uml.n'],
      ws:()=>[T(_L('Modèle UML / SysML v1 — ')+nom()), ['uml.n','kpi',1,1],['uml.req.n','kpi',1,1],['uml.blk.n','kpi',1,1],['sante.err','kpi',1,1,{obj:{sens:'max',cible:0}}],
        ['uml.req.sat','gauge',1,2,{obj:{bon:90,moyen:60}}],['uml.req.ver','gauge',1,2,{obj:{bon:90,moyen:60}}],['uml.diag','bar',2,2],
        ['uml.fam','donut',2,2],['uml.type','hbar',2,2],['uml.rel','hbar',2,2],['uml.tr.niv','bar',2,2],['uml.vues','hbar',2,2],['mdl.desc','hbar',2,2,{obj:{bon:80,moyen:50}}],['mdl.diag','hbar',2,2]]},
    {k:'reqif', l:_L('📑 Exigences ReqIF'), d:_L('Exigences par spécification, relations, diagnostics, textes renseignés'), fmts:['reqif'], cles:['rq.n'],
      ws:()=>[T(_L('Exigences — ')+nom()), ['rq.n','kpi',1,1],['mdl.descpct','gauge',1,2,{obj:{bon:95,moyen:80},t:_L('Objets avec un texte')}],['sante.err','kpi',1,1,{obj:{sens:'max',cible:0}}],
        ['rq.spec','hbar',2,2],['rq.rel','hbar',2,2],['rq.diag','bar',2,2],['mdl.desc','hbar',2,2]]}];
}
/**
 * Page de tableau de bord d'un type (✨ Modèle de page), adaptée au modèle ouvert.
 * @param {string} [k] - Type (défaut : celui du format du modèle — Synthèse, SysML v2, UML / SysML v1 ou ReqIF)
 * @returns {object} Tableau de bord {id, name, cols, widgets}
 */
function capDashModele(k){
  const fmt=capRapFormat(), types=capDashTypes();
  const t=types.find(x=>x.k===k)||types.find(x=>x.k===({sysml2:'sysml', uml:'uml', reqif:'reqif'}[fmt]||'synthese'));
  const cat=capDashCatalog(), byId={}; cat.forEach(m=>byId[m.id]=m);
  const ws=t.ws().map(([m,v,w,h,o])=>{ if(m!=='txt'&&!byId[m]) return null;
    const vz=CAP_DASH_VIZ[m==='txt'?'text':byId[m].kind]||[], ok=vz.find(x=>x[0]===v)||vz[0]||[v,'',w,h];
    return {id:capDashUid(), m, v:ok[0], w:Math.min(4,w||ok[2]), h:h||ok[3], ...(o||{})}; }).filter(Boolean);
  return {id:capDashUid(), name:t.l.replace(/^\S+\s/,''), cols:4, widgets:ws};
}
/**
 * Liste « ✨ Modèle de page… » de la barre (mode modification) : types du format du modèle ouvert ; ceux dont aucun
 * indicateur clé n'a de données sont marqués « sans données pour l'instant ».
 * @returns {string} HTML
 */
function capDashTypesSelect(){
  const fmt=capRapFormat(), cat=capDashCatalog(), esc=capEsc;
  const ok=t=>t.cles.some(id=>{ const m=cat.find(x=>x.id===id); return m&&capDashValue(m)!=null; });
  return `<select class="phl-filter-input" id="dash-ex" style="width:auto" title="${_L('Ajouter une page prête à l\'emploi, adaptée au modèle ouvert (modifiable ensuite)')}"><option value="">${_L('✨ Modèle de page…')}</option>`+
    capDashTypes().filter(t=>!t.fmts.length||t.fmts.includes(fmt)).map(t=>`<option value="${t.k}" title="${esc(t.d)}">${esc(t.l)}${ok(t)?'':' — '+esc(_L('sans données pour l\'instant'))}</option>`).join('')+`</select>`;
}
/**
 * Lignes détaillées de la valeur d'un indicateur (exports Excel / CSV, bloc 📊 des dossiers) : une par catégorie d'une
 * répartition, par couple catégorie × série d'un croisé, par ligne d'une liste.
 * @param {object} m - Indicateur
 * @param {?object} v - Valeur (capDashValue)
 * @returns {{cat:string, val:(number|string), pct:boolean, detail:string}[]} Lignes ([] sans données)
 */
function capDashValeurLignes(m, v){
  if(!v||CAP_DASH_SANS_VALEUR.has(m.kind)) return [];
  if(m.kind==='n') return [{cat:'', val:v.n, pct:false, detail:v.sub||''}];
  if(m.kind==='pct') return [{cat:'', val:v.v, pct:true, detail:`${v.num} / ${v.den}`}];
  if(m.kind==='series') return (v.cats||[]).map(c=>({cat:String(c.l), val:c.v, pct:!!v.pct, detail:c.tip||''}));
  if(m.kind==='multi') return (v.cats||[]).flatMap((c,i)=>v.series.map(s=>({cat:`${c} · ${s.l}`, val:s.vals[i], pct:false, detail:''})));
  if(m.kind==='table') return (v.rows||[]).map(r=>({cat:String(r[0]??''), val:r.slice(1).map(x=>String(x??'')).join(' · '), pct:false, detail:''}));
  return [];
}
/**
 * Texte de l'objectif d'un élément du tableau de bord (exports).
 * @param {object} w - Élément (w.obj)
 * @param {object} m - Indicateur
 * @returns {string} Objectif ('' sans objectif)
 */
function capDashObjTexte(w, m){
  const o=w.obj; if(!o) return '';
  if(m.kind==='n') return o.sens&&o.cible!=null?(o.sens==='max'?'≤ ':'≥ ')+o.cible:'';
  const bas=o.sens==='bas'; return `✔ ${bas?'≤':'≥'} ${o.bon!=null?o.bon:bas?10:90} % · ▲ ${bas?'≤':'≥'} ${o.moyen!=null?o.moyen:50} %`;
}
/**
 * Lignes de l'export d'une page du tableau de bord : une par valeur de chaque élément (textes, diagrammes et vues omis).
 * @param {object} dash - Page {name, widgets}
 * @returns {{head:string[], rows:Array[]}} Tableau
 */
function capDashExportLignes(dash){
  const cat=capDashCatalog(), head=[_L('Élément'), _L('Groupe'), _L('Indicateur'), _L('Catégorie'), _L('Valeur'), _L('Unité'), _L('Détail'), _L('Objectif'), _L('Niveau')], rows=[];
  (dash.widgets||[]).forEach(w=>{ const m=cat.find(x=>x.id===w.m); if(!m||CAP_DASH_SANS_VALEUR.has(m.kind)) return;
    const v=capDashValeurPage(m, dash), titre=capDashTitre(w,m)+(v&&v.global&&dash.portee?' ⊘':''), L=capDashValeurLignes(m,v), ob=capDashObjTexte(w,m);
    if(!L.length){ rows.push([titre, m.g, m.l, '', '', '', _L('Aucune donnée dans ce modèle'), ob, '']); return; }
    L.forEach(x=>{ const niv=typeof x.val==='number'?(x.pct?capDashLevel(x.val, w.obj):m.kind==='n'?capDashCible(x.val, w.obj):null):null;
      rows.push([titre, m.g, m.l, x.cat, x.val, x.pct?'%':'', x.detail, ob, niv&&(x.pct&&!w.obj?'':niv.l)||'']); }); });
  return {head, rows};
}
/**
 * ⬇ Exporte les valeurs du tableau de bord : la page affichée, et en Excel une seconde feuille avec tous les
 * indicateurs du catalogue pour ce modèle (format des exports : ⚙ Préférences, CSV ou Excel).
 * @param {object} dash - Page affichée
 */
function capDashExporterValeurs(dash){
  const t=capDashExportLignes(dash), nom=(dash.name||_L('tableau de bord')).replace(/[^\p{L}\p{N}\-]+/gu,'_')+_L('-valeurs');
  if(capExportFormat()!=='xlsx'){ capCsvDownload(nom+'.csv', t.head, t.rows); return; }
  const cat=capDashCatalog().filter(m=>!CAP_DASH_SANS_VALEUR.has(m.kind)), tous=[];
  cat.forEach(m=>{ const v=capDashValue(m), L=capDashValeurLignes(m,v);
    if(!L.length) tous.push([m.g, m.l, m.id, '', '', '', _L('Aucune donnée dans ce modèle')]);
    L.forEach(x=>tous.push([m.g, m.l, m.id, x.cat, x.val, x.pct?'%':'', x.detail])); });
  capXlsxDownload(nom+'.xlsx', [{name:(dash.name||_L('Page')).slice(0,31), header:t.head, rows:t.rows},
    {name:_L('Tous les indicateurs'), header:[_L('Groupe'), _L('Indicateur'), _L('Clé'), _L('Catégorie'), _L('Valeur'), _L('Unité'), _L('Détail')], rows:tous}]);
}
/**
 * Choix de la page du tableau de bord d'un bloc 📊 Indicateurs (dossier ou contenu automatique d'un modèle de rapport).
 * @param {object} b - Bloc {dash}
 * @param {string} [champ] - Attribut des champs ('bf' : bloc de dossier, 'ba' : contenu automatique)
 * @returns {string} HTML
 */
function capDashDosChoix(b, champ){
  const L=(capDashStore&&capDashStore.list)||[], esc=capEsc;
  return `<select data-${champ||'bf'}="dash" class="phl-filter-input" style="width:auto" title="${_L('Page du 📐 tableau de bord reprise (ses indicateurs, leurs valeurs et objectifs)')}">`+
    `<option value="">${_L('📐 première page du tableau de bord')}</option>`+L.map(d=>`<option value="${esc(d.id)}"${d.id===b.dash?' selected':''}>📐 ${esc(d.name||'')}</option>`).join('')+`</select>`;
}
/**
 * Lignes d'un bloc 📊 Indicateurs de dossier ou de rapport : valeurs de la page choisie du tableau de bord (sans tableau de
 * bord : la page type du format), relues sur le modèle chargé à chaque export.
 * @param {object} b - Bloc {cols:'indic', dash}
 * @returns {{head:string[], rows:{id:string, c:string[]}[]}} Tableau
 */
function capDashDosLignes(b){
  if(!capLoaded) return {head:[_L('Indicateur'), _L('Valeur')], rows:[]};
  const L=(capDashStore&&capDashStore.list)||[], d=L.find(x=>x.id===b.dash)||L[0]||capDashModele();   // aucun tableau de bord : page type du format
  const t=capDashExportLignes(d), fmt=(x,u)=>typeof x==='number'?x.toLocaleString(typeof CAP_LANG!=='undefined'&&CAP_LANG==='en'?'en-GB':'fr-FR')+(u?' '+u:''):String(x);
  return {head:[_L('Indicateur'), _L('Catégorie'), _L('Valeur'), _L('Détail'), _L('Objectif')],
    rows:t.rows.map(r=>({id:'', c:[r[0], r[3], fmt(r[4], r[5]), [r[6], r[8]].filter(Boolean).join(' · '), r[7]]}))};
}
/**
 * 📐 Indicateurs pour l'API de scripts (`analysis.dashboard`, 82) et le serveur MCP (outil `metrics`, 89).
 * @param {string|{search:string}} [arg] - Rien : tout le catalogue ; {search} : recherche (mots-clés cachés compris) ;
 *   clé d'un indicateur : sa valeur détaillée ; nom d'une page du tableau de bord : ses valeurs
 * @returns {object} Catalogue {indicators, pages}, indicateur {key, group, label, kind, summary, rows} ou page {page, columns, rows}
 */
function capDashScr(arg){
  const cat=capDashCatalog().filter(m=>!CAP_DASH_SANS_VALEUR.has(m.kind)), pages=(capDashStore&&capDashStore.list)||[];
  const fiche=(m, lignes)=>{ const v=capDashValue(m), o={key:m.id, group:m.g, label:m.l, kind:m.kind, summary:capDashResume(m,v), hasData:v!=null};
    if(lignes) o.rows=capDashValeurLignes(m,v).map(x=>({category:x.cat, value:x.val, percent:x.pct, detail:x.detail}));
    return o; };
  if(arg&&typeof arg==='object'&&arg.search!=null) return {indicators:cat.filter(m=>capDashTrouve(m, String(arg.search))).map(m=>fiche(m)), pages:pages.map(d=>d.name)};
  if(typeof arg==='string'&&arg){ const m=cat.find(x=>x.id===arg); if(m) return fiche(m, true);
    const d=pages.find(x=>x.name===arg); if(d){ const t=capDashExportLignes(d); return {page:d.name, columns:t.head, rows:t.rows}; }
    throw new Error(_L(`Indicateur ou page inconnu : « ${arg} » (analysis.dashboard() pour la liste)`)); }
  return {indicators:cat.map(m=>fiche(m)), pages:pages.map(d=>d.name)};
}
/** Tableau de bord d'exemple adapté au modèle ouvert (type du format, ✨ Modèle de page). @returns {object} Tableau de bord */
function capDashExample(){ return capDashModele(); }

/** Vue « 📐 Tableau de bord » : tableaux de bord personnalisés (indicateurs, graphiques, tableaux, textes),
 * un onglet par page (＋ pour en ajouter), disposition libre par glisser-déposer, redimensionnement à la souris,
 * insertion d'un élément entre deux autres, exports HTML et JSON. La position de défilement est conservée
 * d'un rendu à l'autre tant que l'on reste sur la même page.
 * @param {HTMLElement} box - Conteneur de la sous-vue
 */
function capRenderDashboard(box){
  if(!capDashStore||!capDashStore.list||!capDashStore.list.length){ const d=capDashExample(); capDashStore={cur:d.id,list:[d]}; capDashSave(); }
  const S=capDashStore, dash=S.list.find(d=>d.id===S.cur)||S.list[0]; S.cur=dash.id;
  const st=box._dash=box._dash||{edit:false};
  // Défilement conservé lors des modifications (remis en haut seulement au changement de page)
  const sc0=box.querySelector('.dash-scroll'), keep=st.shown===dash.id;
  const scTop=keep&&sc0?sc0.scrollTop:0, boxTop=keep?box.scrollTop:0; st.shown=dash.id;
  const cat=capDashCatalog(), byId={}; cat.forEach(m=>byId[m.id]=m);
  const esc=capEsc, cols=dash.cols||4;
  _capDashPorteeS=capDashPorteeSet(dash);   // 🎯 portée de la page
  const rerender=()=>capRenderDashboard(box), save=()=>{ capDashSave(); };
  const titleOf=w=>capDashTitre(w,byId[w.m]);
  // Indicateur demandé depuis Ctrl+K : édition, panneau de gauche ouvert sur lui, élément en fin de page
  if(_capDashPend){ const m=byId[_capDashPend]; _capDashPend=null;
    if(m){ const v=(CAP_DASH_VIZ[m.kind]||[])[0]||['',0,2,2]; st.edit=true;
      st.side={dash:dash.id, w0:null, at:-1, q:'', open:null, w:{id:capDashUid(), m:m.id, v:v[0], w:Math.min(cols,v[2]), h:v[3], top:10}}; } }
  // Élément en cours d'ajout ou de configuration (panneau à gauche) : affiché tel quel dans la grille
  if(st.side&&(!st.edit||st.side.dash!==dash.id)) st.side=null;
  const sd=st.side, shown=dash.widgets.map(w=>sd&&sd.w0===w?sd.w:w);
  if(sd&&!sd.w0) shown.splice(sd.at>=0?sd.at:shown.length, 0, sd.w);
  const ouvrir=(w0,at)=>{ st.side={dash:dash.id, w0:w0||null, at:at==null?-1:at, q:'', open:null,
    w:w0?JSON.parse(JSON.stringify(w0)):{id:capDashUid(),m:'',v:'',w:2,h:2,top:10}}; rerender(); };
  box.innerHTML=_L(`<div class="dash-tabs">${S.list.map(d=>_L(`<div class="dash-tab${d.id===dash.id?' active':''}" data-dtab="${esc(d.id)}" title="${esc(d.name)} — double-clic pour renommer"><span class="dash-tab-n">${esc(d.name)}</span>${d.id===dash.id?_L('<span class="dash-tab-ren" data-dren title="Renommer la page">✎</span>'):''}</div>`)).join('')}<button class="dash-tab dash-tab-add" id="dash-new" title="Nouvelle page de tableau de bord">＋</button></div>
    <div class="phl-filter-bar" style="flex-wrap:wrap;margin-bottom:8px;gap:6px">
      <span class="tb-grp">${capDashPorteeSelect(dash)}</span>
      <span class="tb-grp"><button class="cap-lf-btn${st.edit?' active':''}" id="dash-edit" title="Ajouter, configurer, déplacer et redimensionner les éléments">${st.edit?_L('✔ Terminer'):_L('✏ Modifier')}</button></span>
      ${st.edit?_L(`<span class="tb-grp" title="Contenu"><button class="cap-lf-btn" id="dash-add" style="border-color:var(--c-accent);color:var(--c-accent)">＋ Ajouter un élément</button></span>
        <span class="tb-grp" title="Mise en page"><input id="dash-name" class="phl-filter-input" value="${esc(dash.name)}" title="Nom du tableau de bord" style="width:170px">
        <select id="dash-cols" class="phl-filter-input" title="Nombre de colonnes de la grille">${[3,4,6].map(n=>_L(`<option value="${n}"${n===cols?' selected':''}>${n} colonnes</option>`)).join('')}</select></span>
        <span class="tb-grp" title="Gestion des pages"><button class="cap-lf-btn" id="dash-dup" title="Dupliquer ce tableau de bord">⧉ Dupliquer</button>
        ${capDashTypesSelect()}
        <button class="cap-lf-btn" id="dash-del" title="Supprimer ce tableau de bord"${S.list.length<2?' disabled':''}>🗑 Supprimer</button></span>`):''}
      <span class="tb-grp" style="margin-left:auto" title="Impression">
        <select id="dash-orient" class="phl-filter-input" style="width:auto" title="Orientation de la page A4"><option value="portrait"${st.orient!=='landscape'?' selected':''}>A4 portrait</option><option value="landscape"${st.orient==='landscape'?' selected':''}>A4 paysage</option></select>
        <button class="phl-export-btn" id="dash-print" title="Imprimer au format A4 (ou enregistrer en PDF depuis la fenêtre d'impression)">🖨 Imprimer</button></span>
      <span class="tb-grp" title="Exports">
        <button class="phl-export-btn" id="dash-html" title="Tableau de bord en HTML autonome (tel qu'affiché), imprimable">🌐 HTML</button>
        <button class="phl-export-btn" id="dash-val" title="${_L('Exporter les valeurs : cette page, et en Excel tous les indicateurs du modèle (format : ⚙ Préférences › Exports)')}">${_L('⬇ Valeurs')}</button>
        <button class="phl-export-btn" id="dash-json" title="Exporter la disposition (pour la réutiliser sur un autre modèle)">⬇ JSON</button>
        <button class="phl-export-btn" id="dash-imp" title="Importer une disposition exportée">⬆ JSON</button><input type="file" id="dash-file" accept=".json" style="display:none"></span>
    </div>
    ${st.edit?_L('<p class="ana-help">Glisser un élément par son titre pour le déplacer · coin inférieur droit pour le redimensionner · ＋ à gauche d\'un élément pour en insérer un avant lui · ⚙ configurer (panneau à gauche) · ⧉ dupliquer · ✕ retirer. Les tableaux de bord sont conservés dans la 💾 Page HTML.</p>'):''}
    <div class="dash-lay" data-fill="6">${sd?`<aside class="dash-side" style="width:${capDashSideW()}px"></aside><div class="dash-side-split" role="separator" aria-orientation="vertical" tabindex="0" title="${_L('Glisser pour élargir ou rétrécir le panneau · double-clic : largeur par défaut · ← → au clavier')}"></div>`:''}<div class="dash-scroll"><div class="dash-grid${st.edit?' dash-edit':''}" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">
      ${shown.map(w=>`<div class="dash-w${sd&&sd.w===w?' dash-cur':''}" data-wid="${esc(w.id)}" style="grid-column:span ${Math.min(cols,w.w||1)};grid-row:span ${w.h||1}">
        <div class="dash-wh${!st.edit&&w.v==='text'&&!w.t?' dash-wh-none':''}"${st.edit?' draggable="true"':''}>${st.edit?'<span class="ana-dim" style="cursor:grab">⠿</span>':''}<span class="dash-wt" title="${esc(titleOf(w))}">${esc(titleOf(w))}</span>
          ${st.edit?'<span class="dash-wa"><button data-wcfg title="Configurer">⚙</button><button data-wdup title="Dupliquer">⧉</button><button data-wdel title="Retirer">✕</button></span>':''}</div>
        <div class="dash-wb"></div>${st.edit?_L('<div class="dash-rz" title="Glisser pour redimensionner"></div><button class="dash-ins" data-ins title="Insérer un élément ici">＋</button>'):''}</div>`).join('')}
      ${st.edit&&dash.widgets.length?_L('<button class="dash-add-tile" data-add-end title="Ajouter un élément à la fin">＋ Ajouter un élément</button>'):''}
      ${!shown.length?_L(`<div class="dash-empty" style="grid-column:1/-1;height:200px;border:1px dashed var(--c-border);border-radius:8px">Tableau de bord vide. ${st.edit?_L('Cliquez sur « ＋ Ajouter un élément ».'):_L('Cliquez sur « ✏ Modifier » pour ajouter des indicateurs.')}</div>`):''}
    </div></div></div>`);
  capFillHeight(box);
  const grid=box.querySelector('.dash-grid');
  box.scrollTop=boxTop; box.querySelector('.dash-scroll').scrollTop=scTop;
  /** Dessine le contenu de chaque élément aux dimensions réelles de son cadre. */
  const paint=()=>grid.querySelectorAll('.dash-w[data-wid]').forEach(el=>{ const w=shown.find(x=>x.id===el.dataset.wid), b=el.querySelector('.dash-wb');
    b.innerHTML=w.m?capDashDraw(w,byId[w.m],b.clientWidth-20,b.clientHeight-12):_L('<div class="dash-empty">Nouvel élément : choisissez un indicateur, un diagramme ou une vue dans le panneau de gauche.</div>'); });
  paint();
  capDashHistoPlanifier(()=>{ if(box.isConnected&&capCurrentView==='dashboard') paint(); });   // 📈 relevé de la version affichée, écarts redessinés
  if(box._dashRO) box._dashRO.disconnect();
  if(window.ResizeObserver){ let t, w0=grid.clientWidth; box._dashRO=new ResizeObserver(()=>{ if(Math.abs(grid.clientWidth-w0)<4) return; w0=grid.clientWidth; clearTimeout(t); t=setTimeout(paint,150); }); box._dashRO.observe(grid); }

  // Barre d'outils
  /** Renommage d'une page dans son onglet : Entrée ou sortie du champ = valider, Échap = annuler. */
  const renameTab=tab=>{ const d=S.list.find(x=>x.id===tab.dataset.dtab); if(!d||tab.querySelector('input')) return;
    tab.innerHTML=_L(`<input class="dash-tab-in" value="${esc(d.name)}" title="Nom de la page">`);
    const inp=tab.querySelector('input'); let done=false; inp.focus(); inp.select();
    const end=ok=>{ if(done) return; done=true; if(ok){ d.name=inp.value.trim()||d.name; save(); } rerender(); };
    inp.onkeydown=e=>{ e.stopPropagation(); if(e.key==='Enter') end(true); else if(e.key==='Escape') end(false); };
    inp.onblur=()=>end(true); inp.onclick=e=>e.stopPropagation(); inp.ondblclick=e=>e.stopPropagation(); };
  box.querySelectorAll('[data-dtab]').forEach(b=>{
    b.onclick=()=>{ if(b.dataset.dtab!==S.cur){ S.cur=b.dataset.dtab; save(); rerender(); } };
    b.ondblclick=()=>renameTab(b); });
  box.querySelector('[data-dren]')?.addEventListener('click',e=>{ e.stopPropagation(); renameTab(e.target.closest('[data-dtab]')); });
  box.querySelector('#dash-edit').onclick=()=>{ st.edit=!st.edit; rerender(); };
  box.querySelector('#dash-add')?.addEventListener('click',()=>ouvrir(null));
  box.querySelector('#dash-name')?.addEventListener('change',e=>{ dash.name=e.target.value.trim()||_L('Tableau de bord'); save(); rerender(); });
  box.querySelector('#dash-cols')?.addEventListener('change',e=>{ dash.cols=+e.target.value; save(); rerender(); });
  box.querySelector('#dash-new').onclick=()=>{ const d={id:capDashUid(),name:_L('Page ')+(S.list.length+1),cols:4,widgets:[]}; S.list.push(d); S.cur=d.id; st.edit=true; save(); rerender(); };
  box.querySelector('#dash-dup')?.addEventListener('click',()=>{ const d=JSON.parse(JSON.stringify(dash)); d.id=capDashUid(); d.name+=_L(' (copie)'); d.widgets.forEach(w=>w.id=capDashUid()); S.list.push(d); S.cur=d.id; save(); rerender(); });
  box.querySelector('#dash-ex')?.addEventListener('change',e=>{ const k=e.target.value; if(!k) return; const d=capDashModele(k); S.list.push(d); S.cur=d.id; save(); rerender(); });   // ✨ page d'un type
  box.querySelector('#dash-del')?.addEventListener('click',async()=>{ if(S.list.length<2||!await capConfirm(_L(`Supprimer le tableau de bord « ${dash.name} » ?`),{danger:true})) return; S.list=S.list.filter(d=>d!==dash); S.cur=S.list[0].id; save(); rerender(); });
  box.querySelector('#dash-orient').onchange=e=>{ st.orient=e.target.value; };
  box.querySelector('#dash-print').onclick=()=>capDashPrint(dash, byId, st.orient||'portrait');
  box.querySelector('#dash-val').onclick=()=>capDashExporterValeurs(dash);
  const selP=box.querySelector('#dash-portee');   // 🎯 portée de la page
  selP.onchange=()=>{ const v=selP.value;
    if(v==='choisir'){ const r=selP.getBoundingClientRect(); selP.value=dash.portee?(dash.portee.k==='el'?'el':'c:'+dash.portee.v):'';
      capDosChoisir(window, r.left, r.bottom+4, 'el', ref=>{ if(!ref||!ref.id) return; dash.portee={k:'el', id:ref.id, nom:ref.nom||''}; save(); rerender(); }); return; }
    if(v==='el') return; dash.portee=v?{k:'couche', v:v.slice(2)}:null; if(!dash.portee) delete dash.portee; save(); rerender(); };
  box.querySelector('#dash-json').onclick=()=>capDownloadBlob(new Blob([JSON.stringify({capellaDashboard:1,...dash},null,2)],{type:'application/json'}),(dash.name.replace(/[^\w\-]+/g,'_')||_L('tableau-de-bord'))+'.json');
  box.querySelector('#dash-imp').onclick=()=>box.querySelector('#dash-file').click();
  box.querySelector('#dash-file').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
    r.onload=()=>{ try{ const d=JSON.parse(r.result); if(!Array.isArray(d.widgets)) throw new Error('format');
      const n={id:capDashUid(),name:d.name||_L('Tableau importé'),cols:d.cols||4,widgets:d.widgets.map(w=>({...w,id:capDashUid()}))}; S.list.push(n); S.cur=n.id; save(); rerender();
    }catch(err){ capAlert(_L('Fichier de tableau de bord invalide.'),{level:'err'}); } }; r.readAsText(f); };
  box.querySelector('#dash-html').onclick=()=>{
    const css=`.dash-grid{display:grid;gap:10px;grid-auto-rows:120px}.dash-w{background:var(--c-bg2);border:1px solid var(--c-border);border-radius:8px;display:flex;flex-direction:column;overflow:hidden;break-inside:avoid}
      .dash-wh{padding:6px 10px 2px;font-size:12px;font-weight:600}.dash-wb{flex:1;padding:4px 10px 8px;overflow:hidden}.dash-kpi{display:flex;flex-direction:column;justify-content:center;height:100%}
      .dash-kpi b{font-size:30px;line-height:1.1}.dash-kpi span{font-size:11px;color:var(--c-dim)}.dash-st{font-size:10px;padding:0 6px;border-radius:8px;border:1px solid currentColor;margin-left:6px}
      .dash-leg{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:11px;color:var(--c-dim)}.dash-leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px}
      .dash-tbl{border-collapse:collapse;width:100%;font-size:11px}.dash-tbl th,.dash-tbl td{border-bottom:1px solid var(--c-border);padding:2px 6px;text-align:left}.dash-txt{font-size:15px;font-weight:600;white-space:pre-wrap}.dash-empty{color:var(--c-dim);font-size:12px}`;
    const html=_L(`<style>${css}</style><div class="dash-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${[...grid.querySelectorAll('.dash-w[data-wid]')].map(el=>{ const w=dash.widgets.find(x=>x.id===el.dataset.wid);
      return `<div class="dash-w" style="grid-column:span ${Math.min(cols,w.w||1)};grid-row:span ${w.h||1}"><div class="dash-wh">${esc(titleOf(w))}</div><div class="dash-wb">${el.querySelector('.dash-wb').innerHTML}</div></div>`; }).join('')}</div>`);
    capHtmlReport({title:'📐 '+dash.name, subtitle:_L(`${dash.widgets.length} élément(s)`), tabs:[{key:'d',label:_L('Tableau de bord'),html}], filename:(dash.name.replace(/[^\w\-]+/g,'_')||_L('tableau-de-bord'))+'.html'});
  };
  // Diagrammes et vues : clic = ouvrir (hors modification)
  if(!st.edit) grid.querySelectorAll('.dash-w[data-wid]').forEach(el=>{ const w=shown.find(x=>x.id===el.dataset.wid), b=el.querySelector('.dash-wb');
    if(w&&(w.m==='diag'||w.m==='xlay')){ b.style.cursor='pointer'; b.title=_L('Ouvrir');
      b.onclick=()=>{ if(w.m==='xlay'&&w.opts){ Object.assign(_capXl,w.opts); capAnaSub='xlay'; capShowView('analyses'); } else if(w.uid&&capHomeReps().some(r=>r.uid===w.uid)) capDiagOpen(w.uid); }; } });
  // Marques qui portent des éléments : clic = liste des éléments concernés (hors modification)
  if(!st.edit){ const ouvrir=t=>{ const w=shown.find(x=>x.id===t.dataset.dashW); if(w&&byId[w.m]) capDashDetailOuvrir(w, byId[w.m], t.dataset.dashI); };
    grid.onclick=e=>{ const t=e.target.closest('[data-dash-i]'); if(t) ouvrir(t); };
    grid.onkeydown=e=>{ const t=(e.key==='Enter'||e.key===' ')&&e.target.closest('[data-dash-i]'); if(t){ e.preventDefault(); ouvrir(t); } }; }   // clavier : Tab puis Entrée
  if(!st.edit) return;
  if(sd){ capDashSide(box.querySelector('.dash-side'), dash, st, grid, ()=>{ save(); rerender(); }); capDashSideSplit(box); }

  // Édition : configurer, dupliquer, retirer
  const wOf=el=>dash.widgets.find(x=>x.id===el.closest('.dash-w').dataset.wid)||(sd&&sd.w.id===el.closest('.dash-w').dataset.wid?(sd.w0||sd.w):null);
  grid.querySelectorAll('[data-wcfg]').forEach(b=>b.onclick=()=>{ const w=wOf(b); if(w&&w!==(sd&&sd.w)) ouvrir(w); });
  grid.querySelectorAll('[data-wdup]').forEach(b=>b.onclick=()=>{ const w=wOf(b); if(!w||dash.widgets.indexOf(w)<0) return; const c={...JSON.parse(JSON.stringify(w)),id:capDashUid()}; dash.widgets.splice(dash.widgets.indexOf(w)+1,0,c); save(); rerender(); });
  grid.querySelectorAll('[data-ins]').forEach(b=>b.onclick=()=>{ const i=dash.widgets.indexOf(wOf(b)); ouvrir(null, i); });
  grid.querySelector('[data-add-end]')?.addEventListener('click',()=>ouvrir(null));
  grid.querySelectorAll('[data-wdel]').forEach(b=>b.onclick=()=>{ const w=wOf(b); if(sd&&(sd.w0===w||sd.w===w)) st.side=null; const i=dash.widgets.indexOf(w); if(i>=0) dash.widgets.splice(i,1); save(); rerender(); });
  // Glisser-déposer : insertion avant / après l'élément survolé
  let drag=null;
  grid.querySelectorAll('.dash-wh[draggable]').forEach(h=>{
    h.addEventListener('dragstart',e=>{ drag=wOf(h); e.dataTransfer.effectAllowed='move'; try{ e.dataTransfer.setData('text/plain',drag.id); }catch(_){} h.closest('.dash-w').classList.add('dash-dragging'); });
    h.addEventListener('dragend',()=>{ drag=null; grid.querySelectorAll('.dash-w').forEach(x=>x.classList.remove('dash-dragging','dash-drop-l','dash-drop-r')); });
  });
  grid.querySelectorAll('.dash-w[data-wid]').forEach(el=>{
    el.addEventListener('dragover',e=>{ if(!drag) return; e.preventDefault(); const r=el.getBoundingClientRect(), right=e.clientX>r.left+r.width/2;
      el.classList.toggle('dash-drop-r',right); el.classList.toggle('dash-drop-l',!right); });
    el.addEventListener('dragleave',()=>el.classList.remove('dash-drop-l','dash-drop-r'));
    el.addEventListener('drop',e=>{ e.preventDefault(); const tgt=wOf(el); if(!drag||tgt===drag) return; const right=el.classList.contains('dash-drop-r');
      dash.widgets.splice(dash.widgets.indexOf(drag),1); dash.widgets.splice(dash.widgets.indexOf(tgt)+(right?1:0),0,drag); drag=null; save(); rerender(); });
  });
  // Redimensionnement à la souris, aimanté à la grille
  grid.querySelectorAll('.dash-rz').forEach(h=>h.onmousedown=ev=>{
    ev.preventDefault(); const el=h.closest('.dash-w'), w=wOf(h), gap=10, colW=(grid.clientWidth-gap*(cols-1))/cols, rowH=120+gap;
    const x0=ev.clientX, y0=ev.clientY, w0=Math.min(cols,w.w||1), h0=w.h||1; let nw=w0, nh=h0;
    document.body.style.cursor='nwse-resize';
    const mv=e=>{ nw=Math.max(1,Math.min(cols,w0+Math.round((e.clientX-x0)/colW))); nh=Math.max(1,Math.min(8,h0+Math.round((e.clientY-y0)/rowH)));
      el.style.gridColumn=`span ${nw}`; el.style.gridRow=`span ${nh}`; };
    const up=()=>{ document.body.style.cursor=''; document.removeEventListener('mousemove',mv); document.removeEventListener('mouseup',up);
      if(nw!==w0||nh!==h0){ w.w=nw; w.h=nh; save(); rerender(); } };
    document.addEventListener('mousemove',mv); document.addEventListener('mouseup',up);
  });
}

/** Imprime un tableau de bord au format A4 : les éléments sont redessinés à la taille de la page
 * (grille identique, couleurs claires), avec en-tête (nom, modèle, date) et sauts de page entre les éléments.
 * @param {object} dash - Tableau de bord
 * @param {object} byId - Indicateurs du catalogue indexés par identifiant
 * @param {string} orient - 'landscape' ou 'portrait'
 */
function capDashPrint(dash, byId, orient){
  _capDashPorteeS=capDashPorteeSet(dash);   // 🎯 portée de la page imprimée
  const cols=dash.cols||4, gap=8, rowH=orient==='portrait'?112:104;
  const pageW=Math.floor(((orient==='portrait'?210:297)-20)*96/25.4);   // largeur utile en px CSS (marges 10 mm)
  const colW=(pageW-gap*(cols-1))/cols, esc=capEsc;
  const project=(cap_xmlDoc&&cap_xmlDoc.documentElement.getAttribute('name'))||_L('Modèle Capella');
  const titleOf=w=>capDashTitre(w,byId[w.m]);
  const cells=dash.widgets.map(w=>{ const ww=Math.min(cols,w.w||1), hh=w.h||1, W=colW*ww+gap*(ww-1)-16, H=rowH*hh+gap*(hh-1)-(w.v==='text'&&!w.t?10:30);
    return `<div class="w" style="grid-column:span ${ww};grid-row:span ${hh}">${w.v==='text'&&!w.t?'':`<div class="h">${esc(titleOf(w))}</div>`}<div class="b">${capDashDraw(w,byId[w.m],W,H)}</div></div>`; }).join('');
  const css=`@page{size:A4 ${orient};margin:10mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    body{margin:0;font-family:"Segoe UI",Arial,sans-serif;color:#15202b;background:#fff;
      --c-bg:#fff;--c-bg2:#fff;--c-bg3:#eef2f7;--c-bg4:#e1e8f1;--c-border:#c9d3df;--c-text:#15202b;--c-dim:#55657a;--c-accent:#1f5fae;--c-warn:#8a5a00;--c-ok:#1a7f37;--c-err:#c62828}
    header{display:flex;align-items:baseline;gap:12px;border-bottom:2px solid #1f5fae;padding-bottom:4px;margin-bottom:8px;width:${pageW}px}
    header b{font-size:16px} header span{font-size:11px;color:#55657a} header i{margin-left:auto;font-style:normal;font-size:10px;color:#55657a}
    .g{display:grid;grid-template-columns:repeat(${cols},${colW}px);grid-auto-rows:${rowH}px;gap:${gap}px;width:${pageW}px}
    .w{border:1px solid #c9d3df;border-radius:6px;padding:4px 8px 6px;overflow:hidden;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column}
    .h{font-size:11px;font-weight:600;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.b{flex:1;overflow:hidden}.b svg{display:block}
    .dash-kpi{display:flex;flex-direction:column;justify-content:center;height:100%}.dash-kpi b{font-size:26px;line-height:1.1}.dash-kpi span{font-size:10px;color:#55657a}
    .dash-st{font-size:9px;padding:0 5px;border-radius:8px;border:1px solid currentColor;margin-left:5px}
    .dash-leg{display:flex;flex-wrap:wrap;gap:3px 9px;font-size:10px;color:#55657a}.dash-leg i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:3px}
    .dash-tbl{border-collapse:collapse;width:100%;font-size:10px;table-layout:fixed}.dash-tbl th,.dash-tbl td{border-bottom:1px solid #c9d3df;padding:0 5px;height:18px;line-height:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}
    .dash-tbl th{background:#eef2f7}.dash-more{font-size:9.5px;color:#55657a}.dash-empty{color:#55657a;font-size:11px}
    .dash-txt{font-size:13px;white-space:pre-wrap}.dash-txt.dash-h{display:flex;align-items:center;height:100%;font-size:18px;font-weight:700}`;
  const html=`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(dash.name)}</title><style>${css}</style></head><body>
    <header><b>📐 ${esc(dash.name)}</b><span>${esc(project)}${dash.portee?' · 🎯 '+esc(capDashPorteeLib(dash)):''}</span><i>${new Date().toLocaleString('fr-FR')}</i></header><div class="g">${cells}</div></body></html>`;
  const fr=document.createElement('iframe'); fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(fr);
  fr.onload=()=>{ setTimeout(()=>{ try{ fr.contentWindow.focus(); fr.contentWindow.print(); }catch(e){ console.error(e); } setTimeout(()=>fr.remove(),60000); },150); };
  fr.srcdoc=html;
}

/** Titre affiché d'un élément du tableau de bord.
 * @param {object} w - Élément
 * @param {object} [m] - Indicateur du catalogue
 * @returns {string} Titre
 */
function capDashTitre(w,m){
  return w.t||(w.v==='text'?'':w.m==='diag'?(w.nom||(m||{}).l||''):w.m==='xlay'&&w.opts?capXlTitre(w.opts):(m||{}).l||w.m||'');
}
/** Images base64 déjà calculées (diagrammes et vues des tableaux de bord). */
const _capDashB64=new Map();
/** Dessine un élément « image » : diagramme Capella (image enregistrée avec l'élément) ou 🔗 liens entre couches (redessinés sur le modèle chargé).
 * @param {object} w - Élément {m:'diag', uid, nom, svg} ou {m:'xlay', opts}
 * @param {object} m - Indicateur du catalogue
 * @returns {string} HTML
 */
function capDashImgDraw(w,m){
  let svg='';
  if(m.kind==='diag'){
    if(!w.svg) return _L('<div class="dash-empty">Choisissez un diagramme dans le panneau de gauche (le .aird du projet doit être ouvert).</div>');
    svg=w.svg;
  } else {
    const o=w.opts; if(!o||(o.mode!=='cat'&&!o.seed)) return _L('<div class="dash-empty">Choisissez l\'élément de départ dans le panneau de gauche.</div>');
    if(!capLoaded) return _L('<div class="dash-empty">Aucun modèle chargé.</div>');
    const k='xl:'+JSON.stringify(o); if(!(k in _capAnaCache)) _capAnaCache[k]=capXlSvg(o).svg; svg=_capAnaCache[k];
    if(!svg) return _L('<div class="dash-empty">Aucun lien de réalisation.</div>');
  }
  const k=(w.id||'')+':'+svg.length+':'+svg.slice(-40);
  if(!_capDashB64.has(k)) _capDashB64.set(k, capDosB64(svg));
  return `<img class="dash-img" alt="${capEsc(capDashTitre(w,m))}" src="data:image/svg+xml;base64,${_capDashB64.get(k)}">`;
}

/**
 * Panneau de gauche du tableau de bord (mode ✏ Modifier) : ajout ou configuration d'un élément, affiché en direct
 * dans la grille (cadre en pointillé). Réglages en haut (titre, représentation, taille, catégories, tri, texte ;
 * diagramme à choisir ; départ des liens entre couches), catalogue déplié en dessous, ✔ / Annuler en bas.
 * @param {HTMLElement} aside - Panneau
 * @param {object} dash - Tableau de bord
 * @param {object} st - État de la vue (st.side : {w brouillon, w0 élément configuré ou null, at, q, open})
 * @param {HTMLElement} grid - Grille (pour redessiner l'élément en cours)
 * @param {function} done - Enregistre et réaffiche le tableau de bord
 */
function capDashSide(aside, dash, st, grid, done){
  const sd=st.side, w=sd.w, cat=capDashCatalog(), esc=capEsc, cols=dash.cols||4;
  const rangG=g=>g===_L('Mise en page')?0:g===_L('Diagrammes et vues')?1:2;
  const groups=[...new Set(cat.map(m=>m.g))].sort((a,b)=>rangG(a)-rangG(b));
  if(!sd.open) sd.open=new Set(groups);   // catalogue déplié par défaut
  const mOf=()=>cat.find(x=>x.id===w.m);
  /** Redessine l'élément en cours dans la grille (taille, titre, contenu). */
  const tile=()=>{ const el=grid.querySelector(`.dash-w[data-wid="${CSS.escape(w.id)}"]`); if(!el) return; const m=mOf();
    el.style.gridColumn=`span ${Math.min(cols,w.w||1)}`; el.style.gridRow=`span ${w.h||1}`;
    const t=el.querySelector('.dash-wt'); if(t) t.textContent=capDashTitre(w,m);
    requestAnimationFrame(()=>{ const b=el.querySelector('.dash-wb'); b.innerHTML=m?capDashDraw(w,m,b.clientWidth-20,b.clientHeight-12):''; });
    el.scrollIntoView({block:'nearest'}); };
  aside.innerHTML=`<div class="dash-side-h"><b>${sd.w0?_L('⚙ Configurer l\'élément'):_L('＋ Nouvel élément')}</b><span style="flex:1"></span><button class="cap-lf-btn" data-sx title="${_L('Fermer sans enregistrer')}">✕</button></div>`+
    `<div class="dash-form dash-side-form"></div>`+
    `<div class="dash-side-cat"><input id="dash-q" class="phl-filter-input" placeholder="${_L('🔍 Rechercher un indicateur…')}" value="${esc(sd.q)}">`+
      `<div class="dash-side-tog"><button class="cap-lf-btn" data-cat="1" title="${_L('Déplier toutes les catégories')}">${_L('⊞ Tout déplier')}</button><button class="cap-lf-btn" data-cat="0" title="${_L('Replier toutes les catégories')}">${_L('⊟ Tout replier')}</button>`+
      `<label class="dash-cat-vides" title="${_L('Retirer du catalogue les indicateurs qui n\'ont aucune donnée dans ce modèle (sinon grisés)')}"><input type="checkbox" data-vides${_capNav.dashVides?' checked':''}> ${_L('Masquer sans données')}</label><span class="dash-cat-calc ana-dim"></span></div>`+
      `<div class="dash-cat-l"></div></div>`+
    `<div class="dash-side-f"><button class="cap-lf-btn" data-sx>${_L('Annuler')}</button><button class="cap-lf-btn dash-side-ok" data-ok>${sd.w0?_L('✔ Enregistrer'):_L('✔ Ajouter dans la grille')}</button></div>`;
  const L=aside.querySelector('.dash-cat-l'), form=aside.querySelector('.dash-side-form');
  /** Valeurs connues des indicateurs (calculées en arrière-plan : undefined tant qu'elles ne le sont pas, null sans données). */
  const V=sd.vals||(sd.vals=new Map()), valDe=m=>CAP_DASH_SANS_VALEUR.has(m.kind)?{}:V.has(m.id)?V.get(m.id):capDashConnue(m);
  /** Ligne d'un indicateur : valeur résumée, grisée sans données. */
  const ligne=m=>{ const v=valDe(m), vide=v===null;
    return `<div class="dash-cat-i${m.id===w.m?' sel':''}${vide?' vide':''}" data-m="${esc(m.id)}" title="${vide?esc(_L('Aucune donnée dans ce modèle'))+' — ':''}${esc(m.d||m.l)}"><span>${esc(m.l)}</span><b class="dash-cat-v">${esc(capDashResume(m,v))}</b><em>${CAP_DASH_KIND[m.kind]}</em></div>`; };
  /** Catalogue filtré par la recherche, groupé et repliable (indicateurs sans données masqués si demandé). */
  const list=()=>{ const ql=sd.q.trim(), sans=!!_capNav.dashVides;
    L.innerHTML=groups.map(g=>{ const ms=cat.filter(m=>m.g===g&&capDashTrouve(m, ql)&&!(sans&&valDe(m)===null&&m.id!==w.m)); if(!ms.length) return '';   // mots-clés cachés, sans accents, mots dans le désordre
      const op=!!ql||sd.open.has(g), tousVides=ms.every(m=>valDe(m)===null);
      return `<div class="dash-cat-g${tousVides?' vide':''}" data-g="${esc(g)}"><span class="dash-cat-tog">${op?'▾':'▸'}</span>${esc(g)}<em>${ms.length}</em></div>`+(!op?'':ms.map(ligne).join('')); }).join('')
      ||_L('<div class="ana-dim" style="padding:10px">Aucun indicateur.</div>');
    L.querySelectorAll('[data-g]').forEach(el=>el.onclick=()=>{ const g=el.dataset.g; if(sd.open.has(g)) sd.open.delete(g); else sd.open.add(g); list(); });
    L.querySelectorAll('[data-m]').forEach(el=>el.onclick=()=>{ const m=cat.find(x=>x.id===el.dataset.m), keep=w.m&&(mOf()||{}).kind===m.kind;
      w.m=m.id; if(!keep){ const v=CAP_DASH_VIZ[m.kind][0]; w.v=v[0]; w.w=Math.min(cols,v[2]); w.h=v[3]; }
      if(m.kind==='xlay'&&!w.opts) w.opts=Object.assign(capXlOpts(),{seed:_capXl.seed||''});
      list(); cfg(); tile(); }); };
  /** Réglages de l'élément choisi. */
  const cfg=()=>{
    const m=mOf(); aside.querySelector('[data-ok]').disabled=!m;
    if(!m){ form.innerHTML=_L('<span class="ana-dim" style="grid-column:1/-1">Choisissez ci-dessous un indicateur, un diagramme ou une vue : il apparaît aussitôt dans la grille, à sa place.</span>'); return; }
    const vz=CAP_DASH_VIZ[m.kind], ser=m.kind==='series'&&w.v!=='kpi';
    const taille=`<label>${_L('Taille')}</label><span><select id="dash-w" class="phl-filter-input">${Array.from({length:cols},(_,i)=>`<option value="${i+1}"${i+1===w.w?' selected':''}>${_L(`${i+1} col.`)}</option>`).join('')}</select>
        <select id="dash-h" class="phl-filter-input">${[1,2,3,4,5,6,7,8].map(n=>`<option value="${n}"${n===w.h?' selected':''}>${_L(`${n} ligne${n>1?'s':''}`)}</option>`).join('')}</select></span>`;
    let h=`<label>${_L('Élément')}</label><b>${esc(m.g)} › ${esc(m.l)}</b>`+
      `<label>${_L('Titre')}</label><input id="dash-t" class="phl-filter-input" placeholder="${esc(capDashTitre(Object.assign({},w,{t:''}),m))}" value="${esc(w.t||'')}">`;
    if(m.kind==='diag'){
      const reps=capHomeReps();
      h+=`<label>${_L('Diagramme')}</label><span>${w.nom?`<b>${esc(w.nom)}</b> `:''}${w.uid?`<button class="cap-lf-btn" data-dref title="${_L('Reprendre l\'image du diagramme dans le .aird chargé')}">${_L('↻ Mettre à jour')}</button>`:''}</span>`+
        (reps.length?`<label></label><span><input id="dash-dq" class="phl-filter-input" placeholder="${_L('🔍 Choisir un diagramme…')}" value="${esc(sd.dq||'')}"><div class="dash-dl"></div></span>`
          :`<label></label><span class="ana-dim">${_L('Aucun .aird chargé :')} <button class="cap-lf-btn" data-aird>${_L('📂 Ouvrir le .aird…')}</button></span>`)+taille;
    } else if(m.kind==='xlay'){
      const o=w.opts, se=o.seed&&capLoaded&&capGetElementById_(o.seed);
      h+=`<label>${_L('Mode')}</label><select id="dash-xm" class="phl-filter-input"><option value="el"${o.mode==='el'?' selected':''}>${_L('À partir d\'un élément')}</option><option value="cat"${o.mode==='cat'?' selected':''}>${_L('Toute une catégorie')}</option></select>`+
        (o.mode==='cat'?`<label>${_L('Catégorie')}</label><select id="dash-xc" class="phl-filter-input">${CAP_TRACE_CATS.map(c=>`<option value="${c.k}"${o.cat===c.k?' selected':''}>${esc(c.label)}</option>`).join('')}</select>`
          :`<label>${_L('Départ')}</label><span>${se?`<b>${esc(se.attrs.name||'')}</b>`:`<span class="ana-dim">${_L('à choisir')}</span>`}<input id="dash-xq" class="phl-filter-input" placeholder="${_L('🔍 Élément de départ…')}" value="${esc(sd.xq||'')}"><div class="dash-dl"></div></span>`+
           `<label>${_L('Sens')}</label><select id="dash-xd" class="phl-filter-input"><option value="dir"${o.dir==='dir'?' selected':''}>${_L('Réalisations vers le haut et vers le bas')}</option><option value="all"${o.dir==='all'?' selected':''}>${_L('Tous les liens de proche en proche')}</option></select>`)+
        `<label></label><label class="xl-opt"><input type="checkbox" id="dash-xf"${o.fnCh?' checked':''}> ${_L('Fonctions des chaînes')}</label>`+taille;
    } else {
      h+=(m.kind==='text'?`<label>${_L('Texte')}</label><textarea id="dash-txt" class="phl-filter-input" style="height:70px">${esc(w.txt||'')}</textarea>`:'')+
        `<label>${_L('Représentation')}</label><select id="dash-v" class="phl-filter-input">${vz.map(v=>`<option value="${v[0]}"${v[0]===w.v?' selected':''}>${v[1]}</option>`).join('')}</select>`+taille+
        (ser?`<label>${_L('Catégories')}</label><select id="dash-top" class="phl-filter-input">${[[5,_L('5 premières')],[8,_L('8 premières')],[10,_L('10 premières')],[15,_L('15 premières')],[20,_L('20 premières')],[0,_L('Toutes')]].map(([n,l])=>`<option value="${n}"${(+w.top||0)===n?' selected':''}>${l}</option>`).join('')}</select>`+
          `<label>${_L('Tri')}</label><select id="dash-sort" class="phl-filter-input"><option value="">${_L('Par défaut')}</option><option value="value"${w.sort==='value'?' selected':''}>${_L('Valeur décroissante')}</option><option value="natural"${w.sort==='natural'?' selected':''}>${_L('Ordre naturel')}</option></select>`:'')+
        capDashObjHtml(m, w);
    }
    form.innerHTML=h;
    const q=id=>form.querySelector('#'+id);
    const upd=()=>{ w.t=q('dash-t').value.trim(); if(q('dash-v')) w.v=q('dash-v').value; if(q('dash-w')) w.w=+q('dash-w').value; if(q('dash-h')) w.h=+q('dash-h').value;
      if(q('dash-top')) w.top=+q('dash-top').value; if(q('dash-sort')) w.sort=q('dash-sort').value; if(q('dash-txt')) w.txt=q('dash-txt').value;
      if(q('dash-os')){ const o={sens:q('dash-os').value}, v=id=>q(id)&&q(id).value!==''?+q(id).value:null;   // 🎯 objectif de l'élément
        if(q('dash-oc')) o.cible=v('dash-oc'); else { o.bon=v('dash-ob'); o.moyen=v('dash-om'); }
        const vide=!o.sens&&o.bon==null&&o.moyen==null; if(vide||(q('dash-oc')&&!o.sens)) delete w.obj; else w.obj=o; }
      tile(); };
    form.querySelectorAll('#dash-os').forEach(el=>el.addEventListener('change',()=>{ upd(); cfg(); }));   // sens changé : libellés ≥ / ≤ redessinés
    form.querySelectorAll('#dash-t,#dash-v,#dash-w,#dash-h,#dash-top,#dash-sort,#dash-txt,#dash-ob,#dash-om,#dash-oc').forEach(el=>el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{ const s0=ser; upd(); if(el.id==='dash-v'&&s0!==(m.kind==='series'&&w.v!=='kpi')) cfg(); }));
    // Diagramme : choix dans la liste du .aird, image reprise par la visionneuse (vue 🔲 ouverte un instant)
    const prendre=async uid=>{ const r=capHomeReps().find(x=>x.uid===uid); if(!r) return;
      form.querySelector('.dash-dl')&&(form.querySelector('.dash-dl').innerHTML=`<div class="ana-dim">${_L('⏳ Image du diagramme…')}</div>`);
      const svg=(await capDosDiagSvgs([uid]))[uid];
      if(svg){ const p=capDiagPlanche(r, svg, {cadre:false, cartouche:false, desc:false}); Object.assign(w,{uid, nom:r.nom, svg:p.svg}); if(w.h<3) w.h=3; }
      done(); };
    const dq=q('dash-dq'), dl=form.querySelector('.dash-dl');
    if(dq){ const lst=()=>{ const t=(sd.dq||'').toLowerCase(), l=capHomeReps().filter(r=>!t||(r.nom+' '+(r.sigle||'')).toLowerCase().includes(t)).slice(0,60);
        dl.innerHTML=l.map(r=>`<div class="ctx-i" data-duid="${esc(r.uid)}"><b style="color:${(CAP_LAYERS[r.couche]||{}).color||'#8b949e'};font-size:10px">${esc(r.couche||'')}</b> ${esc(r.nom)}</div>`).join('');
        dl.querySelectorAll('[data-duid]').forEach(x=>x.onclick=()=>prendre(x.dataset.duid)); };
      dq.oninput=()=>{ sd.dq=dq.value; lst(); }; lst(); }
    form.querySelector('[data-dref]')?.addEventListener('click',()=>prendre(w.uid));
    form.querySelector('[data-aird]')?.addEventListener('click',()=>capDiagPickAird());
    // Liens entre couches
    const xo=w.opts, re=()=>{ cfg(); tile(); };
    q('dash-xm')?.addEventListener('change',e=>{ xo.mode=e.target.value; re(); });
    q('dash-xc')?.addEventListener('change',e=>{ xo.cat=e.target.value; re(); });
    q('dash-xd')?.addEventListener('change',e=>{ xo.dir=e.target.value; re(); });
    q('dash-xf')?.addEventListener('change',e=>{ xo.fnCh=e.target.checked; re(); });
    const xq=q('dash-xq');
    if(xq){ const lst=()=>{ const t=(sd.xq||'').trim().toLowerCase(); if(t.length<2){ dl.innerHTML=''; return; }
        const l=capXlChercher(t, 40).slice(0,40);
        dl.innerHTML=l.map(e=>`<div class="ctx-i" data-xs="${esc(e.id)}"><b style="color:${(CAP_LAYERS[e.layer]||{}).color};font-size:10px">${esc(e.layer)}</b> ${esc(e.name)} <span class="ana-dim">${esc(capAnaHuman(e.type))}</span></div>`).join('');
        dl.querySelectorAll('[data-xs]').forEach(x=>x.onclick=()=>{ xo.seed=x.dataset.xs; sd.xq=''; re(); }); };
      xq.oninput=()=>{ sd.xq=xq.value; lst(); }; lst(); }
  };
  aside.querySelector('#dash-q').oninput=e=>{ sd.q=e.target.value; list(); };
  aside.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{ if(b.dataset.cat==='1') groups.forEach(g=>sd.open.add(g)); else sd.open.clear(); list(); });
  aside.querySelector('[data-vides]').onchange=e=>{ _capNav.dashVides=e.target.checked; capNavSave(); list(); };
  // Valeurs de tout le catalogue calculées en arrière-plan : lignes mises à jour à mesure, catalogue redessiné à la fin
  const aCalc=cat.filter(m=>!CAP_DASH_SANS_VALEUR.has(m.kind)&&valDe(m)===undefined), calc=aside.querySelector('.dash-cat-calc');
  if(aCalc.length){ let n=0; calc.textContent='⏳';
    capDashCalculerFond(aCalc, (m,v)=>{ V.set(m.id,v); n++; if(n%20===0) calc.textContent=`⏳ ${Math.round(100*n/aCalc.length)} %`;
        const el=L.querySelector(`[data-m="${CSS.escape(m.id)}"]`); if(el&&!_capNav.dashVides){ const x=document.createElement('div'); x.innerHTML=ligne(m); const nv=x.firstChild; nv.onclick=el.onclick; el.replaceWith(nv); } },
      ()=>{ calc.textContent=''; const sc=L.scrollTop; list(); L.scrollTop=sc; }, ()=>aside.isConnected); }
  aside.querySelectorAll('[data-sx]').forEach(b=>b.onclick=()=>{ st.side=null; done(); });
  aside.querySelector('[data-ok]').onclick=()=>{ if(!w.m) return;
    if(sd.w0) Object.assign(sd.w0,w); else if(sd.at>=0) dash.widgets.splice(sd.at,0,w); else dash.widgets.push(w);
    st.side=null; done(); };
  list(); cfg();
  if(w.m) L.querySelector('.dash-cat-i.sel')?.scrollIntoView({block:'nearest'});
  grid.querySelector('.dash-cur')?.scrollIntoView({block:'nearest'});
}
