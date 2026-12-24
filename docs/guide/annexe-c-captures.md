<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [Annexe B — Formats d'export](annexe-b-exports.md)</sub>

# Annexe C — Régénérer les captures du guide

Le guide est découpé en un fichier par chapitre (`docs/guide/NN-*.md`, sommaire `docs/GUIDE-UTILISATION.md`). Ses captures sont rangées dans `docs/guide/img/` et produites automatiquement :

```
node build.js                     # assemble dist/arcalyse-fr.html
node tools/guide-captures.js      # toutes les captures → docs/guide/img/
node tools/guide-captures.js rm tableau   # seulement certaines parties
node tools/guide-captures.js --forcer     # réécrire aussi les captures inchangées
```

#### Captures inchangées gardées

**Seules les captures qui ont changé sont réécrites.** Pour chaque capture :

1. elle est d'abord prise dans un dossier provisoire ;
2. elle est allégée (PNG de 256 couleurs, avec ImageMagick) ;
3. elle est comparée à celle de `docs/guide/img/`. Si moins de 40 pixels diffèrent nettement, l'ancienne est gardée telle quelle. « Nettement » : écart de couleur au-delà de 15 %, pour ignorer le tramage de la palette.

Le script indique à la fin le nombre de captures nouvelles, changées et inchangées. Ainsi, régénérer le guide n'alourdit l'historique git que des images vraiment modifiées.

Les animations de l'interface sont figées pendant les captures, pour qu'un même écran donne toujours la même image.

Sans ImageMagick, les images ne sont pas allégées et sont comparées octet par octet.

#### Déroulement du script

Le script utilise Playwright et Chromium hors ligne :

- fenêtre 1600 × 900, thème Clair ;
- `CHROMIUM_PATH=…` pour un Chromium déjà installé.

Il charge `tests/models/In-Flight_Entertainment_System.capella` et son `.aird`. Il parcourt les vues, menus et fenêtres, et pose les repères numérotés. Il allège ensuite les images (PNG 256 couleurs, si ImageMagick est installé).

Les dernières parties remplacent le modèle d'exemple par un autre modèle de `tests/models/` :

| Partie | Modèle | Pour |
|---|---|---|
| `aida` | `AIDA.capella` | 🧾 Exigences, 🎛 Propriétés |
| `variantes` | `Vehicule-150.capella` | 🎚 Variantes |
| `reqif` | `reqif/ExigencesImages.reqifz` | 📑 ReqIF, ▤ Tableau en texte riche et préréglage ▦ ReqIF |
| `familles` | `VehiculeDemo.sysml` | 🃏 Cartes par famille et 📚 préréglages ▦ SysML v2 |
| `sysml` | `uml/Satellite-sysml1.xmi` | rapports sur mesure SysML et 📚 préréglages ▦ UML / SysML v1 |

#### 🧵 Fil rouge : captures et GIF animés

Les parties `fil1` à `fil6` produisent les images du [fil rouge « Revue d'IFE de A à Z »](fil-rouge-ife.md). Chaque acte est un module à part : `tools/guide-fil/acte1.js` à `acte6.js`.

- `fil5` (nouvelle version d'IFE, fabriquée à la volée et jamais enregistrée) passe après les autres parties d'IFE ; `fil6` (épilogue, autres modèles) passe en tout dernier.
- Les **GIF** (`img/fil-*.gif`) filment un geste : captures de la zone toutes les 100 ms environ, assemblées par `ffmpeg` (palette réduite). Un pointeur de souris est dessiné dans la page, avec un halo à chaque clic.
- Un GIF n'est **réécrit que** s'il est absent, si sa partie est nommée sur la ligne de commande (`node tools/guide-captures.js fil3`), ou avec `--forcer`. Sans cela, chaque régénération du guide changerait les GIF octet par octet.
- Prérequis supplémentaire : `ffmpeg`.

Parties : `accueil`, `rm`, `tableau`, `matrice`, `explorateur`, `chaines`, `flux`, `diagrammes`, `analyses`, `fonctions`, `tableaubord`, `comparaison`, `revue`, `home`, `divers`, `nouveautes`, `scripts`, `interface`, `preferences`, `dossiers`, `avantapres`, `voisinage`, `aida`, `variantes`, `reqif`, `familles`, `sysml`, `fil1` à `fil6`.

Dans un chapitre, une image s'insère par `![Légende](img/nom.png)`.

---

<sub>[📘 Sommaire du guide](../GUIDE-UTILISATION.md) · ◀ [Annexe B — Formats d'export](annexe-b-exports.md)</sub>
