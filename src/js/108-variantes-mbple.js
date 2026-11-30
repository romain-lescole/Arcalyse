/* ════════════════════════════════════════════════════════════════════════════
   🎚 Variantes — ligne de produits de CATIA Magic / Cameo (MBPLE)
   Source de 103 pour un modèle UML / SysML v1 lu par le lecteur d'Arcature (88) qui porte le profil MBPLE :
   modèle de caractéristiques («RootFeatureGroup», «FeatureGroup», «Feature»), configurations (instances du groupe
   racine), points de variation (contraintes «ExistenceVariationPoint», «PrimitivePropertyVariationPoint»,
   «ElementPropertyVariationPoint», «PrimitiveTagVariationPoint»…), impacts («FeatureImpact») et tables de valeurs
   («ElementValueSpecification»). Lecture seule, écrite d'après le comportement décrit par la documentation de
   CATIA Magic (Product Line Engineering) et les fichiers relevés : rien n'est repris de l'outil.
   ════════════════════════════════════════════════════════════════════════════ */

/** Stéréotypes du profil MBPLE propres au modèle de variabilité (leurs éléments ne comptent pas parmi les éléments du 150 %). */
const CAP_MB_TECH=/^(RootFeatureGroup|FeatureGroup|Feature|FeatureImpact|ElementValueSpecification|\w*VariationPoint)$/;
/** Genres de points de variation : clé = stéréotype, libellé affiché. */
const CAP_MB_GENRES={
  ExistenceVariationPoint:_L('Présence'), PrimitivePropertyVariationPoint:_L('Valeur d\'une propriété'), ElementPropertyVariationPoint:_L('Élément d\'une propriété'),
  PrimitiveTagVariationPoint:_L('Valeur d\'une étiquette'), ElementTagVariationPoint:_L('Élément d\'une étiquette'), ReplaceAndRewireVariationPoint:_L('Remplacer et reconnecter')};

/** Lecture UML / SysML v1 affichée, si elle existe. @returns {object|null} lecture du lecteur d'Arcature */
function capMbLec(){ return typeof _capSysml!=='undefined'&&_capSysml.lecture&&(_capSysml.format==='uml'||_capSysml.format==='sysml1')?_capSysml.lecture:null; }

/** Vrai si la lecture affichée porte une ligne de produits MBPLE (modèle de caractéristiques ou points de variation). @returns {boolean} */
function capMbDispo(){
  const lec=capMbLec(); if(!lec) return false;
  if(_capAnaCache.mbDispo!=null) return _capAnaCache.mbDispo;
  let ok=false; try{ ok=lec.elements().some(e=>e.stereotypes.some(s=>s==='RootFeatureGroup'||/VariationPoint$/.test(s))); }catch(e){ ok=false; }
  return (_capAnaCache.mbDispo=ok);
}

/** Décode les entités XML d'un texte (valeurs d'attributs lues brutes). @param {string} s @returns {string} */
function capMbDecode(s){
  return String(s||'').replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi,(m,n)=>String.fromCharCode(parseInt(n,16)))
    .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
}

/** Applications des stéréotypes du profil MBPLE, par élément stéréotypé : propriétés écrites (attributs ou éléments enfants
 * xmi:idref), lues dans le document du lecteur (racine et parties partagées d'un projet Cameo).
 * @param {object} lec - Lecture @returns {Map<string, Array<{st:string, p:Object<string,string>}>>} id de l'élément → applications
 */
function capMbApps(lec){
  if(_capAnaCache.mbApps) return _capAnaCache.mbApps;
  const m=new Map(), doc=lec.document||{}, racines=[doc.racine, ...(((doc.s1||{}).parties)||[]).map(p=>p&&p.doc&&p.doc.racine)].filter(Boolean);
  racines.forEach(r=>(r.enfants||[]).forEach(c=>{
    const st=String(c.tag||'').split(':').pop(); if(!CAP_MB_TECH.test(st)) return;
    const p={}; (c.attrs||[]).forEach(a=>{ p[a.n]=capMbDecode(a.v!=null?a.v:a.brut); });
    (c.enfants||[]).forEach(x=>{ const id=(x.attrs||[]).find(a=>a.n==='xmi:idref'); if(id) p[x.tag]=(p[x.tag]?p[x.tag]+' ':'')+id.v; });
    const base=Object.keys(p).find(k=>/^base_/.test(k)); if(!base) return;
    String(p[base]).split(/\s+/).forEach(id=>{ if(!m.has(id)) m.set(id,[]); m.get(id).push({st, p}); });
  }));
  return (_capAnaCache.mbApps=m);
}

/** Corps d'une expression structurée de Cameo (« callExpressionSpecification » JavaScript, « lookupExpressionSpecification » de
 * 3DEXPERIENCE Effectivity) ou d'un texte simple.
 * @param {string} x - Valeur de la propriété « expression »
 * @returns {{genre:'js'|'effectivite'|'', corps:string, langue:string, feature:string, testFor:string}}
 */
function capMbExpression(x){
  const s=String(x||'').trim(); if(!s) return {genre:'', corps:'', langue:'', feature:'', testFor:''};
  if(/lookupExpressionSpecification/.test(s)){
    const v=k=>{ const m=s.match(new RegExp(`key="${k}"[^>]*>\\s*<value>([^<]*)</value>`)); return m?m[1].trim():''; };
    return {genre:'effectivite', corps:'', langue:v('LANGUAGE'), feature:v('FEATURE_ID'), testFor:v('TEST_FOR_ID')};
  }
  const b=s.match(/<body>([\s\S]*?)<\/body>/), l=s.match(/language="([^"]*)"/);
  return {genre:'js', corps:capMbDecode(b?b[1]:(/^</.test(s)?'':s)).trim(), langue:l?l[1]:'', feature:'', testFor:''};
}

/** Corps d'une OpaqueExpression (spécification d'une contrainte) : sa valeur, sinon le texte de ses éléments <body> lus dans le nœud.
 * @param {object} lec - Lecture @param {string} id - OpaqueExpression @returns {string}
 */
function capMbCorps(lec, id){
  const e=lec.element(id); if(e&&e.valeur) return String(e.valeur).trim();
  const n=typeof lec.noeud==='function'?lec.noeud(id):null;
  return n&&n.enfants?n.enfants.filter(c=>c.tag==='body').map(c=>capMbDecode(c.texte||'')).join('\n').trim():'';
}

/** Modèle de caractéristiques, configurations et points de variation d'une lecture MBPLE (gardé dans _capAnaCache.mb).
 * @returns {object|null} {features, parId, groupes, racines, confs, vps, contraintes, tab} ou null sans ligne de produits
 */
function capMbModele(){
  if(_capAnaCache.mb!==undefined) return _capAnaCache.mb;
  const lec=capMbLec(); if(!lec||!capMbDispo()) return (_capAnaCache.mb=null);
  const els=lec.elements(), E=id=>id?lec.element(id):null, apps=capMbApps(lec), st=e=>new Set(e.stereotypes||[]);
  const groupes=new Map(), racines=[], features=[], parId=new Map();
  els.forEach(e=>{ const s=st(e); if(s.has('RootFeatureGroup')||s.has('FeatureGroup')){ groupes.set(e.id,e); if(s.has('RootFeatureGroup')) racines.push(e); } });
  // Caractéristiques : booléenne, énumération (un critère par littéral), groupe (sous-arbre), nombre ou texte (valeur seule)
  els.forEach(e=>{
    if(!st(e).has('Feature')) return;
    const t=E((e.references.type||[])[0]), d=String(e.declaration||'');
    let genre='autre', lits=[];
    if(t&&groupes.has(t.id)) genre='groupe';
    else if(t&&t.metaclasse==='Enumeration'){ genre='enum'; lits=t.enfants.map(E).filter(x=>x&&x.metaclasse==='EnumerationLiteral').map(x=>({id:x.id, nom:x.nom})); }
    else if(/:\s*Boolean\b/.test(d)||(t&&/^Boolean$/i.test(t.nom))) genre='bool';
    else if(/:\s*(Integer|Real|UnlimitedNatural|Float|Double|Number)\b/.test(d)||(t&&/^(Integer|Real|Number)$/i.test(t.nom))) genre='num';
    else if(/:\s*String\b/.test(d)) genre='texte';
    const f={id:e.id, nom:e.nom||'—', genre, lits, typeId:t?t.id:'', typeNom:t?t.nom:'', groupe:e.proprietaire||'', groupeNom:(E(e.proprietaire)||{}).nom||''};
    features.push(f); parId.set(f.id,f);
  });
  // Table des noms d'une expression : nom d'une caractéristique booléenne, « <Type>Is<Littéral> » et « <Caractéristique>Is<Littéral> »
  const sansBlanc=s=>String(s||'').replace(/[^\wÀ-ÿ]/g,''), tab=new Map(), crit=[];
  features.forEach(f=>{
    if(f.genre==='bool'){ crit.push({id:f.id, nom:f.nom, alias:sansBlanc(f.nom), pkg:f.groupeNom}); tab.set(f.nom.toLowerCase(), sansBlanc(f.nom)); tab.set(sansBlanc(f.nom).toLowerCase(), sansBlanc(f.nom)); }
    if(f.genre==='enum') f.lits.forEach(l=>{ const al=sansBlanc(f.typeNom||f.nom)+'Is'+sansBlanc(l.nom);
      crit.push({id:f.id+'='+l.id, nom:`${f.nom} = ${l.nom}`, alias:al, pkg:f.groupeNom, feature:f.id, lit:l.id});
      [al, sansBlanc(f.nom)+'Is'+sansBlanc(l.nom)].forEach(k=>tab.set(k.toLowerCase(), al)); });
  });
  // Configurations : instances du groupe racine ; valeurs relues de proche en proche dans les instances des groupes
  const confs=[], rids=new Set(racines.map(r=>r.id));
  const lire=(inst, sel, val, vus)=>{ if(!inst||vus.has(inst.id)) return; vus.add(inst.id);
    inst.enfants.map(E).filter(s=>s&&s.metaclasse==='Slot').forEach(s=>{ const f=parId.get((s.references.definingFeature||[])[0]); if(!f) return;
      s.enfants.map(E).filter(Boolean).forEach(v=>{
        if(v.metaclasse==='InstanceValue'){ const i=E((v.references.instance||[])[0]); if(!i) return;
          if(i.metaclasse==='EnumerationLiteral'){ val.set(f.id,i.nom); if(f.genre==='enum'&&f.lits.some(l=>l.id===i.id)) sel.push(f.id+'='+i.id); }
          else { val.set(f.id,'✔'); lire(i, sel, val, vus); } }
        else if(f.genre==='bool'){ const ok=/^true$/i.test(String(v.valeur||'').trim()); val.set(f.id,ok); if(ok) sel.push(f.id); }
        else if(v.valeur!=null&&v.valeur!=='') val.set(f.id,v.valeur);
      }); }); };
  els.forEach(e=>{ if(e.metaclasse!=='InstanceSpecification'||!(e.references.classifier||[]).some(x=>rids.has(x))) return;
    const sel=[], val=new Map(); lire(e, sel, val, new Set());
    const r=E((e.references.classifier||[]).find(x=>rids.has(x)));
    confs.push({id:e.id, nom:e.nom||'—', racine:r?r.id:'', racineNom:r?r.nom:'', sel, val}); });
  // Points de variation
  const vps=[];
  els.forEach(e=>{ if(e.metaclasse!=='Constraint') return;
    const a=(apps.get(e.id)||[]).find(x=>/VariationPoint$/.test(x.st)); if(!a) return;
    const deps=String(a.p.featureImpacts||'').split(/\s+/).filter(Boolean).map(E).filter(Boolean);
    const impacts=deps.flatMap(d=>(d.references.supplier||[]).map(id=>parId.get(id)).filter(Boolean));
    // Impact « Not » (caractéristique attendue fausse) : propriété « Not » de l'application «FeatureImpact»
    const nons=new Set(deps.filter(d=>(apps.get(d.id)||[]).some(x=>x.st==='FeatureImpact'&&/^true$/i.test(x.p.Not||'')))
      .flatMap(d=>d.references.supplier||[]));
    let ex=capMbExpression(a.p.expression);
    if(!ex.genre){ const op=e.enfants.map(E).find(x=>x&&x.metaclasse==='OpaqueExpression'), corps=op?capMbCorps(lec, op.id):'';
      if(corps&&!/^true$/i.test(corps)) ex={genre:'js', corps, langue:'', feature:'', testFor:''}; }
    // Tables de valeurs (Element Property / Tag) : commentaires «ElementValueSpecification» du point de variation
    const tables=e.enfants.map(id=>({id, a:(apps.get(id)||[]).find(x=>x.st==='ElementValueSpecification')})).filter(x=>x.a)
      .map(x=>({feature:x.a.p.testFeature||'', testFor:x.a.p.testFor||'', element:x.a.p.element||''}));
    vps.push({id:e.id, nom:e.nom||'—', st:a.st, genre:CAP_MB_GENRES[a.st]||a.st, elems:(e.references.constrainedElement||[]).slice(),
      prop:a.p.propertyName||a.p.tagName||a.p.tag||'', expr:ex, impacts:[...new Set(impacts)], nons, tables, branche:a.p.allowBranchRemoval==='true'});
  });
  // Contraintes du modèle de caractéristiques (OCL : « self.a.b < 6 », « x xor y »), hors règles de validation de l'outil
  const contraintes=[];
  els.forEach(e=>{ if(e.metaclasse!=='Constraint'||!groupes.has(e.proprietaire)||vps.some(v=>v.id===e.id)) return;
    if((e.stereotypes||[]).some(s=>/validation/i.test(s))) return;
    const op=e.enfants.map(E).find(x=>x&&x.metaclasse==='OpaqueExpression'), corps=op?capMbCorps(lec, op.id):'';
    if(corps) contraintes.push({id:e.id, nom:e.nom||'—', groupe:e.proprietaire, corps}); });
  // Racine de chaque groupe (une contrainte ne s'évalue que sur les configurations de son modèle de caractéristiques)
  const racineDe=new Map();
  racines.forEach(r=>{ const pile=[r.id]; while(pile.length){ const g=pile.pop(); if(racineDe.has(g)) continue; racineDe.set(g, r.id);
    features.filter(f=>f.groupe===g&&f.genre==='groupe'&&f.typeId).forEach(f=>pile.push(f.typeId)); } });
  return (_capAnaCache.mb={features, parId, groupes, racines, confs, vps, contraintes, tab, crit, racineDe});
}

/** Traduit une condition JavaScript de Cameo en restriction lisible par capVarExpr : « X ? "True" : "False" » → X,
 * « F == "L" » → critère F = L, noms des caractéristiques et « <Type>Is<Littéral> » ramenés au nom de leur critère.
 * @param {string} corps - Expression @param {object} M - capMbModele() @returns {string}
 */
function capMbCondition(corps, M){
  let s=String(corps||'').replace(/\/\*[\s\S]*?\*\//g,' ').replace(/\/\/[^\n]*/g,' ').trim().replace(/;$/,'').trim();
  const tf=s.match(/^([\s\S]+?)\?\s*["']?(true|false)["']?\s*:\s*["']?(true|false)["']?$/i);
  if(tf) s=/^true$/i.test(tf[2])&&/^false$/i.test(tf[3])?tf[1]:/^false$/i.test(tf[2])&&/^true$/i.test(tf[3])?'!('+tf[1]+')':tf[1];
  const al=(f,l)=>{ const ft=M.features.find(x=>x.nom===f||x.nom.replace(/[^\wÀ-ÿ]/g,'')===f); if(!ft) return null;
    const lit=ft.lits.find(x=>x.nom===l||x.nom.replace(/[^\wÀ-ÿ]/g,'')===l.replace(/[^\wÀ-ÿ]/g,'')); return lit?M.tab.get(((ft.typeNom||ft.nom)+'Is'+lit.nom).replace(/[^\wÀ-ÿ]/g,'').toLowerCase()):null; };
  s=s.replace(/([A-Za-z_À-ÿ][\wÀ-ÿ]*)\s*(===|==|!==|!=)\s*["']?([\wÀ-ÿ .]+?)["']?(?=\s*(\)|&&|\|\||$))/g,(m,f,op,v)=>{ const k=al(f,v.split('.').pop().trim()); return k?(op[0]==='!'?'!':'')+k:m; });
  return s.replace(/[A-Za-z_À-ÿ][\wÀ-ÿ]*/g,w=>M.tab.get(w.toLowerCase())||w);
}

/** Condition lisible : noms des critères (« Engine = Diesel ») à la place de leurs noms d'expression, ∧ ∨ ¬ pour ET, OU, NON.
 * @param {string} t - Restriction (capMbCondition) @param {object} M - capMbModele() @returns {string}
 */
function capMbLisible(t, M){
  const parAlias=new Map(M.crit.map(c=>[String(c.alias).toLowerCase(), c.nom]));
  return String(t||'').replace(/&&|\bAND\b/gi,' ∧ ').replace(/\|\||\bOR\b/gi,' ∨ ').replace(/!(?!=)|\bNOT\b/gi,'¬').replace(/[A-Za-z_À-ÿ][\wÀ-ÿ]*/g,w=>parAlias.get(w.toLowerCase())||w).replace(/\s+/g,' ').trim();
}

/** Condition de présence d'un point de variation «ExistenceVariationPoint» : son expression, la recherche d'Effectivity
 * (caractéristique = littéral), sinon la condition que l'outil déduit des caractéristiques qui l'impactent (toutes vraies, fausses
 * pour un impact « Not »).
 * @param {object} vp - Point de variation (capMbModele().vps) @param {object} M - capMbModele()
 * @returns {{t:string, texte:string, deduite:boolean}} restriction pour capVarExpr ('' : impossible à établir), texte affiché
 */
function capMbPresence(vp, M){
  const ex=vp.expr;
  if(ex.genre==='effectivite'){ const f=M.parId.get(ex.feature);
    if(!f) return {t:'', texte:_L('Effectivity : caractéristique introuvable'), deduite:false};
    const l=f.lits.find(x=>x.id===ex.testFor);
    if(l){ const c=M.crit.find(x=>x.feature===f.id&&x.lit===l.id); return {t:c?c.alias:'', texte:`${f.nom} = ${l.nom}`, deduite:false}; }
    return f.genre==='bool'?{t:f.nom.replace(/[^\wÀ-ÿ]/g,''), texte:f.nom, deduite:false}:{t:'', texte:_L('Effectivity : valeur introuvable'), deduite:false}; }
  if(ex.genre==='js'&&ex.corps){ const c=capMbCondition(ex.corps, M); return {t:c, texte:capMbLisible(c, M), source:ex.corps, deduite:false}; }
  const bs=vp.impacts.filter(f=>f.genre==='bool');
  const non=f=>vp.nons&&vp.nons.has(f.id);
  if(bs.length&&bs.length===vp.impacts.length) return {t:bs.map(f=>(non(f)?'NOT ':'')+f.nom.replace(/[^\wÀ-ÿ]/g,'')).join(' AND '), texte:bs.map(f=>(non(f)?'¬':'')+f.nom).join(' ∧ '), deduite:true};
  return {t:'', texte:vp.impacts.length?_L('condition non déduite (caractéristiques non booléennes)'):_L('aucune condition ni caractéristique'), deduite:true};
}

/** Source MBPLE pour capVarCompute (103) : critères (caractéristiques booléennes, littéraux des énumérations), variantes
 * (configurations), marques (conditions des points de variation de présence, réunies par ET sur un même élément).
 * @returns {object|null} {crit, vars, marks, missing, tech}
 */
function capVarMbple(){
  const M=capMbModele(); if(!M) return null;
  const marks=new Map(), missing=[], tech=new Set();
  const lec=capMbLec(), apps=capMbApps(lec);
  // Éléments du modèle de variabilité, écartés des éléments du 150 % avec tout ce qu'ils contiennent : stéréotypés MBPLE (groupes,
  // caractéristiques, points de variation, impacts), énumérations des caractéristiques, associations des groupes, instances des groupes
  const ajouter=id=>{ if(!id||tech.has(id)) return; tech.add(id); try{ (lec.descendants(id)||[]).forEach(d=>tech.add(d.id)); }catch(e){ /* sans descendants */ } };
  apps.forEach((l,id)=>{ if(l.some(a=>CAP_MB_TECH.test(a.st))) ajouter(id); });
  M.features.forEach(f=>{ if(f.genre==='enum') ajouter(f.typeId); const e=lec.element(f.id); ((e&&e.references.association)||[]).forEach(ajouter); });
  lec.elements().forEach(e=>{ if(e.metaclasse==='InstanceSpecification'&&(e.references.classifier||[]).some(x=>M.groupes.has(x))) ajouter(e.id); });
  const conds=new Map();
  M.vps.filter(v=>v.st==='ExistenceVariationPoint').forEach(vp=>{ const c=capMbPresence(vp, M);
    vp.elems.forEach(id=>{ if(!conds.has(id)) conds.set(id,[]); conds.get(id).push(c); }); });
  conds.forEach((cs,id)=>{ const t=cs.length>1?cs.map(c=>'('+(c.t||'?')+')').join(' AND '):(cs[0].t||'?');
    const e=cs.some(c=>!c.t)?Object.assign({}, capVarExprCache('?'), {err:cs.find(c=>!c.t).texte}):capVarExprCache(t);
    marks.set(id,{r:[{e, t}], txt:cs.map(c=>c.texte).join(' ; ')}); });
  const vars=M.confs.map(c=>({id:c.id, nom:c.nom, sel:c.sel, mb:c, def:_L(`Configuration de « ${c.racineNom} » : ${c.sel.length} choix`)}));
  return {crit:M.crit, vars, marks, missing, tech};
}

/* ── Valeurs des points de variation (affichage) ─────────────────────────── */

/** Ensemble des critères choisis par une configuration (minuscules, comme capVarCompute). @param {object} M @param {object} c - Configuration @returns {Set<string>} */
function capMbChoix(M, c){
  const s=new Set(); c.sel.forEach(id=>{ const k=M.crit.find(x=>x.id===id); if(k) [k.nom,k.alias,k.id].forEach(x=>s.add(String(x).toLowerCase())); }); return s;
}

/** Évalue une expression de valeur de Cameo pour une configuration : chaîne « C1 ? "v1" : C2 ? "v2" : "" », « if (C) "a" else "b" »,
 * nom d'une caractéristique (sa valeur), texte entre guillemets.
 * @param {string} corps @param {object} M - capMbModele() @param {object} c - Configuration
 * @returns {string|null} valeur, null si l'expression n'est pas lisible
 */
function capMbValeur(corps, M, c){
  let s=String(corps||'').replace(/\/\*[\s\S]*?\*\//g,' ').replace(/\/\/[^\n]*/g,' ').trim().replace(/;$/,'').trim();
  const ie=s.match(/^if\s*\(([\s\S]+?)\)\s*([\s\S]+?)\s*else\s*([\s\S]+)$/); if(ie) s=`(${ie[1]}) ? ${ie[2]} : ${ie[3]}`;
  const S=capMbChoix(M, c);
  // Découpe au premier « ? » et au « : » qui lui répond, hors des chaînes et des parenthèses
  const coupe=x=>{ let d=0, q='', i=-1, j=-1, n=0;
    for(let k=0;k<x.length;k++){ const ch=x[k]; if(q){ if(ch==='\\') k++; else if(ch===q) q=''; continue; }
      if(ch==='"'||ch==="'"){ q=ch; continue; } if(ch==='(') d++; else if(ch===')') d--;
      else if(!d&&ch==='?'){ if(i<0) i=k; else n++; } else if(!d&&ch===':'&&i>=0){ if(n) n--; else { j=k; break; } } }
    return i>=0&&j>i?[x.slice(0,i),x.slice(i+1,j),x.slice(j+1)]:null; };
  const terme=x=>{ x=x.trim().replace(/^\((.*)\)$/s,'$1').trim();
    const q=x.match(/^(["'])([\s\S]*)\1$/); if(q) return q[2].replace(/\\n\\?/g,'\n').replace(/\\(["'\\])/g,'$1');
    const t=coupe(x); if(t){ const e=capVarExprCache(capMbCondition(t[0], M)); if(e.err) return null; return terme(e.f(S)?t[1]:t[2]); }
    const f=M.features.find(y=>y.nom===x||y.nom.replace(/[^\wÀ-ÿ]/g,'')===x); if(f){ const v=c.val.get(f.id); return v==null?'':String(v); }
    if(/^-?\d+(\.\d+)?$/.test(x)) return x;
    return null; };
  try{ return terme(s); }catch(e){ return null; }
}

/** Valeur qu'un point de variation donne dans une configuration : présence (✔ / ✖), élément choisi par la table de valeurs,
 * valeur calculée par l'expression.
 * @param {object} vp @param {object} M @param {object} c - Configuration
 * @returns {{v:string, ok:boolean|null}} texte affiché, présence (points de présence) ou null
 */
function capMbVpValeur(vp, M, c){
  if(vp.st==='ExistenceVariationPoint'){ const p=capMbPresence(vp, M); if(!p.t) return {v:'?', ok:null}; const e=capVarExprCache(p.t); if(e.err) return {v:'?', ok:null}; const ok=e.f(capMbChoix(M,c)); return {v:ok?'✔':'✖', ok}; }
  if(vp.tables.length){ const S=new Set(c.sel);
    // Ligne sans littéral de test (testFor vide) : le littéral qui porte le nom de l'élément proposé
    const lit=(x,f)=>x.testFor||((f.lits.find(l=>l.nom===((capMbLec().element(x.element)||{}).nom))||{}).id||'');
    const t=vp.tables.find(x=>{ const f=M.parId.get(x.feature); if(!f) return false; const l=lit(x,f); return l?S.has(f.id+'='+l):(f.genre==='bool'&&S.has(f.id)); });
    const el=t&&capMbLec().element(t.element); return {v:t?(el?el.nom:'?'):'—', ok:null}; }
  if(vp.expr.genre==='js'&&vp.expr.corps){ const v=capMbValeur(vp.expr.corps, M, c); return {v:v==null?'?':v===''?'—':v, ok:null}; }
  return {v:'?', ok:null};
}

/* ── Vues ────────────────────────────────────────────────────────────────── */

/** Lien vers un élément de la lecture (panneau de détail). @param {string} id @param {string} [nom] @returns {string} HTML */
function capMbLien(id, nom){ const e=capMbLec()&&capMbLec().element(id); return e?capDetLink(id, nom||e.nom||e.libelle||'—', 'font-weight:600'):`<span class="ana-dim">${capEsc(nom||id)}</span>`; }

/** Valeur d'une caractéristique dans une configuration, mise en forme (✔ / · pour un booléen, littéral, nombre). @returns {string} HTML */
function capMbCellule(f, c){
  const v=c.val.get(f.id);
  if(f.genre==='bool') return v===true?'<b style="color:var(--c-ok,#3fb950)">✔</b>':v===false?'<span class="ana-dim">·</span>':'<span class="ana-dim">—</span>';
  if(f.genre==='groupe') return v?'<span class="ana-dim">▸</span>':'<span class="ana-dim">—</span>';
  return v==null||v===''?'<span class="ana-dim">—</span>':`<b>${capEsc(String(v))}</b>`;
}

/** Onglet 🌳 Modèle de caractéristiques : arbre des groupes et caractéristiques (genre, alternatives) × configurations, puis
 * contraintes du modèle évaluées sur chaque configuration.
 * @param {object} R - capVarCompute() @returns {string} HTML
 */
function capMbFmHtml(R){
  const M=capMbModele(); if(!M) return '';
  const C=M.confs, lignes=[], vus=new Set();
  const genre=f=>f.genre==='bool'?_L('oui / non'):f.genre==='enum'?_L(`une parmi ${f.lits.length} : `)+f.lits.map(l=>l.nom).join(', '):f.genre==='num'?_L('nombre'):f.genre==='texte'?_L('texte'):f.genre==='groupe'?_L('groupe'):'';
  const parcourir=(gid, prof)=>{ if(vus.has(gid)) return; vus.add(gid);
    M.features.filter(f=>f.groupe===gid).forEach(f=>{
      lignes.push(`<tr><td style="padding-left:${8+prof*16}px">${f.genre==='groupe'?'▾ ':''}${capMbLien(f.id, f.nom)}</td><td class="ana-dim">${capEsc(genre(f))}</td>${C.map(c=>`<td style="text-align:center">${capMbCellule(f,c)}</td>`).join('')}</tr>`);
      if(f.genre==='groupe'&&f.typeId) parcourir(f.typeId, prof+1); }); };
  M.racines.forEach(r=>{ lignes.push(`<tr class="var-fm-racine"><td colspan="${2+C.length}">🌳 ${capMbLien(r.id, r.nom)}</td></tr>`); parcourir(r.id, 1); });
  let h=`<p class="ana-help">${_L('Modèle de caractéristiques (groupes «RootFeatureGroup» / «FeatureGroup», caractéristiques «Feature») et valeur choisie par chaque configuration. Une caractéristique booléenne est un critère, une énumération donne un critère par littéral ; les nombres et textes ne servent qu\'aux points de variation de valeur.')}</p>`+
    `<div style="overflow:auto"><table class="ana-t cap-tf-non"><thead><tr><th>${_L('Caractéristique')}</th><th>${_L('Genre')}</th>${C.map(c=>`<th title="${capEsc(c.racineNom)}">${capEsc(c.nom)}</th>`).join('')}</tr></thead><tbody>${lignes.join('')}</tbody></table></div>`;
  if(M.contraintes.length){
    h+=`<p class="ana-help" style="margin-top:12px"><b>${_L('Contraintes du modèle de caractéristiques')}</b> — ${_L('évaluées sur chaque configuration de leur modèle : ✔ respectée, ✖ violée, ? illisible ou valeur absente, — autre modèle de caractéristiques.')}</p>`+
      `<div style="overflow:auto"><table class="ana-t cap-tf-non"><thead><tr><th>${_L('Contrainte')}</th><th>${_L('Expression')}</th>${C.map(c=>`<th>${capEsc(c.nom)}</th>`).join('')}</tr></thead><tbody>`+
      M.contraintes.map(k=>`<tr><td>${capMbLien(k.id, k.nom)}</td><td><code class="var-expr" style="max-width:none">${capEsc(k.corps)}</code></td>${C.map(c=>{ const r=capMbOcl(k, M, c); return `<td style="text-align:center">${r===true?'<b style="color:var(--c-ok,#3fb950)">✔</b>':r===false?'<b class="var-cb-neg">✖</b>':r===undefined?'<span class="ana-dim" title="'+capEsc(_L('Configuration d\'un autre modèle de caractéristiques'))+'">—</span>':'<span class="ana-dim" title="'+capEsc(_L('Expression non évaluée, ou valeur absente de la configuration'))+'">?</span>'}</td>`; }).join('')}</tr>`).join('')+`</tbody></table></div>`;
  }
  return h;
}

/** Évalue une contrainte OCL simple du modèle de caractéristiques sur une configuration : chemins « self.a.b », nombres, littéraux,
 * comparaisons (= <> < <= > >=), and / or / xor / not / implies, parenthèses.
 * @param {object} k - Contrainte {groupe, corps} @param {object} M @param {object} c - Configuration
 * @returns {boolean|null|undefined} null si l'expression n'est pas lisible ou une valeur manque, undefined pour une configuration d'un
 *   autre modèle de caractéristiques
 */
function capMbOcl(k, M, c){
  if((M.racineDe.get(k.groupe)||k.groupe)!==c.racine) return undefined;   // autre modèle de caractéristiques : sans objet
  const toks=String(k.corps).match(/\s*(<=|>=|<>|!=|==|=|<|>|\(|\)|-?\d+(?:\.\d+)?|'[^']*'|"[^"]*"|[A-Za-z_À-ÿ][\wÀ-ÿ]*(?:\.[A-Za-z_À-ÿ][\wÀ-ÿ]*)*|\S)/g);
  if(!toks) return null;
  const T=toks.map(x=>x.trim()); let p=0;
  const val=chemin=>{ const n=chemin.replace(/^self\./,'').split('.').pop(), f=M.features.find(x=>x.nom===n); if(!f) throw 0;
    const v=c.val.get(f.id); if(f.genre==='bool') return v==null?null:v===true; if(f.genre==='num') return v==null?null:Number(v); return v==null?null:String(v); };
  const prim=()=>{ const t=T[p++]; if(t==null) throw 0;
    if(t==='('){ const x=impl(); if(T[p++]!==')') throw 0; return x; }
    if(/^not$/i.test(t)){ const x=prim(); return x==null?null:!x; }
    if(/^-?\d/.test(t)) return Number(t);
    if(/^['"]/.test(t)) return t.slice(1,-1);
    if(/^true$/i.test(t)) return true; if(/^false$/i.test(t)) return false;
    if(/^[A-Za-z_À-ÿ]/.test(t)){ const lit=t.split('::').pop(); return /\./.test(t)||M.features.some(x=>x.nom===t)?val(t):lit; }
    throw 0; };
  const comp=()=>{ const a=prim(), op=T[p]; if(/^(=|==|<>|!=|<|<=|>|>=)$/.test(op||'')){ p++; const b=prim(); if(a==null||b==null) return null;
    return op==='='||op==='=='?a==b:op==='<>'||op==='!='?a!=b:op==='<'?a<b:op==='<='?a<=b:op==='>'?a>b:a>=b; } return a; };
  // Logique à trois valeurs : null = valeur absente de la configuration
  const and=()=>{ let a=comp(); while(/^and$/i.test(T[p]||'')){ p++; const b=comp(); a=a===false||b===false?false:a==null||b==null?null:!!(a&&b); } return a; };
  const xor=()=>{ let a=and(); while(/^xor$/i.test(T[p]||'')){ p++; const b=and(); a=a==null||b==null?null:!!a!==!!b; } return a; };
  const or=()=>{ let a=xor(); while(/^or$/i.test(T[p]||'')){ p++; const b=xor(); a=a===true||b===true?true:a==null||b==null?null:!!(a||b); } return a; };
  function impl(){ const a=or(); if(/^implies$/i.test(T[p]||'')){ p++; const b=impl(); return a===false||b===true?true:a==null||b==null?null:false; } return a; }
  try{ const r=impl(); return p<T.length||(r!=null&&typeof r!=='boolean')?null:r; }catch(e){ return null; }
}

/** Onglet ◇ Points de variation : chaque point (genre, éléments, propriété, condition, caractéristiques qui l'impactent) et la
 * valeur qu'il donne dans chaque configuration.
 * @param {object} R - capVarCompute() @returns {string} HTML
 */
function capMbVpHtml(R){
  const M=capMbModele(); if(!M) return '';
  const C=M.confs, q=(_capVarUi.q||'').trim().toLowerCase();
  const l=M.vps.filter(v=>capXtHas(q, v.nom, v.genre, v.prop, v.expr.corps, ...v.elems.map(id=>(capMbLec().element(id)||{}).nom), ...v.impacts.map(f=>f.nom)));
  const cond=v=>{ if(v.st==='ExistenceVariationPoint'){ const p=capMbPresence(v, M); return `<code class="var-expr" style="max-width:300px" title="${capEsc(p.source||p.texte)}">${capEsc(p.texte)}</code>${p.deduite&&p.t?` <span class="ana-dim" title="${capEsc(_L('Expression vide : condition déduite des caractéristiques qui impactent le point (toutes vraies, fausses pour un impact « Not »)'))}">${_L('(déduite)')}</span>`:''}`; }
    if(v.tables.length) return `<span class="ana-dim">${_L(`table de ${v.tables.length} valeur(s)`)}</span>`;
    return v.expr.corps?`<code class="var-expr" style="max-width:300px" title="${capEsc(v.expr.corps)}">${capEsc(capMbLisible(capMbCondition(v.expr.corps, M), M))}</code>`:'<span class="ana-dim">—</span>'; };
  return `<p class="ana-help">${_L('Points de variation du modèle 150 % : présence (l\'élément existe ou non selon la configuration) ou modification (valeur ou élément d\'une propriété, d\'une étiquette). Chaque colonne donne ce que le point produit dans une configuration : ✔ présent, ✖ absent, valeur calculée, ? expression non lisible.')}</p>`+
    capXtTable([_L('Point de variation'),_L('Genre'),_L('Éléments'),_L('Propriété'),_L('Condition / valeur'),_L('Caractéristiques'),...C.map(c=>capEsc(c.nom))],
      l.map(v=>[capMbLien(v.id, v.nom), `<span class="ana-dim">${capEsc(v.genre)}</span>`, (v.elems.slice(0,8).map(id=>capMbLien(id)).join(', ')+(v.elems.length>8?` <span class="ana-dim">${_L(`+${v.elems.length-8} autre(s)`)}</span>`:''))||'<span class="ana-dim">—</span>',
        capEsc(v.prop||''), cond(v), v.impacts.map(f=>capEsc(f.nom)).join(', ')||'<span class="ana-dim">—</span>',
        ...C.map(c=>{ const r=capMbVpValeur(v, M, c); return r.ok===true?'<b style="color:var(--c-ok,#3fb950)">✔</b>':r.ok===false?'<b class="var-cb-neg">✖</b>':capXtShort(r.v,60); })]), _L('Aucun point de variation.'));
}

/** Contrôles propres à une ligne de produits MBPLE (ajoutés à ceux de 🎚 Variantes) : conditions illisibles ou non déduites,
 * contraintes du modèle de caractéristiques violées, caractéristiques jamais choisies, points sans élément.
 * @returns {object[]} Sections {icon, sev, title, tip, cols, items}
 */
function capMbChecks(){
  const M=capMbModele(); if(!M) return [];
  const e=x=>capMbLien(x.id, x.nom);
  const illis=M.vps.filter(v=>v.st==='ExistenceVariationPoint').map(v=>({v, p:capMbPresence(v, M)})).filter(x=>!x.p.t||capVarExprCache(x.p.t).err)
    .map(x=>`<tr><td>${e(x.v)}</td><td>${capEsc(x.p.texte)}</td></tr>`);
  const viol=[]; M.contraintes.forEach(k=>M.confs.forEach(c=>{ if(capMbOcl(k, M, c)===false) viol.push(`<tr><td>${e(k)}</td><td><code>${capEsc(k.corps)}</code></td><td>${capEsc(c.nom)}</td></tr>`); }));
  const jamais=M.crit.filter(k=>M.confs.length&&!M.confs.some(c=>c.sel.includes(k.id))).map(k=>`<tr><td><b>${capEsc(k.nom)}</b></td><td class="ana-dim">${capEsc(k.pkg||'')}</td></tr>`);
  const vides=M.vps.filter(v=>!v.elems.length).map(v=>`<tr><td>${e(v)}</td><td>${capEsc(v.genre)}</td></tr>`);
  const sansImpact=M.vps.filter(v=>!v.impacts.length).map(v=>`<tr><td>${e(v)}</td><td>${capEsc(v.genre)}</td></tr>`);
  return [
    {icon:'✖', sev:'err', title:_L('Point de variation : condition illisible'), tip:_L('Condition de présence qu\'Arcalyse ne sait pas lire ou déduire (l\'élément est alors compté présent partout)'), cols:[_L('Point de variation'),_L('Condition')], items:illis},
    {icon:'⛔', sev:'err', title:_L('Configuration qui viole une contrainte du modèle de caractéristiques'), tip:_L('Contrainte OCL d\'un groupe de caractéristiques fausse pour cette configuration'), cols:[_L('Contrainte'),_L('Expression'),_L('Configuration')], items:viol},
    {icon:'◇', sev:'info', title:_L('Choix retenu par aucune configuration'), tip:_L('Caractéristique booléenne ou littéral qu\'aucune configuration ne choisit'), cols:[_L('Choix'),_L('Groupe')], items:jamais},
    {icon:'∅', sev:'warn', title:_L('Point de variation sans élément'), tip:_L('Point de variation dont la contrainte ne vise aucun élément (constrainedElement vide)'), cols:[_L('Point de variation'),_L('Genre')], items:vides},
    {icon:'↯', sev:'info', title:_L('Point de variation sans caractéristique'), tip:_L('Aucun « Feature Impact » ne relie ce point à une caractéristique'), cols:[_L('Point de variation'),_L('Genre')], items:sansImpact}];
}

/** Nombre de points de variation qu'impacte la caractéristique d'un critère (booléenne, ou énumération d'un littéral).
 * @param {object} c - Critère (R.crit) @returns {number}
 */
function capMbCritPoints(c){ const M=capMbModele(); if(!M) return 0; const fid=c.feature||c.id; return M.vps.filter(v=>v.impacts.some(f=>f.id===fid)).length; }

/** Éléments modifiés par un point de variation de valeur (surlignés en jaune dans 🔲 Diagrammes). @returns {Set<string>} */
function capMbModifies(){ const M=capMbModele(); return new Set(M?M.vps.filter(v=>v.st!=='ExistenceVariationPoint').flatMap(v=>v.elems):[]); }

/* ── 🔲 Diagrammes : surlignage d'une variante (comme le « Variant highlight » de CATIA Magic) ─── */

/** Choix de la variante à surligner dans la barre de 🔲 Diagrammes (modèle lu par un lecteur, variantes disponibles).
 * @param {string} cur - Variante choisie ('' : aucune) @returns {string} HTML ('' sans variantes)
 */
function capVarSurlignageHtml(cur){
  if(!capVarExiste()) return '';
  let R; try{ R=capVarCompute(); }catch(e){ return ''; }
  if(!R.src||!R.vars.length) return '';
  return `<span class="tb-grp" title="${_L('Surligner une variante : vert présent, rouge absent, jaune modifié par un point de variation de valeur (comme le surlignage des variantes de CATIA Magic)')}">`+
    `<select class="phl-filter-input" data-syvar style="width:auto;max-width:200px"><option value="">${_L('🎚 Variante : aucune')}</option>`+
    R.vars.map(v=>`<option value="${capEsc(v.id)}"${v.id===cur?' selected':''}>🎚 ${capEsc(v.nom)}</option>`).join('')+`</select></span>`;
}

/** Applique le surlignage d'une variante au dessin d'une vue : classes var-hl-abs (absent), var-hl-pres (présent, variable),
 * var-hl-mod (modifié par un point de variation de valeur) sur les groupes [data-sem].
 * @param {SVGSVGElement} svg - Dessin @param {string} id - Variante ('' : retire le surlignage)
 */
function capVarSurligner(svg, id){
  if(!svg) return;
  svg.querySelectorAll('.var-hl-abs,.var-hl-pres,.var-hl-mod').forEach(g=>g.classList.remove('var-hl-abs','var-hl-pres','var-hl-mod'));
  if(!id) return;
  let R; try{ R=capVarCompute(); }catch(e){ return; }
  const v=capVarGet(R, id); if(!v) return;
  const mod=R.src==='mbple'?capMbModifies():new Set();
  svg.querySelectorAll('[data-sem]').forEach(g=>{ const i=capVarI(R, g.dataset.sem); if(i<0) return;
    if(!v.a[i]) g.classList.add('var-hl-abs'); else if(mod.has(g.dataset.sem)) g.classList.add('var-hl-mod'); else if(R.varie[i]) g.classList.add('var-hl-pres'); });
}
