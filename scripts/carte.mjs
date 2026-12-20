/**
 * Fond de la carte des amis : une trame de points sur les terres, de l'Europe de l'Ouest
 * à l'Indonésie. Lancé à chaque construction (`prebuild`), résultat versionné :
 *   - src/assets/carte-points.json : le tracé des points, inséré tel quel dans le SVG de la carte ;
 *   - public/carte-trame.svg : la même trame, très pâle, en fond de l'encart Officience.
 * Source : scripts/continents-110m.geojson (Natural Earth 110m, domaine public), jamais servi.
 *
 * Projection équirectangulaire : x = (lon − LON_MIN) × ECHELLE, y = (LAT_MAX − lat) × ECHELLE.
 * Les mêmes constantes sont reprises dans src/lib/carte.ts : les changer aux deux endroits.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const LON_MIN = -12, LON_MAX = 142, LAT_MIN = -14, LAT_MAX = 58;
const ECHELLE = 5; // unités du viewBox par degré
const PAS = 1.6; // degrés entre deux points
const LARGEUR = (LON_MAX - LON_MIN) * ECHELLE; // 770
const HAUTEUR = (LAT_MAX - LAT_MIN) * ECHELLE; // 360

const geo = JSON.parse(readFileSync(new URL('./continents-110m.geojson', import.meta.url), 'utf8'));
const anneaux = geo.features.flatMap((f) =>
  (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).flat(),
);

/** Règle pair-impair sur tous les anneaux : gère les îles et les lacs. */
function surTerre(lon, lat) {
  let dedans = false;
  for (const a of anneaux) {
    for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
      const [xi, yi] = a[i], [xj, yj] = a[j];
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) dedans = !dedans;
    }
  }
  return dedans;
}

const pasU = PAS * ECHELLE; // 8 unités
const colonnes = Math.floor((LON_MAX - LON_MIN) / PAS);
const lignes = Math.floor((LAT_MAX - LAT_MIN) / PAS);
const morceaux = [];
let nb = 0;
for (let j = 0; j < lignes; j++) {
  const lat = LAT_MAX - PAS / 2 - j * PAS;
  const y = pasU / 2 + j * pasU;
  let precedent = null;
  for (let i = 0; i < colonnes; i++) {
    const lon = LON_MIN + PAS / 2 + i * PAS;
    if (!surTerre(lon, lat)) continue;
    const x = pasU / 2 + i * pasU;
    // Un point = un trait de longueur nulle à bouts ronds : le tracé le plus court possible.
    morceaux.push(precedent === null ? `M${x} ${y}h0` : `m${x - precedent} 0h0`);
    precedent = x;
    nb++;
  }
}
const d = morceaux.join('');

const sortie = { largeur: LARGEUR, hauteur: HAUTEUR, echelle: ECHELLE, lonMin: LON_MIN, latMax: LAT_MAX, pas: PAS, nb, d };
mkdirSync(new URL('../src/assets/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/assets/carte-points.json', import.meta.url), JSON.stringify(sortie));
writeFileSync(
  new URL('../public/carte-trame.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LARGEUR} ${HAUTEUR}"><path d="${d}" fill="none" stroke="#253543" stroke-opacity=".05" stroke-width="3.2" stroke-linecap="round"/></svg>\n`,
);
console.log(`[carte] ${nb} points de terre, tracé de ${(d.length / 1024).toFixed(1)} Ko`);
