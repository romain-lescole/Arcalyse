'use strict';
/**
 * 🧵 Fil rouge « Revue d'IFE de A à Z », acte 3 : vérifier le modèle.
 * 💚 Santé & contrôles, ƒ Fonctions › 🩺 Contrôles (fonctions non allouées, qualité des noms), ⚡ Chaînes › 🩺 Contrôles,
 * 🧬 Traçabilité inter-couches et ⇶ Liens entre couches, ▦ Matrice (préréglage « Allocation des fonctions — PA »),
 * ƒ Fonctions › ▤ Tableau exporté en Excel, 🔖 Statut de revue.
 * Images : docs/guide/img/fil-3-*.png et fil-3-*.gif (texte : docs/guide/fil-rouge-ife.md, acte 3).
 */

/** Joue l'acte 3 sur le modèle IFE déjà chargé.
 * @param {object} G - Boîte à outils de tools/guide-captures.js (page, captures, films, souris)
 */
module.exports = async G => {
  const p = G.p;
  /** Masque les messages passagers (notifications, bandeau du suivi). */
  const calme = () => p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));
  /** Ferme le panneau de détail. */
  const sansDetail = () => p.evaluate(() => { const d = document.getElementById('cap-detail'); if (d && d.style.display !== 'none') { d.style.display = 'none'; if (typeof capDockSync === 'function') capDockSync(); } });
  /** Donne un identifiant à des éléments de la page, repérés par un sélecteur et un texte (pour les pastilles et les cadrages).
   * @param {Array<[string,string,string?,number?]>} l - [identifiant, sélecteur CSS, texte attendu (expression régulière), rang parmi les trouvés]
   */
  const tag = async l => {
    const manque = await p.evaluate(l => l.filter(([id, sel, re, n]) => {
      document.getElementById(id)?.removeAttribute('id');
      const t = [...document.querySelectorAll(sel)].filter(e => e.offsetParent && (!re || new RegExp(re).test(e.textContent.trim())));
      const e = t[n || 0]; if (!e) return true;
      if (e.id && !e.id.startsWith('g3')) return true;   // identifiant propre à l'application : ne pas le remplacer
      e.id = id; return false;
    }).map(x => x[0]), l);
    if (manque.length) G.errs.push('fil3 : introuvable (ou déjà doté d\'un identifiant) — ' + manque.join(', '));
  };
  /** Section 🩺 (details.cap-diag) d'une vue, repérée par son titre, sous un identifiant.
   * @param {string} vue - Sélecteur de la vue
   * @param {string} titre - Début du titre du contrôle
   * @param {string} id - Identifiant à poser
   */
  const section = (vue, titre, id) => p.evaluate(([vue, titre, id]) => {
    const d = [...document.querySelectorAll(vue + ' details.cap-diag')].find(x => (x.querySelector('summary b') || {}).textContent?.startsWith(titre));
    if (d) d.id = id; return !!d;
  }, [vue, titre, id]);

  /** Pastilles numérotées 1, 2, 3… avec une position propre à chacune (G.marks n'en prend qu'une pour toutes).
   * @param {Array<[string,string]>} l - [sélecteur CSS, position : 'tl', 'tr', 'tc' (au-dessus, centrée), 'bc' (au-dessous, centrée), 'bl', 'l' (à gauche) ou 'txt' (après le premier texte)]
   */
  const marques = l => p.evaluate(l => {
    document.querySelectorAll('.guide-mark').forEach(x => x.remove());
    l.forEach(([s, pos], i) => {
      const e = document.querySelector(s); if (!e) return; let r = e.getBoundingClientRect(); if (!r.width) return;
      if (pos === 'txt') {   // juste après le premier texte de l'élément
        const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode()) && !t.textContent.trim());
        if (t) { const g = document.createRange(); g.selectNodeContents(t); const q = g.getBoundingClientRect(); r = { left: q.right + 4, right: q.right + 22, top: q.top, bottom: q.bottom, width: 18, height: q.height }; }
      }
      const m = document.createElement('div'); m.className = 'guide-mark'; m.textContent = i + 1;
      const x = pos === 'tr' ? r.right + 1 : pos === 'l' ? r.left - 22 : pos === 'tc' || pos === 'bc' ? r.left + r.width / 2 - 9 : pos === 'txt' ? r.left : r.left - 7;
      const y = pos === 'bl' ? r.bottom - 9 : pos === 'l' || pos === 'txt' ? r.top + r.height / 2 - 9 : pos === 'tc' ? r.top - 17 : pos === 'bc' ? r.bottom - 3 : r.top - 9;
      Object.assign(m.style, { position: 'fixed', left: Math.max(0, x) + 'px', top: Math.max(0, y) + 'px', zIndex: 2147483647,
        width: '18px', height: '18px', borderRadius: '50%', background: '#d62828', color: '#fff', font: 'bold 11px/18px Arial,sans-serif',
        textAlign: 'center', boxShadow: '0 0 0 2px #fff, 0 1px 3px rgba(0,0,0,.5)', pointerEvents: 'none' });
      document.body.appendChild(m);
    });
  }, l);

  await sansDetail(); await G.esc();

  /* ——— 3.1 💚 Santé & contrôles : score, contrôles × couches, score par couche ——— */
  await G.view('ana:sante'); await G.wait(2500); await G.top(); await calme();
  const S = await p.evaluate(() => { const S = capSanteCompute(); return { score: S.score, bloquants: S.bloquants, couches: Object.fromEntries(Object.entries(S.couches).map(([k, v]) => [k, v.score])) }; });
  console.log('  ℹ santé : ' + JSON.stringify(S));
  await tag([['g31-score', '#cap-view-analyses .ana-help b'], ['g31-couches', '#cap-view-analyses .tb-grp', 'Couches'],
    ['g31-vues', '#cap-view-analyses .sante-vues'], ['g31-oa', '#cap-view-analyses table.ana-t thead th', '^OA$'],
    ['g31-ouvrir', '#cap-view-analyses [data-sgo]'], ['g31-bas', '#cap-view-analyses table.ana-t tbody tr', null, 7],
    ['g31-haut', '#cap-view-analyses .phl-filter-bar']]);
  await marques([['#g31-score', 'tc'], ['#g31-couches', 'tl'], ['#g31-vues', 'tl'], ['#g31-oa', 'l'], ['#g31-ouvrir', 'tr']]);
  const b31 = await G.bbox(['#g31-haut', '#g31-bas']);
  await G.shot('fil-3-1-sante', { clip: { x: 0, y: b31.y - 10, width: 1600, height: b31.height + 12 } }); await G.unmark();
  // Score par couche : tableau en bas de la sous-vue
  await p.evaluate(() => { const t = [...document.querySelectorAll('#cap-view-analyses table.ana-t')].pop(); t.id = 'g31-tcouches'; t.scrollIntoView({ block: 'end' }); });
  await G.wait(400);
  await tag([['g31-oa87', '#g31-tcouches tbody td', '^87']]);
  await marques([['#g31-oa87', 'l']]);
  const b31c = await G.bbox('#g31-tcouches');
  await G.shot('fil-3-1-couches', { clip: { x: Math.max(0, b31c.x - 8), y: b31c.y - 10, width: 1200, height: b31c.height + 18 } }); await G.unmark();

  /* ——— 3.2 ƒ Fonctions › 🩺 Contrôles : fonctions feuilles non allouées, clic sur PF8 (GIF, fenêtre resserrée) ——— */
  await G.wide(async () => {
    await G.view('functions'); await G.wait(800);
    await p.click('#cap-view-functions [data-fv="checks"]'); await G.wait(800);
    await p.locator('#cap-view-functions button', { hasText: /^Toutes$/ }).last().click(); await G.wait(1500);
    if (!(await section('#cap-view-functions', 'Fonctions feuilles non allouées', 'g32-sec'))) G.errs.push('fil3 : section « Fonctions feuilles non allouées » absente');
    await p.evaluate(() => document.getElementById('g32-sec').scrollIntoView({ block: 'center' })); await G.wait(500); await calme();
    await p.mouse.move(700, 700);
    await G.film('fil-3-2-non-allouees', { clip: { x: 0, y: 40, width: 1100, height: 640 }, largeur: 900, partie: 'fil3' }, async () => {
      await G.vers('#g32-sec summary b'); await G.wait(900);
      await G.clic(p.locator('#g32-sec .cex-det', { hasText: /^PF8$/ }).first()); await G.wait(1500);
      await G.vers(p.locator('#cap-detail .cap-det-chip, #cap-detail a, #cap-detail span', { hasText: 'Perform remote diagnostic' }).first()); await G.wait(1400);
    });
    await G.sansCurseur(); await sansDetail();
  }, 1100);

  /* ——— 3.3 Même onglet : qualité des noms et descriptions ——— */
  await G.view('functions'); await G.wait(600);
  await p.evaluate(() => document.querySelectorAll('#cap-view-functions details.cap-diag').forEach(d => { d.open = /^Verbes peu précis/.test(d.querySelector('summary b').textContent); }));
  await section('#cap-view-functions', 'Noms ne commençant pas par un verbe', 'g33-noms');
  await section('#cap-view-functions', 'Verbes peu précis', 'g33-verbes');
  await section('#cap-view-functions', 'Noms trop longs', 'g33-courts');
  await section('#cap-view-functions', 'Fonctions sans description', 'g33-desc');
  await tag([['g33-sum', '#cap-view-functions .cap-diag-sum']]);
  await G.tall(async () => {
    await G.top(); await G.wait(300); await calme();
    await marques([['#g33-noms .cap-diag-cnt', 'tr'], ['#g33-verbes .cap-diag-cnt', 'tr'], ['#g33-courts .cap-diag-cnt', 'tr'], ['#g33-desc .cap-diag-cnt', 'tr']]);
    const b33 = await G.bbox(['#g33-sum', '#g33-desc']);
    await G.shot('fil-3-3-noms', { clip: { x: 0, y: b33.y - 10, width: 1270, height: b33.height + 18 } }); await G.unmark();
  }, 1300);
  await p.evaluate(() => document.querySelectorAll('#cap-view-functions details.cap-diag').forEach(d => { d.open = d.querySelectorAll('tr').length > 1 && d.querySelectorAll('tr').length <= 31; }));

  /* ——— 3.4 ⚡ Chaînes › 🩺 Contrôles : chaînes vides ——— */
  await G.view('chains'); await p.click('#cap-view-chains [data-sv="diag"]'); await G.wait(1500); await G.top(); await calme();
  await section('#cap-view-chains', 'Chaînes vides', 'g34-vides');
  await tag([['g34-sum', '#cap-view-chains .cap-diag-sum'], ['g34-stop', '#g34-vides tr', '^SA Stop Playing Imposed Video \\[NOT DONE\\]'],
    ['g34-carte', '#g34-vides tr button', null, 0]]);
  await marques([['#g34-vides .cap-diag-cnt', 'tr'], ['#g34-stop td', 'l'], ['#g34-carte', 'tr']]);
  const b34 = await G.bbox(['#g34-sum', '#g34-vides']);
  await G.shot('fil-3-4-chaines-vides', { clip: { x: 0, y: b34.y - 10, width: 1140, height: b34.height + 18 } }); await G.unmark();

  /* ——— 3.5 🧬 Traçabilité inter-couches (cellule OA → SA) et ⇶ Liens entre couches (une chaîne) ——— */
  await G.view('ana:trace'); await G.wait(1500); await G.top();
  await tag([['g35-cell', '#cap-view-analyses td', '8/22']]);
  await p.click('#g35-cell'); await G.wait(1200); await calme();
  await tag([['g35-bar', '#cap-view-analyses .phl-filter-bar', 'Couverture'], ['g35-feuilles', '#cap-view-analyses label', 'Fonctions feuilles'],
    ['g35-liste', '#cap-view-analyses h4', '^▼ Fonctions / activités OA non réalisés en SA']]);
  const listes = await p.evaluate(() => { const b = document.getElementById('g35-liste')?.parentElement?.parentElement; if (b) b.id = 'g35-listes'; return !!b; });
  if (!listes) G.errs.push('fil3 : listes de la traçabilité introuvables');
  await G.tall(async () => {
    await G.top(); await G.wait(300);
    await p.evaluate(() => { document.getElementById('g35-liste').style.display = 'inline-block'; });   // pastille au bout du titre
    await marques([['#g35-feuilles', 'l'], ['#g35-cell', 'tl'], ['#g35-liste', 'tr']]);
    await G.shot('fil-3-5-tracabilite', { sel: ['#g35-bar', '#g35-listes'], pad: 8, maxH: 1040 }); await G.unmark();
  }, 1300);
  await G.view('ana:xlay'); await G.wait(800);
  await p.locator('#cap-view-analyses [data-xl-seed]', { hasText: /^SA Watch Imposed Video on Cabin Screen$/ }).first().click(); await G.wait(2000); await calme();
  const nonReal = await p.evaluate(() => (capComputeFunctions().list || []).filter(f => f.layer === 'SA' && f.name === 'Handle Imposed Videos Controls').map(f => f.realizedBy.length));
  console.log('  ℹ SA « Handle Imposed Videos Controls » réalisée par : ' + JSON.stringify(nonReal));
  await tag([['g35-depart', '#cap-view-analyses div', '^Départ : Watch Imposed Video on Cabin Screen']]);
  const svg = await p.evaluate(() => { const s = [...document.querySelectorAll('#cap-view-analyses svg')].filter(s => s.getBoundingClientRect().height > 200).sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0]; if (s) s.id = 'g35-svg'; return s ? s.getBoundingClientRect().toJSON() : null; });
  if (svg) await G.shot('fil-3-5-liens-couches', { clip: { x: 16, y: Math.max(0, svg.y - 36), width: 1050, height: 600 } });
  else G.errs.push('fil3 : graphe des liens entre couches absent');

  /* ——— 3.6 ▦ Matrice, préréglage « Allocation des fonctions — PA » : survol d'une cellule, lignes sans relation (GIF) ——— */
  await G.view('matrix');
  await p.evaluate(() => {
    const P = capMxPresets();
    _capMx.tabs = [capMxTabDePreset(P.find(x => x.id === 'alloc-pa'))]; _capMx.idx = 0; _capMx.critOuvert = false; _capMx.legende = true;
    _capMxUi.sel = null; _capMxUi.act = null; capMxFerme(); capMxTabsChanged(); capRenderMatrix();
  });
  await sansDetail(); await G.wait(1200); await calme();
  /** Centre d'une cellule visible qui porte un lien (le plus près possible du coin haut gauche de la grille). */
  const cellule = await p.evaluate(() => {
    const X = _capMxX, b = document.getElementById('cmx-body').getBoundingClientRect(), Sz = X.S;
    for (let r = 2; r < X.rows.length; r++) for (let c = 2; c < X.cols.length; c++) {
      const v = X.rows[r].k === 'e' && X.cols[c].k === 'e' && capMxVal(X, X.rows[r], X.cols[c]);
      if (v && !v.agg && v.x && (v.x.o.length + v.x.i.length) > 0) {
        const x = b.left + c * Sz + Sz / 2, y = b.top + r * Sz + Sz / 2;
        if (x < b.right - 4 && y < b.bottom - 4 && y > b.top + 80) return { x, y };
      }
    }
    return null;
  });
  if (!cellule) G.errs.push('fil3 : aucune cellule liée visible dans la matrice');
  await p.mouse.move(600, 860);
  await G.film('fil-3-6-matrice', { clip: { x: 0, y: 40, width: 920, height: 860 }, largeur: 900, partie: 'fil3' }, async () => {
    if (cellule) { await G.vers(cellule); await G.wait(1800); await G.vers({ x: cellule.x + 60, y: cellule.y + 120 }); await G.wait(300); }
    await G.clic('[data-mxst="lignes0"]'); await G.wait(1500);
    await G.vers(p.locator('#cmx-rh .cmx-r.e .cmx-nm', { hasText: /^PF8$/ }).first()); await G.wait(1500);
  });
  await G.sansCurseur(); await p.evaluate(() => { const t = document.getElementById('cmx-tip'); if (t) t.style.display = 'none'; });
  await p.evaluate(() => { _capMx.tabs = null; _capMx.idx = 0; _capMx.critOuvert = true; capMxFerme(); capMxTabsChanged(); });   // onglets rendus à l'état de départ

  /* ——— 3.7 ƒ Fonctions › ▤ Tableau : « Nom à revoir », colonnes utiles, export Excel ——— */
  const xport0 = await p.evaluate(() => _capNav.xport || null);
  await p.evaluate(() => { _capNav.xport = 'xlsx'; });   // exports réglés sur Excel (⚙ Préférences › ⬇ Exports des tableaux) : le bouton s'appelle « ⬇ Excel »
  await G.view('functions'); await G.wait(600);
  await p.click('#cap-view-functions [data-fv="table"]'); await G.wait(1000);
  await p.locator('#cap-view-functions button', { hasText: /^Toutes$/ }).last().click(); await G.wait(800);
  await p.click('#cap-view-functions [data-flt="badname"]'); await G.wait(1000);
  // Colonnes gardées : N°, Fonction, Qualité du nom, Description, Allouée à ; liste à plat
  await p.click('#ana-fn-cols'); await G.wait(300);
  for (const k of ['type', 'subsys', 'akind', 'fe', 'up', 'down', 'chains', 'caps']) {
    const cb = p.locator(`#ana-fn-colmenu [data-colv="${k}"]`);
    if (await cb.count() && await cb.isChecked()) { await cb.uncheck(); await G.wait(400); if (!(await p.locator('#ana-fn-colmenu').isVisible())) { await p.click('#ana-fn-cols'); await G.wait(200); } }
  }
  if (await p.locator('#ana-fn-colmenu').isVisible()) { await p.click('#ana-fn-cols'); await G.wait(300); }
  if (!(await p.locator('#ana-fn-flat').isChecked())) { await p.click('#ana-fn-flat'); await G.wait(800); }
  await G.top(); await calme();
  await tag([['g37-filtre', '#cap-view-functions [data-flt="badname"]'], ['g37-qual', '#cap-view-functions .ana-fnt thead th', '^Qualité du nom'],
    ['g37-haut', '#cap-view-functions .phl-filter-bar', 'Hiérarchie'], ['g37-bas', '#cap-view-functions .ana-fnt tbody tr', null, 11], ['g37-table', '#cap-view-functions .ana-fnt']]);
  await marques([['#g37-filtre', 'bc'], ['#g37-qual', 'txt'], ['#ana-fn-csv', 'tl']]);
  const tb = await G.bbox(['#g37-haut', '#g37-bas']), tw = await G.bbox('#g37-table');
  await G.shot('fil-3-7-tableau', { clip: { x: 0, y: tb.y - 8, width: Math.min(1600, Math.max(tw.x + tw.width, 1590) + 10), height: tb.height + 16 } }); await G.unmark();
  // ⬇ Excel : fenêtre de l'export
  await p.click('#ana-fn-csv'); await G.wait(1000); await calme();
  await tag([['g37-xl', '#cap-csvx-ov span', 'Format : Excel']]);
  const dlgSel = await G.dlg('#cap-csvx-ov [data-c="ok"]');
  await marques([['#g37-xl', 'l'], ['#cap-csvx-ov [data-c="ok"]', 'tr']]);
  await G.shot('fil-3-7-export', { sel: dlgSel, pad: 4 }); await G.unmark();
  await p.click('#cap-csvx-ov [data-c="x"]').catch(() => {}); await G.wait(300);
  await p.evaluate(x => { if (x) _capNav.xport = x; else delete _capNav.xport; capExportLibeller(document.body); }, xport0);
  // Tableau des fonctions rendu à son état de départ : filtres, colonnes, liste indentée
  await p.click('#ana-fn-reset').catch(() => {}); await G.wait(300);
  await p.click('#cap-view-functions [data-flt="all"]').catch(() => {}); await G.wait(300);
  await p.click('#ana-fn-cols'); await G.wait(300);
  for (const k of ['type', 'subsys', 'akind', 'fe', 'up', 'down', 'chains', 'caps']) {
    const cb = p.locator(`#ana-fn-colmenu [data-colv="${k}"]`);
    if (await cb.count() && !(await cb.isChecked())) { await cb.check(); await G.wait(400); if (!(await p.locator('#ana-fn-colmenu').isVisible())) { await p.click('#ana-fn-cols'); await G.wait(200); } }
  }
  if (await p.locator('#ana-fn-colmenu').isVisible()) { await p.click('#ana-fn-cols'); await G.wait(300); }
  if (await p.locator('#ana-fn-flat').isChecked()) { await p.click('#ana-fn-flat'); await G.wait(500); }

  /* ——— 3.8 🔖 Statut de revue : statuts Capella, fiche de « Store Digital Media » (LA) ——— */
  await G.view('ana:status'); await G.wait(1200); await G.top();
  await p.locator('#cap-view-analyses .cex-det:visible', { hasText: /^Store Digital Media$/ }).first().click(); await G.wait(1200); await calme();
  await tag([['g38-ligne', '#cap-view-analyses table.ana-t tbody tr', 'Store Digital Media'], ['g38-statut', '#cap-view-analyses select', null, 0]]);
  // Attribut « review » de la fiche : la ligne qui contient le libellé « review »
  const rev = await p.evaluate(() => { const k = [...document.querySelectorAll('#cap-detail *')].find(e => !e.children.length && e.textContent.trim() === 'review' && e.offsetParent);
    let r = k; while (r && r.parentElement && !/Supprimer les sous fonctions/.test(r.textContent)) r = r.parentElement; if (r) r.id = 'g38-review'; return !!r; });
  if (!rev) G.errs.push('fil3 : attribut « review » absent de la fiche');
  await marques([['#g38-statut', 'tl'], ['#g38-ligne td:nth-child(2)', 'l'], ['#g38-review', 'l']]);
  await G.shot('fil-3-8-statut', { clip: { x: 0, y: 40, width: 1600, height: 500 } }); await G.unmark();
  await sansDetail();
};
