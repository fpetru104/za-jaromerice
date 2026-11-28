import * as THREE from 'three';
import { wgs84ToMeters } from './geo.js';

const MAPILLARY_API = 'https://graph.mapillary.com/images';

/**
 * Načte dostupné uliční snímky z Mapillary Graph API v4 pro oblast Jaroměřic a okolních obcí,
 * vykreslí 3D značky na mapě a umožní zobrazit nejbližší reálný snímek ulice.
 */
export async function createMapillaryLayer(scene, terrain) {
  const token = import.meta.env.VITE_MAPILLARY_TOKEN;
  if (!token) return null;

  const group = new THREE.Group();
  scene.add(group);

  const spots = []; // { id, x, y, z, url, angle }

  try {
    const url =
      `${MAPILLARY_API}?access_token=${encodeURIComponent(token)}` +
      `&fields=id,thumb_1024_url,geometry,compass_angle` +
      `&bbox=15.855,49.055,15.935,49.135&limit=500`;

    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    const items = json?.data || [];

    for (const item of items) {
      const coords = item?.geometry?.coordinates;
      if (!coords || !item.thumb_1024_url) continue;
      const { x, z } = wgs84ToMeters(coords[0], coords[1]);
      const y = terrain.getHeight(x, z);
      spots.push({
        id: item.id,
        x,
        y,
        z,
        url: item.thumb_1024_url,
        angle: item.compass_angle || 0
      });
    }

    if (spots.length > 0) {
      const geo = new THREE.OctahedronGeometry(0.85, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x05cb63,
        emissive: 0x05cb63,
        emissiveIntensity: 0.45,
        roughness: 0.3
      });
      const inst = new THREE.InstancedMesh(geo, mat, spots.length);
      const dummy = new THREE.Object3D();

      spots.forEach((s, i) => {
        dummy.position.set(s.x, s.y + 2.4, s.z);
        dummy.rotation.set(0, (s.angle * Math.PI) / 180, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      group.add(inst);
    }
  } catch {
    // Tichý fallback při výpadku sítě
  }

  return {
    count: spots.length,
    get visible() {
      return group.visible;
    },
    setVisible(v) {
      group.visible = v;
    },
    findNearest(x, z, maxDist = 250) {
      let best = null;
      let bestDist = Infinity;
      for (const s of spots) {
        const d = Math.hypot(s.x - x, s.z - z);
        if (d < bestDist && d <= maxDist) {
          bestDist = d;
          best = { ...s, dist: d };
        }
      }
      return best;
    }
  };
}
