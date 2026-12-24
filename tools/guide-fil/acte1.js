'use strict';
const path = require('path'), fs = require('fs'), zlib = require('zlib'), os = require('os');

/**
 * 🧵 Fil rouge, acte 1 : « Ouvrir et s'orienter » — ouverture du projet IFE par dépôt du .capella et du .aird sur l'écran d'accueil,
 * lecture de l'accueil du projet (en-tête, carte 💚 Santé), tâches « Que voulez-vous faire ? », recherche Ctrl+K, menu ❓ Aide.
 * Images : docs/guide/img/fil-1-*.png / .gif.
 * @param {object} G - Boîte à outils des captures (tools/guide-captures.js)
 */
module.exports = async G => {
  const p = G.p;
  /** Masque les messages passagers (notifications, toasts). */
  const calme = () => p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));

  /* ——— 1.1 Ouvrir le projet : dépôt du dossier du projet (.capella + .aird) sur l'écran d'accueil (page neuve, fenêtre réduite pour un GIF lisible).
   * Un dossier ne peut pas être glissé par des événements synthétiques : le glisser est simulé (DragEvent portant les deux fichiers, pour
   * l'écran d'accueil qui s'éclaire), puis le dépôt appelle capProjectFromFiles, comme le fait un dossier déposé (capProjectScanDir, 54).
   * Le dépôt des deux fichiers seuls passe par un autre chemin, où l'en-tête de l'accueil peut s'afficher avant la lecture du .aird. ——— */
  const dos = fs.mkdtempSync(path.join(os.tmpdir(), 'fil1-projet-'));   // dossier temporaire (TMPDIR)
  const aird = path.join(dos, 'In-Flight_Entertainment_System.aird');
  fs.writeFileSync(aird, zlib.gunzipSync(fs.readFileSync(G.AIRD_GZ)));
  const LW = 900, LH = 660;
  await p.goto('file://' + path.join(G.ROOT, 'dist', 'arcalyse-fr.html').replace(/\\/g, '/'));
  await p.evaluate(() => applyTheme('light'));
  await p.setViewportSize({ width: LW, height: LH }); await G.wait(800);
  // Fichiers du dossier : pris par un champ caché (sans écouteur), portés par les événements DragEvent synthétiques
  await p.evaluate(() => {
    const i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.id = 'guide-fichiers'; i.style.display = 'none'; document.body.appendChild(i);
  });
  await p.setInputFiles('#guide-fichiers', [G.MODEL, aird]);
  /** Envoie un événement de glisser (portant les deux fichiers) à l'élément situé sous le point. */
  const glisse = (type, pt) => p.evaluate(([type, x, y]) => {
    if (!window._guideDt) { const d = new DataTransfer(); for (const f of document.getElementById('guide-fichiers').files) d.items.add(f); window._guideDt = d; }
    const t = document.elementFromPoint(x, y) || document.body;
    t.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, dataTransfer: window._guideDt }));
  }, [type, pt.x, pt.y]);
  /** Vignette des fichiers glissés, qui suit le pointeur (comme celle du système pendant un glisser-déposer). */
  const fantome = montrer => p.evaluate(montrer => {
    let g = document.getElementById('guide-fantome');
    if (!montrer) { g?.remove(); return; }
    g = document.createElement('div'); g.id = 'guide-fantome';
    g.innerHTML = '<div><b>📁 In-Flight_Entertainment_System</b></div><div>📄 In-Flight_Entertainment_System.capella</div><div>📄 In-Flight_Entertainment_System.aird</div>';
    Object.assign(g.style, { position: 'fixed', left: '-400px', top: '0', zIndex: 2147483646, pointerEvents: 'none', padding: '6px 10px', borderRadius: '6px',
      background: 'rgba(255,255,255,.92)', border: '1px solid #8aa4c8', boxShadow: '0 3px 10px rgba(0,0,0,.25)', font: '12px/1.5 Arial,sans-serif', color: '#1b2a3a' });
    document.body.appendChild(g);
    document.addEventListener('mousemove', e => { g.style.left = (e.clientX + 16) + 'px'; g.style.top = (e.clientY + 14) + 'px'; }, true);
  }, montrer);
  await G.vers({ x: 2, y: 250 });
  await G.film('fil-1-1-ouvrir', { clip: { x: 0, y: 0, width: LW, height: LH }, largeur: LW, partie: 'fil1' }, async () => {
    await fantome(true);
    await G.vers({ x: 30, y: 260 }); await glisse('dragenter', { x: 30, y: 260 });
    for (const pt of [{ x: 200, y: 300 }, { x: 380, y: 330 }, { x: 450, y: 340 }]) { await G.vers(pt, { pas: 12 }); await glisse('dragover', pt); }
    await G.wait(1000);
    await fantome(false);
    await p.evaluate(() => {   // dépôt du dossier : même suite que capProjectScanDir
      document.getElementById('cap-drop-zone').classList.remove('cw-drag');
      const fs = [...document.getElementById('guide-fichiers').files];
      capProjectFromFiles(fs.map(f => ({ nom: f.name, chemin: f.name, lire: () => Promise.resolve(f), h: null })), async c => fs.find(f => f.name === c) || null);
    });
    await p.waitForFunction(() => typeof capLoaded !== 'undefined' && capLoaded, null, { timeout: 180000 });
    await p.waitForFunction(() => typeof capDiagPrets === 'function' && _capDiag.texteAird && capDiagPrets() && capDiagReps().length > 10, null, { timeout: 60000, polling: 500 });   // .aird lu à la demande
    await G.wait(600); await calme(); await G.top();
    await G.vers({ x: 300, y: 200 }, { pas: 15 }); await G.wait(1500);
  });
  if (!(await p.evaluate(() => /\.aird/.test(document.querySelector('#cap-view-home .hm-head')?.innerText || '')))) G.errs.push('fil-1-1 : l\'accueil ne montre pas le .aird chargé');
  await G.sansCurseur();
  fs.rmSync(dos, { recursive: true, force: true });
  await p.setViewportSize({ width: G.W, height: G.H }); await G.wait(600);
  await G.view('home'); await calme(); await G.top(); await G.wait(800);

  /* ——— 1.2 Lire l'accueil : en-tête du projet, puis carte 💚 Santé ——— */
  /** Pose des pastilles numérotées à côté des éléments (hors du texte) : `ou` = 'r' à droite, 'l' à gauche, 't' au-dessus,
   * 'marge' dans la marge gauche du conteneur `m`, à la hauteur de l'élément ; `txt` : se placer d'après l'étendue du texte (élément en bloc) ; `dx` : décalage.
   * @param {Array<{s:string, ou:string, m?:string, txt?:boolean, dx?:number}>} items - Éléments à repérer, numérotés dans l'ordre
   */
  const reperes = items => p.evaluate(items => {
    document.querySelectorAll('.guide-mark').forEach(x => x.remove());
    items.forEach((it, i) => {
      const e = document.querySelector(it.s); if (!e) return;
      let r = e.getBoundingClientRect(); if (it.txt) { const g = document.createRange(); g.selectNodeContents(e); r = g.getBoundingClientRect(); } if (!r.width) return;
      let x = it.ou === 'r' ? r.right + 12 : it.ou === 'l' ? r.left - 12 : r.left + r.width / 2, y = it.ou === 't' ? r.top - 10 : r.top + r.height / 2;
      if (it.ou === 'marge') x = document.querySelector(it.m).getBoundingClientRect().left - 13;
      x += it.dx || 0;
      const m = document.createElement('div'); m.className = 'guide-mark'; m.textContent = i + 1;
      Object.assign(m.style, { position: 'fixed', left: (x - 9) + 'px', top: (y - 9) + 'px', zIndex: 2147483647, width: '18px', height: '18px', borderRadius: '50%',
        background: '#d62828', color: '#fff', font: 'bold 11px/18px Arial,sans-serif', textAlign: 'center', boxShadow: '0 0 0 2px #fff, 0 1px 3px rgba(0,0,0,.5)', pointerEvents: 'none' });
      document.body.appendChild(m);
    });
  }, items);
  const H = '#cap-view-home .hm-head';
  await reperes([{ s: H + ' .hm-head-t .ana-dim', ou: 'r' }, { s: H + ' .hm-case:nth-child(2) .hm-case-l', ou: 'r', txt: true }, { s: H + ' .hm-case:nth-child(3) .hm-case-l', ou: 'r', txt: true },
    { s: H + ' .hm-chips', ou: 'r' }, { s: H + ' .hm-vides', ou: 'marge', m: H, dx: 11 }]);
  await G.shot('fil-1-2-entete', { sel: H, pad: 12 });
  await G.unmark();
  const C = '#cap-view-home [data-carte="sante"]';
  await p.evaluate(C => { const c = document.querySelector(C); c.scrollIntoView({ block: 'center' });
    const b = [...c.querySelectorAll('.ana-dim span')].find(s => /bloquant/.test(s.textContent)); if (b) b.id = 'guide-bloq'; }, C);
  await G.wait(400);
  await reperes([{ s: C + ' .sante-score', ou: 'marge', m: C }, { s: '#guide-bloq', ou: 't' }, { s: C + ' .sante-layer:first-child', ou: 'marge', m: C }, { s: C + ' [data-nav="ana:sante"]', ou: 'marge', m: C }]);
  await p.evaluate(C => document.querySelectorAll('#cap-view-home .hm-card').forEach(c => { if (!c.matches(C)) c.style.visibility = 'hidden'; }), C);   // cartes voisines masquées
  await G.shot('fil-1-2-sante', { sel: C, pad: 26 });
  await p.evaluate(() => document.querySelectorAll('#cap-view-home .hm-card').forEach(c => { c.style.visibility = ''; }));
  await G.unmark(); await G.top();

  /* ——— 1.3 « Que voulez-vous faire ? » ——— */
  await G.shot('fil-1-3-taches', { sel: '#cap-view-home .hm-taches', pad: 8 });

  /* ——— 1.4 Trouver un élément : Ctrl+K, « media server », le composant logique, Entrée ——— */
  /** Affiche brièvement la touche pressée (le clavier ne se voit pas dans un GIF), puis la presse. */
  const touche = async (lib, k) => {
    await p.evaluate(lib => { const t = document.createElement('div'); t.className = 'guide-touche'; t.textContent = '⌨ ' + lib;
      Object.assign(t.style, { position: 'fixed', left: '1240px', top: '470px', zIndex: 2147483647, pointerEvents: 'none', padding: '6px 14px', borderRadius: '8px',
        background: '#1b2a3a', color: '#fff', font: 'bold 15px/1.4 Arial,sans-serif', boxShadow: '0 3px 10px rgba(0,0,0,.3)' });
      document.body.appendChild(t); setTimeout(() => t.remove(), 1100); }, lib);
    await G.wait(350); await p.keyboard.press(k); await G.wait(900);
  };
  await G.vers({ x: 1000, y: 300 });
  await G.film('fil-1-4-ctrl-k', { clip: { x: 790, y: 0, width: 810, height: 540 }, largeur: 810, partie: 'fil1' }, async () => {
    await touche('Ctrl+K', 'Control+K');
    await G.tape('media server'); await G.wait(1000);
    await touche('↓', 'ArrowDown');
    await touche('Entrée', 'Enter');
    await G.wait(1500);
  });
  await G.sansCurseur();
  await p.evaluate(() => document.querySelectorAll('.guide-touche').forEach(n => n.remove()));
  if (!(await p.evaluate(() => /LogicalComponent[\s\S]*Media Server/.test(document.querySelector('#cap-detail')?.innerText || '')))) G.errs.push('fil-1-4 : fiche du composant logique Media Server non ouverte');

  /* ——— 1.5 Se faire guider : ❓ Aide › 🎯 Visite de cette vue ——— */
  await p.evaluate(() => { const d = document.getElementById('cap-detail'); if (d) d.style.display = 'none'; });
  await G.view('home'); await G.top();
  await p.click('#b-help'); await G.wait(400);
  await G.marks(['#cap-nav-dd [data-act="tourview"]'], 'l');
  await G.shot('fil-1-5-aide', { sel: ['#b-help', '#cap-nav-dd'], pad: 22 });
  await G.unmark();
  await p.click('#cap-nav-dd [data-act="tourview"]'); await G.wait(800);
  await p.click('#cap-tour-pop button:has-text("Suivant")').catch(() => p.keyboard.press('ArrowRight')); await G.wait(900);
  await G.shot('fil-1-5-visite', { sel: ['#cap-tour-spot', '#cap-tour-pop'], pad: 30 });
  await G.esc(); await G.esc();
};
