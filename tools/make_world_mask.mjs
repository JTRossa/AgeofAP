import fs from 'fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json'));
const land = feature(topo, topo.objects.land);
const STEP = 1.5, LON0 = -180, LON1 = 180, LAT0 = -56, LAT1 = 78;
const rows = [];
for (let lat = LAT1 - STEP / 2; lat > LAT0; lat -= STEP) {
  let r = '';
  for (let lon = LON0 + STEP / 2; lon < LON1; lon += STEP) r += geoContains(land, [lon, lat]) ? '#' : '.';
  rows.push(r);
}
fs.writeFileSync('mask.json', JSON.stringify({ step: STEP, lon0: LON0, lat1: LAT1, rows }));
console.log(rows.length, rows[0].length, rows.join('').split('#').length - 1);
