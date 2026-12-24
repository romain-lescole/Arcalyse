#!/usr/bin/env node
/**
 * Captures d'écran du guide d'utilisation (sommaire docs/GUIDE-UTILISATION.md, un fichier par chapitre dans docs/guide/) : ouvre dist/arcalyse-fr.html dans Chromium
 * HORS LIGNE, thème Clair, charge le modèle d'exemple IFE et ses diagrammes (.aird), puis parcourt les vues, menus
 * et fenêtres en enregistrant des captures (pleine fenêtre, zones recadrées, boutons isolés, repères numérotés)
 * dans docs/guide/img/.
 *
 * Prérequis : node build.js, puis Playwright (npm i -D playwright && npx playwright install chromium).
 * Lancement : node tools/guide-captures.js [partie…]   (sans argument : toutes les parties ; --forcer : réécrire aussi les captures inchangées ; CHROMIUM_PATH=… pour un Chromium déjà installé)
 */
'use strict';
const path = require('path'), fs = require('fs'), zlib = require('zlib'), os = require('os');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { try { ({ chromium } = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright'))); }
  catch (e2) { console.error('Playwright absent : npm install --save-dev playwright'); process.exit(2); } }

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'guide', 'img');
const PAGE = path.join(ROOT, 'dist', 'arcalyse-fr.html');
const MODEL = path.join(ROOT, 'tests', 'models', 'In-Flight_Entertainment_System.capella');
const AIRD_GZ = MODEL.replace(/\.capella$/, '.aird.gz');
/** Dossier provisoire des captures : seules celles qui ont vraiment changé sont recopiées dans OUT à la fin (capturesRanger). */
const NEUF = fs.mkdtempSync(path.join(os.tmpdir(), 'guide-captures-'));
let W = 1600; const H = 900;
fs.mkdirSync(OUT, { recursive: true });

/** Page Playwright courante et liste des erreurs JavaScript rencontrées. */
let p; const errs = [];

/** Pause.
 * @param {number} ms - Durée en millisecondes
 */
const wait = ms => p.waitForTimeout(ms);

/** Rectangle englobant (coordonnées de la fenêtre) des éléments visibles désignés par une ou plusieurs sélections CSS.
 * @param {string|string[]} sels - Sélecteur(s) CSS
 * @returns {Promise<{x:number,y:number,width:number,height:number}|null>} Rectangle, ou null si rien n'est visible
 */
async function bbox(sels) {
  return p.evaluate(list => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const s of list) for (const e of document.querySelectorAll(s)) {
      const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
    }
    return x1 < 0 ? null : { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
  }, [].concat(sels));
}

/** Enregistre une capture : fenêtre entière, ou zone englobant des éléments (avec marge), ou rectangle donné.
 * @param {string} name - Nom du fichier (sans .png)
 * @param {object} [o] - {sel: sélecteur(s), pad: marge, clip: rectangle, maxH: hauteur maximale}
 */
async function shot(name, o = {}) {
  let clip = o.clip || null;
  if (o.sel) {
    const r = await bbox(o.sel);
    if (!r) { console.log('  ⚠ ' + name + ' : rien de visible pour ' + o.sel); errs.push(name + ' : sélection invisible'); return; }
    const pad = o.pad ?? 6;
    clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad) };
    clip.width = Math.min(W, r.x + r.width + pad) - clip.x;
    clip.height = Math.min(o.maxH ? clip.y + o.maxH : HH, r.y + r.height + pad) - clip.y;
  }
  if (clip && o.maxH) clip.height = Math.min(clip.height, o.maxH);
  await p.screenshot({ path: path.join(NEUF, name + '.png'), clip: clip || undefined, animations: 'disabled' });
  console.log('✔ ' + name);
}

/** Pose des pastilles numérotées (repères) sur des éléments de la page, pour une capture annotée.
 * @param {Array<string|Element>} sels - Sélecteurs CSS, numérotés 1, 2, 3… dans l'ordre
 * @param {string} [pos] - Position de la pastille : 'tl' (coin haut gauche, défaut), 'tr', 'bl', 'l' (à gauche, centrée)
 */
async function marks(sels, pos = 'tl') {
  await p.evaluate(([list, pos]) => {
    document.querySelectorAll('.guide-mark').forEach(x => x.remove());
    list.forEach((s, i) => {
      const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return;
      const r = e.getBoundingClientRect(); if (!r.width) return;
      const m = document.createElement('div'); m.className = 'guide-mark'; m.textContent = i + 1;
      const x = pos === 'tr' ? r.right - 9 : pos === 'l' ? r.left - 18 : r.left - 7;
      const y = pos === 'bl' ? r.bottom - 9 : pos === 'l' ? r.top + r.height / 2 - 9 : r.top - 8;
      Object.assign(m.style, { position: 'fixed', left: Math.max(0, x) + 'px', top: Math.max(0, y) + 'px', zIndex: 2147483647,
        width: '18px', height: '18px', borderRadius: '50%', background: '#d62828', color: '#fff', font: 'bold 11px/18px Arial,sans-serif',
        textAlign: 'center', boxShadow: '0 0 0 2px #fff, 0 1px 3px rgba(0,0,0,.5)', pointerEvents: 'none' });
      document.body.appendChild(m);
    });
  }, [sels, pos]);
}
/** Retire les pastilles numérotées. */
/** Donne l'identifiant « guide-dlg » à la fenêtre (enfant direct d'un calque en position fixe) qui contient un élément.
 * @param {string} s - Sélecteur d'un élément de la fenêtre
 * @returns {Promise<string>} Sélecteur de la fenêtre
 */
async function dlg(s) {
  await p.evaluate(s => { document.getElementById('guide-dlg')?.removeAttribute('id'); let e = document.querySelector(s);
    while (e && e.parentElement && getComputedStyle(e.parentElement).position !== 'fixed') e = e.parentElement; if (e) e.id = 'guide-dlg'; }, s);
  return '#guide-dlg';
}
const unmark = () => p.evaluate(() => document.querySelectorAll('.guide-mark').forEach(x => x.remove()));

/** Capture chaque élément d'une liste isolément (icônes de bouton pour les tableaux du guide).
 * @param {string} prefix - Préfixe des noms de fichiers
 * @param {Array<[string,string]>} list - Paires [suffixe, sélecteur CSS]
 */
async function each(prefix, list) {
  for (const [n, s] of list) {
    const el = await p.$(s);
    if (!el || !(await el.isVisible())) { console.log('  ⚠ ' + prefix + n + ' invisible : ' + s); continue; }
    const b = await el.boundingBox();
    await p.screenshot({ path: path.join(NEUF, prefix + n + '.png'), clip: { x: Math.max(0, b.x - 2), y: Math.max(0, b.y - 2), width: b.width + 4, height: b.height + 4 }, animations: 'disabled' });
  }
  console.log('✔ ' + prefix + '* (' + list.length + ')');
}

/** Exécute une suite d'actions avec une fenêtre plus large (barre principale avec ses libellés : sous 1600 px environ, elle passe en icônes seules), puis revient à la taille normale.
 * @param {Function} fn - Actions asynchrones
 * @param {number} [w] - Largeur temporaire
 */
async function wide(fn, w = 1920) { const w0 = W; W = w; await p.setViewportSize({ width: w, height: H }); await wait(400); try { await fn(); } finally { W = w0; await p.setViewportSize({ width: W, height: H }); await wait(400); } }
/** Exécute une suite d'actions avec une fenêtre plus haute (menus et fenêtres longs), puis revient à la taille normale.
 * @param {Function} fn - Actions asynchrones
 * @param {number} [h] - Hauteur temporaire
 */
async function tall(fn, h = 1400) { await p.setViewportSize({ width: W, height: h }); await wait(300); HH = h; try { await fn(); } finally { HH = H; await p.setViewportSize({ width: W, height: H }); await wait(300); } }
/** Hauteur courante de la fenêtre (modifiée par tall). */
let HH = H;

/** Ouvre une vue par sa clé de navigation (comme le menu ☰).
 * @param {string} k - Clé ('tree', 'ana:trace'…)
 */
async function view(k) { await p.evaluate(k => capNavOpen(k), k); await wait(600); }
/** Ferme les menus et fenêtres ouverts (Échap, clic neutre). */
async function esc() { await p.keyboard.press('Escape'); await wait(150); }
/** Fait défiler en haut toutes les zones défilantes. */
const top = () => p.evaluate(() => { document.querySelectorAll('*').forEach(e => { if (e.scrollTop) e.scrollTop = 0; }); window.scrollTo(0, 0); });

/* ——— 🧵 Fil rouge : pointeur visible et GIF animés (parties fil1 à fil6, modules tools/guide-fil/) ——— */

/** Dessine dans la page un pointeur de souris qui suit la souris de Playwright (qui n'en montre aucun), avec un halo à chaque clic. */
async function curseur() {
  await p.evaluate(() => {
    if (document.getElementById('guide-curseur')) return;
    const c = document.createElement('div'); c.id = 'guide-curseur';
    c.innerHTML = '<svg width="22" height="28" viewBox="0 0 22 28"><path d="M2 2 L2 22 L7.5 17 L11 26 L14.5 24.5 L11 16 L18.5 16 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '-40px', top: '-40px', zIndex: 2147483647, pointerEvents: 'none', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.45))' });
    document.body.appendChild(c);
    const st = document.createElement('style'); st.textContent = '@keyframes guide-halo{from{transform:scale(.3);opacity:.9}to{transform:scale(1.6);opacity:0}}';
    document.head.appendChild(st);
    const suivre = e => { c.style.left = (e.clientX - 2) + 'px'; c.style.top = (e.clientY - 2) + 'px'; };
    document.addEventListener('mousemove', suivre, true);
    document.addEventListener('mousedown', e => {
      suivre(e); const h = document.createElement('div');
      Object.assign(h.style, { position: 'fixed', left: (e.clientX - 18) + 'px', top: (e.clientY - 18) + 'px', width: '36px', height: '36px', borderRadius: '50%',
        border: '3px solid ' + (e.button === 2 ? '#1f6feb' : '#d62828'), zIndex: 2147483646, pointerEvents: 'none', animation: 'guide-halo .6s ease-out forwards' });
      document.body.appendChild(h); setTimeout(() => h.remove(), 700);
    }, true);
  });
}
/** Retire le pointeur dessiné (avant une capture fixe). */
const sansCurseur = () => p.evaluate(() => document.getElementById('guide-curseur')?.remove());

/** Position de la souris de Playwright (suivie ici, Playwright ne la donne pas). */
let SOURIS = { x: W / 2, y: H / 2 };
/** Déplace la souris en douceur jusqu'au centre d'un élément (ou à un point).
 * @param {string|{x:number,y:number}} cible - Sélecteur CSS (ou locator Playwright) ou point de la fenêtre
 * @param {object} [o] - {dx, dy : décalage depuis le centre ; pas : nombre d'étapes du trajet}
 * @returns {Promise<{x:number,y:number}>} Point atteint
 */
async function vers(cible, o = {}) {
  let pt = cible;
  if (typeof cible === 'string' || (cible && typeof cible.boundingBox === 'function')) {
    const loc = typeof cible === 'string' ? p.locator(cible).first() : cible;
    await loc.scrollIntoViewIfNeeded().catch(() => {});
    const b = await loc.boundingBox(); if (!b) throw new Error('vers : rien de visible pour ' + cible);
    pt = { x: b.x + b.width / 2 + (o.dx || 0), y: b.y + b.height / 2 + (o.dy || 0) };
  }
  const d = Math.hypot(pt.x - SOURIS.x, pt.y - SOURIS.y);
  await p.mouse.move(pt.x, pt.y, { steps: o.pas || Math.max(8, Math.min(30, Math.round(d / 25))) });
  SOURIS = pt; return pt;
}
/** Amène la souris sur un élément puis clique (clic visible dans les GIF).
 * @param {string|object} cible - Comme pour vers
 * @param {object} [o] - {button: 'right', double: true, pause: ms avant le clic} et options de vers
 */
async function clic(cible, o = {}) {
  const pt = await vers(cible, o); await wait(o.pause ?? 250);
  if (o.double) await p.mouse.dblclick(pt.x, pt.y);
  else { await p.mouse.down({ button: o.button || 'left' }); await wait(80); await p.mouse.up({ button: o.button || 'left' }); }
  await wait(350);
}
/** Tape un texte à vitesse lisible.
 * @param {string} t - Texte
 */
const tape = t => p.keyboard.type(t, { delay: 90 });

/** Dossier des GIF : écrits directement dans docs/guide/img/ (voir film). */
let GIF_FORCER = false;
/** Filme une suite d'actions et l'enregistre en GIF animé (docs/guide/img/<nom>.gif) : captures de la zone toutes les 100 ms environ,
 * assemblées par ffmpeg (palette réduite, 800 px de large par défaut). Un GIF n'est réécrit que s'il est absent, si sa partie est demandée
 * par son nom sur la ligne de commande, ou avec --forcer : sans cela, chaque régénération du guide changerait les GIF octet par octet.
 * @param {string} nom - Nom du fichier (sans .gif)
 * @param {object} o - {sel: sélecteur(s) de la zone filmée, pad, clip: rectangle, largeur: px du GIF (800), partie: nom de la partie}
 * @param {Function} fn - Actions asynchrones à filmer (vers, clic, tape…)
 */
async function film(nom, o, fn) {
  const dst = path.join(OUT, nom + '.gif');
  const ecrire = GIF_FORCER || !fs.existsSync(dst) || (o.partie && FILM_PARTIES.includes(o.partie));
  await curseur();
  let clip = o.clip || null;
  if (o.sel) { const r = await bbox(o.sel); if (r) { const pad = o.pad ?? 8; clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad) }; clip.width = Math.min(W, r.x + r.width + pad) - clip.x; clip.height = Math.min(HH, r.y + r.height + pad) - clip.y; } }
  if (!clip) clip = { x: 0, y: 0, width: W, height: HH };
  clip = { x: Math.round(clip.x), y: Math.round(clip.y), width: Math.round(clip.width) & ~1, height: Math.round(clip.height) & ~1 };
  if (!ecrire) { console.log('  · ' + nom + '.gif déjà là (non refilmé)'); await fn(); return; }
  const dir = fs.mkdtempSync(path.join(NEUF, 'film-')); let n = 0, enCours = true; const t0 = Date.now();
  const boucle = (async () => { while (enCours) { const t = Date.now(); await p.screenshot({ path: path.join(dir, 'f' + String(n++).padStart(4, '0') + '.png'), clip }); const dt = Date.now() - t; if (dt < 100) await wait(100 - dt); } })();
  await wait(700);
  try { await fn(); } finally { await wait(1200); enCours = false; await boucle; }
  const ips = Math.max(4, Math.min(15, n / ((Date.now() - t0) / 1000)));
  const larg = Math.min(o.largeur || 800, clip.width);
  const r = require('child_process').spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', ips.toFixed(2), '-i', path.join(dir, 'f%04d.png'),
    '-vf', `scale=${larg}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[q];[b][q]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,
    '-loop', '0', dst], { encoding: 'utf8' });
  fs.rmSync(dir, { recursive: true, force: true });
  if (r.error || r.status) { errs.push(nom + '.gif : ffmpeg — ' + (r.error ? r.error.message : r.stderr)); return; }
  console.log('✔ ' + nom + '.gif (' + n + ' images, ' + Math.round(fs.statSync(dst).size / 1024) + ' Ko)');
}
/** Parties demandées par leur nom sur la ligne de commande (leurs GIF sont refilmés). */
let FILM_PARTIES = [];

/** Ouvre l'application, applique le thème Clair, charge le modèle IFE et ses diagrammes. */
async function setup(browser) {
  const ctx = await browser.newContext({ offline: true, viewport: { width: W, height: H }, locale: 'fr-FR' });
  p = await ctx.newPage();
  p.on('pageerror', e => { errs.push(e.message); console.log('  ✖ JS : ' + e.message); });
  p.on('dialog', d => d.accept());
  await p.goto('file://' + PAGE.replace(/\\/g, '/'));
  await p.evaluate(() => applyTheme('light'));
  await wait(300);
}
/** Charge le modèle d'exemple et son .aird (décompressé dans le dossier temporaire). */
async function load() {
  await p.setInputFiles('#capella-file-input', MODEL);
  await p.waitForFunction(() => typeof capLoaded !== 'undefined' && capLoaded, null, { timeout: 180000 });
  const aird = path.join(NEUF, 'In-Flight_Entertainment_System.aird');
  fs.writeFileSync(aird, zlib.gunzipSync(fs.readFileSync(AIRD_GZ)));
  await view('diag');
  await p.setInputFiles('#cdg-fichier', aird);
  await p.waitForFunction(() => document.querySelectorAll('#diag-liste li[data-diag]').length > 10, null, { timeout: 60000 });
  await view('home');
}

/** Parties du guide : chacune enregistre ses captures. */
const PARTS = {};

/* @@PARTIES@@ */
/** Identifiant d'un élément par son nom (et sa couche, facultative).
 * @param {string} name - Nom
 * @param {string} [layer] - Couche (OA, SA, LA, PA)
 */
const idOf = (name, layer) => p.evaluate(([n, l]) => (capAllElements.find(e => e.attrs.name === n && (!l || e.layer === l)) || {}).id, [name, layer]);
/** Écran d'accueil (avant chargement). */
PARTS.accueil = async () => {
  await shot('00-ecran-accueil');
  await marks(['#cw-start', '#cw-cards', '#cw-astuces', '#cw-projet', '#cw-help-link', '#cw-tour-link', '#cw-about-link']);
  await shot('00-ecran-accueil-reperes', { sel: ['#cw-start', '#cap-drop-zone'], pad: 24 });
  await unmark();
};

/** 🗺 Relation Map. */
PARTS.rm = async () => {
  await p.evaluate(() => capNavOpen('@rm')); await wait(500);   // 🏗 Architecture › Explorer › 🗺 Relation Map
  const id = await idOf('Cabin Terminal', 'LA') || await idOf('Cabin Terminal');
  await p.evaluate(id => setCtx(id), id); await wait(1200);
  await shot('10-rm-vue-ensemble');
  await shot('10-rm-barre2', { sel: ['#toolbar2', '#rm-tabs'], pad: 0 });
  await each('10-rm-btn-', [['zi', '#b-zi'], ['zo', '#b-zo'], ['fit', '#b-fit'], ['filtres', '#b-filters'], ['ea', '#b-ea'], ['ca', '#b-ca'],
    ['prof', '#rm-tb-depth'], ['lay', '#b-lay-wrap'], ['num', '#b-num'], ['leg', '#b-leg'], ['rln', '#b-rln'], ['cut', '#b-cut'],
    ['single', '#b-single'], ['compact', '#b-compact'], ['exp', '#b-exp-wrap'], ['tabadd', '#rm-tab-add-wrap'], ['vsave', '#rm-view-save'], ['vload', '#rm-view-load']]);
  // Tiroir des filtres
  await p.click('#b-filters'); await wait(500);
  await shot('10-rm-filtres', { sel: '#rm-filters', pad: 4 });
  await p.click('#rm-filters-close').catch(() => {}); await wait(200);
  // Menus disposition, export, nouvelle vue
  await p.click('#b-lay-menu'); await wait(250); await shot('10-rm-menu-disposition', { sel: ['#b-lay-wrap', '#b-lay-dd'], pad: 6 }); await p.mouse.click(800, 700);
  await p.click('#b-exp-menu'); await wait(250); await shot('10-rm-menu-export', { sel: ['#b-exp-wrap', '#b-exp-dd'], pad: 6 }); await p.mouse.click(800, 700);
  await p.click('#rm-tab-add'); await wait(250); await shot('10-rm-menu-nouvelle-vue', { sel: ['#rm-tab-add-wrap', '#rm-tab-add-dd'], pad: 6 }); await p.mouse.click(800, 700);
  // Panneau gauche (arborescence)
  await shot('10-rm-panneau-gauche', { sel: '#panel', pad: 0 });
  // Clic droit sur un nœud
  const n = await p.$$('#g-nodes g rect[fill="transparent"]');
  if (n[1]) { await n[1].click({ button: 'right' }); await wait(300); await shot('10-rm-menu-contextuel', { sel: '#ctxmenu', pad: 60 }); }
  await p.click('#cx-detail').catch(() => {}); await wait(500);
  await shot('10-rm-detail', { sel: ['#rm-detail'], pad: 0 });
  await p.click('#rm-detail-close').catch(() => {});
  // Survol d'un nœud : infobulle + voisins en évidence
  if (n[2]) { await n[2].hover(); await wait(400); await shot('10-rm-survol'); await p.mouse.move(5, 5); }
  // Barre d'état et légende
  await shot('10-rm-barre-etat', { sel: '#infobar', pad: 0 });
  await shot('10-rm-legende', { sel: '#legend', pad: 4 });
  // Vues en onglets : préréglage Interfaces
  await p.click('#rm-tab-add'); await wait(250);
  const pre = await p.$$('#rm-tab-add-dd [data-preset], #rm-tab-add-dd button, #rm-tab-add-dd div[data-k]');
  if (pre.length > 3) { await pre[pre.length - 2].click(); await wait(1200); }
  await shot('10-rm-onglets', { sel: '#rm-tabs', pad: 0 });
  await p.evaluate(() => document.querySelector('#b-lay-dd [data-lay="radial"], #b-lay-dd [data-v="radial"]')?.click()); await wait(1000);
  // Galerie des préréglages de vue (menu ＋ ▾) : un onglet de départ et celui du préréglage ; contexte = élément dont l'arbre,
  // avec les seules relations du préréglage, compte le plus près de 16 nœuds (graphe lisible et assez fourni)
  for (const k of ['struct', 'func', 'itf', 'trace']) {
    await p.evaluate(k => {
      rmViews.tabs = rmViews.tabs.slice(0, 1); rmViews.idx = 0; rmViewsRender(); rmViewApply(rmViews.tabs[0].v);
      const rels = new Set(RM_VIEW_PRESETS.find(x => x.key === k).rels), src = new Set();
      MODEL.relations.forEach(r => { if (rels.has(r.type)) src.add(r.src); });
      const relF0 = S.relF, ctx0 = S.ctx, taille = n => n ? 1 + n.children.reduce((a, c) => a + taille(c), 0) : 0;
      S.relF = Object.fromEntries(Object.keys(relF0).map(t => [t, rels.has(t)]));
      let ctx = ctx0, ecart = 1e9;
      for (const id of src) { S.ctx = id; const e = Math.abs(taille(buildTreeData()) - 16); if (e < ecart) { ecart = e; ctx = id; } }
      S.relF = relF0; S.ctx = ctx0;
      setCtx(ctx); rmViewAdd(k);
    }, k); await wait(1200);
    await p.evaluate(() => fitView(false)); await wait(600);
    await shot('10-rm-preset-' + k, { sel: ['#rm-tabs', '#graph'], pad: 0 });
  }
  // Vue chaîne
  await p.evaluate(() => { const c = capComputeChains().find(c => c.graph && c.graph.nodes.length > 4); capShowChainInMap(c); }); await wait(1500);
  await shot('10-rm-vue-chaine');
  await p.click('#rm-chain-close').catch(() => {});
};

/** ▤ Tableau. */
PARTS.tableau = async () => {
  await view('table'); await top();
  await shot('20-tableau-vue');
  const tbs = await p.$$eval('#cap-table-toolbar > *', l => l.length);
  await marks(Array.from({ length: tbs }, (_, i) => `#cap-table-toolbar > :nth-child(${i + 1})`), 'tr');
  await shot('20-tableau-barre-reperes', { sel: ['#cap-table-tabs', '#cap-table-toolbar'], pad: 8 }); await unmark();
  // Barre latérale des types
  await shot('20-tableau-types', { sel: '#cap-sidebar', pad: 0, maxH: 520 });
  // Menu ⊞ Colonnes (avec recherche « rel » pour voir les relations)
  await p.click('#cap-table-toolbar >> text=⊞ Colonnes'); await wait(300);
  await tall(async () => { await shot('20-tableau-menu-colonnes', { sel: '.cap-colpicker-menu.open', pad: 4 }); }, 1300);
  await p.fill('.cap-colpicker-menu.open input', 'fonction'); await wait(300);
  await shot('20-tableau-menu-colonnes-relations', { sel: '.cap-colpicker-menu.open', pad: 4 });
  await p.fill('.cap-colpicker-menu.open input', ''); await p.mouse.click(1000, 880); await wait(200);
  // ✨ Colonne par chemin : Logical Component → fonctions allouées
  await p.click('#cap-table-toolbar >> text=✨ Colonne par chemin'); await wait(500);
  await p.evaluate(() => { const s = document.querySelector('#cap-customcol-steps select'); s.value = 'LogicalComponent'; s.dispatchEvent(new Event('change')); });
  await wait(300);
  await p.evaluate(() => { const s = document.querySelectorAll('#cap-customcol-steps select')[1]; const o = [...s.options].find(o => /fonction \(réalise\)/.test(o.textContent)); if (o) { s.value = o.value; s.dispatchEvent(new Event('change')); } });
  await wait(300);
  await p.click('#cap-customcol-addstep'); await wait(300);
  await p.evaluate(() => { const l = document.querySelectorAll('#cap-customcol-steps .cap-step-row'); const s = l[l.length - 1].querySelector('select'); const o = [...s.options].find(o => /^Name\b|Nom/.test(o.textContent)); if (o) { s.value = o.value; s.dispatchEvent(new Event('change')); } });
  await wait(500);
  await shot('20-tableau-colonne-chemin', { sel: '#cap-customcol-panel', pad: 0 });
  await p.click('#cap-customcol-close'); await wait(400);
  // 🎯 Portée
  await p.click('#cap-table-toolbar >> text=🎯 Portée'); await wait(400);
  await p.locator('.cap-sc-row input').nth(3).check().catch(() => {}); await wait(300);
  await shot('20-tableau-portee', { sel: '#cap-scope-ov .cw-d, #cap-scope-ov > div', pad: 2 });
  await p.click('#cap-scope-ov [data-c="clr"]').catch(() => {}); await p.click('#cap-scope-ov .cw-d-ftr [data-c="x"]').catch(() => {}); await wait(200);
  // 🌳 Arbre et son menu
  await p.click('#cap-table-toolbar >> text=🌳 Arbre'); await wait(400);
  await p.click('#cap-table-toolbar button[title^="Options de l\'arbre"]'); await wait(300);
  await shot('20-tableau-menu-arbre', { sel: ['.cap-tmenu'], pad: 40 });
  await p.click('.cap-tmenu >> text=⊞ Tout déplier'); await wait(500);
  await shot('20-tableau-arbre', { clip: { x: 240, y: 40, width: 1360, height: 560 } });
  await p.click('#cap-table-toolbar >> text=☰ Lignes'); await wait(400);
  // Tri + filtre de colonne
  await p.click('#cap-table-head tr:first-child th:nth-child(1)'); await wait(300);
  await p.fill('#cap-table-head input >> nth=0', 'Cabin'); await wait(500);
  await shot('20-tableau-tri-filtre', { clip: { x: 240, y: 40, width: 1360, height: 420 } });
  // Sélection de cellules et pastille 📋
  const c1 = await p.$('#cap-table-body tr:nth-child(1) td:nth-child(1)'), c2 = await p.$('#cap-table-body tr:nth-child(4) td:nth-child(3)');
  if (c1 && c2) { const a = await c1.boundingBox(), b = await c2.boundingBox();
    await p.mouse.move(a.x + 20, a.y + 8); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + 8, { steps: 5 }); await p.mouse.up(); await wait(300);
    await shot('20-tableau-selection', { sel: ['#cap-table-body tr:nth-child(1)', '#cap-table-body tr:nth-child(6)', '#cap-cs-pill'], pad: 10 }); }
  await esc();
  await p.fill('#cap-table-head input >> nth=0', ''); await p.click('#cap-table-head tr:first-child th:nth-child(1)'); await p.click('#cap-table-head tr:first-child th:nth-child(1)');
  // Nouvel onglet
  await p.click('#cap-table-tabs .cap-ttab-add'); await wait(400);
  await shot('20-tableau-onglets', { sel: '#cap-table-tabs', pad: 2 });
  await p.click('#cap-table-tabs .cap-ttab');
};

/** Ouvre la ▦ Matrice avec des onglets tirés de préréglages (remplacent les onglets existants), le premier affiché.
 * @param {string[]} ids - Identifiants des préréglages (capMxPresetsDef)
 * @param {object} [vue] - Affichage imposé au premier onglet (grouper, cellule, taille…)
 * @param {boolean} [crit] - Zone ▾ Critères dépliée (par défaut oui)
 */
async function matrice(ids, vue, crit = true) {
  await view('matrix');
  await p.evaluate(([ids, vue, crit]) => {
    const P = capMxPresets();
    _capMx.tabs = ids.map(id => P.find(x => x.id === id)).filter(Boolean).map(capMxTabDePreset);
    if (vue && _capMx.tabs[0]) Object.assign(_capMx.tabs[0].vue, vue);
    _capMx.idx = 0; _capMx.critOuvert = crit; _capMx.legende = true; _capMxUi.sel = null; _capMxUi.act = null;
    capMxFerme(); capMxTabsChanged(); capRenderMatrix();
    const d = document.getElementById('cap-detail'); if (d) d.style.display = 'none';
  }, [ids, vue || null, crit]);
  await wait(900);
}
/** Centre (coordonnées de la fenêtre) d'une cellule visible qui porte un lien dans la matrice affichée.
 * @returns {Promise<?{x:number,y:number}>} Point, ou null si aucune cellule visible n'a de lien
 */
const celluleLiee = () => p.evaluate(() => {
  const X = _capMxX, b = document.getElementById('cmx-body').getBoundingClientRect(), S = X.S;
  for (let r = 2; r < X.rows.length; r++) for (let c = 2; c < X.cols.length; c++) {
    const v = X.rows[r].k === 'e' && X.cols[c].k === 'e' && capMxVal(X, X.rows[r], X.cols[c]);
    if (v && !v.agg && v.x && (v.x.o.length + v.x.i.length) > 0) {
      const x = b.left + c * S + S / 2, y = b.top + r * S + S / 2;
      if (x < b.right - 4 && y < b.bottom - 4) return { x, y };
    }
  }
  return null;
});
/** Ferme les fenêtres flottantes et menus de la matrice. */
const mxFerme = () => p.evaluate(() => capMxFerme());

/** ▦ Matrice (IFE) : vue annotée, critères, fenêtres et menus, puis une galerie des 📚 préréglages Capella. */
PARTS.matrice = async () => {
  await matrice(['alloc-la', 'fe-la', 'real-fn-la']);
  await shot('25-matrice-vue');
  await marks(['#cmx-tabs .cap-ttab.active', '[data-mx="presets"]', '#cmx-crit', '[data-mx="swap"]', '#cmx-bar', '#cmx-corner', '#cmx-ch', '#cmx-rh', '#cmx-body', '#cmx-legend', '#cmx-status']);
  await shot('25-matrice-reperes'); await unmark();
  await shot('25-matrice-criteres', { sel: '#cmx-crit', pad: 2 });
  await shot('25-matrice-barre', { sel: ['#cmx-tabs', '#cmx-bar'], pad: 2 });
  // 📚 Préréglages ▾
  await tall(async () => {
    await p.click('[data-mx="presets"]'); await wait(300);
    await shot('25-matrice-menu-prereglages', { sel: ['[data-mx="presets"]', '.cmx-menu'], pad: 6 });
    await mxFerme();
  }, 1300);
  // ＋ Types… et ＋ Relations…
  await p.click('[data-mxtypes="lignes"]'); await wait(300); await shot('25-matrice-types', { sel: '.cmx-pop', pad: 4 }); await mxFerme();
  await p.click('[data-mx="rels"]'); await wait(300); await shot('25-matrice-relations', { sel: '.cmx-pop', pad: 4 }); await mxFerme();
  // Survol et clic sur une cellule : info-bulle, puis fenêtre des liens
  const pt = await celluleLiee();
  if (pt) {
    await p.mouse.move(pt.x, pt.y); await wait(700);
    await shot('25-matrice-survol', { clip: { x: Math.max(0, pt.x - 520), y: Math.max(0, pt.y - 260), width: 900, height: 420 } });
    await p.mouse.click(pt.x, pt.y); await wait(500);
    await p.evaluate(() => { const d = document.getElementById('cap-detail'); if (d) d.style.display = 'none'; });
    await shot('25-matrice-liens', { sel: '.cmx-pop', pad: 4 });
    await mxFerme(); await p.mouse.move(5, 5);
  } else errs.push('matrice : aucune cellule liée visible');
  // Clic droit sur un nom de ligne
  const rh = await p.$$('#cmx-rh .cmx-r.e');
  if (rh[2]) { await rh[2].click({ button: 'right' }); await wait(300); await shot('25-matrice-menu-entete', { sel: '.cmx-menu', pad: 30 }); await mxFerme(); }
  // 🎨 Marques et ⇅ Tri
  await p.click('[data-mx="styles"]'); await wait(300); await shot('25-matrice-marques', { sel: '.cmx-pop', pad: 4 }); await mxFerme();
  await p.click('[data-mx="tri"]'); await wait(300); await shot('25-matrice-tri', { sel: '.cmx-pop', pad: 4 }); await mxFerme();
  // Cellules en nombre, groupes par propriétaire
  await matrice(['fe-pa'], { cellule: 'nombre', grouper: 'proprietaire' }, false);
  await shot('25-matrice-nombre-groupes', { sel: ['#cmx-grid', '#cmx-legend', '#cmx-status'], pad: 0 });
  // ✨ Relation par chemin : éditeur, ouvert sur celle du préréglage « Composants PA × LA »
  await matrice(['ch-pc-lc']);
  await p.evaluate(() => capMxCheminDialog(_capMx.chemins.find(c => c.id === 'pc_lc'))); await wait(1200);
  await shot('25-matrice-chemin', { sel: '#cap-mx-ov .cw-d-box', pad: 4 });
  await p.evaluate(() => { document.getElementById('cap-mx-ov').style.display = 'none'; });
  // Galerie des préréglages Capella (critères repliés)
  for (const id of ['alloc-sa', 'deploy-pa', 'ce-la', 'pl-pa', 'real-fn-la', 'cap-fn', 'fc-fn', 'ch-pc-lc']) {
    await matrice([id], null, false);
    await prereglage(id);
  }
  // Onglets rendus à l'état de départ (les parties suivantes, 📐 Tableau de bord compris, ne voient pas la galerie)
  await p.evaluate(() => { _capMx.tabs = null; _capMx.idx = 0; _capMx.chemins = []; _capMx.critOuvert = true; capMxTabsChanged(); });
};
/** Capture d'un préréglage de la ▦ Matrice déjà affiché : onglet, critères repliés, grille recadrée sur ce qu'elle contient
 * (barre d'affichage masquée le temps de la capture).
 * @param {string} id - Identifiant du préréglage (nom du fichier : 25-preset-<id>)
 */
async function prereglage(id) {
  await p.evaluate(() => { document.getElementById('cmx-bar').style.display = 'none'; capMxPaint(); }); await wait(300);   // barre d'affichage masquée : la grille seule
  await shot('25-preset-' + id, { sel: ['#cmx-tabs .cap-ttab', '#cmx-crit .cmx-crit-h *', '#cmx-corner', '#cmx-ch-in .cmx-vh', '#cmx-rh-in .cmx-r'], pad: 4, maxH: 640 });
  await p.evaluate(() => { document.getElementById('cmx-bar').style.display = ''; });
}
/** 📚 Préréglages de la ▦ Matrice d'un modèle autre que Capella (déjà chargé) : menu du format, puis chaque préréglage demandé.
 * @param {?string} fmt - Suffixe du fichier du menu (25-matrice-menu-<fmt>), ou null pour ne pas capturer le menu
 * @param {string[]} ids - Préréglages à capturer
 */
async function matricesFormat(fmt, ids) {
  if (fmt) {
    await matrice([ids[0]], null, false);
    await p.click('[data-mx="presets"]'); await wait(300);
    await shot('25-matrice-menu-' + fmt, { sel: ['[data-mx="presets"]', '.cmx-menu'], pad: 6 }); await mxFerme();
  }
  for (const id of ids) { await matrice([id], null, false); await prereglage(id); }
}

/** 🧭 Explorateur et 🔗 Liens. */
PARTS.explorateur = async () => {
  await view('tree'); await top();
  await p.fill('#cap-view-tree input[type=search], #cap-view-tree input', 'Seat').catch(() => {}); await wait(600);
  await shot('30-explorateur-arborescence');
  await p.fill('#cap-view-tree input[type=search], #cap-view-tree input', '').catch(() => {});
  await view('cards'); await top(); await shot('30-explorateur-cartes');
};

/** ⚡ Chaînes. */
PARTS.chaines = async () => {
  await view('chains'); await top();
  await shot('40-chaines-vue');
  await shot('40-chaines-barre', { sel: '#cap-view-chains > :first-child', pad: 2, maxH: 260 });
  const card = p.locator('#cap-view-chains .cap-chain-card', { hasText: 'Watch Imposed Video' }).first();
  await card.locator('.cap-chain-hdr').click(); await wait(800);
  await p.evaluate(() => { const c = [...document.querySelectorAll('#cap-view-chains .cap-chain-card')].find(c => /Watch Imposed Video/.test(c.textContent)); c.id = 'guide-card'; c.scrollIntoView(); });
  await wait(300);
  await tall(async () => { await p.evaluate(() => document.getElementById('guide-card').scrollIntoView()); await wait(300); await shot('40-chaines-carte', { sel: '#guide-card', pad: 4 }); }, 1500);
  await p.click('#guide-card [data-chx-info]').catch(() => {}); await wait(700);
  await shot('40-chaines-infos', { sel: '#cap-detail', pad: 0 });
  await p.evaluate(() => { const d = document.getElementById('cap-detail'); if (d) d.style.display = 'none'; });
  await top();
  await p.click('#cap-view-chains >> text=🗺 Vue Relation Map'); await wait(1500);
  await shot('40-chaines-vue-rm');
  await p.click('#cap-view-chains >> text=▦ Diagrammes'); await wait(500);
};

/** Vues de 📡 Flux & interfaces : vue par défaut, barre annotée, chaque présentation. */
PARTS.flux = async () => {
  for (const [k, nom] of [['fex', '50-fex'], ['oav', '51-oav'], ['csys', '52-csys'], ['cblk', '53-cblk'], ['compex', '54-compex'], ['physlink', '55-physlink'], ['ports', '56-ports'], ['scen', '57-scen']]) {
    await view(k); await top(); await wait(400);
    await shot(nom + '-vue');
    // Libell\u00e9s relev\u00e9s une fois : un clic redessine la vue (la Vue Blocs ajoute sa propre barre), on retrouve donc chaque bouton par son texte
    const btns = `#cap-view-${k} .phl-toggle-btn:visible`;
    const labs = [...new Set(await p.locator(btns).allTextContents())].map(s => s.trim()).filter(Boolean);
    for (const txt of labs.slice(1)) {
      const b = p.locator(btns).filter({ hasText: txt }).first();
      if (!(await b.count())) continue;
      const lab = txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 20);
      await b.click(); await wait(700); await top();
      await shot(nom + '-' + lab);
    }
    if (labs.length) { await p.locator(btns).filter({ hasText: labs[0] }).first().click().catch(() => {}); await wait(500); }
  }
};

/** 🔲 Diagrammes Capella. */
PARTS.diagrammes = async () => {
  await view('diag'); await top();
  await shot('60-diag-liste');
  await p.selectOption('#cap-view-diag select', { index: 1 }).catch(() => {}); await wait(400);
  await shot('60-diag-classement', { sel: '#cap-view-diag select', pad: 120, maxH: 400 });
  await p.selectOption('#cap-view-diag select', { index: 0 }).catch(() => {});
  await p.evaluate(() => { const r = capDiagReps().find(x => /\[LAB\] Cabin|\[LAB\]/.test(x.nom) && x.genre !== 'tableau') || capDiagReps().find(x => x.genre !== 'tableau'); capDiagOpen(r.uid); });
  await wait(2500);
  await shot('60-diag-ouvert');
  await shot('60-diag-plan', { sel: '#cdg-plan', pad: 4 });
  await shot('60-diag-barres', { sel: ['#cap-view-diag .cdg-vd-barre, #cap-view-diag .vd-barre, #cap-view-diag [class*=barre]'], pad: 2, maxH: 120 });
  // Clic sur un élément du diagramme → panneau de détail
  const el = await p.$('#vd-svg .vd-f[data-sem]');
  if (el) { const b = await el.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + 8); await wait(800); await shot('60-diag-clic-detail'); }
  await esc();
  // Export groupé
  await p.click('#cap-view-diag >> text=⬇ Exporter…'); await wait(800);
  await tall(async () => { await shot('60-diag-export', { sel: await dlg('.cdg-x-corps'), pad: 2 }); }, 1200);
  await p.locator('#guide-dlg button', { hasText: 'Fermer' }).first().click().catch(() => {}); await wait(300);
  await p.click('#cap-view-diag >> text=ℹ Infos').catch(() => {}); await wait(800);
  await shot('60-diag-infos');
};

/** 🔬 Analyses : chaque onglet et chaque présentation. */
PARTS.analyses = async () => {
  for (const k of ['trace', 'xlay', 'caps', 'states', 'diff', 'reqs', 'pvmt', 'data', 'cts', 'sante', 'deploy', 'rec', 'libs', 'cats', 'status']) {
    await view('ana:' + k); await top(); await wait(500);
    await shot('70-ana-' + k);
    const subs = { trace: ['Chemins de traçabilité', 'Liens ('], caps: ['▦ Matrice', '🩺 Contrôles'], states: ['Fonctions × états', '🩺 Contrôles'],
      data: ['🔌 Interfaces', 'Classes & types', '🩺 Contrôles'], cts: ['🩺 Contrôles'], reqs: [], pvmt: [], diff: [], xlay: [],
      sante: ['▦ Par vue', '📈 Historique'], deploy: ['🧰 EPBS', '🩺 Contrôles'], rec: [], libs: [], cats: ['⇆ Échanges', '🩺 Contrôles'], status: ['▦ Répartition', '🩺 Contrôles'] }[k];
    if (await p.evaluate(() => { const h = [...document.querySelectorAll('#ana-box [data-hold]')].find(x => x.offsetParent); return !!(h && h.querySelector('.phl-empty') && h.textContent.trim().length < 400); })) console.log('  ℹ ' + k + ' : vide sur ce modèle');
    for (const t of subs) {
      const b = p.locator('#cap-view-analyses button:visible', { hasText: t }).first();
      if (!(await b.count())) { console.log('  ⚠ ' + k + ' : ' + t + ' absent'); continue; }
      const lab = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 20);
      await b.click(); await wait(900); await top();
      await shot('70-ana-' + k + '-' + lab);
    }
  }
};

/** ƒ Fonctions. */
PARTS.fonctions = async () => {
  await view('functions'); await top(); await wait(500);
  for (const v of ['tree', 'table', 'trace', 'metrics', 'checks']) {
    await p.click(`#cap-view-functions [data-fv="${v}"]`); await wait(900); await top();
    await shot('71-fn-' + v);
  }
  await p.click('#cap-view-functions [data-fv="tree"]'); await wait(600);
  const f = await p.$('#cap-view-functions [data-fid], #cap-view-functions .lf-node, #cap-view-functions li');
  if (f) { await f.click(); await wait(600); await shot('71-fn-tree-fiche'); }
  await p.click('#cap-view-functions [data-fv="table"]'); await wait(700);
  const dd = await p.$('#cap-view-functions th .lf-dd, #cap-view-functions th [title*="Filtrer par valeurs"], #cap-view-functions th button');
  if (dd) { await dd.click(); await wait(400); await shot('71-fn-table-filtre-valeurs', { clip: { x: 0, y: 40, width: 1000, height: 600 } }); await esc(); }
};

/** 📐 Tableau de bord. */
PARTS.tableaubord = async () => {
  await view('dashboard'); await top(); await wait(800);
  await shot('80-dash-vue');
  await p.click('#dash-edit'); await wait(500);
  await shot('80-dash-edition');
  await p.click('#dash-add'); await wait(800);
  await p.locator('.dash-cat-i').nth(1).click().catch(() => {}); await wait(600);
  await shot('80-dash-catalogue');   // panneau latéral + élément en cours dans la grille
  await p.click('.dash-side [data-sx]').catch(() => {});
  await p.click('#dash-edit').catch(() => {}); await wait(300);
};

/** Copie modifiée du modèle d'exemple (renommage, description, suppression) pour ⚖ Comparaison et 🔄 mise à jour.
 * @returns {string} Chemin du fichier
 */
function modelV2() {
  const d = path.join(os.tmpdir(), 'arcalyse-v2'); fs.mkdirSync(d, { recursive: true });   // même nom de fichier : pas de confirmation « autre fichier »
  const f = path.join(d, 'In-Flight_Entertainment_System.capella');
  let t = fs.readFileSync(MODEL, 'utf8');
  t = t.replace(/name="Cabin Terminal"/, 'name="Cabin Terminal Unit"').replace(/name="Media Server"/, 'name="Media Server (MS)"');
  t = t.replace(/name="Play Sound in Cabin"/, 'name="Play Sound in Cabin Area"');
  fs.writeFileSync(f, t); return f;
}

/** ⚖ Comparaison de versions et 🔄 Suivi (mise à jour). */
PARTS.comparaison = async () => {
  await view('ana:diff'); await top();
  await p.setInputFiles('#ana-df-file', modelV2()); await wait(4000);
  await shot('72-diff-rapport');
  await shot('72-diff-barre', { sel: '#cap-view-analyses .ana-diff-bar, #cap-view-analyses .tb-grp', pad: 4, maxH: 200 });
  // Mise à jour du modèle : notification, puis delta avant validation
  const fc = p.waitForEvent('filechooser');
  await p.evaluate(() => { window.showOpenFilePicker = undefined; capWatchPickNewVersion(); });
  await (await fc).setFiles(modelV2()); await wait(3000);
  await shot('73-suivi-notification', { sel: '#cap-watch-note', pad: 4 });
  await p.click('#cap-watch-note [data-cw="delta"]'); await wait(1500);
  await shot('73-suivi-delta');
  await esc(); await p.evaluate(() => { capWatchModalClose(); _capWatch.dismissed = true; capWatchNote(false); }); await wait(300);
  await p.evaluate(() => capWatchMenu(true)); await wait(300);   // 📁 Fichier › 🔄 Suivi du fichier
  await shot('01-menu-suivi', { sel: ['#b-cap-watch', '#cap-watch-dd'], pad: 8 }); await p.mouse.click(800, 880);
};

/** 🔎 Panneau de détail et 💬 Revue. */
PARTS.revue = async () => {
  await view('cblk'); await top();
  const id = await idOf('Cabin Terminal', 'LA');
  await p.evaluate(id => capOpenDetail(id), id); await wait(800);
  await shot('90-detail');
  await shot('90-detail-panneau', { sel: '#cap-detail', pad: 0 });
  // Commentaire depuis le panneau de détail
  await p.click('#cap-detail-content .crv-det-bar button'); await wait(500);
  await p.fill('#crv-ed-text', 'Le nom ne respecte pas la convention : ajouter le préfixe du sous-système.');
  await p.locator('#crv-ov button', { hasText: 'Majeure' }).first().click().catch(() => {});
  await p.locator('#crv-ov button', { hasText: 'Erreur' }).first().click().catch(() => {});
  await p.fill('#crv-ov input[placeholder="Votre nom"]', 'R. Lescole').catch(() => {});
  await shot('91-revue-editeur', { sel: '#crv-ov > div', pad: 2 });
  await p.click('#crv-ov [data-ok]'); await wait(500);
  // Note sur un diagramme
  await view('diag');
  await p.evaluate(() => { const r = capDiagReps().find(x => /\[LAB\]/.test(x.nom)) || capDiagReps().find(x => x.genre !== 'tableau'); capDiagOpen(r.uid); }); await wait(2500);
  await p.evaluate(() => { const n = [...document.querySelectorAll('#vd-svg .vd-f[data-sem]')].find(x => capGetElementById_(x.getAttribute('data-sem')) && x.getBoundingClientRect().width > 60);
    const r = n.getBoundingClientRect(); capRevDiagNoteAt(r.left + r.width + 30, r.top, n.getAttribute('data-sem')); });
  await p.fill('#crv-ed-text', 'Vérifier l\'allocation de cette fonction.'); await p.click('#crv-ov [data-ok]'); await wait(800);
  await shot('92-revue-note-diagramme');
  // Panneau de revue : onglets
  for (const t of ['list', 'check', 'report', 'cfg']) { await p.evaluate(k => capRevToggle(true, k), t); await wait(600); await shot('93-revue-panneau-' + t, { sel: '#crv-panel', pad: 0 }); }
  // 💾 Revue ▾ et 📤 Revue ciblée
  await p.evaluate(() => capRevToggle(true, 'list')); await wait(300);
  const m = p.locator('#crv-panel button', { hasText: 'Revue' }).first();
  if (await m.count()) { await m.click(); await wait(300); await shot('93-revue-menu', { sel: ['#crv-panel'], pad: 0, maxH: 320 }); await esc(); }
  await p.evaluate(() => capRevCibleeDialog({})); await wait(600);
  await shot('94-revue-ciblee', { sel: await dlg('#crv-rc-titre'), pad: 2 });
  await p.click('#crv-ov [data-x]').catch(() => {}); await wait(300);
  await p.evaluate(() => capRevToggle(false)); await wait(300);
  // Clic droit sur un élément du diagramme
  const el = (await p.$$('#vd-svg .vd-f[data-sem]'))[3];
  if (el) { const b = await el.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + 10, { button: 'right' }); await wait(400);
    await shot('95-revue-clic-droit', { sel: ['#crv-ctx'], pad: 40 }); await p.mouse.click(5, 890); }
};

/** 🏠 Accueil du projet : check-lists, plans de revue. */
PARTS.home = async () => {
  await view('home'); await top();
  await shot('05-home-projet');
  await p.click('#cap-view-home [data-a="dispo"]'); await wait(500);
  await shot('05-home-disposer');
  await p.click('#cap-view-home [data-a="dispo"]'); await wait(400);
  await view('home:docs'); await wait(500);   // menu 💬 Revue & documents › ☑ Check-lists & plans de revue
  await p.selectOption('#cap-view-home [data-new="list"]', { index: 2 }); await wait(600);
  await p.locator('#cap-view-home .hm-item input[type=checkbox]').nth(0).check(); await p.locator('#cap-view-home .hm-item input[type=checkbox]').nth(1).check(); await wait(300);
  await shot('05-home-checklist');
  await shot('05-home-nouveau', { sel: '#cap-view-home .hm-docs-new', pad: 6 });
  await p.selectOption('#cap-view-home [data-new="plan"]', { index: 3 }); await wait(600);
  await shot('05-home-plan');
};

/** Thème personnalisé, interface et vues, À propos, aide, visites guidées. */
PARTS.divers = async () => {
  await p.evaluate(() => capThemeEditor()); await wait(600);
  await tall(async () => { await shot('95-theme-perso', { sel: await dlg('#thm-ok'), pad: 2 }); }, 1200);
  await p.click('#thm-cancel').catch(() => {});
  await p.evaluate(() => applyTheme('light'));
  await p.evaluate(() => capCfgDialog('save')); await wait(500);
  await shot('96-config-interface', { sel: '#cap-cfg-ov .cw-d-box', pad: 2 });
  await p.locator('#cap-cfg-ov [data-c="x"]').first().click().catch(() => {}); await esc();
  await p.evaluate(() => capAboutOpen()); await wait(500);
  await shot('97-a-propos', { sel: '#cap-about-ov > div', pad: 2 });
  await p.evaluate(() => { document.getElementById('cap-about-ov').style.display = 'none'; openHelpModal(); }); await wait(500);
  await shot('97-aide', { sel: '#help-ov > div', pad: 2 });
  await esc(); await p.evaluate(() => { const h = document.getElementById('help-ov'); if (h) h.style.display = 'none'; });
  await view('fex'); await p.evaluate(() => capTourStartView()); await wait(800);
  await shot('98-visite-vue');
  await esc(); await p.evaluate(() => { if (typeof capTourEnd === 'function') capTourEnd(); }); await wait(300);
  await p.evaluate(() => capTourRevue()); await wait(900);
  await shot('98-visite-revue');
  await esc(); await p.evaluate(() => { if (typeof capTourEnd === 'function') capTourEnd(); capRevToggle(false); }); await wait(300);
  await p.click('#b-help', { force: true }); await wait(300); await shot('01-menu-aide', { sel: ['#b-help', '#cap-nav-dd'], pad: 8 }); await esc();
};

/** Nouveautés 2.4 : 💚 carte Santé de l'accueil, 🩺 profil de contrôles, ⚡ contrôles des chaînes, ◀ ▶ historique, 🗂 onglets du panneau de détail, ⏭ pagination. */
PARTS.nouveautes = async () => {
  await view('home'); await p.evaluate(() => { _capHomeUi.tab = 'projet'; _capHomeUi.santeOk = true; capHomeRender(); }); await wait(2000); await top();
  await p.evaluate(() => document.querySelector('[data-carte="sante"]').scrollIntoView({ block: 'center' })); await wait(300);
  await shot('05-home-sante', { sel: '[data-carte="sante"]', pad: 4 });
  await p.evaluate(() => capChkDialog()); await wait(800);
  await tall(async () => { await shot('03-profil-controles', { sel: '#cap-chk-ov > div', pad: 2 }); }, 1200);
  await esc(); await p.evaluate(() => { const o = document.getElementById('cap-chk-ov'); if (o) o.style.display = 'none'; });
  await view('chains'); await p.click('#cap-view-chains [data-sv="diag"]'); await wait(1200); await top();
  await shot('40-chaines-controles');
  await view('tree'); await view('cards'); const id = await idOf('Manage Video and Audio Diffusion');
  await p.evaluate(id => capOpenDetail(id), id); await wait(400);
  await shot('01-historique', { sel: ['#b-hist-back', '#b-hist-fwd'], pad: 6 });
  await p.click('#b-hist-back', { button: 'right' }); await wait(300);
  await shot('01-historique-liste', { sel: ['#b-hist-back', '#cap-hist-dd'], pad: 8 }); await p.evaluate(() => capHistClose());
  await p.evaluate(() => { _capNav.det = 'fiche'; }); await p.evaluate(id => capOpenDetail(id), id); await wait(400);
  await shot('90-detail-onglets', { sel: '#cap-detail', pad: 0, maxH: 560 });
  await p.click('#cap-detail-content [data-dtab="liens"]'); await wait(300);
  await shot('90-detail-onglet-liens', { sel: '#cap-detail', pad: 0, maxH: 560 });
  await p.evaluate(() => { _capNav.det = 'all'; capNavSave(); });
  await view('ports'); await wait(800);
  await shot('04-pagination', { sel: '#cap-view-ports .cap-pg-bar', pad: 6 });
};

/** 📜 Console de scripts : exemple « Fonctions non allouées » exécuté, sortie avec tableau. */
PARTS.scripts = async () => {
  await view('cards'); const id = await idOf('Manage Video and Audio Diffusion'); await p.evaluate(id => capOpenDetail(id), id);
  await p.evaluate(() => { capScrToggle(true); document.getElementById('scr-code').value = capScrApi().exemples().find(x => x.cle === 'non-allouees').code; _capScr.choix = 'ex:non-allouees'; capScrListe(); capScrExecuter(); });
  await p.waitForFunction(() => !_capScr.enCours, null, { timeout: 60000 }); await wait(400);
  await p.evaluate(() => { const c = document.getElementById('scr-code'); c.scrollTop = 0; c.scrollLeft = 0; c.blur(); });
  await shot('99-scripts', { sel: '#cap-scripts', pad: 0 });
  // Sortie en tableau (exemple « statistiques ») : tableau triable, ⬇ CSV
  await p.evaluate(() => { document.getElementById('scr-code').value = capScrApi().exemples().find(x => x.cle === 'statistiques').code; _capScr.choix = 'ex:statistiques'; capScrListe(); capScrExecuter(); });
  await p.waitForFunction(() => !_capScr.enCours, null, { timeout: 60000 }); await wait(400);
  await p.evaluate(() => { const c = document.getElementById('scr-code'); c.scrollTop = 0; c.scrollLeft = 0; c.blur(); });
  await top(); await shot('99-scripts-tableau', { sel: '#cap-scripts', pad: 0 });
  await p.evaluate(() => capScrToggle(false));
};

/** 🧾 Exigences et 🎛 Propriétés (PVMT) avec le modèle AIDA, qui en contient (à lancer en dernier : remplace le modèle). */
PARTS.aida = async () => {
  const old = p; p = await old.context().newPage(); await old.close();
  p.on('pageerror', e => { errs.push(e.message); console.log('  ✖ JS : ' + e.message); }); p.on('dialog', d => d.accept());
  await p.goto('file://' + PAGE.replace(/\\/g, '/')); await p.evaluate(() => applyTheme('light'));
  await p.setInputFiles('#capella-file-input', path.join(ROOT, 'tests', 'models', 'AIDA.capella'));
  await p.waitForFunction(() => typeof capLoaded !== 'undefined' && capLoaded, null, { timeout: 180000 }); await wait(1500);
  for (const [k, subs] of [['reqs', ['▦ Couverture', '🩺 Contrôles']], ['pvmt', ['Σ Synthèse', '📖 Définitions', '🩺 Contrôles']]]) {
    await view('ana:' + k); await top(); await wait(800);
    await shot('70-ana-' + k);
    for (const t of subs) {
      const b = p.locator('#cap-view-analyses button:visible', { hasText: t }).first();
      if (!(await b.count())) { console.log('  ⚠ ' + k + ' : ' + t + ' absent'); continue; }
      const lab = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 20);
      await b.click(); await wait(900); await top();
      await shot('70-ana-' + k + '-' + lab);
    }
  }
};

/** Barre d'outils principale et ses menus. */
PARTS.interface = async () => {
  await view('home'); await top();
  await wide(async () => {
  await shot('01-barre-principale', { sel: '#toolbar', pad: 0 });
  const tb = ['#cap-tb-home .tbtn', '[data-open="diag"]', '[data-open="table"]', '#cap-v-arch', '#cap-v-verif', '#cap-v-revue',
    '#cap-nav-cfg', '#cap-nav-lvl', '#b-file-menu', '#b-save-direct', '#b-help', '#b-prefs'];   // numéros du tableau du § 3.1 du guide
  await marks(tb, 'tr');
  await shot('01-barre-principale-reperes', { sel: '#toolbar', pad: 2 });
  await unmark(); });
  // Menus déroulants
  const dd = async (btn, name) => { await p.click(btn); await wait(300); await shot(name, { sel: [btn, '#cap-nav-dd'], pad: 8 }); await esc(); await p.mouse.click(800, 600); await wait(150); };
  await dd('#cap-v-arch', '01-menu-architecture');
  await dd('#cap-v-verif', '01-menu-verifier');
  await dd('#cap-v-revue', '01-menu-revue');
  await dd('#b-file-menu', '01-menu-fichier');
  await p.evaluate(() => capNavMenu('theme', document.getElementById('b-prefs'))); await wait(300);   // 🎨 Thème : dans ⚙
  await shot('01-menu-theme', { sel: ['#b-prefs', '#cap-nav-dd'], pad: 8 }); await esc(); await p.mouse.click(800, 600); await wait(150);
  await dd('#b-help', '01-menu-aide');
  await dd('#b-prefs', '01-menu-preferences');
  await tall(async () => { await p.click('#cap-nav-q'); await wait(300); await shot('01-menu-toutes-vues', { sel: ['#cap-nav-cfg', '#cap-nav-dd'], pad: 8 }); await esc(); });
  await p.keyboard.press('Control+K'); await p.keyboard.type('fonc'); await wait(300);
  await shot('01-ctrl-k-recherche', { sel: ['#cap-nav-dd'], pad: 8 }); await esc();
  await p.evaluate(() => capWatchMenu(true)); await wait(300);   // 📁 Fichier › 🔄 Suivi du fichier
  await shot('01-menu-suivi', { sel: ['#b-cap-watch', '#cap-watch-dd'], pad: 8 }); await esc(); await p.mouse.click(800, 600);
};

/** ⚙ Préférences : fenêtre, barre en mode Complet et en icônes seules, enregistrement automatique. */
PARTS.preferences = async () => {
  await view('home'); await top();
  await p.evaluate(() => capPrefDialog('aff')); await wait(400);
  await shot('02-preferences', { sel: await dlg('#cap-pref-ov .cw-d-body'), pad: 2 });
  await p.evaluate(() => capPrefDialog('save')); await wait(300);
  await shot('02-enregistrement-auto', { sel: await dlg('#cap-pref-ov .cw-d-body'), pad: 2 });
  await p.evaluate(() => { document.getElementById('cap-pref-ov').style.display = 'none'; capNavSetMode('complet'); }); await wait(400);
  await wide(async () => { await shot('02-barre-complet', { sel: '#toolbar', pad: 0 }); });
  await p.evaluate(() => capPrefSetIcons(true)); await wait(400);
  await shot('02-barre-icones', { sel: '#toolbar', pad: 0 });
  await p.evaluate(() => { capPrefSetIcons(false); capNavSetMode('essentiel'); }); await wait(400);
};

/** 📑 Dossiers de relecture et 📘 Rapports : liste et plans types, rapport SSS, périmètre, clic droit. */
PARTS.dossiers = async () => {
  await p.evaluate(() => capDosOuvrir()); await wait(600); await top();
  await p.evaluate(() => capDosGenerer('sss', null)); await wait(1200);
  await p.evaluate(() => { const n = document.getElementById('cap-watch-flash'); if (n) n.style.display = 'none'; });   // message « créé » masqué
  await shot('05-dossier-sss');
  await shot('05-rapports-plans', { sel: '#cap-view-home .dos-rap', pad: 4 });
  const t = p.locator('#cap-view-home .dos-k-txt .dos-blk-l').first();
  if (await t.count()) { await t.scrollIntoViewIfNeeded(); await wait(200); await t.click({ button: 'right' }); await wait(400);
    await shot('05-dossier-clic-droit', { sel: ['#dos-ctx'], pad: 6 }); await p.mouse.click(5, 300); await wait(200); }
  await p.evaluate(() => capDosPerimetre('ssdd')); await wait(500);
  await shot('05-perimetre', { sel: await dlg('.dos-per-q'), pad: 2 });
  await p.evaluate(() => { document.getElementById('dos-per-ov').style.display = 'none'; });
};

/** 🧩 Rapports sur mesure pour SysML (Satellite-sysml1.xmi) : plans SysML à adapter, éditeur du modèle SSDD, rapport généré. */
PARTS.sysml = async () => {
  const old = p; p = await old.context().newPage(); await old.close();
  p.on('pageerror', e => { errs.push(e.message); console.log('  ✖ JS : ' + e.message); }); p.on('dialog', d => d.accept());
  await p.goto('file://' + PAGE.replace(/\\/g, '/')); await p.evaluate(() => applyTheme('light'));
  await p.setInputFiles('#capella-file-input', path.join(ROOT, 'tests', 'models', 'uml', 'Satellite-sysml1.xmi'));
  await p.waitForFunction(() => typeof capLoaded !== 'undefined' && capLoaded, null, { timeout: 180000 }); await wait(1500);
  const calme = () => p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));   // messages passagers masqués
  await p.evaluate(() => { capShowView('home'); _capHomeUi.tab = 'rap'; capHomeRender(); }); await wait(500); await calme();
  await shot('05-rapport-sysml-plans', { sel: '#cap-view-home .dos-rap', pad: 4 });
  await p.evaluate(() => capRapModeleSs('ssdd')); await wait(800); await calme();
  /** Fait défiler l'éditeur jusqu'au chapitre de ce titre. @param {string} t - Titre */
  const vers = t => p.evaluate(t => { const n = [...document.querySelectorAll('#cap-view-home .dos-chap-t')].find(i => i.value === t); if (n) n.closest('.dos-chap').scrollIntoView({ block: 'start' }); }, t);
  await vers('Composants du système'); await wait(300); await calme();
  await shot('05-rapport-sysml-editeur');
  await p.evaluate(() => capRapGenerer(capDosCur())); await wait(1200); await calme();
  // rendu du rapport généré, tel que l'exportent la page HTML et 👁 Aperçu, ouvert au chapitre de la première part
  const html = await p.evaluate(async () => capDosPage(await capDosEnvoi(capDosCur())));
  const app = p; p = await app.context().newPage(); await p.setViewportSize({ width: W, height: H });
  try {
    await p.setContent(html); await wait(600);
    await p.evaluate(() => { const h = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(x => /Fonctions allouées/.test(x.textContent)); if (h) h.scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); });
    await wait(300); await shot('05-rapport-sysml-genere');
  } finally { await p.close(); p = app; }
  // 🧬 UML / SysML v1 (chapitre 24) : vues de la famille 🏗 et de ✅ Vérifier
  // [clé de la vue, nom du fichier, présentation à afficher (libellé du bouton), recadrage : true = sur les tableaux, nombre = hauteur gardée]
  for (const [k, nom, pres, recadre] of [['ana:uml', 'modele', 'Diagnostics', false], ['ana:umlblk', 'blocs', '', false], ['ana:umlstm', 'etats', 'Diagramme calculé', 380],
    ['ana:umlseq', 'interactions', 'Diagramme calculé', 500], ['ana:umlreq', 'exigences', '', true], ['ana:umltrace', 'tracabilite', 'Graphe', 400], ['ana:umlbudget', 'budgets', '', true]]) {
    await view(k); await top(); await wait(1200);
    if (pres) { const b = p.locator('#cap-view-analyses button:visible', { hasText: pres }).first(); if (await b.count()) { await b.click(); await wait(1500); } else errs.push('24-uml-' + nom + ' : présentation « ' + pres + ' » introuvable'); }
    await calme(); await top();
    if (recadre === true) await shot('24-uml-' + nom, { sel: ['#cap-flux-tabs', '#cap-view-analyses .tb-grp', '#cap-view-analyses table'], pad: 8 });
    else await shot('24-uml-' + nom, recadre ? { clip: { x: 0, y: 0, width: W, height: recadre } } : {});
  }
  await matricesFormat('uml', ['uml-req', 'uml-blk', 'ch-bloc-parts']);
};

/** .aird d'« avant » fabriqué à partir de celui d'IFE (comme tests/avant-apres.js) : sur [SAB] High Level System Overview,
 * un nœud décalé de 120 px, un autre retiré, un troisième sous un ancien nom.
 * @param {string} aird - Texte de l'.aird d'IFE
 * @returns {string} Texte de la version d'avant
 */
function airdAvant(aird) {
  const i0 = aird.indexOf('name="[SAB] High Level System Overview"');
  const rep = aird.slice(aird.lastIndexOf('<ownedRepresentationDescriptors', i0), aird.indexOf('>', i0));
  const uid = (rep.match(/repPath="#([^"]+)"/) || [])[1];
  const debut = aird.indexOf('<data xmi:type="notation:Diagram"', aird.indexOf(`uid="${uid}"`)), finD = aird.indexOf('</data>', debut);
  const re = /<children xmi:type="notation:Node" xmi:id="([^"]+)" type="(\d+)" element="([^"]+)"/g, noeuds = [];
  let m; const seg = aird.slice(debut, finD);
  while ((m = re.exec(seg))) noeuds.push({ type: m[2], el: m[3], pos: debut + m.index });
  const fin = q => { let d = 0; const t = /<(\/?)children\b[^>]*?(\/?)>/g; t.lastIndex = q; let x;
    while ((x = t.exec(aird))) { if (x[1]) { d--; if (d === 0) return x.index + x[0].length; } else if (!x[2]) d++; else if (d === 0) return x.index + x[0].length; } return -1; };
  const c = noeuds.filter(n => n.type === '2002');
  const s = aird.slice(c[1].pos, fin(c[1].pos)), k = s.lastIndexOf('<layoutConstraint'), b = s.slice(k, s.indexOf('/>', k) + 2);
  const edits = [{ p: c[1].pos + k, l: b.length, t: b.replace(/ x="(-?\d+)"/, (q, x) => ` x="${+x - 120}"`) }, { p: c[3].pos, l: fin(c[3].pos) - c[3].pos, t: '' }].sort((x, y) => y.p - x.p);
  let out = aird; for (const e of edits) out = out.slice(0, e.p) + e.t + out.slice(e.p + e.l);
  const u = out.indexOf(`uid="${c[2].el}"`), b0 = out.lastIndexOf('<', u), b1 = out.indexOf('>', u);
  return out.slice(0, b0) + out.slice(b0, b1).replace(/ name="([^"]*)"/, ' name="$1 (ancien nom)"') + out.slice(b1);
}

/** ⇄ Avant / après sur [SAB] High Level System Overview d'IFE : version d'avant fabriquée, puis l'.aird réel rechargé. */
PARTS.avantapres = async () => {
  const aird = zlib.gunzipSync(fs.readFileSync(AIRD_GZ)).toString('utf8');
  await view('diag');
  await p.evaluate(A => { capDiagSetAird(A, 'In-Flight_Entertainment_System.aird', null, 0); capDiagSync(); }, airdAvant(aird)); await wait(1500);
  await p.evaluate(A => { capDiagSetAird(A, 'In-Flight_Entertainment_System.aird', null, 0); capDiagSync(); }, aird); await wait(1500);
  await p.evaluate(() => { const r = capDiagReps().find(x => x.nom === '[SAB] High Level System Overview'); capDiagOuvrirUid(r.uid); }); await wait(1500);
  await p.evaluate(() => capAvOuvrir()); await wait(1200);
  await shot('62-avap-fondu');
  await p.evaluate(() => { _capAv.mode = 'volet'; _capAv.volet = 45; capAvAppliquer(); }); await wait(600);
  await shot('62-avap-volet');
  await p.evaluate(() => { _capAv.mode = 'fondu'; capAvAppliquer(); capAvChercherModifies(); });
  await p.waitForFunction(() => !_capAv.cherche, null, { timeout: 60000 }); await wait(600);
  await shot('62-avap-modifies');
  await p.evaluate(() => capAvFermer()); await wait(400);
  // ⇄ Liens d'un diagramme PA : menu 🔌 Physical Links / 🔀 Component Exchanges
  await p.evaluate(() => { const r = capDiagReps().find(x => /^\[PAB\]/.test(x.nom)); capDiagOuvrirUid(r.uid); }); await wait(1500);
  await p.click('#cdg-liens'); await wait(500);
  await shot('60-diag-liens-menu', { sel: ['#cdg-liens', '#cdg-liens-menu'], pad: 8 });
  await esc();
};

/** ◎ Voisinage de 🔀 Behavior Exchange et de 🔌 Physical Link (Vue Blocs, composant au centre choisi par son nom). */
PARTS.voisinage = async () => {
  for (const [k, nom, re] of [['compex', '54-compex-voisinage', 'Server|Manager'], ['physlink', '55-physlink-voisinage', 'Switch']]) {
    await view(k); await top(); await wait(600);
    const ok = await p.evaluate(([k, re]) => {
      const l = [...document.querySelectorAll(`#cap-view-${k} .vsn-ouvrir`)];
      const b = l.find(x => new RegExp(re).test(x.closest('.fex-box-t')?.textContent || '')) || l[0];
      if (b) b.click(); return !!b;
    }, [k, re]);
    if (!ok) { errs.push(nom + ' : aucun bouton ◎'); continue; }
    await wait(900);
    // composant au centre : celui dont le nom répond au motif s'il a des liens, sinon le plus relié
    const val = await p.evaluate(([k, re]) => {
      const o = [...document.querySelectorAll(`#cap-view-${k} .vsn-choix option`)].map(x => ({ v: x.value, t: x.textContent, n: +(/\((\d+)\)$/.exec(x.textContent) || [0, 0])[1] }));
      const m = o.find(x => new RegExp(re).test(x.t) && x.n > 0) || o.sort((a, b) => b.n - a.n)[0]; return m && m.v;
    }, [k, re]);
    if (val) { await p.selectOption(`#cap-view-${k} .vsn-choix`, val); await wait(900); }
    await top(); await shot(nom);
    const b0 = p.locator(`#cap-view-${k} .phl-toggle-btn:visible`).first(); if (await b0.count()) { await b0.click(); await wait(400); }
  }
};

/** Ouvre une page neuve (thème Clair) et y charge un modèle autre que celui d'exemple.
 * @param {string} fichier - Chemin du modèle
 */
async function autreModele(fichier) {
  const old = p; p = await old.context().newPage(); await old.close();
  p.on('pageerror', e => { errs.push(e.message); console.log('  ✖ JS : ' + e.message); }); p.on('dialog', d => d.accept());
  await p.goto('file://' + PAGE.replace(/\\/g, '/')); await p.evaluate(() => applyTheme('light'));
  await p.setInputFiles('#capella-file-input', fichier);
  await p.waitForFunction(() => typeof capLoaded !== 'undefined' && capLoaded, null, { timeout: 180000 }); await wait(1500);
  await p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));
}

/** Capture chaque sous-vue (boutons data-xv) d'une analyse affichée.
 * @param {string} nom - Préfixe des fichiers (suivi de la clé `data-xv` de l'onglet)
 */
async function sousVues(nom) {
  const btns = '#cap-view-analyses [data-xv]:visible';
  const cles = [...new Set(await p.$$eval(btns, l => l.map(b => b.dataset.xv)))];
  await shot(nom);
  for (const k of cles.slice(1)) {   // fichier nommé d'après la clé de l'onglet (deux libellés peuvent se ressembler)
    await p.locator(`#cap-view-analyses [data-xv="${k}"]:visible`).first().click(); await wait(900); await top();
    await shot(nom + '-' + k);
  }
}

/** 🎚 Variantes avec le modèle 150 % Vehicule-150 (add-on Filtering et PVMT). */
PARTS.variantes = async () => {
  await autreModele(path.join(ROOT, 'tests', 'models', 'Vehicule-150.capella'));
  await view('ana:variants'); await top(); await wait(800);
  await sousVues('70-ana-variants');
};

/** 📑 ReqIF avec l'archive ExigencesImages.reqifz (textes et images). */
PARTS.reqif = async () => {
  await autreModele(path.join(ROOT, 'tests', 'models', 'reqif', 'ExigencesImages.reqifz'));
  await view('ana:reqif'); await top(); await wait(800);
  await sousVues('82-reqif');
  // ▤ Tableau des exigences en 🖼 Texte riche (mise en forme et images des textes)
  await p.evaluate(() => capReqifVersTableau('')); await wait(1200);
  const riche = p.locator('#cap-table-toolbar .tbtn', { hasText: 'Texte riche' }).first();
  if (!(await riche.evaluate(e => e.classList.contains('active')))) { await riche.click(); await wait(900); }
  await wait(3000); await p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));
  await top(); await shot('20-tableau-texte-riche');
  await matricesFormat(null, ['rq-rel']);   // un seul préréglage ReqIF : menu sans intérêt
};

/** 🃏 Cartes d'un modèle SysML v2 (VehiculeDemo) : familles au lieu des couches ARCADIA. */
PARTS.familles = async () => {
  await autreModele(path.join(ROOT, 'tests', 'models', 'VehiculeDemo.sysml'));
  await view('cards'); await top(); await wait(800);
  await shot('30-explorateur-cartes-sysml');
  // 🧩 SysML v2 (chapitre 24) : vue du lecteur, puis une vue calculée d'interconnexion dans 🔲 Diagrammes
  await view('ana:sysml'); await top(); await wait(800); await shot('24-sysml-elements');
  await view('diag'); await wait(600);
  await p.evaluate(() => { const V = capSyVuesListe(), v = V.find(x => x.sigle === 'IV') || V.find(x => /interconnexion/i.test(x.genre || '')) || V[0]; if (v) capSyVueOuvrir(v.cle); });
  await wait(2000); await shot('24-sysml-vue-calculee');
  await matricesFormat('sysml2', ['sy-typ', 'sy-req', 'ch-def-port']);
};

/** Boîte à outils des actes du 🧵 fil rouge (tools/guide-fil/acteN.js : module.exports = async G => { … }). */
const G = {
  get p() { return p; }, ROOT, OUT, MODEL, AIRD_GZ, errs, get W() { return W; }, get H() { return HH; },
  wait, bbox, shot, marks, unmark, dlg, each, wide, tall, view, esc, top, idOf, autreModele: f => autreModele(f), load: () => load(),
  modelV2: () => modelV2(), airdAvant: a => airdAvant(a),
  curseur, sansCurseur, vers, clic, tape, film,
};
/** 🧵 Fil rouge « Revue d'IFE de A à Z » (docs/guide/fil-rouge-ife.md) : un acte par partie ; fil5 (nouvelle version du modèle) et fil6 (autre modèle) passent en dernier. */
for (let n = 1; n <= 6; n++) PARTS['fil' + n] = async () => { await sansCurseur(); await require(path.join(__dirname, 'guide-fil', 'acte' + n + '.js'))(G); await sansCurseur(); };

{ for (const k of ['fil5', 'aida', 'variantes', 'reqif', 'familles', 'sysml', 'fil6']) { const f = PARTS[k]; delete PARTS[k]; PARTS[k] = f; } }   // modèles autres que l'exemple en dernier (ils le remplacent)

/** Écart toléré entre deux versions d'une capture, en pixels (au-delà de 15 % d'écart de couleur, pour ignorer le tramage de la palette de 256 couleurs) : lissage, curseur… */
const CAPT_SEUIL = 40;

/** Range les captures du dossier provisoire : allège chacune (palette de 256 couleurs, ImageMagick facultatif), puis ne recopie
 * dans docs/guide/img/ que les nouvelles et celles dont l'image a changé — une capture identique n'est pas réécrite, l'historique
 * git ne grossit donc pas à chaque régénération. Sans ImageMagick, la comparaison se fait octet par octet.
 * @param {boolean} [forcer] - Recopier toutes les captures, même inchangées
 */
function capturesRanger(forcer) {
  const { spawnSync } = require('child_process');
  const im = !spawnSync('convert', ['-version']).error;
  const n = { neuves: 0, changees: 0, inchangees: 0 };
  for (const f of fs.readdirSync(NEUF).filter(f => f.endsWith('.png'))) {
    const src = path.join(NEUF, f), dst = path.join(OUT, f);
    if (im) spawnSync('convert', [src, '-colors', '256', 'PNG8:' + src]);
    let pareil = false;
    if (!forcer && fs.existsSync(dst)) {
      if (fs.readFileSync(src).equals(fs.readFileSync(dst))) pareil = true;
      else if (im) {   // compare écrit le nombre de pixels différents sur stderr ; tailles différentes : changée (sinon compare
        // chercherait la plus petite image comme sous-image de l'autre, et une capture recadrée passerait pour inchangée)
        const taille = x => spawnSync('identify', ['-format', '%wx%h', x], { encoding: 'utf8' }).stdout;
        const r = taille(src) !== taille(dst) ? { status: 2, stderr: '' } : spawnSync('compare', ['-metric', 'AE', '-fuzz', '15%', src, dst, 'null:'], { encoding: 'utf8' });
        const ae = parseFloat(r.stderr); pareil = r.status !== 2 && isFinite(ae) && ae <= CAPT_SEUIL;
      }
    }
    if (pareil) n.inchangees++;
    else { n[fs.existsSync(dst) ? 'changees' : 'neuves']++; fs.copyFileSync(src, dst); }
  }
  fs.rmSync(NEUF, { recursive: true, force: true });
  console.log(`✔ ${n.neuves} nouvelle(s), ${n.changees} changée(s), ${n.inchangees} inchangée(s) non réécrite(s)` + (im ? ' — PNG 256 couleurs' : ' — ImageMagick absent : images non allégées, comparées octet par octet'));
}

if (require.main === module) (async () => {
  const want = process.argv.slice(2);   // parties demandées ; --forcer : recopier toutes les captures, même inchangées
  GIF_FORCER = want.includes('--forcer'); FILM_PARTIES = want.filter(w => !w.startsWith('--'));
  const exe = process.env.CHROMIUM_PATH;   // Chromium déjà installé (sinon : npx playwright install chromium), comme tests/smoke.js
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  await setup(browser);
  for (const [k, fn] of Object.entries(PARTS)) {
    if (k !== 'accueil' && !(await p.evaluate(() => typeof capLoaded !== 'undefined' && capLoaded))) await load();
    if (want.some(w => !w.startsWith('--')) && !want.includes(k)) continue;
    console.log('— ' + k);
    try { await fn(); } catch (e) { errs.push(k + ' : ' + e.message); console.log('  ✖ ' + k + ' : ' + e.message.split('\n')[0]); }
    await unmark(); await esc(); await esc();
    await p.evaluate(() => { const d = document.getElementById('cap-detail'); if (d) d.style.display = 'none'; });
  }
  await browser.close();
  capturesRanger(want.includes('--forcer'));
  if (errs.length) { console.error('\n✖ ' + errs.length + ' problème(s) :\n  - ' + errs.join('\n  - ')); process.exit(1); }
  console.log('\n✔ Captures enregistrées dans docs/guide/img/');
})();
