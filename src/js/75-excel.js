/* ═══════════════════════════════════════════════════════════════════════════
   ⬇ Excel natif (.xlsx) sans bibliothèque : classeur = ZIP (capZipBuild, 24) de feuilles XML
   (chaînes en ligne, nombres typés, en-tête en gras figé, filtre automatique, largeurs de colonnes).
   - Format des exports de tableaux : ⚙ Préférences › « Exports des tableaux : CSV / Excel / HTML »
     (`_capNav.xport`, bloc `cap-toolbar`) ; `capCsvDownload` (27) produit alors un .xlsx d'une feuille ou une page HTML
     autonome (`capHtmlTableDownload` : tri, recherche, impression).
   - 📁 Fichier › ⬇ Classeur Excel des analyses : un classeur, une feuille par analyse (`capXlsxClasseur`).
   ═══════════════════════════════════════════════════════════════════════════ */

/** Formats des exports de tableaux : [clé, libellé, description] (⚙ Préférences, fenêtre « Colonnes de l'export »). */
const CAP_EXPORT_FORMATS=[
  ['csv','CSV',_L('Point-virgule, UTF-8 : s\'ouvre dans Excel ou tout tableur.')],
  ['xlsx',_L('Excel (.xlsx)'),_L('Classeur d\'une feuille : en-tête en gras figé, filtres automatiques, largeurs de colonnes, nombres typés.')],
  ['html','HTML',_L('Page autonome à ouvrir dans un navigateur ou à joindre : tri par clic sur une colonne, largeur des colonnes réglable, champ de recherche, impression ; texte riche gardé (▤ Tableau).')],
  ['docx',_L('Word (.docx)'),_L('Document Word : tableau à bordures, ligne d\'en-tête répétée sur chaque page, page en paysage au-delà de 5 colonnes ; texte riche gardé (▤ Tableau).')]];
/** Formats reconnus (clés de CAP_EXPORT_FORMATS). */
const CAP_EXPORT_CLES=CAP_EXPORT_FORMATS.map(e=>e[0]);

/** Format courant des exports de tableaux. @returns {'csv'|'xlsx'|'html'|'docx'} */
function capExportFormat(){ const x=typeof _capNav!=='undefined'&&_capNav&&_capNav.xport; return CAP_EXPORT_CLES.includes(x)?x:'csv'; }

/** Libellé court d'un format d'export (« CSV », « Excel (.xlsx) », « HTML »). @param {string} [f] - Format (défaut : courant) @returns {string} */
function capExportFormatNom(f){ const x=CAP_EXPORT_FORMATS.find(e=>e[0]===(f||capExportFormat())); return x?x[1]:'CSV'; }

/** Choisit le format des exports de tableaux et met à jour les boutons affichés. @param {string} f - 'csv' | 'xlsx' | 'html' | 'docx' */
function capExportPoser(f){ _capNav.xport=CAP_EXPORT_CLES.includes(f)?f:'csv'; capNavSave(); capExportLibeller(document.body); }

/** Change de format pour les exports de tableaux (⚙ › menu : CSV → Excel → HTML → Word → CSV). */
function capExportToggle(){ const k=CAP_EXPORT_FORMATS.map(e=>e[0]); capExportPoser(k[(k.indexOf(capExportFormat())+1)%k.length]);
  capToast(_L('✔ Exports des tableaux en ')+capExportFormatNom()); }

/** Libellé d'un bouton d'export de tableau pour un format. @param {string} f - Format @returns {string} libellé */
function capExportLibelle(f){ return f==='xlsx'?_L('⬇ Excel'):f==='html'?_L('⬇ Tableau HTML'):f==='docx'?_L('⬇ Tableau Word'):_L('⬇ CSV'); }

/**
 * Libellés des boutons d'export selon le format choisi (⚙ Préférences › Exports, ou ▾ du bouton) : « ⬇ Excel », « ⬇ Tableau HTML »,
 * « ⬇ Tableau Word » ou « ⬇ CSV ». Boutons visés : ceux dont tout le texte est « ⬇ CSV » ou « ⬇ Excel », et ceux déjà renommés ici
 * (attribut data-xlbl : un bouton « ⬇ HTML » de rapport n'est jamais touché), sauf ceux marqués `data-csv-seul` (export toujours en CSV :
 * chaînes, console de scripts) ou `data-fmt-fixe` (format propre au bouton). Chacun reçoit à sa droite un petit ▾ qui choisit le format
 * sur place (capExportChoix). Appelée sur chaque rendu par l'observateur de 13 et par capExportPoser.
 * @param {Element} root - Zone à parcourir
 */
function capExportLibeller(root){
  if(!root||!root.querySelectorAll) return;
  let f; try{ f=capExportFormat(); }catch(e){ return; }
  const csv=_L('⬇ CSV'), xl=_L('⬇ Excel'), lbl=capExportLibelle(f), connus=new Set(CAP_EXPORT_CLES.map(capExportLibelle));
  const l=root.matches&&root.matches('button,.tbtn')?[root]:[]; l.push(...root.querySelectorAll('button,.tbtn'));
  l.forEach(b=>{ if(b.childElementCount||b.hasAttribute('data-csv-seul')||b.hasAttribute('data-fmt-fixe')||b.classList.contains('cap-xfmt')) return; const t=b.textContent.trim();
    const vise=t===csv||t===xl||(connus.has(t)&&b.hasAttribute('data-xlbl')); if(!vise) return;
    if(t!==lbl) b.textContent=lbl;
    if(!b.hasAttribute('data-xlbl')) b.setAttribute('data-xlbl','');
    const n=b.nextElementSibling; if(!(n&&n.classList.contains('cap-xfmt'))) capExportChoixBouton(b); });
}

/**
 * Petit bouton ▾ posé à droite d'un bouton d'export de tableau : choix du format sur place (sans passer par ⚙ Préférences).
 * @param {HTMLElement} b - Bouton d'export
 */
function capExportChoixBouton(b){
  const D=b.ownerDocument, x=D.createElement(b.tagName==='BUTTON'?'button':'div');
  x.className=(b.className||'cap-lf-btn')+' cap-xfmt'; if(x.tagName==='BUTTON') x.type='button';
  x.textContent='▾'; x.title=_L('Format de l\'export : CSV, Excel, page HTML ou Word (retenu pour tous les tableaux)');
  x.addEventListener('click', e=>{ e.stopPropagation(); capExportChoix(x, b); });
  b.after(x);
}

/**
 * Menu des formats d'export ouvert sous un ▾ : un clic choisit le format (retenu pour tous les exports de tableaux) et lance aussitôt
 * l'export du bouton.
 * @param {HTMLElement} ancre - Bouton ▾
 * @param {HTMLElement} b - Bouton d'export qu'il accompagne
 */
function capExportChoix(ancre, b){
  const D=ancre.ownerDocument, W=D.defaultView||window;
  D.getElementById('cap-xfmt-menu')?.remove();
  const m=D.createElement('div'); m.id='cap-xfmt-menu'; m.className='cap-xfmt-menu';
  const f=capExportFormat();
  m.innerHTML=`<div class="cdg-vdx-t">${_L('⬇ Exporter ce tableau en…')}</div>`+CAP_EXPORT_FORMATS.map(([k,l,t])=>`<button type="button" data-xf="${k}" title="${capEsc(t)}"${k===f?' class="cur"':''}>${k===f?'● ':'○ '}${capEsc(l)}</button>`).join('')+
    `<div class="cap-xfmt-n">${_L('Le format choisi est retenu pour tous les tableaux (⚙ Préférences › Exports).')}</div>`;
  D.body.appendChild(m);
  const r=ancre.getBoundingClientRect(), w=m.offsetWidth;
  m.style.left=Math.max(4, Math.min(r.right-w, W.innerWidth-w-4))+'px'; m.style.top=(r.bottom+3)+'px';
  const fermer=()=>{ m.remove(); D.removeEventListener('mousedown', dehors, true); };
  const dehors=e=>{ if(!m.contains(e.target)) fermer(); };
  D.addEventListener('mousedown', dehors, true);
  m.addEventListener('click', e=>{ const o=e.target.closest('[data-xf]'); if(!o) return; fermer(); capExportPoser(o.dataset.xf); b.click(); });
}

/** Lettre(s) de colonne Excel (0 → A, 25 → Z, 26 → AA). @param {number} i - Indice @returns {string} */
function capXlsxCol(i){ let s=''; i++; while(i>0){ const m=(i-1)%26; s=String.fromCharCode(65+m)+s; i=Math.floor((i-1)/26); } return s; }

/** Nom de feuille valide (31 caractères, sans []:*?/\\, unique). @param {string} n - Nom voulu @param {Set} used - Noms déjà pris @returns {string} */
function capXlsxSheetName(n, used){
  let b=String(n||'Feuille').replace(/[\[\]:*?/\\]/g,' ').replace(/\s+/g,' ').trim().slice(0,31)||'Feuille', s=b, k=2;
  while(used.has(s.toLowerCase())){ const suf=' ('+k+++')'; s=b.slice(0,31-suf.length)+suf; }
  used.add(s.toLowerCase()); return s;
}

/** Construit un classeur .xlsx.
 * @param {Array<{name:string, header:string[], rows:Array[]}>} sheets - Feuilles (cellules : texte, nombre, booléen, ou {v} de capCx)
 * @returns {Blob} Classeur
 */
function capXlsxBuild(sheets){
  const enc=new TextEncoder(), esc=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const used=new Set(), names=sheets.map(s=>capXlsxSheetName(s.name, used));
  const cell=(v,r,c,style)=>{ if(v&&typeof v==='object'&&'v' in v) v=v.v; if(v==null||v==='') return '';
    const ref=capXlsxCol(c)+(r+1), st=style?` s="${style}"`:'';
    if(typeof v==='number'&&isFinite(v)) return `<c r="${ref}"${st}><v>${v}</v></c>`;
    if(typeof v==='boolean') return `<c r="${ref}"${st} t="b"><v>${v?1:0}</v></c>`;
    const s=String(v); if(/^-?\d{1,15}(\.\d+)?$/.test(s)&&!/^0\d/.test(s)&&s.length<16) return `<c r="${ref}"${st}><v>${s}</v></c>`;
    return `<c r="${ref}"${st} t="inlineStr"><is><t xml:space="preserve">${esc(s.length>32000?s.slice(0,32000)+'…':s)}</t></is></c>`; };
  const sheetXml=sh=>{ const H=sh.header||[], R=sh.rows||[], nc=Math.max(H.length, ...R.map(r=>r.length), 1);
    const w=Array.from({length:nc},(_,c)=>Math.min(60, Math.max(8, ...[H[c], ...R.slice(0,500).map(r=>r[c])].map(v=>{ if(v&&typeof v==='object'&&'v' in v) v=v.v; return String(v==null?'':v).split('\n')[0].length+2; }))));
    const rows=[`<row r="1">${H.map((h,c)=>cell(h,0,c,1)).join('')}</row>`, ...R.map((r,i)=>`<row r="${i+2}">${r.map((v,c)=>cell(v,i+1,c,0)).join('')}</row>`)];
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${w.map((x,c)=>`<col min="${c+1}" max="${c+1}" width="${x}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.join('')}</sheetData><autoFilter ref="A1:${capXlsxCol(nc-1)}${R.length+1}"/></worksheet>`; };
  const files=[
    {name:'[Content_Types].xml', data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
    {name:'_rels/.rels', data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
    {name:'xl/workbook.xml', data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${esc(names[i])}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`},
    {name:'xl/_rels/workbook.xml.rels', data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
    {name:'xl/styles.xml', data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE7EEF7"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs></styleSheet>`},
    ...sheets.map((s,i)=>({name:`xl/worksheets/sheet${i+1}.xml`, data:sheetXml(s)}))];
  return capZipBuild(files.map(f=>({name:f.name, data:enc.encode(f.data)})));
}

/** Télécharge un classeur .xlsx. @param {string} name - Nom de fichier @param {Array} sheets - Feuilles (voir capXlsxBuild) */
function capXlsxDownload(name, sheets){ capDownloadBlob(new Blob([capXlsxBuild(sheets)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}), name.replace(/\.csv$/i,'')+(/\.xlsx$/i.test(name)?'':'.xlsx')); }

/**
 * ⬇ Tableau exporté en document Word (.docx), écrit sans bibliothèque : titre et sous-titre, tableau à bordures dont la ligne d'en-tête
 * se répète en haut de chaque page, largeurs de colonnes proportionnelles à celles de l'écran (ou égales), page en paysage au-delà de
 * 5 colonnes. Cellule : texte (retours à la ligne gardés) ou objet {html} (texte riche du ▤ Tableau, converti par capDocxHtml, 61).
 * @param {string} name - Nom du fichier (extension remplacée par .docx)
 * @param {string[]} header - En-têtes
 * @param {Array<Array<string|number|{html:string}>>} rows - Lignes
 * @param {{titre?:string, sous?:string, largeurs?:number[]}} [o] - Titre, sous-titre (défaut : nombre de lignes), largeurs relatives
 */
function capDocxTableDownload(name, header, rows, o){
  o=o||{};
  const x=s=>String(s==null?'':s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const run=(t, rp)=>`<w:r>${rp?`<w:rPr>${rp}</w:rPr>`:''}${String(t).split('\n').map((l,i)=>(i?'<w:br/>':'')+`<w:t xml:space="preserve">${x(l)}</w:t>`).join('')}</w:r>`;
  const par=(r, ppr)=>`<w:p>${ppr?`<w:pPr>${ppr}</w:pPr>`:''}${r}</w:p>`;
  const base=String(name||'tableau').replace(/\.(csv|xlsx|html?|docx)$/i,''), titre=o.titre||base;
  const pays=header.length>5, PW=pays?16838:11906, PH=pays?11906:16838, M=850, utile=PW-2*M;
  const lg=(o.largeurs&&o.largeurs.length===header.length?o.largeurs:header.map(()=>1)).map(v=>Math.max(1, +v||1)), tot=lg.reduce((a,b)=>a+b,0);
  const tw=lg.map(v=>Math.max(500, Math.round(utile*v/tot)));
  const L='w:val="single" w:sz="4" w:color="D0D7DE"', B=`<w:top ${L}/><w:left ${L}/><w:bottom ${L}/><w:right ${L}/><w:insideH ${L}/><w:insideV ${L}/>`;
  const cell=(v, i, ent)=>{ let c;
    if(v&&typeof v==='object'&&v.html!=null){ c=capDocxHtml(v.html, ''); if(!/<\/w:p>$/.test(c)) c+=par(''); }
    else c=par(run(v==null?'':v, ent?'<w:b/>':''), '<w:spacing w:after="0"/>');
    return `<w:tc><w:tcPr><w:tcW w:w="${tw[i]}" w:type="dxa"/>${ent?'<w:shd w:val="clear" w:color="auto" w:fill="F2F4F7"/>':''}</w:tcPr>${c}</w:tc>`; };
  const tbl=`<w:tbl><w:tblPr><w:tblW w:w="${tw.reduce((a,b)=>a+b,0)}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders>${B}</w:tblBorders>`+
    `<w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${tw.map(w=>`<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>`+
    `<w:tr><w:trPr><w:tblHeader/></w:trPr>${header.map((h,i)=>cell(h, i, true)).join('')}</w:tr>`+
    rows.map(r=>`<w:tr>${header.map((_,i)=>cell(r[i], i, false)).join('')}</w:tr>`).join('')+`</w:tbl>`;
  const projet=(typeof cap_xmlDoc!=='undefined'&&cap_xmlDoc&&cap_xmlDoc.documentElement&&cap_xmlDoc.documentElement.getAttribute('name'))||'';
  const sous=[o.sous||_L(`${rows.length} ligne(s), ${header.length} colonne(s)`), projet, typeof capCurrentFileName!=='undefined'?capCurrentFileName:'', new Date().toLocaleDateString('fr-FR')].filter(Boolean).join(' · ');
  const corps=par(run(titre, '<w:b/><w:sz w:val="32"/>'), '<w:spacing w:after="60"/>')+par(run(sous, '<w:color w:val="57606A"/>'), '<w:spacing w:after="160"/>')+tbl+par('');
  const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${corps}`+
    `<w:sectPr><w:pgSz w:w="${PW}" w:h="${PH}"${pays?' w:orient="landscape"':''}/><w:pgMar w:top="${M}" w:right="${M}" w:bottom="${M}" w:left="${M}" w:header="425" w:footer="425" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">`+
    `<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="18"/><w:szCs w:val="18"/><w:lang w:val="${CAP_LANG==='en'?'en-GB':'fr-FR'}"/></w:rPr></w:rPrDefault>`+
    `<w:pPrDefault><w:pPr><w:spacing w:after="40" w:line="252" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style></w:styles>`;
  const enc=new TextEncoder(), now=new Date().toISOString().replace(/\.\d+Z$/,'Z');
  const files=[
    {name:'[Content_Types].xml', data:enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">`+
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>`+
      `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>`+
      `<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>`+
      `<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`)},
    {name:'_rels/.rels', data:enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`+
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>`+
      `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`)},
    {name:'docProps/core.xml', data:enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">`+
      `<dc:title>${x(titre)}</dc:title><dc:creator>Arcalyse</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created></cp:coreProperties>`)},
    {name:'word/_rels/document.xml.rels', data:enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`+
      `<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`)},
    {name:'word/document.xml', data:enc.encode(doc)},
    {name:'word/styles.xml', data:enc.encode(styles)}];
  capDownloadBlob(new Blob([capZipBuild(files)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}), base+'.docx');
}

/** Classeur Excel de toutes les analyses : une feuille par sujet (éléments, fonctions, échanges, composants, liens, chaînes, exigences, statuts, contrôles). */
function capXlsxClasseur(){
  if(!capLoaded){ capAlert(_L('Chargez d\'abord un modèle.')); return; }
  const H=capAnaHuman, name=o=>o&&o.name||'', L=o=>o&&o.layer||'';
  const F=capComputeFunctions(), X=capComputeFunctionalExchanges(), CB=capComputeComponentBlocks(), CE=capComputeCompExchanges(), PL=capComputePhysLinks(), CH=capChainsData||(capChainsData=capComputeChains()), RQ=capComputeRequirements(), ST=capComputeStatus(), SA=capSanteCompute();
  const sheets=[
    {name:_L('Éléments'), header:[_L('Couche'),'Type',_L('Nom'),'ID',_L('Description')], rows:capAllElements.filter(capStEligible).map(e=>[e.layer, H(e.typeName), e.attrs.name, e.id, capHtmlToText(e.attrs.description||'')])},
    {name:_L('Fonctions'), header:[_L('Couche'),'N°',_L('Fonction'),_L('Feuille'),_L('Allocation'),_L('Allocataires'),_L('Réalise'),_L('Réalisée par'),_L('Description')], rows:F.list.map(f=>[f.layer, f.num, f.name, f.leaf?'✔':'', (CAP_FN_AK[capFnAllocKind(f)]||{}).l||'', f.alloc.map(name).join(' ; '), f.realizes.map(name).join(' ; '), f.realizedBy.map(name).join(' ; '), f.desc||''])},
    {name:_L('Functional Exchanges'), header:[_L('Couche'),'N°',_L('Échange'),_L('Source'),_L('Cible'),_L('Exchange Items'),_L('Catégories')], rows:X.list.map(x=>[x.layer, x.num, x.name, x.src.fnName, x.tgt.fnName, x.items.map(name).join(' ; '), capEcOf(x.id).map(name).join(' ; ')])},
    {name:_L('Composants'), header:[_L('Couche'),_L('Composant'),_L('Nature'),_L('Ports'),_L('Fonctions')], rows:CB.comps.map(c=>[c.layer, c.name, c.actor?_L('Acteur'):(c.nature||''), c.ports.length, F.list.filter(f=>f.alloc.some(a=>a.id===c.id)).length])},
    {name:_L('Component Exchanges'), header:[_L('Couche'),_L('Échange'),_L('Source'),_L('Cible'),_L('Sens'),_L('Functional Exchanges'),_L('Physical Links')], rows:CE.map(l=>[l.layer, l.linkName, l.src.pcName, l.tgt.pcName, l.dir, l.fes.map(name).join(' ; '), l.pls.map(name).join(' ; ')])},
    {name:_L('Physical Links'), header:[_L('Couche'),_L('Lien'),_L('Source'),_L('Cible'),_L('Component Exchanges')], rows:PL.map(l=>[l.layer, l.linkName, l.src.pcName, l.tgt.pcName, l.ces.map(name).join(' ; ')])},
    {name:_L('Chaînes'), header:[_L('Couche'),'Type',_L('Chaîne'),_L('Étapes'),_L('Échanges'),_L('Description')], rows:CH.map(c=>[c.layer, CAP_CHAIN_LABELS[c.type]||c.type, c.name, c.graph.nodes.length, c.graph.edges.length, c.desc||''])},
    {name:_L('Exigences'), header:['ID',_L('Exigence'),_L('Famille'),'Type',_L('Texte'),_L('Éléments liés')], rows:RQ.list.map(r=>[r.ident, r.name, r.src, r.kind, r.text, r.links.map(name).join(' ; ')])},
    {name:_L('Statut de revue'), header:[_L('Couche'),_L('Élément'),'Type',_L('Statut'),_L('Classe'),_L('Commentaire Capella')], rows:ST.list.map(e=>[e.layer, e.name, e.type, e.status, e.cls?(CAP_ST_CLS[e.cls]||{}).l||'':'', e.review])},
    {name:_L('Contrôles'), header:[_L('Vue'),_L('Contrôle'),_L('Gravité'),_L('Lignes'),...CAP_ANA_LAYERS], rows:SA.checks.map(c=>[(CAP_NAV_ITEMS.find(i=>i.k===c.view)||{}).l||c.view, c.title, (CAP_CHK_SEV.find(x=>x[0]===c.sev)||[])[2]||c.sev, c.n, ...CAP_ANA_LAYERS.map(l=>c.layers&&c.layers[l]!=null?c.layers[l]:'')])},
    {name:_L('Santé'), header:[_L('Indicateur'),_L('Valeur')], rows:[[_L('Score'),SA.score],[_L('Points à vérifier'),SA.points],[_L('Bloquants'),SA.bloquants],[_L('Éléments nommés'),SA.pop],...CAP_ANA_LAYERS.filter(l=>SA.couches[l]).map(l=>[_L(`Score ${l}`),SA.couches[l].score])]}];
  capXlsxDownload((capCurrentFileName||'modele').replace(/\.[^.]+$/,'')+_L('-analyses.xlsx'), sheets.filter(s=>s.rows.length));
  capToast(_L(`✔ Classeur Excel : ${sheets.filter(s=>s.rows.length).length} feuilles`));
}
