import * as THREE from 'three';
import { TilesRenderer } from '3d-tiles-renderer';
import { GoogleCloudAuthPlugin, GLTFExtensionsPlugin } from '3d-tiles-renderer/plugins';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { ORIGIN_LAT, ORIGIN_LON } from './geo.js';

/**
 * Inicializuje Google Maps Photorealistic 3D Tiles a zarovná je z ECEF souřadnic
 * přesně do lokální metrické sítě Jaroměřic nad Rokytnou (X = východ, Y = výška, Z = jih).
 */
export function createGoogle3DTiles(scene, camera, renderer) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return null;
  }

  const tiles = new TilesRenderer('https://tile.googleapis.com/v1/3dtiles/root.json');

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

  tiles.registerPlugin(
    new GoogleCloudAuthPlugin({
      apiToken: apiKey,
      autoRefreshToken: true
    })
  );
  tiles.registerPlugin(
    new GLTFExtensionsPlugin({
      dracoLoader
    })
  );

  tiles.setCamera(camera);
  tiles.setResolutionFromRenderer(camera, renderer);
  tiles.errorTarget = 8;

  // Převod WGS84 ECEF -> lokální Three.js (X=East, Y=Up, Z=South) v Jaroměřicích (cca 418 m n. m.)
  const matrix = computeEcefToLocalMatrix(ORIGIN_LAT, ORIGIN_LON, 418);
  tiles.group.matrixAutoUpdate = false;
  tiles.group.matrix.copy(matrix);
  tiles.group.updateMatrixWorld(true);

  // Výchozí stav: zapnuto
  tiles.group.visible = true;
  scene.add(tiles.group);

  return {
    tiles,
    get visible() {
      return tiles.group.visible;
    },
    setVisible(v) {
      tiles.group.visible = v;
    },
    update() {
      if (tiles.group.visible) {
        tiles.update();
      }
    },
    getAttributionText() {
      const attrs = [];
      tiles.getAttributions(attrs);
      return attrs.map((a) => a.value).filter(Boolean).join(' | ');
    }
  };
}

function computeEcefToLocalMatrix(latDeg, lonDeg, heightMeters) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const a = 6378137.0;
  const f = 1 / 298.257223563;
  const e2 = f * (2 - f);

  const sinLat = Math.sin(lat);
  const cosLat = Math.cos(lat);
  const sinLon = Math.sin(lon);
  const cosLon = Math.cos(lon);

  const N = a / Math.sqrt(1 - e2 * sinLat * sinLat);
  const x0 = (N + heightMeters) * cosLat * cosLon;
  const y0 = (N + heightMeters) * cosLat * sinLon;
  const z0 = (N * (1 - e2) + heightMeters) * sinLat;

  const east = new THREE.Vector3(-sinLon, cosLon, 0);
  const up = new THREE.Vector3(cosLat * cosLon, cosLat * sinLon, sinLat);
  const south = new THREE.Vector3(sinLat * cosLon, sinLat * sinLon, -cosLat);
  const origin = new THREE.Vector3(x0, y0, z0);

  const localToEcef = new THREE.Matrix4().makeBasis(east, up, south);
  localToEcef.setPosition(origin);
  return localToEcef.invert();
}
