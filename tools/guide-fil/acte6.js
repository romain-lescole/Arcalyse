'use strict';
const path = require('path');

/**
 * 🧵 Fil rouge, épilogue : « Aller plus loin » — un script court dans la 📜 console (fonctions sans description d'IFE, en tableau
 * et en fichier CSV), puis le modèle SysML v2 VehiculeDemo ouvert dans Arcalyse (vue générale calculée et panneau de détail).
 * Passe en dernier : charge lui-même les modèles dont il a besoin. Images : docs/guide/img/fil-6-*.png.
 * @param {object} G - Boîte à outils des captures (tools/guide-captures.js)
 */
module.exports = async G => {
  /** Masque les messages passagers (notifications, toasts). */
  const calme = () => G.p.evaluate(() => document.querySelectorAll('#cap-watch-flash, .cap-toast, #cap-toast').forEach(n => { n.style.display = 'none'; }));

  /* ——— 6.1 Un script court : fonctions sans description, tableau et CSV (modèle IFE rechargé : d'autres parties ont pu le remplacer) ——— */
  await G.autreModele(G.MODEL);
  let p = G.p;
  await G.view('home'); await G.top();
  await p.evaluate(() => {
    capScrToggle(true);
    document.getElementById('scr-code').value = [
      '// Fonctions sans description : fichier CSV, puis tableau',
      "const sans = model.elements({ type: 'AbstractFunction',",
      "  where: f => !f.isSkeleton && !f.description.trim() });",
      'const lignes = sans.map(f => ({ couche: f.layer, fonction: f, parent: f.owner }));',
      "out.file('fonctions-sans-description.csv', out.csv(lignes));",
      'out.table(lignes, null, { title: `${lignes.length} fonctions sans description` });'].join('\n');
    _capScr.choix = ''; capScrExecuter();
  });
  await p.waitForFunction(() => !_capScr.enCours, null, { timeout: 60000 }); await G.wait(600);
  await p.evaluate(() => { const c = document.getElementById('scr-code'); c.scrollTop = 0; c.scrollLeft = 0; c.blur(); });
  await G.top(); await calme();
  if (!(await p.evaluate(() => /\d+ fonctions sans description/.test(document.querySelector('#cap-scripts')?.innerText || '')))) G.errs.push('fil-6-1 : le script n\'a pas produit son tableau');
  await G.shot('fil-6-1-script', { sel: '#cap-scripts', pad: 0 });
  await p.evaluate(() => capScrToggle(false));

  /* ——— 6.2 Autres formats : le modèle SysML v2 VehiculeDemo, vue générale calculée et fiche d'un élément ——— */
  await G.autreModele(path.join(G.ROOT, 'tests', 'models', 'VehiculeDemo.sysml'));
  p = G.p;
  await G.view('diag'); await G.wait(800);
  await p.evaluate(() => { const v = capSyVuesListe().find(x => x.genre === 'generale') || capSyVuesListe()[0]; capSyVueOuvrir(v.cle); });
  await G.wait(1500);
  await p.click('#cdg-sy [data-syzoom="1"]').catch(() => {}); await G.wait(800);   // taille réelle : texte lisible, haut de la vue
  // Clic sur la partie « vehicule : Vehicule » : son panneau de détail s'ouvre à droite
  const forme = p.locator('#cdg-sy svg text', { hasText: /vehicule\s*:\s*Vehicule/ }).first();
  if (await forme.count()) { await forme.click(); await G.wait(1200); }
  else G.errs.push('fil-6-2 : forme « vehicule : Vehicule » introuvable');
  await calme(); await G.top();
  await G.marks(['#cdg-liste', '#cdg-sy', '#cap-detail'], 'tl');   // vues calculées par genre · vue ouverte · fiche de l'élément cliqué
  await G.shot('fil-6-2-sysml');
  await G.unmark();
};
