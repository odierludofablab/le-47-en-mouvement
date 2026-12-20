/**
 * À lancer une seule fois (ou pour changer de source) : extrait les terres de Natural Earth
 * 110m (paquet `world-atlas`, domaine public) en un GeoJSON léger, limité à la zone utile
 * de la carte des amis, coordonnées arrondies au dixième de degré.
 *   node scripts/extraire-continents.mjs
 * Résultat : scripts/continents-110m.geojson (lu par scripts/carte.mjs, jamais servi au navigateur).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';

const ZONE = { lonMin: -25, lonMax: 155, latMin: -25, latMax: 70 };
const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url), 'utf8'));
const terres = feature(topo, topo.objects.land);
const r = (v) => Math.round(v * 10) / 10;

const polygones = [];
for (const f of terres.features) {
  const liste = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of liste) {
    const ext = poly[0];
    const dedans = ext.some(([lon, lat]) => lon >= ZONE.lonMin && lon <= ZONE.lonMax && lat >= ZONE.latMin && lat <= ZONE.latMax);
    if (!dedans) continue;
    polygones.push(poly.map((anneau) => anneau.map(([lon, lat]) => [r(lon), r(lat)])));
  }
}
const geo = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', properties: { source: 'Natural Earth 1:110m land, domaine public, via world-atlas 2.0.2' }, geometry: { type: 'MultiPolygon', coordinates: polygones } }],
};
const sortie = new URL('./continents-110m.geojson', import.meta.url);
writeFileSync(sortie, JSON.stringify(geo));
console.log(`${polygones.length} polygones, ${(JSON.stringify(geo).length / 1024).toFixed(1)} Ko`);
