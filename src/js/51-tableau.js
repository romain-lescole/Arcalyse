/* ══ ▤ TABLEAU — onglets de vues, tri, ordre des colonnes, colonnes de relations, export CSV ══
 * Complète le tableau de 21-capella-vues-base.js (⊞ Colonnes, filtres par colonne, largeurs,
 * ✨ Colonne par chemin) avec ce que proposait l'ancienne 📊 Table View, retirée :
 *  - onglets de vues (chacun : colonnes affichées et leur ordre, filtres, largeurs, tri) ;
 *  - tri par clic sur l'en-tête (▲ / ▼ / sans tri) et déplacement des colonnes par glisser-déposer ;
 *  - colonnes de relations : les relations de 🔗 Liens (CAP_LINK_SECTIONS), dans les deux sens ;
 *  - export CSV des colonnes affichées (toutes les lignes filtrées, dans l'ordre du tri).
 * Les réglages de l'ancienne Table View (page enregistrée, fichier ⚙, vue .json) sont convertis en onglets.
 * L'état des onglets (capTableTabs, capTableTabIdx, capTableSort) est déclaré dans 21, car il est relu
 * au chargement de la page par capCfgRestoreViews (46).
 */

/** Crée un onglet de vue du tableau.
 * @param {string} name - Nom de l'onglet
 * @param {object} [from] - Onglet dont on copie les colonnes et largeurs (nouvel onglet = copie de la vue, sans type coché)
 * @returns {object} {id, name, visibleCols, colFilters, colWidths, sort, types, scope, display}
 */
function capTableTabNew(name, from){
  return {
    id:'ttab-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),
    name:name||_L('Vue 1'),
    visibleCols: from&&from.visibleCols ? [...from.visibleCols] : null,
    colFilters:{},
    colWidths: from ? {...(from.colWidths||{})} : {},
    sort:{col:null, dir:1},
    // Types cochés propres à l'onglet : aucun pour un nouvel onglet ; null = reprendre ceux des autres vues
    types: from ? [] : null,
    scope:{ids:[], direct:false},  // 🎯 portée : vide = tout le modèle
    display:{mode:'rows', cont:'compact', level:2, open:{}}   // ☰ Lignes / 🌳 Arbre
  };
}

/** Garantit l'existence d'au moins un onglet ; le premier reprend l'état courant du tableau. */
function capTableTabsEnsure(){
  if (capTableTabs && capTableTabs.length) return;
  capTableTabs=[capTableTabNew(_L('Vue 1'))]; capTableTabIdx=0;
  capTableSyncToTab();
}

/** Copie l'état de travail du tableau (colonnes, filtres, largeurs, tri) dans l'onglet actif. */
function capTableSyncToTab(){
  const t=capTableTabs&&capTableTabs[capTableTabIdx]; if(!t) return;
  t.visibleCols=capTableVisibleCols; t.colFilters=capTableColFilters; t.colWidths=capTableColWidths; t.sort=capTableSort; t.scope=capTableScope; t.display=capTableDisplay;
  if (_capTableTypesOn) t.types=[...capEnabledTypes];
}

/** Charge l'état de l'onglet actif dans les variables de travail du tableau. */
function capTableSyncFromTab(){
  const t=capTableTabs&&capTableTabs[capTableTabIdx]; if(!t) return;
  capTableVisibleCols=t.visibleCols||null; capTableColFilters=t.colFilters||{};
  capTableColWidths=t.colWidths||{}; capTableSort=t.sort||{col:null, dir:1};
  capTableScope=t.scope&&Array.isArray(t.scope.ids) ? t.scope : (t.scope={ids:[], direct:false});
  capTableDisplay=t.display&&t.display.mode ? t.display : (t.display={mode:'rows', cont:'compact', level:2, open:{}});
  if(!capTableDisplay.open) capTableDisplay.open={};
  if (_capTableTypesOn) { capTableTypesLoad(); capTableSidebar(); }
}

/* ── Types cochés propres à chaque onglet ──────────────────────────────────────
 * Pendant que le ▤ Tableau est affiché, la barre latérale des types montre et modifie les types de
 * l'onglet actif ; ceux des autres vues (Cartes, Arborescence…) sont mis de côté puis rétablis. */
var _capTableTypesOn=false;  // vrai : capEnabledTypes contient les types de l'onglet actif (remis à faux au chargement d'un modèle, 20)
var _capTypesGlobal=null;    // types cochés des autres vues, mis de côté pendant l'affichage du tableau

/** Applique un ensemble de types cochés à la barre latérale (registre) et aux filtres.
 * @param {Iterable<string>} types - Types à cocher
 */
function capTableTypesApply(types){
  capEnabledTypes=new Set(types);
  Object.entries(capTypeRegistry).forEach(([t,info])=>{ info.checked=capEnabledTypes.has(t); });
}

/** Charge les types de l'onglet actif (un onglet sans réglage reprend les types des autres vues). */
function capTableTypesLoad(){
  const t=capTableTabs&&capTableTabs[capTableTabIdx]; if(!t) return;
  if (!Array.isArray(t.types)) t.types=[...(_capTypesGlobal||capEnabledTypes)];
  capTableTypesApply(t.types);
}

/** Redessine la barre latérale des types en gardant la recherche saisie. */
function capTableSidebar(){
  if (typeof capRenderSidebar==='function') capRenderSidebar((document.getElementById('cap-type-search')||{}).value||'');
}

/** Entrée dans le ▤ Tableau ou sortie : échange les types cochés de l'onglet et ceux des autres vues.
 * Appelé à chaque changement de vue (capUpdateToolbarForView).
 * @param {boolean} on - Vrai si la vue affichée est le tableau
 */
function capTableTypesView(on){
  if (on===_capTableTypesOn || !capLoaded) return;
  if (on) {
    capTableTabsEnsure();
    _capTypesGlobal=new Set(capEnabledTypes); _capTableTypesOn=true;
    capTableTypesLoad();
  } else {
    const t=capTableTabs&&capTableTabs[capTableTabIdx]; if (t) t.types=[...capEnabledTypes];
    _capTableTypesOn=false;
    capTableTypesApply(_capTypesGlobal||capEnabledTypes); _capTypesGlobal=null;
  }
  capTableSidebar();
  capTableSbOnglets(on);   // onglets 🏷 Types / 🎯 Portée du panneau de gauche
}

/** Active un onglet du tableau (l'état de l'onglet quitté est conservé).
 * @param {number} idx - Index de l'onglet
 */
function capTableTabSwitch(idx){
  capTableSyncToTab();
  capTableTabIdx=Math.max(0, Math.min(idx, capTableTabs.length-1));
  capTableSyncFromTab(); capPage=0;
  capRenderTable();
}

/** Rend la barre d'onglets du tableau : clic = ouvrir, double-clic = renommer, ✕ = fermer,
 * + = nouvel onglet (copie des colonnes de la vue affichée). */
function capRenderTableTabs(){
  const bar=document.getElementById('cap-table-tabs'); if(!bar) return;
  capTableTabsEnsure();
  bar.innerHTML='';
  capTableTabs.forEach((tab, idx)=>{
    const el=document.createElement('div');
    el.className='cap-ttab'+(idx===capTableTabIdx?' active':'');
    el.title=_L('Clic : afficher · double-clic : renommer');
    const nm=document.createElement('span'); nm.textContent=tab.name;
    nm.ondblclick=ev=>{
      ev.stopPropagation();
      const inp=document.createElement('input'); inp.className='cap-ttab-rename'; inp.value=tab.name;
      nm.replaceWith(inp); inp.focus(); inp.select();
      const commit=()=>{ tab.name=inp.value.trim()||tab.name; capRenderTableTabs(); };
      inp.onblur=commit;
      inp.onkeydown=e=>{ if(e.key==='Enter') commit(); if(e.key==='Escape') capRenderTableTabs(); };
    };
    el.appendChild(nm);
    if (capTableTabs.length>1) {
      const x=document.createElement('span'); x.className='cap-ttab-close'; x.textContent='✕'; x.title=_L('Fermer cet onglet');
      x.onclick=async ev=>{
        ev.stopPropagation();
        if (!await capConfirm(_L(`Fermer l'onglet « ${tab.name} » ?`),{ok:_L('Fermer')})) return;
        capTableSyncToTab();
        capTableTabs.splice(idx,1);
        if (capTableTabIdx>idx || capTableTabIdx>=capTableTabs.length) capTableTabIdx=Math.max(0,capTableTabIdx-1);
        capTableSyncFromTab(); capPage=0; capRenderTable();
      };
      el.appendChild(x);
    }
    el.onclick=()=>{ if(idx!==capTableTabIdx) capTableTabSwitch(idx); };
    bar.appendChild(el);
  });
  const add=document.createElement('span'); add.className='cap-ttab-add'; add.textContent='+';
  add.title=_L('Nouvel onglet (copie des colonnes de la vue affichée)');
  add.onclick=()=>{
    capTableSyncToTab();
    capTableTabs.push(capTableTabNew(_L('Vue ')+(capTableTabs.length+1), capTableTabs[capTableTabIdx]));
    capTableTabSwitch(capTableTabs.length-1);
  };
  bar.appendChild(add);
}

/* ── Colonnes de relations (relations de 🔗 Liens) ─────────────────────────────── */
var _capTableRelIdx=null; // index des relations par élément, recalculé quand capLinksData change (var : remis à zéro par 20)

/** Index des relations Capella par élément : pour chaque relation, éléments cibles (out) et sources (in).
 * @returns {object} {cléRelation: {out:{id:[{name,id}]}, in:{id:[…]}, n}}
 */
function capTableRelIndex(){
  if (!capLinksData) capLinksData=capComputeLinks();
  if (_capTableRelIdx && _capTableRelIdx._src===capLinksData) return _capTableRelIdx;
  const idx={_src:capLinksData};
  CAP_LINK_SECTIONS.forEach(sec=>{
    const rows=capLinksData[sec.key]||[]; if(!rows.length) return;
    const out={}, inn={};
    rows.forEach(r=>{
      if (!r.src||!r.tgt||!r.src.id||!r.tgt.id) return;
      (out[r.src.id]=out[r.src.id]||[]).push(r.tgt);
      (inn[r.tgt.id]=inn[r.tgt.id]||[]).push(r.src);
    });
    idx[sec.key]={out, in:inn, n:rows.length};
  });
  return _capTableRelIdx=idx;
}

/** Décode une clé de colonne de relation « rel:<relation>:out|in ».
 * @param {string} colKey - Clé de colonne
 * @returns {{sec:object, dir:string}|null} Relation et sens, ou null
 */
function capTableRelParse(colKey){
  const m=/^rel:([^:]+):(out|in)$/.exec(colKey||''); if(!m) return null;
  const sec=CAP_LINK_SECTIONS.find(s=>s.key===m[1]);
  return sec ? {sec, dir:m[2]} : null;
}

/** Libellés lisibles des deux extrémités d'une relation (types source et cible).
 * @param {object} sec - Relation de CAP_LINK_SECTIONS
 * @returns {string[]} [source, cible]
 */
function capTableRelEnds(sec){
  const h=t=>(CAP_HUMAN_NAMES[t]||{}).h||t;
  if (sec.srcT||sec.tgtT) return [h(sec.srcT||''), h(sec.tgtT||'')];
  const p=(sec.relType||'').replace(/^[^:→]*:\s*/,'').split('→').map(s=>s.trim());
  return [h(p[0]||''), h(p[1]||'')];
}

/** Valeurs d'une colonne de relation pour un élément : noms des éléments liés (sans doublon).
 * @param {object} el - Élément capAllElements
 * @param {string} colKey - Clé « rel:… »
 * @returns {string[]} Noms des éléments liés
 */
function capTableRelValues(el, colKey){
  const p=capTableRelParse(colKey); if(!p) return [];
  const ix=capTableRelIndex()[p.sec.key]; if(!ix) return [];
  const seen=new Set(), res=[];
  (ix[p.dir][el.id]||[]).forEach(x=>{ if(seen.has(x.id)) return; seen.add(x.id); res.push(x.name||x.id); });
  return res;
}

/** Libellé d'en-tête d'une colonne de relation.
 * @param {string} colKey - Clé « rel:… »
 * @returns {string} Libellé
 */
function capTableRelLabel(colKey){
  const p=capTableRelParse(colKey); if(!p) return colKey;
  const h=p.sec.humanLabel||p.sec.relType;
  return p.dir==='out' ? _L(`${h} → cibles`) : _L(`${h} ← sources`);
}

/** Ajoute au menu ⊞ Colonnes les sections « Relations — … » (groupes de 🔗 Liens) : une entrée par
 * relation présente dans le modèle, avec son nombre de liens, les types reliés et deux cases :
 * « → cibles » (éléments vers lesquels pointe la ligne) et « ← sources » (éléments qui pointent vers elle).
 * @param {HTMLElement} listWrap - Liste du menu
 * @param {string} q - Recherche en minuscules
 * @param {function(string, boolean)} onToggle - Affiche / masque une colonne
 * @returns {boolean} Vrai si au moins une relation est listée
 */
function capTableRelPicker(listWrap, q, onToggle){
  const ix=capTableRelIndex(), vis=capTableVisibleCols||CAP_TABLE_BUILTIN_COLS;
  const groups=[...CAP_LINK_GROUPS, {key:'', label:_L('Autres')}];
  const known=new Set(CAP_LINK_GROUPS.map(g=>g.key));
  let any=false;
  groups.forEach(g=>{
    const secs=CAP_LINK_SECTIONS.filter(s=>ix[s.key] && (g.key ? s.grp===g.key : !known.has(s.grp)));
    const shown=secs.filter(s=>{ if(!q) return true; const [a,b]=capTableRelEnds(s);
      return [s.humanLabel, s.relType, a, b, g.label].join(' ').toLowerCase().includes(q); });
    if (!shown.length) return;
    any=true;
    const h=document.createElement('div'); h.className='cap-colpicker-section'; h.textContent=_L('Relations — ')+g.label;
    listWrap.appendChild(h);
    shown.forEach(s=>{
      const [st,tt]=capTableRelEnds(s);
      const it=document.createElement('div'); it.className='cap-cpr';
      it.innerHTML=_L(`<div class="cap-cpr-l"><span>${capEsc(s.humanLabel||s.relType)}</span><span class="cap-cpr-n" title="Nombre de liens dans le modèle">${ix[s.key].n}</span></div>`);
      const d=document.createElement('div'); d.className='cap-cpr-d';
      [['out', _L(`→ cibles (${tt})`), _L(`Colonne sur les lignes ${st} : les ${tt} liés`)],
       ['in',  _L(`← sources (${st})`), _L(`Colonne sur les lignes ${tt} : les ${st} liés`)]].forEach(([dir,lab,tip])=>{
        const key='rel:'+s.key+':'+dir;
        const l=document.createElement('label'); l.className='cap-cpr-c'; l.title=tip;
        const cb=document.createElement('input'); cb.type='checkbox'; cb.checked=vis.includes(key);
        cb.onclick=ev=>ev.stopPropagation();
        cb.onchange=()=>onToggle(key, cb.checked);
        l.appendChild(cb); l.appendChild(document.createTextNode(' '+lab));
        d.appendChild(l);
      });
      it.appendChild(d);
      listWrap.appendChild(it);
    });
  });
  return any;
}

/* ── Lignes, tri, glisser-déposer, export ──────────────────────────────────────── */

/** Lignes du tableau : éléments filtrés (types cochés et portée de l'onglet, filtres par colonne), triés
 * selon le tri de l'onglet actif (les cellules vides restent en bas).
 * @returns {object[]} Éléments capAllElements
 */
function capTableRows(){
  // Types cochés de l'onglet seulement : la recherche et le filtre de couche des autres vues ne s'appliquent pas ici
  const inScope=capTableScopeSet();   // 🎯 portée de l'onglet (null = tout le modèle)
  const fixes=capTableLignesFixes();   // 📋 lignes données (onglet ouvert depuis un tableau de Cameo, 90), dans leur ordre
  let rows=(fixes?fixes.map(capGetElementById_).filter(Boolean):capAllElements).filter(el=>capEnabledTypes.has(el.typeName) && (!inScope||inScope.has(el.id)));
  Object.entries(capTableColFilters).forEach(([colKey,val])=>{
    if (!val) return;
    const q=val.toLowerCase();
    rows=rows.filter(el=>capTableGetVal(el,colKey).toLowerCase().includes(q));
  });
  const vis=capTableVisibleCols||CAP_TABLE_BUILTIN_COLS, c=capTableSort.col, d=capTableSort.dir||1;
  if (c && vis.includes(c)) {
    const cache=new Map();
    const v=el=>{ let x=cache.get(el); if(x===undefined){ x=capTableGetVal(el,c); cache.set(el,x); } return x; };
    rows=rows.slice().sort((a,b)=>{ const A=v(a), B=v(b);
      if (!A&&B) return 1; if (A&&!B) return -1;
      return A.localeCompare(B,'fr',{numeric:true, sensitivity:'base'})*d; });
  }
  return rows;
}

/** Passe au tri suivant sur une colonne : croissant ▲, décroissant ▼, puis sans tri.
 * @param {string} colKey - Clé de colonne
 */
function capTableSortCycle(colKey){
  if (capTableSort.col!==colKey) capTableSort={col:colKey, dir:1};
  else if (capTableSort.dir===1) capTableSort={col:colKey, dir:-1};
  else capTableSort={col:null, dir:1};
  capPage=0; capRenderTableBodyOnly();
}

var _capTableDragCol=null; // colonne en cours de déplacement

/** Rend un en-tête déplaçable : glisser-déposer sur un autre en-tête pour changer l'ordre des colonnes.
 * @param {HTMLElement} th - En-tête
 * @param {string} colKey - Clé de la colonne
 * @param {HTMLElement} thead - En-tête du tableau (nettoyage des repères)
 */
function capTableColDnD(th, colKey, thead){
  th.draggable=true;
  th.ondragstart=ev=>{
    if (_capColResizing) { ev.preventDefault(); return; }
    _capTableDragCol=colKey;
    ev.dataTransfer.effectAllowed='move'; ev.dataTransfer.setData('text/plain', colKey);
    requestAnimationFrame(()=>th.classList.add('cap-col-dragging'));
  };
  th.ondragend=()=>{
    th.classList.remove('cap-col-dragging'); _capTableDragCol=null;
    thead.querySelectorAll('.cap-col-drag-over').forEach(e=>e.classList.remove('cap-col-drag-over'));
  };
  th.ondragover=ev=>{
    if (!_capTableDragCol||_capTableDragCol===colKey) return;
    ev.preventDefault(); th.classList.add('cap-col-drag-over');
  };
  th.ondragleave=ev=>{ if(!th.contains(ev.relatedTarget)) th.classList.remove('cap-col-drag-over'); };
  th.ondrop=ev=>{
    ev.preventDefault(); th.classList.remove('cap-col-drag-over');
    const src=_capTableDragCol; if (!src||src===colKey) return;
    const o=capTableVisibleCols, from=o.indexOf(src), to=o.indexOf(colKey); if (from<0||to<0) return;
    o.splice(from,1); o.splice(to,0,src);
    capRenderTableBodyOnly();
  };
}

/** Exporte les colonnes affichées, pour toutes les lignes filtrées (dans l'ordre du tri ; en 🌳 arbre : ordre de l'arbre déplié, avec
 * les colonnes Niveau et Chemin), au format retenu (⚙ Préférences › Exports, ou dernier choix du menu ⬇ Exporter ▾). */
function capTableCsv(){ capTableExporter(capExportFormat()); }

/** ⬇ Page HTML du ▤ Tableau (page autonome : tri, largeurs réglables, recherche, impression). */
function capTableHtml(){ capTableExporter('html'); }

/** Commandes du menu ⬇ Exporter ▾ du ▤ Tableau : [format, libellé, infobulle]. */
const CAP_TABLE_EXPORTS=[
  ['csv', _L('📄 CSV'), _L('Point-virgule, UTF-8 : s\'ouvre dans Excel ou tout tableur')],
  ['xlsx', _L('📗 Excel (.xlsx)'), _L('Classeur : en-tête figé, filtres, largeurs de colonnes')],
  ['html', _L('🌐 Page HTML'), _L('Page autonome : tri par colonne, largeurs réglables, recherche, impression ; texte riche, vue empilée et icônes gardés')],
  ['docx', _L('📝 Word (.docx)'), _L('Tableau Word : en-tête répété sur chaque page, largeurs reprises de l\'écran, paysage au-delà de 5 colonnes ; texte riche et vue empilée gardés')],
  ['clip', _L('📋 Copier le tableau'), _L('Toutes les lignes filtrées, à coller dans Excel ou Word (texte tabulé et tableau)')]];

/**
 * Exporte l'onglet affiché du ▤ Tableau dans un format donné ; le format choisi devient celui des boutons ⬇ des autres tableaux.
 * HTML et Word gardent le texte riche (🖼 Texte riche), la vue ☰ Empilé (une valeur par ligne) et les largeurs de l'écran ; la page HTML
 * reprend aussi les icônes des éléments (🖼 Icônes).
 * @param {'csv'|'xlsx'|'html'|'docx'|'clip'} fmt - Format, ou copie dans le presse-papiers
 */
function capTableExporter(fmt){
  const riche=fmt==='html'||fmt==='docx', t=capTableExportLignes(riche, fmt==='html'), tab=capTableTabs&&capTableTabs[capTableTabIdx];
  if(fmt==='clip'){ const txt=v=>v&&typeof v==='object'&&v.html!=null?capHtmlToText(v.html):v;
    capClipCopy([t.entetes, ...t.lignes.map(r=>r.map(txt))], ()=>capToast(_L(`✔ ${t.lignes.length} ligne(s) copiée(s)`))); return; }
  if(CAP_EXPORT_CLES.includes(fmt)&&fmt!==capExportFormat()) capExportPoser(fmt);   // dernier format choisi : retenu pour tous les tableaux
  capTableauTelecharger(fmt, t.nom+'.'+fmt, t.entetes, t.lignes, {titre:(tab&&tab.name)||_L('Tableau'), largeurs:t.largeurs});
}

/**
 * Menu ⬇ Exporter ▾ du ▤ Tableau, ouvert sous son bouton : CSV, Excel, page HTML, Word, copie du tableau.
 * @param {HTMLElement} ancre - Bouton
 */
function capTableExportMenu(ancre){
  const D=document; D.getElementById('cap-xfmt-menu')?.remove();
  const m=D.createElement('div'), f=capExportFormat(); m.id='cap-xfmt-menu'; m.className='cap-xfmt-menu';
  m.innerHTML=`<div class="cdg-vdx-t">${_L('⬇ Exporter les lignes filtrées en…')}</div>`+CAP_TABLE_EXPORTS.map(([k,l,t])=>(k==='clip'?'<div class="cdg-vdx-sep"></div>':'')+
    `<button type="button" data-xt="${k}" title="${capEsc(t)}"${k===f?' class="cur"':''}>${capEsc(l)}</button>`).join('');
  D.body.appendChild(m);
  const r=ancre.getBoundingClientRect(), w=m.offsetWidth;
  m.style.left=Math.max(4, Math.min(r.left, innerWidth-w-4))+'px'; m.style.top=(r.bottom+3)+'px';
  const fermer=()=>{ m.remove(); D.removeEventListener('mousedown', dehors, true); };
  const dehors=e=>{ if(!m.contains(e.target)&&e.target!==ancre) fermer(); };
  D.addEventListener('mousedown', dehors, true);
  m.addEventListener('click', e=>{ const o=e.target.closest('[data-xt]'); if(!o) return; fermer(); capTableExporter(o.dataset.xt); });
}

/**
 * Lignes d'export du ▤ Tableau (onglet affiché) : colonnes visibles, lignes filtrées et triées ; en 🌳 arbre, colonnes Niveau et Chemin.
 * @param {boolean} riche - Mise en forme gardée : Description en texte riche ({html}, capSafeHtml) quand 🖼 Texte riche est actif,
 *   cellules à plusieurs valeurs une par ligne en ☰ Empilé
 * @param {boolean} [icones] - Icône de l'élément devant son nom (colonne name, si 🖼 Icônes est actif ; page HTML)
 * @returns {{nom:string, entetes:string[], lignes:Array<Array>, largeurs:number[]}} nom de fichier (sans extension), en-têtes, lignes,
 *   largeurs des colonnes à l'écran (pixels)
 */
function capTableExportLignes(riche, icones){
  const cols=capTableVisibleCols||CAP_TABLE_BUILTIN_COLS;
  const tab=capTableTabs&&capTableTabs[capTableTabIdx];
  const nm=(tab?tab.name:'tableau').replace(/[^\w\-àâäéèêëîïôöùûüç ]+/gi,'').trim().replace(/\s+/g,'-')||'tableau';
  const rt=riche&&capTableRicheOn(), empile=riche&&capTableMultiValDisplay==='stacked', ico=icones&&typeof capTableIconesOn==='function'&&capTableIconesOn();
  const val=(el,c)=>{
    if(rt&&c==='description'&&/<[a-z][^>]*>/i.test(el.attrs.description||'')) return {html:`<div class="cap-desc">${capSafeHtml(el.attrs.description,{export:true})}</div>`};
    const v=empile?capTableGetValArray(el,c).filter(x=>x!=='').join('\n'):capTableGetVal(el,c);
    if(ico&&c==='name'){ const i=capIco(el.id); if(i) return {html:`<span class="r-ico">${i}</span>${capEsc(v).replace(/\n/g,'<br>')}`}; }
    return v; };
  const larg=cols.map(c=>capTableColWidths[c]||160);
  if (capTableDisplay.mode==='tree') {
    // Arbre : lignes dans l'ordre de l'arbre entièrement déplié, avec niveau et chemin des conteneurs
    const it=capTableTreeItems(capTableRows(), true).filter(x=>x.row);
    return {nom:'tableau-'+nm, entetes:[_L('Niveau'),_L('Chemin'),...cols.map(capTableColLabel)], lignes:it.map(x=>[x.depth, x.path.join(' › '), ...cols.map(c=>val(x.el,c))]), largeurs:[60, 220, ...larg]};
  }
  return {nom:'tableau-'+nm, entetes:cols.map(capTableColLabel), lignes:capTableRows().map(el=>cols.map(c=>val(el,c))), largeurs:larg};
}

/* ── Réglages enregistrés (⚙, 💾 Page HTML, 💾 Sauver vue) ─────────────────────── */

/** État du tableau pour l'enregistrement : onglets, colonnes par chemin, affichage des cellules multiples.
 * Les champs de l'onglet actif sont aussi écrits à plat (lecture par une version antérieure).
 * @returns {object} État sérialisable
 */
function capTableCfgGet(){
  capTableTabsEnsure(); capTableSyncToTab();
  return {tabs:capTableTabs, active:capTableTabIdx, customCols:capTableCustomCols, multiValDisplay:capTableMultiValDisplay, riche:capTableRiche, icones:capTableIcones,
    visibleCols:capTableVisibleCols, colFilters:capTableColFilters, colWidths:capTableColWidths};
}

/** Applique un état enregistré du tableau (format à onglets, ou ancien format à une seule vue).
 * @param {object} v - État produit par capTableCfgGet (ou ancien format)
 */
function capTableCfgSet(v){
  capTableCustomCols=v.customCols||[]; capTableMultiValDisplay=v.multiValDisplay||'inline'; capTableRiche=v.riche==null?null:!!v.riche; capTableIcones=v.icones==null?null:!!v.icones;
  if (Array.isArray(v.tabs)&&v.tabs.length) {
    capTableTabs=v.tabs.map(t=>Object.assign(capTableTabNew(t.name), t));
    capTableTabIdx=Math.min(v.active||0, capTableTabs.length-1);
  } else {
    capTableTabs=[Object.assign(capTableTabNew(_L('Vue 1')), {visibleCols:v.visibleCols||null, colFilters:v.colFilters||{}, colWidths:v.colWidths||{}})];
    capTableTabIdx=0;
  }
  capTableSyncFromTab();
}


/** Colonnes par chemin de l'ancienne Table View reprises telles quelles : celles qui ne suivent aucune
 * relation de la Relation Map (relations propres à l'ancienne vue, sans équivalent ici).
 * @param {Array} cc - Colonnes personnalisées de la Table View
 * @returns {Array} Colonnes reprises
 */
function capTableTvCustom(cc){
  return (cc||[]).filter(c=>c&&c.key&&Array.isArray(c.steps)&&c.steps.length&&c.steps.every(s=>s&&s.property&&s.property.kind!=='rel'))
    .map(c=>({key:c.key, label:c.label, steps:c.steps}));
}

/** Convertit un onglet (ou une vue .json) de l'ancienne Table View en onglet du tableau.
 * @param {object} t - {name, colOrder, hiddenCols, filters, colWidths, sort}
 * @param {function(string):boolean} ok - Colonne reprise ?
 * @returns {object} Onglet du tableau
 */
function capTableTvTab(t, ok){
  // Correspondance des colonnes de l'ancienne Table View (fonction appelée au chargement de la page,
  // avant l'exécution de ce module : pas de constante de premier niveau ici)
  const MAP={'Name':'name','ID':'id','Type':'typeName','Human Type':'humanType','Parent':'parent','Owned element':'ownedElement'};
  const m=k=>MAP[k]||k;
  const hidden=t.hiddenCols instanceof Set ? t.hiddenCols : new Set(t.hiddenCols||[]);
  const vis=(t.colOrder||Object.keys(MAP)).filter(k=>!hidden.has(k)).map(m).filter(ok);
  const f={}, w={};
  Object.entries(t.filters||{}).forEach(([k,v])=>{ if(v&&ok(m(k))) f[m(k)]=v; });
  Object.entries(t.colWidths||{}).forEach(([k,v])=>{ if(ok(m(k))) w[m(k)]=v; });
  const s=t.sort&&t.sort.col&&ok(m(t.sort.col)) ? {col:m(t.sort.col), dir:t.sort.dir||1} : {col:null, dir:1};
  return Object.assign(capTableTabNew(t.name||_L('Vue')), {visibleCols:vis.length?vis:null, colFilters:f, colWidths:w, sort:s});
}

/** Reprend les réglages de l'ancienne 📊 Table View (page enregistrée ou fichier ⚙) : ses onglets
 * deviennent des onglets « … (Table View) » du tableau, ses colonnes par chemin compatibles sont ajoutées.
 * Rien n'est repris si la Table View n'avait pas été personnalisée.
 * @param {object} v - {tabs, active, customCols, multiValDisplay}
 * @returns {number} Nombre d'onglets ajoutés
 */
function capTableImportTv(v){
  if (!v) return 0;
  const tabs=Array.isArray(v.tabs)?v.tabs:[];
  const used=(v.customCols||[]).length || tabs.length>1 ||
    tabs.some(t=>Object.values(t.filters||{}).some(Boolean) || (t.sort&&t.sort.col));
  if (!used) return 0;
  capTableTabsEnsure(); capTableSyncToTab();
  const kept=capTableTvCustom(v.customCols);
  kept.forEach(c=>{ if(!capTableCustomCols.some(x=>x.key===c.key)) capTableCustomCols.push(c); });
  const keys=new Set(kept.map(c=>c.key));
  const ok=k=>!/^tvcustom_/.test(k) || keys.has(k);
  tabs.forEach(t=>{ const nt=capTableTvTab(t, ok); nt.name=(t.name||_L('Vue'))+_L(' (Table View)'); capTableTabs.push(nt); });
  capTableSyncFromTab();
  return tabs.length;
}

/** Applique un fichier 📂 Charger vue à l'onglet actif : vue du tableau (« capella-table-view »)
 * ou vue de l'ancienne Table View (« table-view-config »).
 * @param {object} data - Contenu du fichier
 * @returns {boolean} Vrai si le format est reconnu
 */
function capTableApplyViewFile(data){
  if (data.type==='capella-table-view') {
    capTableCustomCols=data.customCols||[];
    capTableVisibleCols=data.visibleCols||null; capTableColFilters=data.colFilters||{};
    capTableColWidths=data.colWidths||{}; capTableMultiValDisplay=data.multiValDisplay||'inline';
    capTableSort=data.sort||{col:null, dir:1};
    if (data.scope&&Array.isArray(data.scope.ids)) capTableScope={ids:[...data.scope.ids], direct:!!data.scope.direct, diags:Array.isArray(data.scope.diags)?[...data.scope.diags]:[]};
    if (data.name && capTableTabs && capTableTabs[capTableTabIdx]) capTableTabs[capTableTabIdx].name=data.name;
    return true;
  }
  if (data.type==='table-view-config') {
    const kept=capTableTvCustom(data.customCols);
    kept.forEach(c=>{ if(!capTableCustomCols.some(x=>x.key===c.key)) capTableCustomCols.push(c); });
    const keys=new Set(kept.map(c=>c.key));
    const t=capTableTvTab({name:_L('Vue'), colOrder:data.colOrder, hiddenCols:data.hiddenCols, filters:data.filters, colWidths:data.colWidths}, k=>!/^tvcustom_/.test(k)||keys.has(k));
    capTableVisibleCols=t.visibleCols; capTableColFilters=t.colFilters; capTableColWidths=t.colWidths; capTableSort={col:null, dir:1};
    capTableMultiValDisplay=data.multiValDisplay||capTableMultiValDisplay;
    return true;
  }
  return false;
}

/* ── 📋 Lignes données ─────────────────────────────────────────────────────────
 * Un onglet ouvert depuis un tableau de Cameo (🔲 Diagrammes, `capSyTabVersTableau`, 90) garde les lignes de ce tableau
 * (`lignes` : identifiants, dans leur ordre) et sa source ; types, portée et filtres s'y appliquent encore. Retirer les lignes
 * données en fait un onglet ordinaire (lignes choisies par type). */

/** Lignes données de l'onglet actif, ou null (onglet ordinaire).
 * @returns {string[]|null} Identifiants
 */
function capTableLignesFixes(){
  const t=capTableTabs&&capTableTabs[capTableTabIdx];
  return t&&Array.isArray(t.lignes)&&t.lignes.length?t.lignes:null;
}

/** Bouton « 📋 Lignes de « … » » de la barre du tableau (onglet à lignes données) : clic = les retirer après confirmation.
 * @returns {HTMLElement|null} Bouton, ou null pour un onglet ordinaire
 */
function capTableLignesButton(){
  const t=capTableTabs&&capTableTabs[capTableTabIdx], ids=capTableLignesFixes(); if(!ids) return null;
  const nom=(t.source&&t.source.nom)||t.name;
  const b=document.createElement('div'); b.className='tbtn active'; b.dataset.tc='lignes';
  b.textContent=_L(`📋 Lignes de « ${nom} » (${ids.length}) ✕`);
  b.title=_L('Lignes données par un tableau de Cameo (🔲 Diagrammes), dans son ordre. Clic : les retirer (lignes choisies par type, comme un onglet ordinaire).');
  b.onclick=async()=>{
    if(!await capConfirm(_L(`Retirer les lignes données par « ${nom} » ? L'onglet montrera alors tous les éléments des types cochés.`),{ok:_L('Retirer')})) return;
    delete t.lignes; capPage=0; capRenderTable();
  };
  return b;
}

/* ── 🎯 Portée de l'onglet ──────────────────────────────────────────────────────
 * Critères d'un onglet : types des lignes (barre latérale), portée, filtres par colonne.
 * La portée (facultative) limite les lignes aux éléments contenus dans des éléments choisis du modèle
 * (paquetages, composants, fonctions…), à tous les niveaux ou directement ; vide = tout le modèle.
 * Les éléments de portée eux-mêmes ne sont pas des lignes (seulement leur contenu). */
var _capScopeMemo=null;   // ensemble des ids en portée, recalculé quand la portée ou le modèle change
var _capScopeOpen={};     // nœuds dépliés dans l'arbre de la fenêtre 🎯 Portée
var _capScopeQ='';        // recherche dans la fenêtre 🎯 Portée
var _capScopeView='tree'; // affichage de la fenêtre 🎯 Portée : 'tree' (arbre) ou 'list' (liste à plat)
var _capScopeChips=null;  // volet 🎯 de la barre latérale : pastilles des choix dépliées (null : selon leur nombre)

/** Ensemble des identifiants des éléments en portée : contenu des éléments choisis, et / ou éléments représentés dans les diagrammes
 * choisis (`diags` ; les deux à la fois : éléments qui satisfont les deux).
 * @returns {Set<string>|null} Identifiants, ou null si la portée est vide (tout le modèle)
 */
function capTableScopeSet(){
  const sc=capTableScope, ids=(sc&&sc.ids)||[], dg=(sc&&sc.diags)||[]; if (!ids.length&&!dg.length) return null;
  const key=ids.join('|')+'#'+(sc.direct?1:0)+'#'+dg.join('|')+'#'+(typeof capHomeReps==='function'?capHomeReps().length:0);
  if (_capScopeMemo && _capScopeMemo.key===key && _capScopeMemo.doc===cap_xmlDoc) return _capScopeMemo.set;
  const {childrenOf}=capGetParentIndex(); let set=null;
  if (ids.length) { set=new Set();
    ids.forEach(id=>{
      if (sc.direct) { (childrenOf[id]||[]).forEach(c=>set.add(c)); return; }
      const stack=[...(childrenOf[id]||[])];
      while (stack.length) { const c=stack.pop(); if (set.has(c)) continue; set.add(c); (childrenOf[c]||[]).forEach(x=>stack.push(x)); }
    }); }
  if (dg.length) { const d=new Set(); dg.forEach(u=>capTableDiagIds(u).forEach(i=>d.add(i))); set=set?new Set([...set].filter(i=>d.has(i))):d; }
  _capScopeMemo={key, doc:cap_xmlDoc, set};
  return set;
}

/**
 * Éléments représentés dans un diagramme (🎯 portée du ▤ Tableau) : éléments dessinés (formes, liens, ports, Parts) et éléments qu'ils
 * désignent (composant d'une Part, élément impliqué), lus sur le dessin sans ouvrir le diagramme.
 * @param {string} uid - Diagramme
 * @returns {Set<string>} identifiants
 */
function capTableDiagIds(uid){
  const svg=capDiagSvgVite(uid);
  return svg?capDosDiagEls(uid, svg).vus:new Set(capDosDiagIdx().get(uid)||[]);
}

/** Libellé court de la portée pour le bouton de la barre du tableau.
 * @returns {string} « tout le modèle », nom de l'élément, ou nombre d'éléments
 */
function capTableScopeLabel(){
  const ids=(capTableScope&&capTableScope.ids)||[], dg=(capTableScope&&capTableScope.diags)||[];
  if (dg.length) { const r=dg.length===1&&capHomeReps().find(x=>x.uid===dg[0]); const l=r?'🔲 '+capDosNomDiag(r.nom):_L(`🔲 ${dg.length} diagramme(s)`); return ids.length?l+' + '+(ids.length===1?_L('1 élément'):ids.length+_L(' éléments')):l; }
  if (!ids.length) return _L('tout le modèle');
  if (ids.length===1) { const e=capGetElementById_(ids[0]); return e ? (e.attrs.name||e.typeName) : _L('1 élément'); }
  return ids.length+_L(' éléments');
}

/** Bouton « 🎯 Portée » de la barre du tableau (info-bulle : éléments choisis et mode).
 * @returns {HTMLElement} Bouton
 */
function capTableScopeButton(){
  const ids=(capTableScope&&capTableScope.ids)||[], dg=(capTableScope&&capTableScope.diags)||[];
  const b=document.createElement('div'); b.className='tbtn'+(ids.length||dg.length?' active':''); b.dataset.tc='scope';   // data-tc : repères stables (tests, toutes langues)
  b.textContent=_L('🎯 Portée : ')+capTableScopeLabel();
  b.title=ids.length
    ? _L('Lignes limitées au contenu (')+(capTableScope.direct?_L('directement contenu'):_L('à tous les niveaux'))+_L(') de :\n')
      + ids.map(id=>{ const e=capGetElementById_(id); return '• '+(e?(e.attrs.name||_L('(sans nom)'))+' ['+((CAP_HUMAN_NAMES[e.typeName]||{}).h||e.typeName)+']':id); }).join('\n')
      + (dg.length?_L('\nReprésentés dans :\n')+dg.map(u=>{ const r=capHomeReps().find(x=>x.uid===u); return '• 🔲 '+(r?r.nom:u); }).join('\n'):'')
    : dg.length ? _L('Lignes limitées aux éléments représentés dans :\n')+dg.map(u=>{ const r=capHomeReps().find(x=>x.uid===u); return '• 🔲 '+(r?r.nom:u); }).join('\n')
    : _L('Portée de l\'onglet : limiter les lignes aux éléments contenus dans des paquetages, composants… choisis, ou représentés dans des diagrammes choisis (vide = tout le modèle)');
  b.onclick=()=>capTableScopeDialog();
  return b;
}

/* ── Panneau de gauche du ▤ Tableau : onglets 🏷 Types / 🎯 Portée ; menu 🏷 ▾ de la barre ─────────────── */
/** Volet affiché dans le panneau de gauche du ▤ Tableau : 'types' (types d'éléments) ou 'portee' (🎯 portée de l'onglet). */
var _capTableSb='types';
/** Signature de la portée dessinée dans le volet 🎯 Portée (onglet et portée) : le volet n'est redessiné que si elle change. */
var _capScopePanelSig='';
/** Signature de la portée de l'onglet affiché (onglet, éléments, mode, diagrammes). @returns {string} */
function capTableScopeSig(){ const sc=capTableScope||{}; return capTableTabIdx+'#'+(sc.ids||[]).join('|')+'#'+(sc.direct?1:0)+'#'+(sc.diags||[]).join('|')+'#'+(sc.seul?1:0); }

/**
 * Onglets 🏷 Types d'éléments / 🎯 Portée en tête du panneau de gauche : montrés dans le ▤ Tableau seulement (ailleurs, le panneau
 * ne montre que les types). Appelée à chaque changement de vue (`capTableTypesView`).
 * @param {boolean} on - Vrai si la vue affichée est le tableau
 */
function capTableSbOnglets(on){
  const o=document.getElementById('cap-sb-onglets'), l=document.getElementById('cap-sb-titre'); if(!o) return;
  o.style.display=on?'flex':'none'; if(l) l.style.display=on?'none':'';
  capTableSbMontrer(on?_capTableSb:'types', true);
}

/**
 * Affiche un volet du panneau de gauche du ▤ Tableau.
 * @param {string} k - 'types' ou 'portee'
 * @param {boolean} [garder] - Ne pas retenir le choix (affichage forcé hors du tableau)
 */
function capTableSbMontrer(k, garder){
  if(!garder) _capTableSb=k;
  const portee=k==='portee', P=document.getElementById('cap-sb-portee');
  ['cap-sidebar-hdr','cap-type-list'].forEach(id=>{ const e=document.getElementById(id); if(e) e.style.display=portee?'none':''; });
  if(P) P.style.display=portee?'flex':'none';
  document.querySelectorAll('#cap-sb-onglets [data-sbo]').forEach(b=>b.classList.toggle('active', b.dataset.sbo===k));
  if(portee) capTableScopePanelMaj(true);
}

/**
 * Redessine le volet 🎯 Portée du panneau de gauche s'il est affiché et que la portée a changé (autre onglet, fenêtre 🎯 Portée) ;
 * appelée à chaque rendu de la barre du tableau (21).
 * @param {boolean} [force] - Redessiner même si la portée n'a pas changé
 */
function capTableScopePanelMaj(force){
  const P=document.getElementById('cap-sb-portee'); if(!P||P.style.display==='none'||!capLoaded) return;
  const sig=capTableScopeSig(); if(!force&&sig===_capScopePanelSig) return;
  _capScopePanelSig=sig; capTableScopeUi(P, null, true);
}

/**
 * Bouton 🏷 ▾ de la barre du ▤ Tableau : types d'éléments de l'onglet dans un menu (comme le volet 🏷 du panneau de gauche).
 * @returns {HTMLElement} Bouton
 */
function capTableTypesBouton(){
  const R=Object.values(capTypeRegistry||{}), n=R.filter(i=>i.checked).length;
  const b=document.createElement('div'); b.className='tbtn'+(n<R.length?' active':''); b.dataset.tc='types';
  b.innerHTML=`🏷<span class="cap-tm-n">${n}</span> ▾`;
  b.title=_L(`Types d'éléments de l'onglet : ${n} coché(s) sur ${R.length} — liste à cocher`);
  b.onclick=e=>{ e.stopPropagation(); capTableTypesMenu(b); };
  return b;
}

/**
 * Menu 🏷 Types d'éléments sous le bouton de la barre : filtre, Tout cocher / Aucun / Défaut, types par couche ou famille (mêmes cases
 * que le panneau de gauche, tenues à jour ensemble). Un second clic sur le bouton, Échap ou un clic ailleurs le ferme.
 * @param {HTMLElement} ancre - Bouton
 */
function capTableTypesMenu(ancre){
  const ex=document.getElementById('cap-types-menu');
  if(ex){ ex._fermer(); return; }   // second clic sur le bouton : fermeture
  const m=document.createElement('div'); m.id='cap-types-menu'; m.className='cap-types-menu';
  m.innerHTML=`<div class="cap-tm-h"><b>${_L('🏷 Types d\'éléments')}</b><span class="ana-dim cap-tm-c"></span></div>`+
    `<input class="inp cap-tm-q" placeholder="${_L('Filtrer les types…')}">`+
    `<div class="cap-tm-b"><button class="cap-lf-btn" data-tm="cap-sb-all">${_L('Tout cocher')}</button><button class="cap-lf-btn" data-tm="cap-sb-none">${_L('Aucun')}</button><button class="cap-lf-btn" data-tm="cap-sb-def">${_L('Défaut')}</button></div>`+
    `<div class="cap-tm-l"></div>`;
  document.body.appendChild(m);
  const r=ancre.getBoundingClientRect();
  m.style.left=Math.max(4, Math.min(r.left, innerWidth-m.offsetWidth-8))+'px'; m.style.top=(r.bottom+3)+'px';
  m.style.maxHeight=Math.max(200, innerHeight-r.bottom-16)+'px';
  const q=m.querySelector('.cap-tm-q');
  capTableTypesMenuMaj();
  q.oninput=()=>capTableTypesMenuMaj();
  m.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{ document.getElementById(b.dataset.tm)?.click(); capTableTypesMenuMaj(); });
  setTimeout(()=>q.focus(), 0);
  const fermer=e=>{ if(e&&e.type==='keydown'&&e.key!=='Escape') return; if(e&&e.type==='mousedown'&&(m.contains(e.target)||e.target.closest('[data-tc="types"]'))) return;
    m.remove(); document.removeEventListener('mousedown', fermer, true); document.removeEventListener('keydown', fermer, true); };
  m._fermer=fermer;
  document.addEventListener('mousedown', fermer, true); document.addEventListener('keydown', fermer, true);
}

/** Redessine la liste du menu 🏷 Types s'il est ouvert (après un changement de cases ici ou dans le panneau de gauche). */
function capTableTypesMenuMaj(){
  const m=document.getElementById('cap-types-menu'); if(!m) return;
  const l=m.querySelector('.cap-tm-l'), q=m.querySelector('.cap-tm-q'), sc=l.scrollTop;
  capRenderSidebar(q?q.value:'', l); l.scrollTop=sc;
  const R=Object.values(capTypeRegistry||{}); m.querySelector('.cap-tm-c').textContent=`${R.filter(i=>i.checked).length} / ${R.length}`;
  const b=document.querySelector('[data-tc="types"] .cap-tm-n'); if(b) b.textContent=R.filter(i=>i.checked).length;
}

/** Ouvre la fenêtre 🎯 Portée de l'onglet : éléments choisis (✕ pour retirer), mode (à tous les niveaux /
 * directement contenus), arbre du modèle (▶ déplier, case = ajouter / retirer) et recherche par nom ou type.
 * Affichage 🌳 Arbre (avec une recherche : résultats et leurs conteneurs grisés) ou ☰ Liste (≤ 300 lignes).
 * Chaque changement s'applique immédiatement au tableau (ou, avec `opt`, à la vue qui a ouvert la fenêtre : ▦ Matrice, 90).
 * Même contenu que le volet 🎯 Portée du panneau de gauche du ▤ Tableau (`capTableScopePanelMaj`).
 * @param {{scope:object, titre:string, sous:string, change:function}} [opt] - Portée à modifier {ids, direct}, titre, texte
 *   d'explication (HTML) et fonction appelée à chaque changement ; sans `opt` : portée de l'onglet du ▤ Tableau
 */
function capTableScopeDialog(opt){
  let ov=document.getElementById('cap-scope-ov');
  if (!ov) { ov=document.createElement('div'); ov.id='cap-scope-ov'; document.body.appendChild(ov);
    ov.addEventListener('click',e=>{ if(e.target===ov) ov.style.display='none'; }); }
  capTableScopeUi(ov, opt, false);
  ov.style.display='flex';
}

/**
 * Contenu de la 🎯 Portée, dans la fenêtre (`capTableScopeDialog`) ou dans le volet 🎯 Portée du panneau de gauche du ▤ Tableau
 * (présentation étroite : modes l'un sous l'autre, recherche puis affichages, arbre jusqu'en bas, sans bouton Fermer).
 * @param {HTMLElement} ov - Conteneur (fond de la fenêtre, ou volet du panneau)
 * @param {object} [opt] - Comme `capTableScopeDialog`
 * @param {boolean} panneau - Vrai pour le volet du panneau de gauche
 */
function capTableScopeUi(ov, opt, panneau){
  const S=opt&&opt.scope||capTableScope;
  if(!Array.isArray(S.diags)) S.diags=[];
  if(opt&&_capScopeView==='diag') _capScopeView='tree';   // ▦ Matrice : pas de portée par diagramme
  const tab=capTableTabs&&capTableTabs[capTableTabIdx], nomRadio=panneau?'cap-sc-mp':'cap-sc-m';
  const modes=panneau?`<label class="cap-sbp-dir" title="${_L('Décoché : contenu à tous les niveaux des éléments choisis')}"><input type="checkbox" class="cap-sc-dir"${S.direct?' checked':''}> ${_L('Directement contenu seulement')}</label>`
    :`<div class="cap-sc-mode">
        <label><input type="radio" name="${nomRadio}" value="rec"${S.direct?'':' checked'}> ${_L('Contenu à tous les niveaux')}</label>
        <label><input type="radio" name="${nomRadio}" value="dir"${S.direct?' checked':''}> ${_L('Directement contenu seulement')}</label>
      </div>`;
  const vues=`<span class="tb-grp" title="${_L('Affichage')}"><button class="phl-toggle-btn" data-scm="tree" title="${_L('Arbre du modèle ; avec une recherche : résultats et leurs conteneurs (grisés)')}">${_L('🌳 Arbre')}</button><button class="phl-toggle-btn" data-scm="list" title="${_L('Liste à plat triée par nom, avec le chemin des conteneurs (300 lignes au plus)')}">${_L('☰ Liste')}</button>${opt?'':`<button class="phl-toggle-btn" data-scm="diag" title="${_L('Diagrammes du projet par couche et type : les lignes sont les éléments représentés dans les diagrammes cochés')}">${_L('🔲 Diagrammes')}</button>`}</span>`+
    `<button class="phl-toggle-btn cap-sc-seul${S.seul?' active':''}" data-c="seul" title="${_L('N\'afficher que les éléments et diagrammes choisis (pour les revoir ou les décocher)')}">${_L('☑ Choisis seulement')}</button>`;
  const q=`<input class="inp cap-sc-q" placeholder="${_L('🔍 Chercher un élément (nom ou type)…')}" value="${capEsc(_capScopeQ)}">`;
  if (panneau) ov.innerHTML=`<div class="cap-sbp">
      <div class="cap-sc-sel"></div>${modes}${q}<div class="cap-sbp-vues">${vues}</div>
      <div class="cap-sc-tree"></div>
      <button class="cap-lf-btn cap-sbp-clr" data-c="clr" title="${_L('Retirer tous les éléments et diagrammes choisis : tout le modèle')}">${_L('Vider la portée (tout le modèle)')}</button></div>`;
  else ov.innerHTML=`<div class="cw-d-box" style="max-width:640px">
    <div class="cw-d-hdr"><b>${opt&&opt.titre?capEsc(opt.titre):_L(`🎯 Portée de l'onglet « ${capEsc(tab?tab.name:'')} »`)}</b><button class="cap-lf-btn" data-c="x">✕</button></div>
    <div class="cw-d-body">
      <div class="cw-d-sub">${opt&&opt.sous?opt.sous:_L('Les lignes du tableau sont les éléments des <b>types cochés</b> (menu de gauche) <b>contenus</b> dans les éléments choisis ici, et / ou <b>représentés</b> dans les diagrammes choisis (🔲 Diagrammes). Sans choix : tout le modèle. Les filtres de colonnes s\'appliquent ensuite.')}</div>
      <div class="cap-sc-sel"></div>${modes}
      <div class="cap-sc-bar">${q}${vues}</div>
      <div class="cap-sc-tree"></div>
    </div>
    <div class="cw-d-ftr"><button class="cap-lf-btn" data-c="clr">${_L('Vider la portée (tout le modèle)')}</button><span style="flex:1"></span><button class="phl-export-btn" data-c="x">${_L('Fermer')}</button></div></div>`;
  const apply=()=>{ if(opt&&opt.change){ opt.change(); drawSel(); return; } _capScopeMemo=null; capPage=0; capTableSyncToTab();
    if(panneau) _capScopePanelSig=capTableScopeSig();   // volet : pas redessiné par le rendu du tableau qui suit
    capRenderTable(); drawSel(); };
  const drawSel=()=>{
    const box=ov.querySelector('.cap-sc-sel'), ids=S.ids, reps=S.diags.length?capHomeReps():[], n=ids.length+S.diags.length;
    const chips=ids.map(id=>{ const e=capGetElementById_(id);
      return `<span class="cap-sc-chip" title="${capEsc(e?((CAP_HUMAN_NAMES[e.typeName]||{}).h||e.typeName):id)}">${capEsc(e?(e.attrs.name||_L('(sans nom)')):id)}<b data-rm="${capEsc(id)}" title="Retirer">✕</b></span>`; }).join('')+
      S.diags.map(u=>{ const r=reps.find(x=>x.uid===u);
        return `<span class="cap-sc-chip" title="${_L('Éléments représentés dans ce diagramme')}">${r?capHomeRefIco(capHomeRefDiag(r),14):'🔲'} ${capEsc(r?r.nom:u)}<b data-rmd="${capEsc(u)}" title="Retirer">✕</b></span>`; }).join('');
    if (panneau) {   // volet étroit : une ligne de résumé ; pastilles repliables (dépliées d'office jusqu'à 3 choix)
      const ouvert=_capScopeChips==null?n<=3:_capScopeChips, parts=[];
      if (S.diags.length) parts.push(_L(`${S.diags.length} diagramme(s)`)); if (ids.length) parts.push(_L(`${ids.length} élément(s)`));
      box.innerHTML=`<div class="cap-sbp-res" title="${_L('Lignes limitées au contenu des éléments choisis et / ou aux éléments représentés dans les diagrammes choisis (🔲). Sans choix : tout le modèle.')}">`+
        (n?`<b>🎯 ${parts.join(' · ')}</b><button class="cap-lf-btn" data-c="chips" title="${ouvert?_L('Masquer la liste des choix'):_L('Afficher la liste des choix (✕ pour en retirer un)')}">${ouvert?'▴':'▾'}</button>`
          :`<span class="ana-dim">${_L('Aucun choix : tout le modèle.')}</span>`)+`</div>`+(n&&ouvert?`<div class="cap-sbp-chips">${chips}</div>`:'');
      const t=box.querySelector('[data-c="chips"]'); if (t) t.onclick=()=>{ _capScopeChips=!ouvert; drawSel(); };
    } else box.innerHTML=n?chips:_L('<span class="ana-dim">Aucun élément choisi : tout le modèle.</span>');
    box.querySelectorAll('[data-rm]').forEach(x=>x.onclick=()=>{ S.ids=S.ids.filter(i=>i!==x.dataset.rm); apply(); drawTree(); });
    box.querySelectorAll('[data-rmd]').forEach(x=>x.onclick=()=>{ S.diags=S.diags.filter(i=>i!==x.dataset.rmd); apply(); drawTree(); });
  };
  const toggle=(id,on)=>{ const s=new Set(S.ids); if(on) s.add(id); else s.delete(id); S.ids=[...s]; apply(); };
  const isOpen=(id,depth)=>_capScopeOpen[id]!==undefined ? _capScopeOpen[id] : depth===0;   // 1er niveau déplié au départ
  // opt : {dim:conteneur affiché seulement pour situer un résultat, fixed:pas de ▶/▼ cliquable (recherche), path:chemin des conteneurs (liste)}
  const row=(n,depth,hasKids,opt={})=>{
    const lv=CAP_LAYERS[n.layer]||{color:'var(--c-dim)'};
    const tog=!hasKids?'':opt.fixed?'▼':(isOpen(n.id,depth)?'▼':'▶');
    return `<div class="cap-sc-row${opt.dim?' dim':''}" style="padding-left:${6+depth*14}px"${opt.dim?_L(' title="Conteneur affiché pour situer les résultats (ne correspond pas à la recherche)"'):''}>
      <span class="cap-sc-tog"${hasKids&&!opt.fixed?` data-tog="${capEsc(n.id)}" data-d="${depth}"`:''}>${tog}</span>
      <input type="checkbox" data-id="${capEsc(n.id)}"${S.ids.includes(n.id)?' checked':''}>
      <span class="cap-sc-t" style="color:${lv.color}">${capEsc((CAP_HUMAN_NAMES[n.typeName]||{}).h||n.typeName)}</span>
      <span class="cap-sc-n">${capEsc(n.name||_L('(sans nom)'))}</span>${opt.path?`<span class="cap-sc-p" title="${capEsc(opt.path)}">${capEsc(opt.path)}</span>`:''}</div>`;
  };
  const MAX=300;   // résultats affichés au plus (liste, ou résultats de recherche en arbre)
  const more=(n,what)=>_L(`<div class="ana-dim" style="padding:6px 10px">… ${n} autre(s) ${what}(s) non affiché(s) : précisez la recherche.</div>`);
  const drawTree=()=>{
    const host=ov.querySelector('.cap-sc-tree'); let h='';
    const q=_capScopeQ.trim().toLowerCase();
    const {childrenOf, parentOf}=capGetParentIndex();
    ov.querySelectorAll('[data-scm]').forEach(b=>b.classList.toggle('active', b.dataset.scm===_capScopeView));
    // Seuls les éléments qui ont un contenu sont utiles comme portée
    const match=e=>((e.attrs.name||'')+' '+e.typeName+' '+((CAP_HUMAN_NAMES[e.typeName]||{}).h||'')).toLowerCase().includes(q);
    const seul=!!S.seul;   // ☑ Choisis seulement (propre à chaque portée : onglet du tableau, axe d'un onglet de la matrice) : les choix, et la recherche parmi eux
    const hits=seul ? S.ids.map(capGetElementById_).filter(e=>e&&(!q||match(e))) : q ? capAllElements.filter(e=>(childrenOf[e.id]||[]).length && match(e)) : null;
    if (_capScopeView==='diag') {
      // 🔲 Diagrammes du projet, par couche (ou famille) puis type ; recherche sur le nom, le sigle et le type
      const reps=capHomeReps().filter(r=>r.genre!=='tableau'&&(!seul||S.diags.includes(r.uid))&&(!q||(r.nom+' '+r.sigle+' '+r.type).toLowerCase().includes(q)));
      if(!capDiagSy()) h+=`<div class="cap-sc-note">${_L('Seul ce que montre le dessin compte : un élément <b>masqué</b> (Hide), <b>filtré</b> par un filtre du diagramme ou <b>retiré</b> du diagramme dans Capella n\'est pas dans la portée.')}</div>`;
      const parC=new Map(); reps.forEach(r=>{ const c=r.couche||''; if(!parC.has(c)) parC.set(c, new Map()); const m=parC.get(c), t=r.sigle+'|'+r.type; if(!m.has(t)) m.set(t, []); m.get(t).push(r); });
      [...parC.entries()].sort((a,b)=>capDiagRang(a[0])-capDiagRang(b[0])).forEach(([c,m])=>{
        const lv=capDiagCouche(c);
        h+=`<div class="cap-sc-dgc" style="color:${lv.color}">${capEsc(lv.label||c||_L('Autres'))}</div>`;
        [...m.values()].forEach(l=>{ h+=`<div class="cap-sc-dgt">${capEsc(l[0].sigle)} · ${capEsc(l[0].type)} <span class="ana-dim">${l.length}</span></div>`+
          l.sort((a,b)=>a.nom.localeCompare(b.nom)).map(r=>`<label class="cap-sc-row" style="padding-left:20px"><input type="checkbox" data-dg="${capEsc(r.uid)}"${S.diags.includes(r.uid)?' checked':''}> ${capHomeRefIco(capHomeRefDiag(r),14)}<span class="cap-sc-n">${capEsc(capDosNomDiag(r.nom))}</span></label>`).join(''); });
      });
      if(!reps.length) h=seul?_L('<div class="ana-dim" style="padding:6px 10px">Aucun diagramme choisi.</div>'):capHomeReps().length?_L('<div class="ana-dim" style="padding:6px 10px">Aucun diagramme ne correspond.</div>'):_L('<div class="ana-dim" style="padding:6px 10px">Aucun diagramme : ouvrez le .aird du projet (🔲 Diagrammes).</div>');
    } else if (_capScopeView==='list') {
      // Liste à plat, triée par nom, avec le chemin des conteneurs ; bornée à MAX lignes
      const all=(hits||capAllElements.filter(e=>(childrenOf[e.id]||[]).length)).slice().sort((a,b)=>(a.attrs.name||'').localeCompare(b.attrs.name||'','fr'));
      const path=e=>{ const out=[]; let p=parentOf[e.id], k=0;
        while (p && k<12) { const x=capGetElementById_(p); if (x) out.unshift(x.attrs.name||x.typeName); p=parentOf[p]; k++; }
        return out.length>3 ? '… › '+out.slice(-3).join(' › ') : out.join(' › '); };
      h=all.slice(0,MAX).map(e=>row({id:e.id, name:e.attrs.name, typeName:e.typeName, layer:e.layer},0,false,{path:path(e)})).join('')
        +(all.length>MAX?more(all.length-MAX, q?_L('résultat'):_L('élément')):'')
        +(all.length?'':_L('<div class="ana-dim" style="padding:6px 10px">Aucun élément ne correspond.</div>'));
    } else if (hits) {
      // Arbre filtré : résultats (ou éléments choisis) et leurs conteneurs (grisés s'ils ne correspondent pas), tout déplié
      const shown=new Set(hits.slice(0,MAX).map(e=>e.id)), keep=new Set(shown);
      shown.forEach(id=>{ let p=parentOf[id]; while (p && !keep.has(p)) { keep.add(p); p=parentOf[p]; } });
      const walk=(n,d)=>{ const kids=(n.children||[]).filter(c=>c.children&&c.children.length&&keep.has(c.id));
        if (n.typeName!=='Project') h+=row(n,d,kids.length,{dim:!shown.has(n.id), fixed:true});
        kids.forEach(c=>walk(c, n.typeName==='Project'?d:d+1)); };
      if (capTreeData) walk(capTreeData,0);
      h+=(hits.length>MAX?more(hits.length-MAX,_L('résultat')):'')+(hits.length?'':seul&&!S.ids.length?_L('<div class="ana-dim" style="padding:6px 10px">Aucun élément choisi.</div>'):_L('<div class="ana-dim" style="padding:6px 10px">Aucun élément ne correspond.</div>'));
    } else {
      // Arbre du modèle (nœuds ayant un contenu), déplié à la demande
      const walk=(n,d)=>{ const kids=(n.children||[]).filter(c=>c.children&&c.children.length);
        if (n.typeName!=='Project') h+=row(n,d,kids.length);
        if (n.typeName==='Project' || isOpen(n.id,d)) kids.forEach(c=>walk(c, n.typeName==='Project'?d:d+1)); };
      if (capTreeData) walk(capTreeData,0);
    }
    host.innerHTML=h;
    host.querySelectorAll('[data-tog]').forEach(t=>t.onclick=()=>{ const id=t.dataset.tog, d=+t.dataset.d; _capScopeOpen[id]=!isOpen(id,d); drawTree(); });
    host.querySelectorAll('input[data-id]').forEach(cb=>cb.onchange=()=>toggle(cb.dataset.id, cb.checked));
    host.querySelectorAll('input[data-dg]').forEach(cb=>cb.onchange=()=>{ const s=new Set(S.diags); if(cb.checked) s.add(cb.dataset.dg); else s.delete(cb.dataset.dg); S.diags=[...s]; apply(); });
  };
  ov.querySelectorAll('[data-scm]').forEach(b=>b.onclick=()=>{ _capScopeView=b.dataset.scm; drawTree(); });
  ov.querySelector('.cap-sc-q').oninput=e=>{ _capScopeQ=e.target.value; drawTree(); };
  ov.querySelectorAll(`input[name="${nomRadio}"]`).forEach(r=>r.onchange=()=>{ S.direct=r.value==='dir'; apply(); });
  const dir=ov.querySelector('.cap-sc-dir'); if(dir) dir.onchange=()=>{ S.direct=dir.checked; apply(); };
  ov.querySelector('[data-c="seul"]').onclick=e=>{ if(S.seul) delete S.seul; else S.seul=true; e.currentTarget.classList.toggle('active', !!S.seul);
    if(!opt) capTableSyncToTab(); else if(typeof capMxTabsChanged==='function') capMxTabsChanged();
    if(panneau) _capScopePanelSig=capTableScopeSig(); else capTableScopePanelMaj(); drawTree(); };
  ov.querySelectorAll('[data-c="x"]').forEach(b=>b.onclick=()=>{ ov.style.display='none'; });
  ov.querySelector('[data-c="clr"]').onclick=()=>{ S.ids=[]; S.diags=[]; apply(); drawTree(); };
  drawSel(); drawTree();
}

/* ── 🌳 Affichage en arbre ─────────────────────────────────────────────────────
 * Affichage par onglet : ☰ Lignes (liste) ou 🌳 Arbre. En arbre, les lignes (types ∩ portée ∩ filtres)
 * sont rangées sous leurs conteneurs : « grisés » (conteneurs intermédiaires affichés sans valeurs) ou
 * « compact » (chaque ligne sous son plus proche ancêtre qui est lui-même une ligne). Avec une portée,
 * l'arbre part des éléments de portée. L'ordre des frères suit l'ordre des lignes (donc le tri).
 * État : capTableDisplay = {mode:'rows'|'tree', cont:'grey'|'compact', level, open:{id:bool}} (déclaré dans 21). */

/** Construit la structure de l'arbre du tableau à partir des lignes (dans leur ordre).
 * @param {object[]} rows - Lignes filtrées et triées (capTableRows)
 * @returns {{roots:string[], kids:Object<string,string[]>, rowSet:Set<string>}} Racines, enfants par id, lignes
 */
function capTableTreeBuild(rows){
  const {parentOf}=capGetParentIndex(), rowSet=new Set(rows.map(e=>e.id));
  const scope=new Set((capTableScope&&capTableScope.ids)||[]);
  const compact=capTableDisplay.cont==='compact';
  const roots=[], kids={}, seen=new Set();
  const add=(par,id)=>{ if(seen.has(id)) return; seen.add(id); if(par==null) roots.push(id); else (kids[par]=kids[par]||[]).push(id); };
  rows.forEach(el=>{
    // Chaîne des ancêtres retenus (du plus haut au plus proche), arrêtée à la portée
    const chain=[]; let p=parentOf[el.id], k=0;
    while(p && k<200){
      const pe=capGetElementById_(p);
      if(pe && pe.typeName!=='Project' && (!compact || rowSet.has(p))) chain.unshift(p);
      if(scope.has(p)) break;
      p=parentOf[p]; k++;
    }
    if(scope.size && !chain.length) { add(null, el.id); return; }
    let par=null;
    chain.forEach(id=>{ add(par,id); par=id; });
    add(par, el.id);
  });
  return {roots, kids, rowSet};
}

/** Éléments à afficher en arbre, à plat, dans l'ordre (seulement les nœuds dépliés, sauf si all).
 * @param {object[]} rows - Lignes filtrées et triées
 * @param {boolean} [all] - Tout déplier (export CSV)
 * @returns {Array<{el:object, depth:number, kids:number, row:boolean, open:boolean, path:string[]}>} Éléments affichés
 */
function capTableTreeItems(rows, all){
  const {roots, kids, rowSet}=capTableTreeBuild(rows), out=[], D=capTableDisplay;
  // Les conteneurs (non-lignes) sont dépliés par défaut ; le niveau compte seulement les lignes (rd = rang de ligne)
  const walk=(id,depth,rd,path)=>{
    const el=capGetElementById_(id); if(!el) return;
    const row=rowSet.has(id), ch=kids[id]||[];
    const open=all || (D.open[id]!==undefined ? D.open[id] : (!row || rd<D.level));
    out.push({el, depth, kids:ch.length, row, open, path});
    if(open) ch.forEach(c=>walk(c, depth+1, rd+(row?1:0), [...path, el.attrs.name||el.typeName]));
  };
  roots.forEach(r=>walk(r,0,0,[]));
  return out;
}

var _capTreeMenuOpen=false;   // menu 🌳 ▾ du tableau ouvert (reste ouvert après un changement d'option)

/** Ajoute à la barre du tableau les commandes d'affichage : ☰ Lignes / 🌳 Arbre, et en arbre un menu ▾
 * (conteneurs : compact / grisés, ⊞ Tout déplier, ⊟ Tout réduire, Niveau 1 · 2 · 3) pour garder la barre sur une ligne.
 * @param {HTMLElement} tb - Barre du tableau
 */
function capTableTreeControls(tb){
  const D=capTableDisplay, g=document.createElement('span'); g.className='tb-grp'; g.style.position='relative';
  const btn=(lab,tip,on,fn,tc)=>{ const b=document.createElement('button'); b.className='phl-toggle-btn'+(on?' active':''); b.textContent=lab; b.title=tip; b.onclick=fn; if(tc) b.dataset.tc=tc; return b; };   // data-tc : repères stables (tests, toutes langues)
  const set=(fn,keep)=>ev=>{ if(ev) ev.stopPropagation(); fn(); _capTreeMenuOpen=!!keep; capPage=0; capTableSyncToTab(); capRenderTable(); };
  g.appendChild(btn(_L('☰ Lignes'),_L('Une ligne par élément'),D.mode!=='tree',set(()=>{ D.mode='rows'; }),'rows'));
  g.appendChild(btn(_L('🌳 Arbre'),_L('Lignes rangées sous leurs conteneurs (avec une portée : à partir des éléments de portée)'),D.mode==='tree',set(()=>{ D.mode='tree'; }),'tree'));
  tb.appendChild(g);
  if(D.mode!=='tree') return;
  // Menu ▾ des options de l'arbre
  const arr=btn('▾',_L('Options de l\'arbre : conteneurs, déplier, réduire, niveaux'),false,ev=>{ ev.stopPropagation(); _capTreeMenuOpen=!_capTreeMenuOpen; menu.classList.toggle('open',_capTreeMenuOpen); },'menu');
  g.appendChild(arr);
  const menu=document.createElement('div'); menu.className='cap-colpicker-menu cap-tmenu'+(_capTreeMenuOpen?' open':'');
  menu.onclick=ev=>ev.stopPropagation();
  const sec=t=>{ const d=document.createElement('div'); d.className='cap-colpicker-section'; d.textContent=t; menu.appendChild(d); };
  const opt=(lab,tip,on,fn,tc)=>{ const d=document.createElement('label'); d.className='cap-colpicker-item'; d.title=tip; if(tc) d.dataset.tc=tc;
    const r=document.createElement('input'); r.type='radio'; r.name='cap-tmenu-c'; r.checked=on; r.onchange=fn; d.appendChild(r); d.appendChild(document.createTextNode(lab)); menu.appendChild(d); };
  sec(_L('Conteneurs'));
  opt(_L('Compact'),_L('Chaque ligne sous son plus proche ancêtre qui est lui-même une ligne (sans les paquetages et conteneurs intermédiaires)'),D.cont!=='grey',set(()=>{ D.cont='compact'; },true));
  opt(_L('Conteneurs grisés'),_L('Les paquetages et conteneurs intermédiaires sont affichés, grisés et sans valeurs'),D.cont==='grey',set(()=>{ D.cont='grey'; },true),'grey');
  sec(_L('Dépliage'));
  const row=document.createElement('div'); row.className='cap-tmenu-row';
  const lv=(lab,tip,n,tc)=>{ const b=document.createElement('button'); b.className='tbtn'; b.textContent=lab; b.title=tip; b.onclick=set(()=>{ D.level=n; D.open={}; },true); if(tc) b.dataset.tc=tc; row.appendChild(b); };
  lv(_L('⊞ Tout déplier'),_L('Déplier tout l\'arbre'),999,'open');
  lv(_L('⊟ Tout réduire'),_L('Replier toutes les lignes (les conteneurs restent ouverts jusqu\'aux premières lignes)'),0);
  menu.appendChild(row);
  const row2=document.createElement('div'); row2.className='cap-tmenu-row';
  const l=document.createElement('span'); l.className='tb-grp-l'; l.textContent=_L('Niveau'); row2.appendChild(l);
  [1,2,3].forEach(n=>{ const b=document.createElement('button'); b.className='tbtn'+(D.level===n&&!Object.keys(D.open).length?' active':''); b.textContent=String(n);
    b.title=_L('Déplier jusqu\'au niveau ')+n+_L(' de lignes (les conteneurs ne comptent pas)'); b.onclick=set(()=>{ D.level=n; D.open={}; },true); row2.appendChild(b); });
  menu.appendChild(row2);
  g.appendChild(menu);
  // Fermeture au clic en dehors du menu
  if(_capTreeMenuOpen) setTimeout(()=>{
    const close=e=>{ if(menu.isConnected&&menu.contains(e.target)) return; _capTreeMenuOpen=false; menu.classList.remove('open'); document.removeEventListener('click',close); };
    document.addEventListener('click',close);
  },0);
  arr.addEventListener('click',()=>{ if(_capTreeMenuOpen) setTimeout(()=>{
    const close=e=>{ if(menu.contains(e.target)) return; _capTreeMenuOpen=false; menu.classList.remove('open'); document.removeEventListener('click',close); };
    document.addEventListener('click',close); },0); });
}

/** Déplie ou replie un nœud de l'arbre du tableau.
 * @param {string} id - Identifiant du nœud
 * @param {boolean} open - État voulu
 */
function capTableTreeToggle(id, open){
  capTableDisplay.open[id]=open;
  capRenderTableBodyOnly();
}

/* ── 📋 Sélection de cellules et copie (comme ƒ Fonctions › ▤ Tableau) ─────────
 * Clic : une cellule · clic-glisser : un rectangle · Ctrl+clic : ajouter / retirer · Maj+clic : étendre ;
 * Ctrl+C ou 📋 Copier : texte tabulé (collage dans Excel / Word) ; Échap ou clic hors du tableau : effacer.
 * Double-clic sur une ligne : panneau de détail. La sélection porte sur la page affichée (effacée à chaque rendu). */
var _capTSel=new Set();     // cellules sélectionnées « ligne:colonne » (indices dans le corps affiché)
var _capTSelItems=[];       // éléments des lignes affichées (pour retrouver les valeurs à copier)
var _capTSelWired=false;    // écouteurs globaux (clavier, souris) posés une fois

/** Met à jour le compteur de sélection et le bouton 📋 Copier de la barre du tableau. */
function capTSelUpd(){
  const n=_capTSel.size, b=document.getElementById('cap-t-copy'), s=document.getElementById('cap-t-selc');
  if(b) b.disabled=!n;
  if(s) s.textContent=n?_L(`${n} cellule${n>1?'s':''} sélectionnée${n>1?'s':''}`):_L('aucune sélection');
}

/** Repeint les cellules sélectionnées du tableau. */
function capTSelPaint(){
  const tb=document.getElementById('cap-table-body'); if(!tb) return;
  tb.querySelectorAll('td.sel').forEach(td=>td.classList.remove('sel'));
  _capTSel.forEach(k=>{ const [r,c]=k.split(':').map(Number); tb.children[r]?.children[c]?.classList.add('sel'); });
  capTSelUpd();
}

/** Efface la sélection de cellules. */
function capTSelClear(){ if(!_capTSel.size) return; _capTSel=new Set(); capTSelPaint(); }

/** Copie les cellules sélectionnées (une ligne par ligne du tableau, cases vides conservées ; cellule à plusieurs
 * éléments : un élément par ligne, dans la même cellule une fois collée dans Excel / Word). */
function capTSelCopy(){
  if(!_capTSel.size) return;
  const cols=capTableVisibleCols||CAP_TABLE_BUILTIN_COLS, cells=[..._capTSel].map(k=>k.split(':').map(Number));
  const rs=[...new Set(cells.map(x=>x[0]))].sort((a,b)=>a-b), cs=[...new Set(cells.map(x=>x[1]))].sort((a,b)=>a-b);
  const val=(r,c)=>{ const it=_capTSelItems[r], col=cols[c]; if(!it||!col) return '';
    if(!it.row) return c===0 ? (it.el.attrs.name||it.el.typeName) : '';   // conteneur de l'arbre : nom seulement
    return capTableGetValArray(it.el,col).filter(v=>v!=='').map(v=>String(v).replace(/[\t\r\n]+/g,' ')).join('\n'); };   // un élément par ligne
  const grid=rs.map(r=>cs.map(c=>_capTSel.has(r+':'+c)?val(r,c):''));
  // Texte tabulé + tableau HTML : une cellule à plusieurs éléments reste une cellule, un élément par ligne (52)
  capClipCopy(grid,()=>{ const s=document.getElementById('cap-t-selc'); if(s){ s.textContent=_L(`✔ ${_capTSel.size} cellule(s) copiée(s)`); setTimeout(capTSelUpd,1500); } });
}

/** Bouton 📋 Copier et compteur de sélection pour la barre du tableau.
 * @returns {HTMLElement} Groupe de commandes
 */
function capTSelControls(){
  const g=document.createElement('span'); g.className='tb-grp'; g.title=_L('Sélection de cellules : clic, clic-glisser, Ctrl+clic, Maj+clic ; Ctrl+C pour copier ; double-clic sur une ligne : détail');
  g.innerHTML=_L(`<button class="cap-lf-btn" id="cap-t-copy" disabled title="Copier les cellules sélectionnées (collage dans Excel / Word) — aussi Ctrl+C">📋 Copier</button><span class="ana-dim" id="cap-t-selc" style="font-size:11px">aucune sélection</span>`);
  g.querySelector('#cap-t-copy').onclick=()=>capTSelCopy();
  return g;
}

/** Branche la sélection de cellules sur le corps du tableau qui vient d'être rendu.
 * @param {HTMLElement} tb - Corps du tableau (#cap-table-body)
 * @param {object[]} items - Éléments des lignes affichées ({el, row})
 */
function capTSelWire(tb, items){
  _capTSel=new Set(); _capTSelItems=items; capTSelUpd();
  let anchor=null, dragging=false, base0=new Set();
  const pos=td=>[[...tb.children].indexOf(td.parentElement), td.cellIndex];
  const rect=(a,b)=>{ const s=new Set(); for(let r=Math.min(a[0],b[0]);r<=Math.max(a[0],b[0]);r++) for(let c=Math.min(a[1],b[1]);c<=Math.max(a[1],b[1]);c++) s.add(r+':'+c); return s; };
  tb.onmousedown=e=>{
    const td=e.target.closest('td'); if(!td||e.button!==0||td.classList.contains('cap-table-empty')||e.target.closest('.cap-ttree-tog')) return;
    e.preventDefault(); const p=pos(td), mod=e.ctrlKey||e.metaKey;
    if(e.shiftKey&&anchor) _capTSel=new Set([...(mod?_capTSel:[]),...rect(anchor,p)]);
    else if(mod){ const k=p.join(':'); if(_capTSel.has(k)) _capTSel.delete(k); else _capTSel.add(k); anchor=p; base0=new Set(_capTSel); dragging=true; }
    else { anchor=p; base0=new Set(); _capTSel=new Set([p.join(':')]); dragging=true; }
    capTSelPaint();
  };
  tb.onmouseover=e=>{ if(!dragging) return; const td=e.target.closest('td'); if(td&&!td.classList.contains('cap-table-empty')){ _capTSel=new Set([...base0,...rect(anchor,pos(td))]); capTSelPaint(); } };
  tb._capUp=()=>{ dragging=false; };
  if(_capTSelWired) return;
  _capTSelWired=true;
  document.addEventListener('mouseup',()=>{ const b=document.getElementById('cap-table-body'); if(b&&b._capUp) b._capUp(); });
  // Clic en dehors du tableau (ou de 📋 Copier) : la sélection est effacée
  document.addEventListener('mousedown',e=>{ if(!_capTSel.size) return; const b=document.getElementById('cap-table-body');
    if(b&&b.contains(e.target)) return; if(e.target.closest&&e.target.closest('#cap-t-copy')) return; capTSelClear(); });
  document.addEventListener('keydown',e=>{
    if(!_capTSel.size||currentMode!=='capella'||capCurrentView!=='table') return;
    if(/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'')) return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'){ e.preventDefault(); capTSelCopy(); }
    else if(e.key==='Escape') capTSelClear();
  });
}

/** Renomme une colonne par chemin depuis son en-tête (champ de saisie à la place du libellé).
 * @param {HTMLElement} th - En-tête de la colonne
 * @param {string} colKey - Clé de la colonne par chemin
 */
function capTableColRename(th, colKey){
  const c=capTableCustomCols.find(x=>x.key===colKey); if(!c) return;
  const lab=th.querySelector('.th-l'); if(!lab) return;
  const inp=document.createElement('input'); inp.className='cap-th-rename'; inp.value=c.label;
  th.draggable=false;
  ['mousedown','click','dblclick'].forEach(t=>inp.addEventListener(t,ev=>ev.stopPropagation()));
  lab.replaceWith(inp); inp.focus(); inp.select();
  let done=false;
  const end=ok=>{ if(done) return; done=true; if(ok&&inp.value.trim()) c.label=inp.value.trim(); capRenderTable(); };
  inp.onkeydown=e=>{ if(e.key==='Enter') end(true); if(e.key==='Escape') end(false); };
  inp.onblur=()=>end(true);
}
