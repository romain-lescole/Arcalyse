/* ── 📐 Indicateurs transverses du tableau de bord ───────────────────────
   Indicateurs qui manquaient au catalogue (35) : 💬 Revue (commentaires), ☑ Check-lists & plans de revue,
   ⚖ Comparaison de versions (changements par catégorie et par famille), et deux taux de complétude du modèle
   par catégorie d'éléments : éléments décrits et éléments représentés sur au moins un diagramme (avec la liste
   de ceux qui ne le sont sur aucun). Les indicateurs de revue, de check-lists et de comparaison suivent des
   données qui changent sans recalcul du modèle : ils sont marqués « live » (valeur jamais gardée en cache). */

/** Familles de CAP_DR_FAMS (45) retenues pour les taux de complétude d'un modèle Capella. */
const CAP_IND_FAMS=['fn','comp','exch','chain','cap','state','req','data'];
/** Types écartés des taux de complétude : paquetages, éléments techniques ou portés par un autre (régions, transitions, parts…). */
const CAP_IND_HORS=/Pkg$|Region$|Transition$|Pseudo|^Part$|^Property$|Port$|Fragment|Operand|^InstanceRole$|^Execution|Event|Gate$|^MessageEnd$|Literal|Value$/;
/** Types écartés pour les autres formats (lecteurs d'Arcature) : racines, relations, extrémités, occurrences, types ReqIF… */
const CAP_IND_HORS_LECT=new RegExp('^(XMI|Namespace|Model|ReqIF|ReqIFProject|SpecHierarchy|RelationGroup|Comment|ProfileApplication|Property|Include|Extend|Copy)$|'+
  'Generalization|ConnectorEnd|OccurrenceSpecification|^Region$|Pseudostate|Transition|Import$|^Association|Flow$|Pin$|Slot$|Literal|Expression|'+
  'Dependency|Realization|Abstraction|Allocate|Satisfy|Verify|Trace|Refine|DeriveReqt|Message$|Connector$|InstanceValue|Relation|^Spec\\w*Type$');

/**
 * Éléments retenus pour les taux de complétude, rangés par catégorie : familles de types (Capella, hors fonctions
 * racines) ou familles du lecteur (SysML v2, UML / SysML v1, ReqIF). Seuls les éléments nommés comptent.
 * @returns {{k:string, l:string, c:(string|undefined), els:object[]}[]} catégories non vides, dans l'ordre d'affichage
 */
function capIndCategories(){
  if(_capAnaCache.indCats) return _capAnaCache.indCats;
  const nomme=e=>String(e.attrs.name||'').trim();
  let cats;
  if(capRapFormat()==='capella'){
    const F=capComputeFunctions(), racines=new Set(F.list.filter(f=>!f.parentId).map(f=>f.id));
    cats=CAP_IND_FAMS.map(k=>({k, l:capDrFamLabel(k), els:[]}));
    const par=Object.fromEntries(cats.map(c=>[c.k, c]));
    capAllElements.forEach(e=>{ if(!nomme(e)||CAP_DR_TECH.test(e.typeName)||CAP_IND_HORS.test(e.typeName)||racines.has(e.id)) return;
      const c=par[capDrFam(e.typeName)]; if(c) c.els.push(e); });
  } else {
    cats=capGroupesExplo().map(g=>({k:g.k, l:g.label||g.court, c:g.color, els:[]}));
    const par=Object.fromEntries(cats.map(c=>[c.k, c]));
    capAllElements.forEach(e=>{ const a=e.attrs; if(!nomme(e)||a.technique==='true'||a.anonyme==='true'||CAP_TECHNICAL_TYPES.has(e.typeName)||CAP_IND_HORS_LECT.test(e.typeName)) return;
      const c=par[capGroupeExplo(e, false)]||par['?']; if(c) c.els.push(e); });
  }
  return (_capAnaCache.indCats=cats.filter(c=>c.els.length));
}

/**
 * Vrai si un élément porte une description non vide (texte, balises HTML retirées).
 * @param {object} e - Élément de capAllElements
 * @returns {boolean}
 */
function capIndDecrit(e){ return !!capHtmlToText(e.attrs.description||'').trim(); }

/**
 * Éléments représentés sur au moins un diagramme (null si aucun diagramme n'est disponible : .aird non chargé…).
 * @returns {?Set<string>} identifiants
 */
function capIndSurDiagramme(){ return capHomeReps().length?capDosEoSurDiag():null; }
/** Éléments visibles sur au moins un diagramme Capella (masqués ou filtrés exclus, 102) ; null sans .aird ou hors Capella.
 * @returns {?Set<string>} */
function capIndVisibleDiagramme(){ return capHomeReps().length&&capRapFormat()==='capella'?capDosEoSurDiagVisible():null; }

/**
 * Commentaires de 💬 Revue du projet ouvert (ceux d'un autre projet sont écartés).
 * @returns {object[]} commentaires
 */
function capIndCommentaires(){ return (_capRev.comments||[]).filter(c=>!capRevOtherProject(c)); }

/**
 * Éléments du rapport de ⚖ Comparaison de versions (null sans version comparée) ; les différences sont calculées
 * comme dans la vue (32) et gardées dans le même cache.
 * @returns {?object[]} éléments de capDrBuild (techniques rattachés à leur propriétaire)
 */
function capIndComparaison(){
  if(!capLoaded||typeof capDiffDoc==='undefined'||!capDiffDoc) return null;
  if(!_capAnaCache.diff||_capAnaCache.diffSwap!==capDiffSwap){
    const cIdx=capDiffIndex(cap_xmlDoc), oIdx=capDiffIndex(capDiffDoc), A=capDiffSwap?cIdx:oIdx, B=capDiffSwap?oIdx:cIdx;
    _capAnaCache.diff=capDiffCompute(A,B); _capAnaCache.diffIdx={A,B}; _capAnaCache.diffSwap=capDiffSwap;
  }
  const c=_capAnaCache.indDiff;
  if(c&&c.src===_capAnaCache.diff) return c.items;
  const items=capDrBuild(_capAnaCache.diff, _capAnaCache.diffIdx.A, _capAnaCache.diffIdx.B, true);
  _capAnaCache.indDiff={src:_capAnaCache.diff, items};
  return items;
}

/**
 * Ajoute au catalogue du 📐 tableau de bord les indicateurs transverses (revue, check-lists, comparaison, complétude).
 * @param {Function} add - Ajout d'un indicateur (groupe, clé, libellé, forme, calcul, info-bulle, options)
 */
function capIndDashCatalog(add){
  const LIVE={live:true};

  // Modèle : complétude par catégorie
  const G=_L('Modèle'), cats=()=>capIndCategories();
  add(G,'mdl.desc',_L('Modèle — éléments décrits, par catégorie'),'series',()=>({pct:true, order:'natural',
    cats:cats().map(c=>{ const r=capDashPct(c.els, capIndDecrit); return r&&{l:c.l, v:r.v, c:c.c, tip:`${r.num} / ${r.den}`, ids:r.ids, non:r.non}; }).filter(Boolean)}),
    _L('Éléments nommés ayant une description, par catégorie (familles de types pour Capella, familles du lecteur sinon)'));
  add(G,'mdl.descpct',_L('Modèle — éléments décrits'),'pct',()=>capDashPct(cats().flatMap(c=>c.els), capIndDecrit),
    _L('Tous les éléments nommés des catégories retenues'));
  add(G,'mdl.diag',_L('Modèle — éléments représentés sur un diagramme, par catégorie'),'series',()=>{ const s=capIndSurDiagramme(); if(!s) return null;
    return {pct:true, order:'natural', cats:cats().map(c=>{ const r=capDashPct(c.els, e=>s.has(e.id)); return r&&{l:c.l, v:r.v, c:c.c, tip:`${r.num} / ${r.den}`, ids:r.ids, non:r.non}; }).filter(Boolean)}; },
    _L('Éléments montrés sur au moins un diagramme (.aird chargé, ou diagrammes du fichier)'));
  add(G,'mdl.diagvis',_L('Modèle — éléments visibles sur un diagramme, par catégorie'),'series',()=>{ const s=capIndVisibleDiagramme(); if(!s) return null;
    return {pct:true, order:'natural', cats:cats().map(c=>{ const r=capDashPct(c.els, e=>s.has(e.id)); return r&&{l:c.l, v:r.v, c:c.c, tip:`${r.num} / ${r.den}`, ids:r.ids, non:r.non}; }).filter(Boolean)}; },
    _L('Comme « représentés sur un diagramme », sans compter les diagrammes où l\'élément est masqué ou filtré dans Capella (présent dans le .aird, invisible sur le dessin)'), {fmt:'capella'});
  add(G,'mdl.masques',_L('Modèle — éléments masqués sur tous leurs diagrammes'),'table',()=>{ const s=capIndSurDiagramme(), v=capIndVisibleDiagramme(); if(!s||!v) return null;
    const M=capDiagMasques(), reps=capHomeReps(), dg=id=>reps.filter(r=>{ const m=M.get(r.uid); return m&&m.has(id); }).map(r=>r.nom), rows=[], ids=[];
    cats().forEach(c=>c.els.filter(e=>s.has(e.id)&&!v.has(e.id)).sort((a,b)=>String(a.attrs.name).localeCompare(String(b.attrs.name)))
      .forEach(e=>{ ids.push(e.id); rows.push([c.l, e.layer||'', capAnaHuman(e.typeName), e.attrs.name, dg(e.id).join(', ')]); }));
    return {cols:[_L('Catégorie'), _L('Couche'), _L('Type'), _L('Élément'), _L('Diagrammes où il est masqué')], rows, ids}; },
    _L('Éléments présents dans des diagrammes (Capella les y compte) mais masqués ou filtrés dans chacun : aucun lecteur ne les voit'), {fmt:'capella'});
  add(G,'mdl.horsdiag',_L('Modèle — éléments représentés sur aucun diagramme'),'table',()=>{ const s=capIndSurDiagramme(); if(!s) return null;
    const cap=capRapFormat()==='capella', rows=[];
    cats().forEach(c=>c.els.filter(e=>!s.has(e.id)).sort((a,b)=>String(a.attrs.name).localeCompare(String(b.attrs.name)))
      .forEach(e=>rows.push([c.l, ...(cap?[e.layer||'']:[]), capAnaHuman(e.typeName), e.attrs.name])));
    return {cols:[_L('Catégorie'), ...(cap?[_L('Couche')]:[]), _L('Type'), _L('Élément')], rows}; });

  // 💬 Revue
  const R=_L('Revue'), CM=()=>capIndCommentaires(), ouverts=()=>CM().filter(c=>!capRevClosed(c));
  add(R,'rev.n',_L('Revue — commentaires'),'n',()=>{ const l=CM(); if(!l.length) return null;
    return {n:l.length, sub:_L(`${ouverts().length} non clos · ${l.filter(capRevLate).length} en retard`)}; },'',LIVE);
  add(R,'rev.st',_L('Revue — commentaires par statut'),'series',()=>({order:'natural',
    cats:capRevStatuts().map(s=>({l:s.l, v:CM().filter(c=>(c.status||'open')===s.k).length, c:s.c})).filter(x=>x.v)}),'',LIVE);
  add(R,'rev.crit',_L('Revue — commentaires non clos par criticité'),'series',()=>({order:'natural',
    cats:capRevCrits().slice().reverse().map(s=>({l:s.l, v:ouverts().filter(c=>(c.crit||'')===s.k).length, c:s.c})).filter(x=>x.v)}),'',LIVE);
  add(R,'rev.cat',_L('Revue — commentaires par catégorie'),'series',()=>({cats:capRevCats().map(s=>({l:s.k?s.l:_L('Non renseignée'), v:CM().filter(c=>(c.cat||'')===s.k).length})).filter(x=>x.v)}),'',LIVE);
  add(R,'rev.clos',_L('Revue — commentaires clos'),'pct',()=>capDashPct(CM(), capRevClosed),_L('Commentaires validés ou rejetés'),LIVE);
  add(R,'rev.who',_L('Revue — commentaires non clos par responsable'),'series',()=>({cats:capDashCount(ouverts(), c=>(c.assignees||[]).length?c.assignees:[_L('Sans responsable')])}),'',LIVE);
  add(R,'rev.late',_L('Revue — commentaires en retard'),'n',()=>CM().length?{n:CM().filter(capRevLate).length, sub:_L('échéance dépassée, non clos')}:null,'',LIVE);
  add(R,'rev.chk',_L('Revue — commentaires à vérifier'),'n',()=>CM().length&&capLoaded?{n:capRevToCheck().length, sub:_L('élément modifié ou supprimé, ou « Corrigé, à vérifier »')}:null,
    _L('Commentaires non clos dont la cible a changé dans le modèle chargé, ou marqués « Corrigé, à vérifier »'),LIVE);

  // ☑ Check-lists & plans de revue
  const K=_L('Check-lists & plans de revue'), D=()=>_capHome.docs||[];
  add(K,'cl.pct',_L('Check-lists — points cochés'),'pct',()=>{ const p=D().map(capHomeProgress), n=p.reduce((s,x)=>s+x.n,0); if(!n) return null;
    const ok=p.reduce((s,x)=>s+x.ok,0); return {v:Math.round(100*ok/n), num:ok, den:n}; },_L('Tous les points de toutes les check-lists et de tous les plans de revue'),LIVE);
  add(K,'cl.doc',_L('Check-lists — avancement par document'),'series',()=>({pct:true,
    cats:D().map(d=>{ const p=capHomeProgress(d); return p.n?{l:(d.kind==='plan'?'📋 ':'☑ ')+(d.titre||_L('(sans titre)')), v:Math.round(100*p.ok/p.n), tip:`${p.ok} / ${p.n}`}:null; }).filter(Boolean)}),'',LIVE);

  // ⚖ Comparaison de versions
  const V=_L('Comparaison de versions');
  add(V,'diff.n',_L('Comparaison — éléments changés'),'n',()=>{ const l=capIndComparaison(); return l?{n:l.length, sub:capDiffName||''}:null; },
    _L('Éléments créés, supprimés ou modifiés depuis la version comparée (⚖ Comparaison de versions)'),LIVE);
  add(V,'diff.cat',_L('Comparaison — changements par catégorie'),'series',()=>{ const l=capIndComparaison(); if(!l) return null;
    return {order:'natural', cats:CAP_DR_CATS.map(c=>({l:c.i+' '+c.l, v:l.filter(x=>x.cats.has(c.k)).length, c:c.c})).filter(x=>x.v)}; },'',LIVE);
  add(V,'diff.fam',_L('Comparaison — éléments changés par famille'),'series',()=>{ const l=capIndComparaison(); return l?{cats:capDashCount(l, x=>capDrFamLabel(x.fam))}:null; },'',LIVE);
  add(V,'diff.layer',_L('Comparaison — éléments changés par couche'),'series',()=>{ const l=capIndComparaison(); return l?{cats:capDashCount(l, x=>x.layer||'?')}:null; },'',LIVE);
}
