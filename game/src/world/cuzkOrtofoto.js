import * as THREE from 'three';
import { metersToWgs84 } from './geo.js';

// Rozsah pro hlavní město Jaroměřice nad Rokytnou (~3.3 × 3.1 km)
export const ORTOFOTO_BBOX = {
  minLat: 49.080,
  maxLat: 49.108,
  minLon: 15.870,
  maxLon: 15.915
};

const WMS_BASE = 'https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer';

/**
 * Převede lokální metry (x, z) na UV souřadnice [0..1] v rámci ORTOFOTO_BBOX.
 * Vrací { u, v, inside }.
 */
export function projectToOrtofotoUV(x, z) {
  const { lon, lat } = metersToWgs84(x, z);
  const u = (lon - ORTOFOTO_BBOX.minLon) / (ORTOFOTO_BBOX.maxLon - ORTOFOTO_BBOX.minLon);
  const v = (lat - ORTOFOTO_BBOX.minLat) / (ORTOFOTO_BBOX.maxLat - ORTOFOTO_BBOX.minLat);
  const inside = u >= 0 && u <= 1 && v >= 0 && v <= 1;
  return {
    u: Math.max(0, Math.min(1, u)),
    v: Math.max(0, Math.min(1, v)),
    inside
  };
}

/**
 * Načte bezplatné ortofoto ČR z ČÚZK WMS (mřížka 2×2 dlaždic po 1024×1024 px -> 2048×2048 px).
 * Pokud prohlížeč zablokuje CORS nebo selže síť, vrátí null.
 */
export async function loadCuzkOrtofotoTexture() {
  const tileSize = 1024;
  const grid = 4; // 4×4 = 4096×4096 px ostré letecké textury ČÚZK
  const canvas = document.createElement('canvas');
  canvas.width = tileSize * grid;
  canvas.height = tileSize * grid;
  const ctx = canvas.getContext('2d');

  const dLat = (ORTOFOTO_BBOX.maxLat - ORTOFOTO_BBOX.minLat) / grid;
  const dLon = (ORTOFOTO_BBOX.maxLon - ORTOFOTO_BBOX.minLon) / grid;

  const promises = [];
  for (let row = 0; row < grid; row++) {
    for (let col = 0; col < grid; col++) {
      // row 0 = severní polovina (maxLat), row 1 = jižní polovina (minLat)
      const tileMaxLat = ORTOFOTO_BBOX.maxLat - row * dLat;
      const tileMinLat = tileMaxLat - dLat;
      const tileMinLon = ORTOFOTO_BBOX.minLon + col * dLon;
      const tileMaxLon = tileMinLon + dLon;

      const url =
        `${WMS_BASE}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap` +
        `&LAYERS=0&STYLES=&CRS=EPSG:4326` +
        `&BBOX=${tileMinLat.toFixed(6)},${tileMinLon.toFixed(6)},${tileMaxLat.toFixed(6)},${tileMaxLon.toFixed(6)}` +
        `&WIDTH=${tileSize}&HEIGHT=${tileSize}&FORMAT=image/jpeg`;

      promises.push(
        loadImage(url).then((img) => {
          ctx.drawImage(img, col * tileSize, row * tileSize, tileSize, tileSize);
        })
      );
    }
  }

  try {
    await Promise.all(promises);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  } catch {
    return null;
  }
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('WMS image load failed'));
    img.src = url;
  });
}
