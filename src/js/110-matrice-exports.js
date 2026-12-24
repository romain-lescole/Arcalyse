/* ── ▦ Matrice : page HTML et image ──────────────────────────────────────
   Exports de la ▦ Matrice (91) qui reprennent ce que montre la vue : groupes de lignes (lignes de groupe dépliées ou repliées),
   bandes des groupes de colonnes (couleur de la couche ou de la famille), en-têtes de colonnes verticaux avec icônes, marques de
   chaque relation (couleur, forme, texte), petits nombres, totaux Σ, légende. Page HTML autonome (en-têtes collants, croix de survol,
   infobulle des liens d'une cellule, filtres des lignes et des colonnes, impression) et image (SVG vectoriel, PNG, copie). */

/** Au-delà de ce nombre de cellules, la page HTML de la matrice demande confirmation (fichier lourd). */
const CAP_MX_HTML_ALERTE = 300000;
/** Au-delà de cette taille (px), l'image PNG de la matrice est réduite (limite des navigateurs) : le SVG garde tout. */
const CAP_MX_IMG_MAX = 8000;

/**
 * Marque d'une relation pour un document à fond blanc : forme dessinée par `capMxSvg` (91), ou texte dans la couleur choisie (sans
 * l'adaptation au thème de l'application).
 * @param {{c:string, f:string, t:string}} st - Marque
 * @param {'o'|'i'|'b'} d - Sens
 * @param {number} z - Taille (px)
 * @returns {string} HTML
 */
function capMxMarqueDoc(st, d, z) {
  if (st.f === 'texte') return `<span class="tx" style="color:${st.c};font-size:${Math.max(8, Math.round(z * 0.62))}px">${capEsc(String(st.t || '?').slice(0, 3))}</span>`;
  return capMxSvg(st, d, z);
}

/**
 * Contenu d'une cellule pour les exports : marque de la relation (ou petites marques de chaque relation), nombre de liens, ou fond
 * gradué en mode #, comme `capMxGlyphe` (91) mais sur fond blanc.
 * @param {object} X - Matrice (capMxCalc)
 * @param {{o:object[], i:object[]}} x - Liens de la cellule
 * @param {number} S - Taille d'une cellule (px)
 * @returns {{html:string, style:string, n:number, keys:string[], dir:function(string):string}} contenu
 */
function capMxCelluleDoc(X, x, S) {
  const n = x.o.length + x.i.length, keys = X.t.relations.filter(k => x.o.some(e => e.r === k) || x.i.some(e => e.r === k));
  const dir = k => { const o = x.o.some(e => e.r === k), i = x.i.some(e => e.r === k); return o && i ? 'b' : o ? 'o' : 'i'; };
  if (X.v.cellule === 'nombre') { const col = keys.length === 1 ? capMxStyle(keys[0], X.t).c : '#2f6fed', a = Math.round(16 + 52 * Math.log(1 + n) / Math.log(1 + X.max));
    return { html: String(n), style: `background:color-mix(in srgb,${col} ${a}%,#fff);font-weight:700`, n, keys, dir }; }
  if (keys.length === 1) return { html: capMxMarqueDoc(capMxStyle(keys[0], X.t), dir(keys[0]), Math.max(10, S - 7)) + (n > 1 ? `<span class="cn">${n}</span>` : ''), style: '', n, keys, dir };
  const z = Math.max(6, Math.floor(S / 2) - 1);
  return { html: keys.slice(0, 4).map(k => capMxMarqueDoc(capMxStyle(k, X.t), dir(k), z)).join('') + (keys.length > 4 ? '<span class="cn">+</span>' : ''), style: '', n, keys, dir };
}

/**
 * Infobulle d'une cellule : liens, une ligne par relation et par sens (« ligne → colonne : relation »).
 * @param {object} X - Matrice
 * @param {object} ri - Ligne affichée
 * @param {object} ci - Colonne affichée
 * @param {{x?:object, agg?:number}} vv - Contenu (capMxVal)
 * @returns {string} texte
 */
function capMxBulleDoc(X, ri, ci, vv) {
  const nl = ri.k === 'g' ? ri.lab : capMxNom(ri.e), nc = ci.k === 'g' ? ci.lab : capMxNom(ci.e);
  if (vv.agg) return `${nl} × ${nc} : ` + _L(`${vv.agg} lien(s)`);
  const l = new Map(); const ajout = (z, s) => { const k = (X.C.by[z.r] || { l: z.r }).l + s; l.set(k, (l.get(k) || 0) + 1); };
  vv.x.o.forEach(z => ajout(z, ' (' + _L('ligne → colonne') + ')')); vv.x.i.forEach(z => ajout(z, ' (' + _L('colonne → ligne') + ')'));
  return `${nl} × ${nc}\n` + [...l.entries()].map(([k, n]) => '• ' + k + (n > 1 ? ' ×' + n : '')).join('\n');
}

/** Couleur de la bande d'un groupe (couche ou famille quand la matrice est groupée ainsi, gris sinon). @param {object} X @param {string} gk @returns {string} */
function capMxCouleurGroupe(X, gk) {
  if (X.v.grouper !== 'couche') return '#8b949e';
  const g = capMxGroupes().find(x => 'g' + x.k === gk); return g ? g.c : '#8b949e';
}

/** En-tête des exports : onglet, modèle, date, taille, critères (types, relations, sens). @param {object} X @returns {{titre:string, sous:string, crit:string[]}} */
function capMxEnteteDoc(X) {
  const t = X.t, sens = (CAP_MX_SENS.find(s => s[0] === t.sens) || [, ''])[1];
  return { titre: '▦ ' + (t.nom || _L('Matrice')),
    sous: [capCurrentFileName || '', new Date().toLocaleDateString(CAP_LANG === 'en' ? 'en-GB' : 'fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }),
      _L(`${X.Rv.length} ligne(s) × ${X.Kv.length} colonne(s) · ${X.nl} lien(s)`)].filter(Boolean).join(' · '),
    crit: [_L('Lignes : ') + capMxTypesLib(t.lignes.types), _L('Colonnes : ') + capMxTypesLib(t.colonnes.types),
      _L('Relations : ') + t.relations.map(k => (X.C.by[k] || { l: k }).l).join(', '), sens] };
}

/**
 * Page HTML autonome de la matrice affichée, présentée comme la vue : bandes des groupes de colonnes, lignes de groupe, noms de
 * colonnes verticaux avec icônes, marques, Σ ; en-têtes collants, croix de survol, infobulle des liens, filtres des lignes et des
 * colonnes, légende, impression. Tous les groupes y sont présents (calcul « tout déplié ») et se replient ou se déplient d'un clic
 * (▾ / ▸ : lignes d'un groupe, ou colonnes d'une bande remplacées par leur total), dans l'état de la vue au départ ; taille des cases
 * (− / +), largeur des noms et hauteur des en-têtes réglables (poignées du coin).
 * @returns {string} document HTML
 */
function capMxDocHtml() {
  const t0 = capMxTab(), X = capMxCalc(Object.assign({}, t0, { vue: Object.assign({}, t0.vue, { ouverts: {} }) }));   // tout déplié
  const ferme = (ax, k) => (t0.vue.ouverts || {})[ax + k] === false;
  const esc = capEsc, S = Math.max(20, X.S), E = capMxEnteteDoc(X), bandes = X.bands.length > 0;
  const ico = e => { const i = capIco(e.id, 14); return i ? `<span class="ic">${i}</span>` : ''; };
  // Colonnes de la page : pour chaque bande, sa colonne de total (visible quand la bande est repliée) puis ses membres
  const HC = [];
  if (bandes) X.bands.forEach(b => { const mb = X.cols.slice(b.st, b.st + b.len);
    HC.push({ ci: { k: 'g', gk: b.gk, lab: b.lab, mb: mb.map(c => c.e) }, b: b.gk, agg: true }); mb.forEach(ci => HC.push({ ci, b: b.gk, agg: false })); });
  else X.cols.forEach(ci => HC.push({ ci, b: null, agg: false }));
  const cache = h => h.b != null && (h.agg ? !ferme('c', h.b) : ferme('c', h.b));
  const attr = (h, j) => ` data-col="${j}"${h.b != null ? ` data-b="${esc(h.b)}"${h.agg ? ' data-agg="1"' : ''}` : ''}`;
  const cls = (h, plus) => { const c = [plus || '', h.agg ? 'gc' : '', cache(h) ? 'cache-b' : ''].filter(Boolean).join(' '); return c ? ` class="${c}"` : ''; };
  // En-têtes de colonnes (bandes de groupes, puis noms verticaux)
  let h1 = '', h2 = '';
  X.bands.forEach(b => { const c = capMxCouleurGroupe(X, b.gk), f = ferme('c', b.gk);
    h1 += `<th class="band" data-band="${esc(b.gk)}" colspan="${f ? 1 : b.len}" style="border-top:3px solid ${c};background:color-mix(in srgb,${c} 14%,#fff)" title="${esc(b.lab)} (${b.n}) — ${_L('clic : replier / déplier')}"><span class="tg">${f ? '▸' : '▾'}</span> ${esc(b.lab)} <small>${b.n}</small></th>`; });
  HC.forEach((h, j) => { const ci = h.ci;
    if (h.agg) h2 += `<th${cls(h, 'ch g')}${attr(h, j)} title="${esc(ci.lab)}"><div class="vt">▸ ${esc(ci.lab)}</div></th>`;
    else h2 += `<th${cls(h, 'ch')}${attr(h, j)} title="${esc(capMxNom(ci.e))} · ${esc(capAnaHuman(ci.e.typeName))}"><div class="vt">${ico(ci.e)}<span>${esc(capMxNom(ci.e))}</span></div></th>`; });
  const coin = `<th class="coin"${bandes ? ' rowspan="2"' : ''}><b>${X.Rv.length} × ${X.Kv.length}</b><span>${_L('Colonnes →')}<br><i>${esc(capMxTypesLib(X.t.colonnes.types))}</i></span><span>${_L('Lignes ↓')} <i>${esc(capMxTypesLib(X.t.lignes.types))}</i></span>` +
    `<span class="gx" title="${_L('Glisser : largeur des noms de lignes')}"></span><span class="gy" title="${_L('Glisser : hauteur des noms de colonnes')}"></span></th>`;
  const sigma = `<th class="sh"${bandes ? ' rowspan="2"' : ''} title="${_L('Liens de la ligne')}">Σ</th>`;
  const thead = bandes ? `<tr class="r1">${coin}${h1}${sigma}</tr><tr class="r2">${h2}</tr>` : `<tr class="r2 seul">${coin}${h2}${sigma}</tr>`;
  // Corps : lignes de groupe (clic : replier / déplier) et lignes d'éléments
  let tb = '';
  X.rows.forEach(ri => {
    const nSig = ri.k === 'g' ? ri.mb.reduce((s, e) => s + (X.rowN.get(e.id) || 0), 0) : (X.rowN.get(ri.e.id) || 0), f = ri.k === 'g' && ferme('r', ri.gk);
    const th = ri.k === 'g' ? `<th class="rh g" data-tog="${esc(ri.gk)}" title="${esc(ri.lab)} — ${_L('clic : replier / déplier')}"><span class="tg">${f ? '▸' : '▾'}</span> ${esc(ri.lab)} <small>${ri.mb.length}</small></th>`
      : `<th class="rh${ri.ind ? ' ind' : ''}" title="${esc(capMxNom(ri.e))} · ${esc(capAnaHuman(ri.e.typeName))}">${ico(ri.e)}<span class="nm">${esc(capMxNom(ri.e))}</span></th>`;
    let tds = '';
    HC.forEach((h, j) => { const ci = h.ci, vv = capMxVal(X, ri, ci), g0 = ri.k === 'g' ? 'g' : '';
      if (!vv) { tds += `<td${cls(h, g0)}${attr(h, j)}></td>`; return; }
      if (vv.agg) { tds += `<td${cls(h, 'agg ' + g0)}${attr(h, j)} title="${esc(capMxBulleDoc(X, ri, ci, vv))}">${vv.agg}</td>`; return; }
      const g = capMxCelluleDoc(X, vv.x, S);
      tds += `<td${cls(h, 'm' + (g.keys.length > 1 ? ' multi' : '') + ' ' + g0)}${attr(h, j)}${g.style ? ` style="${g.style}"` : ''} title="${esc(capMxBulleDoc(X, ri, ci, vv))}">${g.html}</td>`; });
    const gr = ri.k === 'e' && ri.gk != null && X.rows.some(r => r.k === 'g') ? ` data-gr="${esc(ri.gk)}"${ferme('r', ri.gk) ? ' class="cache-g"' : ''}` : '';
    tb += `<tr${ri.k === 'g' ? ' class="g"' : ''}${gr}>${th}${tds}<td class="sig">${nSig || ''}</td></tr>`; });
  tb += `<tr class="tot"><th class="rh">Σ <small>${_L('liens de la colonne')}</small></th>` + HC.map((h, j) => `<td${cls(h)}${attr(h, j)}>${(h.agg ? h.ci.mb.reduce((s, e) => s + (X.colN.get(e.id) || 0), 0) : X.colN.get(h.ci.e.id)) || ''}</td>`).join('') + `<td class="sig">${X.nl}</td></tr>`;
  // Légende
  const fl = { c: '#24292f', f: 'fleche' }, pt = { c: '#24292f', f: 'point' };
  const leg = `<span>${capMxSvg(fl, 'o', 14)} ${_L('la ligne pointe vers la colonne')}</span><span>${capMxSvg(fl, 'i', 14)} ${_L('la colonne pointe vers la ligne')}</span><span>${capMxSvg(fl, 'b', 14)} ${_L('dans les deux sens')}</span>` +
    `<span>${capMxSvg(pt, 'o', 12)}${capMxSvg(pt, 'i', 12)}${capMxSvg(pt, 'b', 12)} ${_L('plein · creux · cerclé')}</span><span><b>²</b> ${_L('nombre de liens')}</span><span><b>Σ</b> ${_L('liens de la ligne / de la colonne')}</span>` +
    (bandes || X.rows.some(r => r.k === 'g') ? `<span>${_L('▾ / ▸ : clic pour replier ou déplier un groupe (replié : total du groupe)')}</span>` : '') +
    X.t.relations.filter(k => X.C.by[k]).map(k => `<span class="rel">${capMxMarqueDoc(capMxStyle(k, X.t), 'o', 14)} ${esc(X.C.by[k].l)}</span>`).join('');
  const css = `*{box-sizing:border-box}body{margin:0;font:13px "Segoe UI",Arial,sans-serif;color:#24292f;background:#fff}
header{padding:12px 18px 8px;border-bottom:1px solid #d0d7de;background:#f6f8fa}h1{margin:0;font-size:18px}.sous{color:#57606a;font-size:12px;margin-top:3px}
.crit{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:12px;color:#444;margin-top:6px}.outils{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}
.outils input{padding:4px 8px;border:1px solid #d0d7de;border-radius:6px;font:inherit;width:220px}.outils button{padding:4px 10px;border:1px solid #d0d7de;border-radius:6px;background:#fff;cursor:pointer;font:inherit}.outils .lbl{color:#57606a;font-size:12px}
.leg{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center;font-size:12px;color:#444;padding:6px 18px;border-bottom:1px solid #d0d7de}.leg span{display:inline-flex;align-items:center;gap:4px}.leg .rel{font-weight:600;color:#24292f}
.zone{overflow:auto;max-height:calc(100vh - 150px)}table{--S:${S}px;--rw:300px;--hh:220px;border-collapse:separate;border-spacing:0;font-size:12px}
th,td{border-right:1px solid #e3e6ea;border-bottom:1px solid #e3e6ea;padding:0}td{width:var(--S);min-width:var(--S);max-width:var(--S);height:var(--S);text-align:center;vertical-align:middle;position:relative}
td svg{display:block;margin:auto}td.m:not(.multi) svg{width:calc(var(--S) - 7px);height:calc(var(--S) - 7px)}td.multi{line-height:0}td.multi svg{display:inline-block;margin:0;width:calc(var(--S) / 2 - 1px);height:calc(var(--S) / 2 - 1px)}
td .cn{position:absolute;right:1px;bottom:0;font:700 8.5px/1 monospace}td .tx{font-weight:700;line-height:1}
td.agg{font-weight:700;color:#57606a;background:#f3f4f6}tr.g td,td.gc{background:#f3f4f6}
thead th{position:sticky;background:#fff;z-index:2}tr.r1 th{top:0;height:24px;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:0;padding:2px 6px;text-align:left;cursor:pointer;user-select:none}
tr.r2 th{top:${bandes ? 24 : 0}px}th.ch{vertical-align:bottom;padding:4px 0;width:var(--S);max-width:var(--S)}.vt{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;max-height:var(--hh);overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:3px;margin:0 auto;font-weight:500}
.vt .ic{transform:rotate(180deg)}th.ch.g{background:#f3f4f6;font-weight:700}.tg{display:inline-block;width:12px;color:#57606a}
th.coin{position:sticky;left:0;top:0;z-index:4;background:#f6f8fa;text-align:left;vertical-align:bottom;padding:6px 8px;font-weight:400;font-size:11px;color:#57606a;width:var(--rw);min-width:var(--rw);max-width:var(--rw)}th.coin b{display:block;font-size:15px;color:#24292f}th.coin span{display:block;margin-top:3px}th.coin i{font-style:normal;font-family:Consolas,monospace}
th.coin .gx{position:absolute;top:0;right:-3px;bottom:0;width:7px;cursor:col-resize;margin:0}th.coin .gy{position:absolute;left:0;right:0;bottom:-3px;height:7px;cursor:row-resize;margin:0}th.coin .gx:hover,th.coin .gy:hover{background:rgba(47,111,237,.35)}
th.sh{z-index:3;min-width:38px;color:#57606a;vertical-align:bottom;padding-bottom:6px}
th.rh{position:sticky;left:0;z-index:1;background:#fff;text-align:left;font-weight:400;white-space:nowrap;width:var(--rw);min-width:var(--rw);max-width:var(--rw);overflow:hidden;text-overflow:ellipsis;padding:0 8px;height:var(--S)}
th.rh .ic,th .ic{display:inline-flex;vertical-align:middle;margin-right:4px}th.rh.ind{padding-left:22px}th.rh.g{background:#eef1f4;font-weight:700;cursor:pointer;user-select:none}th.rh small,th small{color:#57606a;font-weight:400}
td.sig{color:#57606a;font-family:Consolas,monospace;font-size:11px;min-width:38px;max-width:none;width:auto;background:#fafbfc}tr.tot td,tr.tot th{background:#f6f8fa;color:#57606a;font-family:Consolas,monospace;font-size:11px;position:sticky;bottom:0}
tr.tot th.rh{font-family:inherit;z-index:2}.hr th.rh,.hr td{background-image:linear-gradient(rgba(47,111,237,.10),rgba(47,111,237,.10))}.hc{background-image:linear-gradient(rgba(47,111,237,.10),rgba(47,111,237,.10))}
.cache,.cache-g,.cache-b{display:none}@media print{.outils{display:none}.zone{max-height:none;overflow:visible}thead th,th.rh,th.coin,tr.tot td,tr.tot th{position:static}}`;
  const js = `(function(){var T=document.querySelector('table'),B=T.tBodies[0],R=[].slice.call(B.rows),H=[].slice.call(T.querySelectorAll('th.ch'));
var cols=function(i){return [].slice.call(T.querySelectorAll('[data-col="'+i+'"]'));};
var bandes=function(){[].slice.call(T.querySelectorAll('th.band')).forEach(function(th){var n=H.filter(function(h){return h.getAttribute('data-b')===th.getAttribute('data-band')&&!h.classList.contains('cache')&&!h.classList.contains('cache-b');}).length;th.colSpan=Math.max(1,n);th.style.display=n?'':'none';});};
var hr=null,hc=null;
T.addEventListener('mouseover',function(e){var td=e.target.closest('td,th');if(!td)return;var tr=td.parentNode,c=td.getAttribute('data-col');
if(hr!==tr){if(hr)hr.classList.remove('hr');hr=tr.parentNode===B?tr:null;if(hr)hr.classList.add('hr');}
if(c!==hc){if(hc!==null)cols(hc).forEach(function(x){x.classList.remove('hc');});hc=c;if(c!==null)cols(c).forEach(function(x){x.classList.add('hc');});}});
T.addEventListener('click',function(e){var g=e.target.closest('th[data-tog]');if(g){var k=g.getAttribute('data-tog'),f=g.querySelector('.tg').textContent==='▾';g.querySelector('.tg').textContent=f?'▸':'▾';
R.forEach(function(tr){if(tr.getAttribute('data-gr')===k)tr.classList.toggle('cache-g',f);});return;}
var b=e.target.closest('th.band');if(b){var kb=b.getAttribute('data-band'),fb=b.querySelector('.tg').textContent==='▾';b.querySelector('.tg').textContent=fb?'▸':'▾';
[].slice.call(T.querySelectorAll('[data-b="'+kb+'"]')).forEach(function(x){x.classList.toggle('cache-b',x.getAttribute('data-agg')?!fb:fb);});bandes();}});
var n=function(s){return String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();};
var fl=document.getElementById('fl'),fc=document.getElementById('fc');
var filtrer=function(){var ql=n(fl.value).trim(),qc=n(fc.value).trim();
R.forEach(function(tr){if(tr.classList.contains('tot')||tr.classList.contains('g'))return;var th=tr.cells[0];tr.classList.toggle('cache',!!ql&&n(th.textContent).indexOf(ql)<0);});
H.forEach(function(th,i){var off=!!qc&&!th.classList.contains('g')&&n(th.getAttribute('title')).indexOf(qc)<0;cols(i).forEach(function(x){x.classList.toggle('cache',off);});});bandes();};
fl.oninput=filtrer;fc.oninput=filtrer;document.getElementById('imp').onclick=function(){window.print();};
var v=function(k){return parseFloat(getComputedStyle(T).getPropertyValue(k));},pose=function(k,x){T.style.setProperty(k,x+'px');};
document.getElementById('zm').onclick=function(){pose('--S',Math.max(12,v('--S')-4));};document.getElementById('zp').onclick=function(){pose('--S',Math.min(48,v('--S')+4));};
var tirer=function(el,k,ax,min,max){el.addEventListener('mousedown',function(e){e.preventDefault();e.stopPropagation();var p0=ax==='x'?e.clientX:e.clientY,v0=v(k);
var mv=function(ev){pose(k,Math.max(min,Math.min(max,v0+(ax==='x'?ev.clientX:ev.clientY)-p0)));},fin=function(){document.removeEventListener('mousemove',mv);document.removeEventListener('mouseup',fin);};
document.addEventListener('mousemove',mv);document.addEventListener('mouseup',fin);});};
tirer(T.querySelector('th.coin .gx'),'--rw','x',120,700);tirer(T.querySelector('th.coin .gy'),'--hh','y',40,500);bandes();})();`;
  return `<!DOCTYPE html><html lang="${CAP_LANG === 'en' ? 'en' : 'fr'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(E.titre)}</title><style>${css}</style></head><body>` +
    `<header><h1>${esc(E.titre)}</h1><div class="sous">${esc(E.sous)}</div><div class="crit">${E.crit.filter(Boolean).map(c => `<span>${esc(c)}</span>`).join('')}</div>` +
    `<div class="outils"><input id="fl" type="search" placeholder="${_L('🔍 Filtrer les lignes…')}"><input id="fc" type="search" placeholder="${_L('🔍 Filtrer les colonnes…')}">` +
    `<span class="lbl">${_L('Cases')}</span><button id="zm" type="button" title="${_L('Cases plus petites')}">−</button><button id="zp" type="button" title="${_L('Cases plus grandes')}">+</button>` +
    `<button id="imp" type="button">${_L('🖨 Imprimer')}</button></div></header>` +
    `<div class="leg">${leg}</div><div class="zone"><table><thead>${thead}</thead><tbody>${tb}</tbody></table></div>` +
    `<script>${js}<\/script></body></html>`;
}

/**
 * Télécharge la page HTML de la matrice (`capMxDocHtml`) ; au-delà de `CAP_MX_HTML_ALERTE` cellules, demande confirmation.
 */
async function capMxHtmlTelecharger() {
  const X = capMxCalc(), n = X.rows.length * X.cols.length;
  if (!X.rows.length || !X.cols.length) { capAlert(_L('La matrice est vide : rien à exporter.')); return; }
  if (n > CAP_MX_HTML_ALERTE && !await capConfirm(_L(`La matrice compte ${X.rows.length} × ${X.cols.length} cellules : la page sera lourde à ouvrir. Continuer ? (La liste des liens, ou un filtre des lignes et des colonnes, donne un fichier plus léger.)`))) return;
  capDownloadBlob(new Blob([capMxDocHtml()], { type: 'text/html' }), capMxFichier('.html'));
}

/**
 * Image de la matrice affichée, entière (pas seulement la partie visible), au dessin de la vue, sur fond blanc : titre, critères,
 * bandes des groupes de colonnes, noms de colonnes verticaux avec icônes, lignes (groupes, retrait), marques, Σ, légende.
 * @returns {{svg:string, w:number, h:number}} image SVG et taille (px)
 */
function capMxImageSvg() {
  const X = capMxCalc(), esc = capEsc, S = Math.max(18, X.S), E = capMxEnteteDoc(X);
  const ctx = document.createElement('canvas').getContext('2d'), F = '"Segoe UI", Arial, sans-serif';
  const larg = (s, px, gras) => { ctx.font = `${gras ? '700 ' : ''}${px}px ${F}`; return ctx.measureText(s).width; };
  const coupe = (s, px, max, gras) => { s = String(s); if (larg(s, px, gras) <= max) return s; while (s.length > 2 && larg(s + '…', px, gras) > max) s = s.slice(0, -1); return s + '…'; };
  const M = 18, nomR = r => r.k === 'g' ? `${r.open ? '▾' : '▸'} ${r.lab} (${r.mb.length})` : capMxNom(r.e), nomC = c => c.k === 'g' ? '▸ ' + c.lab : capMxNom(c.e);
  const rw = Math.min(340, Math.max(160, ...X.rows.map(r => larg(nomR(r), 12, r.k === 'g') + (r.ind ? 14 : 0) + 30))) + 6;
  const bandH = X.bands.length ? 22 : 0, hh = Math.min(240, Math.max(60, ...X.cols.map(c => larg(nomC(c), 11.5) + 26))) + bandH;
  const sigW = 40, gw = X.cols.length * S, gh = X.rows.length * S;
  // Légende en lignes (retour à la ligne selon la largeur)
  const W = Math.max(M * 2 + rw + gw + sigW, 640), fl = { c: '#24292f', f: 'fleche' };
  const items = [[capMxSvg(fl, 'o', 14), _L('la ligne pointe vers la colonne')], [capMxSvg(fl, 'i', 14), _L('la colonne pointe vers la ligne')], [capMxSvg(fl, 'b', 14), _L('dans les deux sens')],
    ...X.t.relations.filter(k => X.C.by[k]).map(k => [capMxStyle(k, X.t), X.C.by[k].l])];
  const legL = []; let lx = M, ly = 0;
  items.forEach(([m, l]) => { const w = 22 + larg(l, 11.5) + 18; if (lx + w > W - M && lx > M) { lx = M; ly++; } legL.push({ m, l, x: lx, y: ly }); lx += w; });
  const titreH = 64, legH = (ly + 1) * 20 + 14;
  const gx = M + rw, gy = M + titreH + hh, H = gy + gh + S + 12 + legH + M;
  let o = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  o += `<text x="${M}" y="${M + 16}" font-size="17" font-weight="700" fill="#24292f">${esc(E.titre)}</text>`;
  o += `<text x="${M}" y="${M + 34}" font-size="11.5" fill="#57606a">${esc(E.sous)}</text>`;
  o += `<text x="${M}" y="${M + 52}" font-size="11.5" fill="#444">${esc(coupe(E.crit.filter(Boolean).join('   ·   '), 11.5, W - 2 * M))}</text>`;
  // Fonds : lignes et colonnes de groupe
  X.rows.forEach((r, i) => { if (r.k === 'g') o += `<rect x="${M}" y="${gy + i * S}" width="${rw + gw + sigW}" height="${S}" fill="#eef1f4"/>`; });
  X.cols.forEach((c, j) => { if (c.k === 'g') o += `<rect x="${gx + j * S}" y="${gy - hh + bandH}" width="${S}" height="${hh - bandH + gh}" fill="#f3f4f6"/>`; });
  // Bandes des groupes de colonnes
  X.bands.forEach(b => { const c = capMxCouleurGroupe(X, b.gk), x = gx + b.st * S, w = b.len * S;
    o += `<rect x="${x}" y="${gy - hh}" width="${w}" height="${bandH - 2}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1"/>`;
    o += `<text x="${x + 4}" y="${gy - hh + 14}" font-size="11" font-weight="700" fill="#24292f">${esc(coupe(`${b.open ? '▾' : '▸'} ${b.lab} (${b.n})`, 11, w - 8, true))}</text>`; });
  // Noms de colonnes (verticaux) et icônes
  X.cols.forEach((c, j) => { const x = gx + j * S, ic = c.k === 'e' ? capIco(c.e.id, 14) : '';
    if (ic) o += `<g transform="translate(${x + (S - 14) / 2},${gy - 18})">${ic}</g>`;
    o += `<text transform="translate(${x + S / 2 + 4},${gy - (ic ? 22 : 5)}) rotate(-90)" font-size="11.5" fill="#24292f"${c.k === 'g' ? ' font-weight="700"' : ''}>${esc(coupe(nomC(c), 11.5, hh - bandH - 28, c.k === 'g'))}</text>`; });
  o += `<text x="${gx + gw + sigW / 2}" y="${gy - 6}" font-size="12" font-weight="700" fill="#57606a" text-anchor="middle">Σ</text>`;
  // Noms des lignes, Σ des lignes
  X.rows.forEach((r, i) => { const y = gy + i * S, ic = r.k === 'e' ? capIco(r.e.id, 14) : '', x0 = M + 6 + (r.ind ? 14 : 0);
    if (ic) o += `<g transform="translate(${x0},${y + (S - 14) / 2})">${ic}</g>`;
    o += `<text x="${x0 + (ic ? 18 : 0)}" y="${y + S / 2 + 4}" font-size="12" fill="#24292f"${r.k === 'g' ? ' font-weight="700"' : ''}>${esc(coupe(nomR(r), 12, rw - (x0 - M) - (ic ? 24 : 6), r.k === 'g'))}</text>`;
    const n = r.k === 'g' ? r.mb.reduce((s, e) => s + (X.rowN.get(e.id) || 0), 0) : X.rowN.get(r.e.id) || 0;
    if (n) o += `<text x="${gx + gw + sigW / 2}" y="${y + S / 2 + 4}" font-size="11" fill="#57606a" text-anchor="middle" font-family="Consolas, monospace">${n}</text>`; });
  // Quadrillage
  let q = ''; for (let i = 0; i <= X.rows.length + 1; i++) q += `M${M} ${gy + i * S}H${gx + gw + sigW}`;
  for (let j = 0; j <= X.cols.length; j++) q += `M${gx + j * S} ${gy - hh + bandH}V${gy + gh + S}`;
  q += `M${gx + gw + sigW} ${gy}V${gy + gh + S}M${M} ${gy}V${gy + gh + S}`;
  o += `<path d="${q}" stroke="#e3e6ea" stroke-width="1" fill="none"/>`;
  // Cellules
  const marque = (st, d, z, cx, cy) => st.f === 'texte' ? `<text x="${cx}" y="${cy + z * 0.22}" font-size="${Math.max(8, Math.round(z * 0.62))}" font-weight="700" fill="${st.c}" text-anchor="middle">${esc(String(st.t || '?').slice(0, 3))}</text>`
    : `<g transform="translate(${cx - z / 2},${cy - z / 2})">${capMxSvg(st, d, z)}</g>`;
  X.rows.forEach((ri, i) => X.cols.forEach((ci, j) => { const vv = capMxVal(X, ri, ci); if (!vv) return; const x = gx + j * S, y = gy + i * S, cx = x + S / 2, cy = y + S / 2;
    if (vv.agg) { o += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#e6e9ee"/><text x="${cx}" y="${cy + 4}" font-size="10.5" font-weight="700" fill="#57606a" text-anchor="middle">${vv.agg}</text>`; return; }
    const g = capMxCelluleDoc(X, vv.x, S);
    if (X.v.cellule === 'nombre') { const col = g.keys.length === 1 ? capMxStyle(g.keys[0], X.t).c : '#2f6fed', a = (16 + 52 * Math.log(1 + g.n) / Math.log(1 + X.max)) / 100;
      o += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${col}" fill-opacity="${a.toFixed(2)}"/><text x="${cx}" y="${cy + 4}" font-size="10.5" font-weight="700" fill="#24292f" text-anchor="middle">${g.n}</text>`; return; }
    if (g.keys.length === 1) { const z = Math.max(10, S - 7); o += marque(capMxStyle(g.keys[0], X.t), g.dir(g.keys[0]), z, cx, cy);
      if (g.n > 1) o += `<text x="${x + S - 2}" y="${y + S - 2}" font-size="8.5" font-weight="700" fill="#24292f" text-anchor="end" font-family="Consolas, monospace">${g.n}</text>`; return; }
    const z = Math.max(6, Math.floor(S / 2) - 1); g.keys.slice(0, 4).forEach((k, m) => { o += marque(capMxStyle(k, X.t), g.dir(k), z, x + S / 4 + (m % 2) * S / 2, y + S / 4 + Math.floor(m / 2) * S / 2); }); }));
  // Ligne Σ
  const yt = gy + gh;
  o += `<rect x="${M}" y="${yt}" width="${rw + gw + sigW}" height="${S}" fill="#f6f8fa"/><text x="${M + 6}" y="${yt + S / 2 + 4}" font-size="11.5" font-weight="700" fill="#57606a">Σ</text>`;
  X.cols.forEach((c, j) => { const n = c.k === 'g' ? c.mb.reduce((s, e) => s + (X.colN.get(e.id) || 0), 0) : X.colN.get(c.e.id) || 0;
    if (n) o += `<text x="${gx + j * S + S / 2}" y="${yt + S / 2 + 4}" font-size="10" fill="#57606a" text-anchor="middle" font-family="Consolas, monospace">${n}</text>`; });
  o += `<text x="${gx + gw + sigW / 2}" y="${yt + S / 2 + 4}" font-size="10.5" font-weight="700" fill="#24292f" text-anchor="middle" font-family="Consolas, monospace">${X.nl}</text>`;
  o += `<rect x="${M}" y="${gy}" width="${rw + gw + sigW}" height="${gh + S}" fill="none" stroke="#c9ced6"/>`;
  // Légende
  const ly0 = yt + S + 16;
  legL.forEach(it => { const y = ly0 + it.y * 20;
    o += typeof it.m === 'string' ? `<g transform="translate(${it.x},${y})">${it.m}</g>` : marque(it.m, 'o', 14, it.x + 7, y + 7);
    o += `<text x="${it.x + 20}" y="${y + 11}" font-size="11.5" fill="#444"${typeof it.m === 'string' ? '' : ' font-weight="600"'}>${esc(it.l)}</text>`; });
  const w = Math.ceil(W), h = Math.ceil(H);
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family='${F}'>${o}</svg>`, w, h };
}

/**
 * Image de la matrice : téléchargement SVG ou PNG, ou copie PNG dans le presse-papiers (demandée pendant le clic). Une image très
 * grande est réduite en PNG (limite des navigateurs, avec un avertissement) ; le SVG garde toujours toute la matrice.
 * @param {'svg'|'png'|'clip'} f - Format
 */
function capMxImage(f) {
  const X = capMxCalc();
  if (!X.rows.length || !X.cols.length) { capAlert(_L('La matrice est vide : rien à exporter.')); return; }
  const I = capMxImageSvg();
  if (f === 'svg') { capDownloadBlob(new Blob([I.svg], { type: 'image/svg+xml' }), capMxFichier('.svg')); return; }
  if (Math.max(I.w, I.h) > CAP_MX_IMG_MAX) capToast(_L('⚠ Matrice très grande : l\'image PNG est réduite ; le SVG garde tous les détails.'));
  const png = capSvgToCanvas(I.svg, I.w, I.h, 2).then(c => capCanvasBlob(c, 'image/png'));
  if (f === 'clip') { capClipEcrire({ 'image/png': png }).then(() => capToast(_L('📋 Image de la matrice copiée')), e => capAlert(_L('Copie impossible : ') + (e && e.message || e), { level: 'warn' })); return; }
  png.then(b => capDownloadBlob(b, capMxFichier('.png')));
}
