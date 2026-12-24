'use strict';
/**
 * 🧵 Fil rouge, acte 5 : « Une semaine plus tard ». L'équipe livre une version B d'IFE, fabriquée ici à la volée (rien n'est
 * écrit sur le disque, comme tests/suivi.js et tests/avant-apres.js) :
 * - .capella : PF8 renommée « Distribute Audio Stream », décrite et allouée à Streaming Server (PA) ;
 * - .aird : sur « [LAB] IFE System - All Components, CEs », Cabin Screen retiré (avec son lien) et Seat TV remonté à sa place.
 * Étapes : 5.1 🔄 nouvelle version détectée et appliquée (GIF), 5.2 ⚖ notes de version, 5.3 ⇄ Avant / après en ◐ fondu (GIF),
 * 5.4 💬 Revue › 🔁 Vérifier (commentaire sur PF8), 5.5 📐 écarts « ▲ » du tableau de bord « Revue de jalon ».
 */
const fs = require('fs'), zlib = require('zlib');

/** Diagramme modifié dans la version B (celui de l'acte 2). */
const LAB = '[LAB] IFE System - All Components, CEs';
/** Identifiants de PF8 et de Streaming Server (PA) dans l'exemple IFE. */
const PF8 = '29c4014e-7db7-4660-9f3e-e0a8a37e0090', SS = '3f745bea-11ae-4b8c-8a06-930f2391565e';

/**
 * .capella de la version B : PF8 renommée, décrite, et allouée à Streaming Server.
 * @param {string} t - Texte du .capella d'IFE
 * @returns {string} Texte de la version B
 */
function capellaB(t) {
  const a0 = `id="${PF8}" name="PF8">`;
  if (!t.includes(a0)) throw new Error('acte 5 : PF8 introuvable dans le modèle');
  t = t.replace(a0, `id="${PF8}" name="Distribute Audio Stream"\n                description="Distributes the decoded audio stream to the seat audio outputs.">`);
  const a = t.indexOf(`id="${SS}" name="Streaming Server"`), b = t.indexOf('>', a) + 1;
  if (a < 0) throw new Error('acte 5 : Streaming Server introuvable dans le modèle');
  return t.slice(0, b) + '\n                  <ownedFunctionalAllocation xsi:type="org.polarsys.capella.core.data.fa:ComponentFunctionalAllocation"' +
    `\n                      id="b7e1c9a2-5d4f-4e3a-9c1b-8a2f6d0e4b17" targetElement="#${PF8}"\n                      sourceElement="#${SS}"/>` + t.slice(b);
}

/**
 * .aird de la version B : sur le diagramme LAB, la forme Cabin Screen est retirée (avec les liens de ses ports) et le conteneur
 * Seat TV remonte à sa place (y = 14).
 * @param {string} aird - Texte du .aird d'IFE
 * @returns {string} Texte de la version B
 */
function airdB(aird) {
  const i0 = aird.indexOf('name="' + LAB + '"');
  const rep = aird.slice(aird.lastIndexOf('<ownedRepresentationDescriptors', i0), aird.indexOf('>', i0));
  const uid = (rep.match(/repPath="#([^"]+)"/) || [])[1];
  const debut = aird.indexOf('<data xmi:type="notation:Diagram"', aird.indexOf(`uid="${uid}"`)), finD = aird.indexOf('</data>', debut);
  const seg = aird.slice(debut, finD);
  /** Nom de l'élément Sirius d'un nœud GMF. @param {string} el - uid @returns {string} */
  const nomDe = el => { const u = aird.indexOf(`uid="${el}"`), s = aird.slice(aird.lastIndexOf('<', u), aird.indexOf('>', u)); return (s.match(/ name="([^"]*)"/) || [])[1]; };
  /** Fin d'un nœud <children> (imbrication comprise). @param {number} q - Début @returns {number} */
  const fin = q => { let d = 0; const t = /<(\/?)children\b[^>]*?(\/?)>/g; t.lastIndex = q; let x;
    while ((x = t.exec(aird))) { if (x[1]) { d--; if (d === 0) return x.index + x[0].length; } else if (!x[2]) d++; else if (d === 0) return x.index + x[0].length; } return -1; };
  const re = /<children xmi:type="notation:Node" xmi:id="([^"]+)" type="(\d+)" element="([^"]+)"/g, n = []; let m;
  while ((m = re.exec(seg))) n.push({ pos: debut + m.index, nom: nomDe(m[3]) });
  const retire = n.find(x => x.nom === 'Cabin Screen'), bouge = n.find(x => x.nom === 'Seat TV');
  if (!retire || !bouge) throw new Error('acte 5 : formes Cabin Screen / Seat TV introuvables sur ' + LAB);
  const sR = aird.slice(retire.pos, fin(retire.pos)), ids = new Set([...sR.matchAll(/xmi:id="([^"]+)"/g)].map(x => x[1]));
  const edits = [{ p: retire.pos, l: sR.length, t: '' }];
  const reE = /<edges\b[^>]*source="([^"]+)" target="([^"]+)"[^>]*>[\s\S]*?<\/edges>/g; let e;
  while ((e = reE.exec(seg))) if (ids.has(e[1]) || ids.has(e[2])) edits.push({ p: debut + e.index, l: e[0].length, t: '' });
  const sB = aird.slice(bouge.pos, fin(bouge.pos)), k = sB.lastIndexOf('<layoutConstraint'), b = sB.slice(k, sB.indexOf('/>', k) + 2);
  edits.push({ p: bouge.pos + k, l: b.length, t: b.replace(/ y="(-?\d+)"/, ' y="14"') });
  edits.sort((x, y) => y.p - x.p);
  let out = aird; for (const x of edits) out = out.slice(0, x.p) + x.t + out.slice(x.p + x.l);
  return out;
}

module.exports = async G => {
  const p = G.p;
  /** Messages passagers masqués (avant une capture fixe). */
  const calme = () => p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));

  // ── Préparation (version A affichée) : état propre du suivi et des comparaisons, commentaire de l'acte 4, relevé du tableau de bord
  await p.evaluate(([pf8]) => {
    window._capDlgAuto = 'ok';
    capRevToggle(false); if (_capAv.ouvert) capAvFermer();
    Object.assign(_capWatch, { pending: null, dismissed: false, state: '', busy: false }); capWatchNote(false);
    capDiffDoc = null; capDiffLu = null; capDiffSwap = false; _capWatch.diffDoc = null; _capAnaCache.diff = null;
    _capAv.manuel = null; _capDg.manuel = false;
    // 💬 Commentaire de l'acte 4 sur PF8 (créé s'il manque, rouvert s'il a été clos)
    let c = _capRev.comments.find(x => /Fonction non allouée/.test(x.text || '') && (x.targets || []).some(t => t.id === pf8));
    if (!c) { const now = new Date().toISOString();
      c = { title: '', text: 'Fonction non allouée, nom à revoir', crit: 'major', cat: 'error', status: 'open', author: _capRev.me || '', due: '', assignees: ['Équipe PA'], tags: [],
        targets: [capRevTarget(pf8, '')], diag: null, id: capRevUid(), num: ++_capRev.seq, created: now, updated: now, model: capCurrentFileName || '',
        project: capRevProjectId(), view: '', replies: [] };
      _capRev.comments.push(c); }
    c.status = 'open'; delete c.verif; capRevSave(c.id);
    // 📐 Page « Revue de jalon » (créée s'il manque), sur tout le modèle (l'écart avec la version précédente n'est pas montré sous une portée),
    // avec la jauge du taux d'allocation des fonctions PA
    if (!capDashStore || !capDashStore.list) capDashStore = { cur: '', list: [] };
    let d = capDashStore.list.find(x => /Revue de jalon/.test(x.name || ''));
    if (!d) { d = capDashModele('jalon'); capDashStore.list.push(d); }
    delete d.portee; capDashStore.cur = d.id;
    // l'écart « ▲ » s'affiche sous un indicateur chiffré (pas sous une jauge) : taux d'allocation des fonctions PA et taux
    // d'éléments décrits en chiffres, et l'évolution du premier d'une version à l'autre
    if (!d.widgets.some(w => w.m === 'fn.PA.alloc' && w.v === 'kpi')) {
      const i = d.widgets.findIndex(w => w.m === 'sante.pts'), at = i >= 0 ? i + 1 : d.widgets.length;
      d.widgets.splice(at, 0, { id: capDashUid(), m: 'fn.PA.alloc', v: 'kpi', w: 1, h: 1, obj: { bon: 100, moyen: 80 } },
        { id: capDashUid(), m: 'mdl.descpct', v: 'kpi', w: 1, h: 1, obj: { bon: 80, moyen: 50 } },
        { id: capDashUid(), m: 'fn.PA.alloc', v: 'trend', w: 2, h: 2, obj: { bon: 100, moyen: 80 } });
    }
    capDashSave();
  }, [PF8]);
  await G.view('dashboard');   // relevé des indicateurs de la version A (📈 historique)
  await p.waitForFunction(() => { const c = capDashCleVersion(); return capDashHisto().some(e => e.cle === c && e.v['fn.PA.alloc'] != null); }, null, { timeout: 120000 });

  // Version B, fabriquée à la volée
  const capA = fs.readFileSync(G.MODEL, 'utf8'), airdA = zlib.gunzipSync(fs.readFileSync(G.AIRD_GZ)).toString('utf8');
  const capB = capellaB(capA), aB = airdB(airdA);

  // ── 5.1 🔄 Nouvelle version détectée, vue 💚 Santé & contrôles filtrée sur « feuilles non allouées » : notification,
  // ✔ Mettre à jour, vue gardée (filtre compris) et recalculée
  await p.setViewportSize({ width: 1000, height: 620 }); await G.wait(400);
  try {
    await G.view('ana:sante'); await G.wait(1500);
    const onglet = p.locator('#cap-view-analyses button', { hasText: 'Contrôles × couches' }).first();
    if (await onglet.count()) { await onglet.click(); await G.wait(800); }
    await p.evaluate(() => { const c = document.querySelector('#cap-view-analyses [data-svue=""]'); if (c) c.click(); });
    // filtre de la colonne « Contrôle » du premier tableau
    const col = await p.evaluate(() => { const t = document.querySelector('#cap-view-analyses table'); const th = [...t.querySelectorAll('thead tr:first-child th')];
      return th.findIndex(x => /^\s*contr[ôo]le\s*$/i.test(x.textContent)); });
    await p.locator('#cap-view-analyses table').first().locator('thead input').nth(Math.max(0, col)).fill('feuilles non allou'); await G.wait(800);
    await G.top(); await calme();
    // Le .capella et le .aird ont été enregistrés dans Capella : accès direct simulé aux deux fichiers
    await p.evaluate(([c, a]) => {
      const fc = new File([c], 'In-Flight_Entertainment_System.capella', { lastModified: Date.now() + 5000 });
      const fa = new File([a], 'In-Flight_Entertainment_System.aird', { lastModified: Date.now() + 5000 });
      _capWatch.handle = { getFile: async () => fc }; _capDiag.poignee = { getFile: async () => fa };
    }, [capB, aB]);
    await p.evaluate(() => { const r = [...document.querySelectorAll('#cap-view-analyses table tbody tr')].find(x => /feuilles non allou/i.test(x.textContent));
      if (r) { r.id = 'guide-ligne'; const td = r.querySelectorAll('td'); td[td.length - 3] && (td[td.length - 3].id = 'guide-pa'); } });
    await G.film('fil-5-1-nouvelle-version', { clip: { x: 0, y: 40, width: 1000, height: 580 }, largeur: 900, partie: 'fil5' }, async () => {
      await G.vers('#guide-pa'); await G.wait(900);
      await p.evaluate(() => capWatchCheck(false));   // détection (automatique ou 🔍 Vérifier maintenant)
      await p.waitForSelector('#cap-watch-note [data-cw="apply"]', { state: 'visible' }); await G.wait(1800);
      await G.clic('#cap-watch-note [data-cw="apply"]');
      await p.waitForFunction(() => !_capWatch.pending, null, { timeout: 60000 });
      await p.waitForFunction(n => _capDiag.texteAird.length === n, aB.length, { timeout: 60000 });
      await G.wait(1200);
      await p.evaluate(() => { const r = [...document.querySelectorAll('#cap-view-analyses table tbody tr')].find(x => /feuilles non allou/i.test(x.textContent));
        if (r) { const td = r.querySelectorAll('td'); td[td.length - 3] && (td[td.length - 3].id = 'guide-pa'); } });
      await G.vers('#guide-pa'); await G.wait(2200);
    });
    await G.sansCurseur();
  } finally { await p.setViewportSize({ width: G.W, height: G.H }); await G.wait(400); }
  const etat = await p.evaluate(() => ({ nom: (capGetElementById_('29c4014e-7db7-4660-9f3e-e0a8a37e0090') || { attrs: {} }).attrs.name, avant: !!capAvRef(), aird: _capDiag.texteAird.length }));
  if (etat.nom !== 'Distribute Audio Stream') G.errs.push('fil5 : mise à jour non appliquée (' + etat.nom + ')');
  if (!etat.avant) G.errs.push('fil5 : pas de version d\'avant pour ⇄ Avant / après');

  // ── 5.2 ⚖ Comparaison de versions : notes de version, 📋 Copier
  await calme(); await G.view('ana:diff'); await G.top(); await G.wait(800);
  await p.locator('#cap-view-analyses [data-pre="notes"]').first().click(); await G.wait(800);
  await p.click('#dr-copy').catch(() => {}); await G.wait(700); await calme();
  await G.marks(['#cap-view-analyses .ana-diff-head', '#cap-view-analyses [data-pre="notes"]', '#dr-copy']);
  const bas = await p.evaluate(() => { const l = [...document.querySelectorAll('#cap-view-analyses .dr-line')].filter(e => e.getBoundingClientRect().height);
    return Math.max(...l.map(e => e.getBoundingClientRect().bottom), 420); });
  const haut = await p.evaluate(() => document.querySelector('#cap-view-analyses .ana-diff-head').getBoundingClientRect().top);
  await G.shot('fil-5-2-notes-version', { clip: { x: 0, y: Math.max(0, haut - 10), width: G.W, height: Math.min(G.H, bas + 16) - Math.max(0, haut - 10) } });
  await G.unmark();

  // ── 5.3 ⇄ Avant / après sur le diagramme LAB : ◐ fondu, curseur glissé d'Après à Avant puis retour
  await p.setViewportSize({ width: 1250, height: 700 }); await G.wait(400);
  try {
    await G.view('diag');
    await p.evaluate(n => { const r = capDiagReps().find(x => x.nom === n); capDiagOuvrirUid(r.uid); }, LAB); await G.wait(2000);
    await p.click('#cdg-avap'); await G.wait(1500);
    await p.evaluate(() => { _capAv.mode = 'fondu'; _capAv.t = 100; _capAv.surb = true; capAvBarre(capAvRef()); capAvAppliquer();
      _capAv.vb = { x: 0, y: -5, w: 660, h: 600 }; capAvVue(); });
    await G.wait(800);
    const ec = await p.evaluate(() => _capAv.ecarts.filter(e => !e.suit).map(e => [...e.genres][0] + ':' + e.nom));
    if (ec.length !== 2) G.errs.push('fil5 : écarts du diagramme inattendus ' + JSON.stringify(ec));
    const r = await G.bbox('#cav-t');
    const gauche = { x: r.x + 8, y: r.y + r.height / 2 }, droite = { x: r.x + r.width - 8, y: r.y + r.height / 2 };
    await G.film('fil-5-3-avant-apres', { clip: { x: 349, y: 82, width: 900, height: 618 }, largeur: 900, partie: 'fil5' }, async () => {
      await G.wait(600);
      await G.vers(droite); await G.wait(500);
      await p.mouse.down(); await G.wait(300);
      await G.vers(gauche, { pas: 45 }); await G.wait(1400);
      await G.vers(droite, { pas: 45 }); await p.mouse.up(); await G.wait(1400);
    });
    await G.sansCurseur();
    await p.evaluate(() => capAvFermer()); await G.wait(300);
  } finally { await p.setViewportSize({ width: G.W, height: G.H }); await G.wait(400); }

  // ── 5.4 💬 Revue › 🔁 Vérifier : le commentaire sur PF8 signalé (élément modifié), puis ✔ Valider
  await p.evaluate(() => capRevToggle(true, 'check')); await G.wait(800); await calme();
  const carte = await p.evaluate(() => { const c = [...document.querySelectorAll('#crv-panel .crv-card')].find(x => /Fonction non allouée/.test(x.textContent));
    if (!c) return false; c.id = 'guide-carte'; const v = [...c.querySelectorAll('button')].find(b => /Valider/.test(b.textContent)); if (v) v.id = 'guide-valider'; return true; });
  if (!carte) G.errs.push('fil5 : commentaire sur PF8 absent de 🔁 Vérifier');
  await G.marks(['#guide-carte', '#guide-valider']);
  const pan = await G.bbox('#crv-panel'), fc = await G.bbox('#guide-carte');
  await G.shot('fil-5-4-verifier', { clip: { x: pan.x, y: pan.y, width: pan.width, height: Math.min(G.H, (fc ? fc.y + fc.height : pan.y + 420) + 14) - pan.y } });
  await G.unmark();
  await p.click('#guide-valider').catch(() => {}); await G.wait(600);
  await p.evaluate(() => capRevToggle(false)); await G.wait(300);

  // ── 5.5 📐 Tableau de bord « Revue de jalon » : écarts depuis la version précédente
  await G.view('dashboard'); await G.wait(800);
  await p.waitForFunction(() => document.querySelectorAll('#cap-view-dashboard .dash-delta').length >= 4, null, { timeout: 120000 }).catch(() => G.errs.push('fil5 : écarts ▲ absents du tableau de bord'));
  await G.wait(600); await calme(); await G.top();
  const sel = await p.evaluate(() => {
    const d = capDashStore.list.find(x => x.id === capDashStore.cur), q = w => `#cap-view-dashboard .dash-w[data-wid="${w.id}"]`;
    const kpi = d.widgets.filter(w => w.v === 'kpi' && ['fn.PA.alloc', 'mdl.descpct', 'sante.pts'].includes(w.m));
    const tuiles = d.widgets.filter(w => ['sante.score', 'mdl.descpct', 'sante.err', 'sante.pts', 'fn.PA.alloc'].includes(w.m)).map(q);
    return { deltas: kpi.map(w => q(w) + ' .dash-delta'), tuiles }; });
  await G.marks(sel.deltas, 'l');
  await G.shot('fil-5-5-ecarts', { sel: ['#cap-view-dashboard .dash-tabs', ...sel.tuiles], pad: 12 });
  await G.unmark();
};
