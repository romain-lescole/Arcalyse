'use strict';
/**
 * 🧵 Fil rouge « Revue d'IFE de A à Z », acte 2 : comprendre l'architecture.
 * Cartes par couche, diagramme « [LAB] IFE System - All Components, CEs » (☷ Plan, ▣ Carte), clic sur Media Server (LA) vers
 * son panneau de détail, 🧭 navigateur sémantique, ◎ Voisinage dans 🧱 Logical Component, dépliage dans la 🗺 Relation Map,
 * ⚡ chaîne SA « Watch Imposed Video on Cabin Screen ». Images docs/guide/img/fil-2-*.png et fil-2-*.gif.
 */

/** Nom exact du diagramme suivi par le fil rouge (repris par les actes 4 et 5). */
const DIAGRAMME = '[LAB] IFE System - All Components, CEs';
/** Nom de la chaîne SA suivie. */
const CHAINE = 'Watch Imposed Video on Cabin Screen';

/**
 * Tourne l'acte 2 avec la boîte à outils du guide.
 * @param {object} G - Boîte à outils de tools/guide-captures.js (page, captures, films, souris)
 * @returns {Promise<void>}
 */
module.exports = async G => {
  const p = G.p, wait = G.wait;
  /** Masque les messages passagers (notifications, suivi du fichier). */
  const calme = () => p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));
  /** Ferme le panneau de détail de la page. */
  const fermerDetail = () => p.evaluate(() => { const d = document.getElementById('cap-detail'); if (d) d.style.display = 'none'; });
  const ms = await G.idOf('Media Server', 'LA');
  if (!ms) throw new Error('Media Server (LA) introuvable');
  await p.evaluate(() => { _capNav.det = 'all'; });   // panneau de détail sur ≡ Tout, comme à la première ouverture

  // 2.1 Vue d'ensemble par couche : 🧭 Explorateur › 🃏 Cartes, filtre LA
  await G.view('cards'); await G.top(); await wait(600);
  await p.click('#cap-tb-layer-grp .tbtn[data-layer="LA"]'); await wait(800); await G.top(); await calme();
  await G.marks(['#cap-stat-chips', '#cap-tb-layer-grp', '#cap-sidebar-hdr'], 'l');
  await p.evaluate(() => {   // pastille 3 à droite du titre de la barre latérale (à gauche, elle sortirait de la fenêtre)
    const m = document.querySelectorAll('.guide-mark')[2], r = document.querySelector('#cap-sidebar-hdr > *').getBoundingClientRect();
    if (m) { m.style.left = '150px'; m.style.top = (r.top + r.height / 2 - 9) + 'px'; }
  });
  await G.shot('fil-2-1-cartes', { clip: { x: 0, y: 37, width: 1600, height: 520 } });
  await G.unmark();
  await p.click('#cap-tb-layer-grp .tbtn[data-layer="all"]'); await wait(400);

  // 2.2 Ouvrir le diagramme : liste, ☷ Plan, ▣ Carte, dessin
  await G.view('diag'); await wait(400);
  await p.evaluate(n => { const r = capDiagReps().find(x => x.nom === n); capDiagOuvrirUid(r.uid); }, DIAGRAMME); await wait(2500);
  await p.evaluate(() => document.querySelector('#cdg-liste .cdg-it.actif')?.scrollIntoView({ block: 'center' })); await wait(300); await calme();
  await G.marks(['#cdg-liste .cdg-it.actif', '#cdg-plan', '#cdg-carte-zone', '#cdg-hote']);
  await G.shot('fil-2-2-diagramme');
  await G.unmark();

  // 2.3 Du dessin à la fiche : clic sur la forme Media Server, puis onglets 📋 Fiche, 🔗 Liens, 🔲 Diagrammes
  const forme = `#vd-svg g.vd-f[data-sem="${ms}"]`;
  await G.film('fil-2-3-clic-fiche', { clip: { x: 640, y: 79, width: 960, height: 821 }, largeur: 900, partie: 'fil2' }, async () => {
    await G.vers(forme, { dy: -10 }); await wait(500);
    await G.clic(forme, { dy: -10 }); await wait(1400);
    for (const t of ['fiche', 'liens', 'diag']) { await G.clic(`#cap-detail [data-dtab="${t}"]`); await wait(1300); }
  });
  await G.sansCurseur();

  // 2.4 Qui parle à qui ? 🧭 Sémantique, panneau élargi (⤢)
  await p.click('#cap-detail [data-dtab="sem"]'); await wait(600);
  await p.click('#cap-detail .csb-large'); await wait(800); await calme();
  await G.shot('fil-2-4-semantique', { sel: '#cap-detail', pad: 0, maxH: 590 });
  await p.click('#cap-detail .csb-large'); await wait(300);
  await p.evaluate(() => { _capNav.det = 'all'; }); await fermerDetail();

  // 2.5 Le voisinage : 🧱 Logical Component › ◎ Voisinage, Media Server au centre
  await G.view('cblk'); await G.top(); await wait(600);
  const vsn = await p.evaluate(() => {   // bouton ◎ du bloc Media Server dans la Vue Blocs : Media Server au centre
    const b = [...document.querySelectorAll('#cap-view-cblk .vsn-ouvrir')].find(x => /^\W*Media Server/.test(x.closest('.fex-box-t')?.textContent || ''));
    if (b) b.click(); return !!b;
  }); await wait(900);
  if (!vsn) throw new Error('◎ de Media Server introuvable');
  if (await p.inputValue('#cap-view-cblk .vsn-choix') !== ms) { await p.selectOption('#cap-view-cblk .vsn-choix', ms); await wait(900); }
  await G.top(); await calme();
  await G.shot('fil-2-5-voisinage', { clip: { x: 0, y: 40, width: 1600, height: 450 } });
  await p.evaluate(() => [...document.querySelectorAll('#cap-view-cblk .phl-toggle-btn')][0]?.click()); await wait(300);

  // 2.6 Explorer en graphe : 🗺 Relation Map de Media Server, profondeur 2 refermée (↑ Fermer tout), puis + sur une fonction et ⊡ Fit.
  // Fenêtre étroite et panneau de gauche réduit : la barre du graphe et le dessin tiennent dans un GIF lisible.
  await G.view('@rm'); await wait(500);
  const dep = await p.evaluate(() => S.depth);
  await G.wide(async () => {
    await p.click('#panel-close-btn'); await wait(500);
    await p.evaluate(id => setCtx(id), ms); await wait(800);
    await p.evaluate(() => applyDepth(2)); await wait(800);
    await p.click('#b-ca'); await wait(500); await p.evaluate(() => fitView(false)); await wait(800); await calme();
    const plus = p.locator('#g-nodes > g', { hasText: 'Store Digital Media' }).locator('g[style*="cursor"]').first();
    await G.film('fil-2-6-relation-map', { sel: ['#toolbar2', '#graph'], pad: 0, largeur: 900, partie: 'fil2' }, async () => {
      await G.vers(plus); await wait(800);
      await G.clic(plus); await wait(1300);
      await G.clic('#b-fit'); await wait(1800);
    });
    await G.sansCurseur();
    await p.evaluate(d => applyDepth(d), dep); await wait(500);
    await p.click('#panel-open-tab').catch(() => {}); await wait(400);
  }, 1000);

  // 2.7 Suivre un scénario métier : ⚡ Chaînes, couche SA, carte de la chaîne ouverte
  await G.view('chains'); await G.top(); await wait(600);
  await p.click('#cap-view-chains [data-lf="SA"]'); await wait(800);
  await p.evaluate(n => {
    const c = [...document.querySelectorAll('#cap-view-chains .cap-chain-card')].find(c => c.querySelector('.cap-chain-hdr')?.textContent.includes(n));
    c.id = 'guide-card'; c.querySelector('.cap-chain-hdr').click();
  }, CHAINE); await wait(1000);
  await G.tall(async () => {
    await p.evaluate(() => {   // carte juste sous les barres collantes de la vue
      const c = document.getElementById('guide-card'); c.scrollIntoView();
      let z = c.parentElement; while (z && z.scrollHeight <= z.clientHeight) z = z.parentElement; if (z) z.scrollTop -= 140;
    }); await wait(400); await calme();
    await G.marks(['#guide-card .cap-chain-hdr', '#guide-card [data-open-map]']);
    await G.shot('fil-2-7-chaine', { sel: '#guide-card', pad: 10 });
    await G.unmark();
  }, 1500);
  // … et son ouverture dans la 🗺 Relation Map
  await p.evaluate(() => document.querySelector('#guide-card [data-open-map]').click()); await wait(1800); await calme();
  await p.locator('#cap-view-chains button', { hasText: '↓ TB' }).first().click(); await wait(1200);   // disposition de haut en bas, comme la carte
  await G.shot('fil-2-7-chaine-rm', { clip: { x: 0, y: 170, width: 1600, height: 710 } });
  await p.locator('#cap-view-chains button', { hasText: '→ LR' }).first().click(); await wait(500);
  await p.click('#cap-view-chains [data-sv="diagram"]'); await wait(400);   // retour à la sous-vue ▦ Diagrammes
  await p.click('#cap-view-chains [data-lf="all"]'); await wait(300);
};
