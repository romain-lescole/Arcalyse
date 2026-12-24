'use strict';
/**
 * 🧵 Fil rouge, acte 4 : Commenter et partager — commentaire de revue sur PF8 (clic droit), note de revue sur le diagramme
 * « [LAB] IFE System - All Components, CEs », page de tableau de bord 🏁 Revue de jalon limitée à la PA et éléments derrière
 * un taux, check-list de revue PA, 📑 dossier à faire relire (Media Server et son diagramme), 📘 rapport automatique boîte
 * noire, 💾 page HTML. Images : docs/guide/img/fil-4-*.png et fil-4-*.gif ; texte : docs/guide/fil-rouge-ife.md (acte 4).
 *
 * Commentaire posé en 4.1 et repris par l'acte 5 : texte « Fonction non allouée, nom à revoir », cible la fonction
 * physique PF8 (PA), sans titre — voir commentairePF8.
 */

/** Texte du commentaire de revue sur PF8 (l'acte 5 le retrouve par ce texte et sa cible). */
const TEXTE_PF8 = 'Fonction non allouée, nom à revoir';
/** Texte de la note de revue posée sur Media Server dans le diagramme de l'acte 2. */
const TEXTE_NOTE = 'Préciser son rôle face au Streaming Server.';
/** Diagramme choisi par l'acte 2. */
const DIAG = '[LAB] IFE System - All Components, CEs';
/** Champ de recherche de la palette 📎 Glisser-déposer de l'espace 💬 Revue & documents. */
const PALETTE = '#cap-view-home input[placeholder*="Diagramme ou"]';

module.exports = async G => {
  const p = G.p, wait = G.wait;
  /** Masque les messages passagers (notifications « ✔ … »). */
  /** Tape un texte un peu plus vite que G.tape (GIF plus courts), mais lisible.
   * @param {string} t - Texte
   */
  const taper = t => p.keyboard.type(t, { delay: 45 });
  const calme = () => p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));
  /** Donne un identifiant à un élément trouvé par son texte, pour les pastilles numérotées (marks).
   * @param {string} id - Identifiant à poser
   * @param {string} sel - Sélecteur des candidats
   * @param {string} re - Expression régulière (source) que doit vérifier le texte de l'élément
   */
  const nommer = (id, sel, re) => p.evaluate(([id, sel, re]) => {
    document.getElementById(id)?.removeAttribute('id');
    const e = [...document.querySelectorAll(sel)].find(x => new RegExp(re).test(x.textContent.trim()) && x.getBoundingClientRect().width);
    if (e) e.id = id;
  }, [id, sel, re]);
  /** Glisser-déposer visible (HTML5) : la souris va sur la source, appuie, va sur la cible et relâche.
   * @param {string|object} src - Sélecteur ou locator de la source
   * @param {string|object} dst - Sélecteur ou locator de la cible
   * @param {object} [o] - Options de G.vers pour la cible (dx, dy)
   */
  const glisser = async (src, dst, o = {}) => {
    await G.vers(src); await wait(300); await p.mouse.down(); await wait(150);
    await G.vers(dst, Object.assign({ pas: 28 }, o)); await wait(300); await p.mouse.up(); await wait(700);
  };
  // Pendant un glisser-déposer HTML5, la page ne reçoit plus de mousemove : le pointeur dessiné suit aussi dragover
  await p.evaluate(() => {
    if (window._filGlisser) return; window._filGlisser = true;
    document.addEventListener('dragover', e => { const c = document.getElementById('guide-curseur'); if (c && (e.clientX || e.clientY)) { c.style.left = (e.clientX - 2) + 'px'; c.style.top = (e.clientY - 2) + 'px'; } }, true);
  });

  /* ——— 4.1 Commenter un élément : clic droit sur PF8 dans ƒ Fonctions › 🩺 Contrôles ——— */
  await G.wide(async () => {
    await p.evaluate(() => { capNavOpen('functions'); capNavCoucheSet('PA', 'functions'); }); await wait(800);
    await p.click('[data-fv="checks"]'); await wait(900);
    const sec = p.locator('details.cap-diag', { has: p.locator('summary b', { hasText: 'Fonctions feuilles non allouées' }) }).first();
    await sec.evaluate(d => { d.open = true; d.scrollIntoView({ block: 'center' }); }); await wait(500);
    const pf8 = sec.locator('.cex-det', { hasText: /^PF8$/ }).first();
    await G.film('fil-4-1-commenter', { clip: { x: 0, y: 0, width: 840, height: G.H }, largeur: 840, partie: 'fil4' }, async () => {
      await G.clic(pf8, { button: 'right' }); await wait(600);
      await G.clic(p.locator('#crv-ctx .ctx-i', { hasText: 'Commenter l\'élément' }).first()); await wait(400);
      await taper(TEXTE_PF8); await wait(400);
      await G.clic(p.locator('#crv-ov .crv-seg', { hasText: 'Majeure' }).first(), { pause: 150 });
      await G.clic('#crv-ed-pers-new', { pause: 150 }); await taper('Équipe PA'); await p.keyboard.press('Enter'); await wait(600);
      await G.clic('#crv-ov [data-ok]'); await wait(600);
    });
  }, 1000);
  await G.sansCurseur(); await calme();
  // Contrôle : le commentaire existe bien (l'acte 5 en dépend)
  const ok41 = await p.evaluate(t => _capRev.comments.some(c => c.text === t && (c.targets || []).some(x => (x.name || '') === 'PF8')), TEXTE_PF8);
  if (!ok41) G.errs.push('fil4 : commentaire sur PF8 non enregistré');

  /* ——— 4.2 Une note de revue sur le diagramme de l'acte 2 : 📝 glissée sur Media Server ——— */
  await G.view('diag');
  await p.evaluate(n => { const r = capDiagReps().find(x => x.nom === n); capDiagOpen(r.uid); }, DIAG); await wait(2500);
  const idMs = await G.idOf('Media Server', 'LA');   // Media Server existe aussi en PA : c'est le composant logique qui est dessiné
  const ms = await p.evaluate(id => { const n = document.querySelector(`#vd-svg g.vd-f[data-sem="${id}"]`);
    const r = n.getBoundingClientRect(); return { x: r.right - 40, y: r.top + r.height / 2 }; }, idMs);   // déposée à droite (hors du port CP 2) : la note ne colle pas au nom du Streaming Server
  await G.film('fil-4-2-note', { clip: { x: 340, y: 76, width: 920, height: G.H - 76 }, largeur: 900, partie: 'fil4' }, async () => {
    await glisser('#cdg-crv-note', ms); await wait(600);
    await taper(TEXTE_NOTE); await wait(400);
    await G.clic('#crv-ov [data-ok]'); await wait(1500);
  });
  await G.sansCurseur(); await calme();
  // Les deux commentaires dans le panneau 💬 Revue
  await p.evaluate(() => capRevToggle(true, 'list')); await wait(800);
  await G.shot('fil-4-2-panneau', { sel: '#crv-panel', pad: 0, maxH: 640 });
  await p.evaluate(() => capRevToggle(false)); await wait(300);

  /* ——— 4.3 Tableau de bord de jalon : ✨ Modèle de page, 🎯 portée PA ——— */
  await G.view('dashboard'); await G.top(); await wait(800);
  if (await p.locator('#dash-ex').count() === 0) { await p.click('#dash-edit'); await wait(600); }
  await p.selectOption('#dash-ex', 'jalon'); await wait(1500);
  await p.selectOption('#dash-portee', 'c:PA'); await wait(1500);
  if (await p.locator('#dash-ex').count()) { await p.click('#dash-edit'); await wait(1200); }
  await G.top(); await calme();
  await G.marks(['#dash-portee', 'svg[data-dash-i="k"]', '.dash-glob'], 'tr');
  await G.shot('fil-4-3-jalon', { clip: { x: 0, y: 40, width: G.W, height: 468 } });
  await G.unmark();

  /* ——— 4.4 Les éléments derrière un chiffre : clic sur le taux, ▤ Ouvrir dans ▤ Tableau ——— */
  await G.wide(async () => {
    await G.top(); await wait(800);
    await G.film('fil-4-4-derriere', { clip: { x: 0, y: 0, width: 1000, height: G.H }, largeur: 900, partie: 'fil4' }, async () => {
      await G.clic('svg[data-dash-i="k"]'); await wait(1400);
      await G.vers('.dash-drill [data-t="1"]'); await wait(700);
      await G.vers('.dash-drill .dash-drill-i >> nth=9'); await wait(800);
      await G.clic('.dash-drill [data-tab]'); await wait(900);
      await G.vers('#cap-table-body tr >> nth=8'); await wait(1200);
    });
  }, 1000);
  await G.sansCurseur(); await calme();

  /* ——— 4.5 Check-list de revue : Revue PA, PF8 glissée sur un point ——— */
  await G.view('home:docs'); await wait(600);
  await p.fill(PALETTE, ''); await wait(200);
  await p.selectOption('#cap-view-home [data-new="list"]', 'pa'); await wait(900);
  const pt = n => p.locator('#cap-view-home .hm-item').nth(n);
  await pt(2).locator('input[type=checkbox]').check(); await pt(3).locator('input[type=checkbox]').check(); await wait(300);
  await pt(0).locator('[data-if="qui"]').fill('Équipe PA'); await wait(200);
  await p.locator(PALETTE).pressSequentially('PF8', { delay: 40 }); await wait(700);
  await glisser(p.locator('#cap-view-home .hm-pal-i').first(), pt(0).locator('.hm-item-t'), { dx: 120 });
  await pt(0).locator('[data-a="it-note"]').click({ force: true }); await wait(400);
  await pt(0).locator('[data-if="note"]').fill('PF8 et PF9 ne sont allouées à aucun composant (ƒ Fonctions › 🩺 Contrôles).'); await wait(300);
  await p.mouse.move(800, 700); await p.evaluate(() => document.activeElement?.blur()); await wait(300); await G.sansCurseur(); await calme();
  await G.marks(['#cap-view-home .hm-item:nth-child(4) input[type=checkbox]', '#cap-view-home .hm-chips', '#cap-view-home .hm-pal-i'], 'l');
  await G.shot('fil-4-5-checklist', { clip: { x: 252, y: 84, width: G.W - 252, height: 470 } });
  await G.unmark();

  /* ——— 4.6 Dossier à faire relire : Media Server et son diagramme ——— */
  await G.view('home:dos'); await wait(600);
  await G.wide(async () => {
    await p.fill(PALETTE, ''); await p.locator(PALETTE).pressSequentially('Media Server', { delay: 30 }); await wait(700);
    await p.locator('#cap-view-home button', { hasText: 'Nouveau dossier' }).first().click(); await wait(900);
    await G.film('fil-4-6-dossier', { clip: { x: 0, y: 40, width: 1100, height: 600 }, largeur: 900, partie: 'fil4' }, async () => {
      await glisser(p.locator(`#cap-view-home .hm-pal-i[data-ref*="${idMs}"]`).first(), '#cap-view-home [data-drop="dos-new"]'); await wait(700);
      await G.clic(PALETTE, { pause: 150 }); await p.keyboard.press('Control+A'); await taper('All Components, CEs'); await wait(600);
      await glisser(p.locator('#cap-view-home .hm-pal-i', { hasText: DIAG }).first(), '#cap-view-home [data-drop="dos-in"]', { dx: 60 }); await wait(1200);
    });
  }, 1100);
  await G.sansCurseur(); await calme(); await G.top();
  await nommer('fil-word', '#cap-view-home button', '^📝 Word');
  await nommer('fil-html', '#cap-view-home button', '^📤 Page HTML');
  await nommer('fil-apercu', '#cap-view-home button', '^👁 Aperçu');
  await G.marks(['#fil-apercu', '#fil-html', '#fil-word']);
  await G.shot('fil-4-6-exports', { clip: { x: 252, y: 84, width: 1078, height: 430 } });
  await G.unmark();
  await p.click('#fil-apercu'); await wait(3000); await calme();
  await p.evaluate(() => {   // heure d'envoi retirée : la capture ne change pas d'une régénération à l'autre
    const d = document.querySelector('#dos-visu iframe')?.contentDocument; if (!d) return;
    const w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) n.nodeValue = n.nodeValue.replace(/(Envoyé le \d\d\/\d\d\/\d{4}) \d\d:\d\d(:\d\d)?/, '$1');
  }); await wait(200);
  await G.shot('fil-4-6-apercu', { sel: '#dos-visu .dos-visu-box', pad: 0, maxH: 720 });
  await p.evaluate(() => { const v = document.getElementById('dos-visu'); if (!v) return; const x = [...v.querySelectorAll('button')].find(b => b.textContent.trim() === '✕'); if (x) x.click(); else v.remove(); }); await wait(300);

  /* ——— 4.7 Rapport automatique : Spécification technique du système (boîte noire) ——— */
  await G.view('home:rap'); await wait(700);
  await p.fill(PALETTE, '');
  await p.locator('#cap-view-home .dos-rap button', { hasText: 'boîte noire)' }).first().click(); await wait(3000);
  await calme(); await G.top();
  await nommer('fil-plan', '#cap-view-home .dos-rap button', 'boîte noire\\)$');
  await nommer('fil-compte', '#cap-view-home *', '^\\d+ chapitre\\(s\\) · \\d+ diagramme\\(s\\)$');
  await nommer('fil-nav', '#cap-view-home b, #cap-view-home span, #cap-view-home div', '^🧭 ?Plan');
  await G.marks(['#fil-plan', '#fil-compte', '#fil-nav'], 'l');
  await G.shot('fil-4-7-rapport', { clip: { x: 0, y: 40, width: 1330, height: G.H - 40 } });
  await G.unmark();

  /* ——— 4.8 Tout garder : 💾 et 📁 Fichier › 🌐 Télécharger la page HTML ——— */
  await p.click('#b-file-menu'); await wait(500);
  await nommer('fil-enr', '#cap-nav-dd *', '^💾 ?Enregistrer ?Ctrl\\+S$');
  await nommer('fil-tel', '#cap-nav-dd *', '^🌐 ?Télécharger la page HTML$');
  const bas = await p.evaluate(() => { const e = [...document.querySelectorAll('#cap-nav-dd *')].find(x => /^La page HTML enregistrée contient/.test(x.textContent.trim()));
    return e ? e.getBoundingClientRect().bottom : 520; });
  const menu = await G.bbox('#cap-nav-dd');
  await p.evaluate(() => { const l = document.getElementById('cap-nav-lvl'); if (l) l.style.visibility = 'hidden'; });   // bouton voisin coupé par le cadrage
  await G.marks(['#b-save-direct', '#fil-enr', '#fil-tel']);
  await G.shot('fil-4-8-enregistrer', { clip: { x: menu.x - 4, y: 0, width: G.W - menu.x + 4, height: bas + 8 } });
  await G.unmark(); await p.evaluate(() => { const l = document.getElementById('cap-nav-lvl'); if (l) l.style.visibility = ''; }); await G.esc(); await p.mouse.click(800, 880); await wait(200);
};
