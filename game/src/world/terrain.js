import * as THREE from 'three';
import { wgs84ToMeters } from './geo.js';

const EBOTT_POS = wgs84ToMeters(15.88279, 49.10027);

/**
 * Správa výškového profilu terénu.
 * Podporuje načtení předpřipravené ČÚZK výškové mřížky (`/terrain.json`)
 * a jako výchozí fallback generuje plynulé údolí řeky Rokytné a okolních kopců Vysočiny.
 */
export class TerrainSystem {
  constructor() {
    this.enabled = true;
    this.grid = null; // { minX, maxX, minZ, maxZ, cols, rows, heights: Float32Array }
    this.mesh = null;
    this.meshSize = 0;
    this.meshSegments = 0;
    this.meshHeights = null;
  }

  /**
   * Pokusí se načíst ČÚZK výškovou mapu z `terrain.json`, pokud existuje.
   * Formát: { minX, maxX, minZ, maxZ, cols, rows, baseElevation, heights: number[] }
   */
  async loadOptionalDem(url = 'terrain.json') {
    const candidateUrls = [
      url,
      '/' + url.replace(/^\/+/, ''),
      'game/dist/' + url.replace(/^\/+/, ''),
      '/game/dist/' + url.replace(/^\/+/, '')
    ];
    for (const testUrl of candidateUrls) {
      try {
        const res = await fetch(testUrl);
        if (!res.ok) continue;
        const data = await res.json();
        if (!data || !Array.isArray(data.heights) || !data.cols || !data.rows) {
          continue;
        }
        const base = data.baseElevation ?? 0;
        const heights = new Float32Array(data.heights.length);
        for (let i = 0; i < data.heights.length; i++) {
          heights[i] = data.heights[i] - base;
        }
        this.grid = {
          minX: data.minX,
          maxX: data.maxX,
          minZ: data.minZ,
          maxZ: data.maxZ,
          cols: data.cols,
          rows: data.rows,
          heights
        };
        return true;
      } catch {
        // Zkusíme další kandidát
      }
    }
    return false;
  }

  /**
   * Vrací nadmořskou výšku (relativní v metrech) v bodě (x, z).
   */
  getHeight(x, z) {
    if (!this.enabled) return 0;

    if (this.grid) {
      return this.sampleGrid(x, z);
    }

    // Analytický profil údolí řeky Rokytné:
    // Řeka protéká zhruba ze SZ na JV přes střed (x ≈ 120, z ≈ 80)
    const valleyDist = Math.abs((x - 100) * 0.65 + (z - 40) * 0.76);
    const valleyRise = Math.min(26, Math.pow(valleyDist / 260, 1.45) * 9.5);

    // Jemné zvlnění terénu Vysočiny
    const hills =
      Math.sin(x * 0.0032) * Math.cos(z * 0.0028) * 3.8 +
      Math.sin((x + z) * 0.0065) * 1.4;

    // Centrum města (náměstí a zámek) držíme mírně vyrovnané
    const centerDist = Math.hypot(x, z);
    const centerFlatten = Math.min(1, Math.max(0.15, (centerDist - 120) / 350));

    // Zelený kopec Hora Ebott v okruhu cesty (49.10018° N, 15.88388° E)
    const ebottDistSq = (x - EBOTT_POS.x) ** 2 + (z - EBOTT_POS.z) ** 2;
    const ebottHill = 11.0 * Math.exp(-ebottDistSq / (2 * 10 * 10));

    return (valleyRise + hills) * centerFlatten + ebottHill;
  }

  sampleGrid(x, z) {
    const g = this.grid;
    const u = Math.max(0, Math.min(1, (x - g.minX) / (g.maxX - g.minX)));
    const v = Math.max(0, Math.min(1, (z - g.minZ) / (g.maxZ - g.minZ)));

    const fx = u * (g.cols - 1);
    const fz = v * (g.rows - 1);
    const x0 = Math.floor(fx);
    const z0 = Math.floor(fz);
    const x1 = Math.min(g.cols - 1, x0 + 1);
    const z1 = Math.min(g.rows - 1, z0 + 1);
    const tx = fx - x0;
    const tz = fz - z0;

    const h00 = g.heights[z0 * g.cols + x0];
    const h10 = g.heights[z0 * g.cols + x1];
    const h01 = g.heights[z1 * g.cols + x0];
    const h11 = g.heights[z1 * g.cols + x1];

    const h0 = h00 * (1 - tx) + h10 * tx;
    const h1 = h01 * (1 - tx) + h11 * tx;
    return h0 * (1 - tz) + h1 * tz;
  }

  /**
   * Vytvoří 3D síť terénu pro zadaný rozsah v metrech.
   */
  createMesh(size = 3600, segments = 128) {
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    geometry.rotateX(-Math.PI / 2);

    this.geometry = geometry;
    this.meshSize = size;
    this.meshSegments = segments;
    this.meshHeights = new Float32Array((segments + 1) * (segments + 1));
    this.updateGeometry();

    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.92,
      metalness: 0.02
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.receiveShadow = true;
    return this.mesh;
  }

  /**
   * Vrací přesnou výšku přímo na trojúhelníkové síti terénu v bodě (x, z).
   * Zabraňuje Z-fightingu a propadávání silnic/parků pod trojúhelníky terénu.
   */
  getSurfaceHeight(x, z) {
    if (!this.enabled) return 0;
    if (!this.meshHeights || !this.meshSegments || !this.meshSize) {
      return this.getHeight(x, z);
    }

    const half = this.meshSize * 0.5;
    const segs = this.meshSegments;
    const cellSize = this.meshSize / segs;

    const gx = (x + half) / cellSize;
    const gz = (z + half) / cellSize;
    if (gx < 0 || gx >= segs || gz < 0 || gz >= segs) {
      return this.getHeight(x, z);
    }

    const ix = Math.floor(gx);
    const iz = Math.floor(gz);
    const fx = gx - ix;
    const fz = gz - iz;

    const stride = segs + 1;
    const h00 = this.meshHeights[iz * stride + ix];
    const h10 = this.meshHeights[iz * stride + (ix + 1)];
    const h01 = this.meshHeights[(iz + 1) * stride + ix];
    const h11 = this.meshHeights[(iz + 1) * stride + (ix + 1)];

    if (fx + fz <= 1) {
      return h00 + fx * (h10 - h00) + fz * (h01 - h00);
    }
    return h11 + (1 - fx) * (h01 - h11) + (1 - fz) * (h10 - h11);
  }

  updateGeometry() {
    if (!this.geometry) return;
    const pos = this.geometry.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = this.getHeight(x, z);
      pos.setY(i, y);
      if (this.meshHeights) {
        this.meshHeights[i] = y;
      }

      // Barevné stínování podle výšky (údolí zelenější, kopce světlejší)
      const t = Math.max(0, Math.min(1, y / 28));
      color.setRGB(0.32 + t * 0.14, 0.48 + t * 0.1, 0.26 + t * 0.08);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    pos.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }
}
