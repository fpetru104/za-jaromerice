import * as THREE from 'three';
import { wgs84ToMeters } from './geo.js';
import { getTerrainGrassTexture } from './textures.js';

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
    this.bridges = [];
    this.waterways = [];
    this.moatZones = [];
  }

  /**
   * Zaregistruje polygony hlubokého zámeckého příkopu pro vyhloubení v terénu.
   */
  setMoatZones(zones) {
    this.moatZones = zones || [];
    this.updateGeometry();
  }

  getMoatCarve(x, z) {
    if (!this.moatZones.length) return 0;
    let maxDepth = 0;
    for (let i = 0; i < this.moatZones.length; i++) {
      const m = this.moatZones[i];
      if (x < m.minX || x > m.maxX || z < m.minZ || z > m.maxZ) continue;
      // Point-in-polygon
      let inside = false;
      const pts = m.pts;
      for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
        const xi = pts[a].x, zi = pts[a].z;
        const xj = pts[b].x, zj = pts[b].z;
        if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi + 1e-9) + xi)) {
          inside = !inside;
        }
      }
      if (!inside) continue;

      let minDistSq = Infinity;
      for (let a = 0; a < pts.length; a++) {
        const p1 = pts[a];
        const p2 = pts[(a + 1) % pts.length];
        const dx = p2.x - p1.x;
        const dz = p2.z - p1.z;
        const lenSq = dx * dx + dz * dz;
        const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, ((x - p1.x) * dx + (z - p1.z) * dz) / lenSq)) : 0;
        const cx = p1.x + t * dx;
        const cz = p1.z + t * dz;
        const dSq = (x - cx) * (x - cx) + (z - cz) * (z - cz);
        if (dSq < minDistSq) minDistSq = dSq;
      }
      const dist = Math.sqrt(minDistSq);
      const u = Math.min(1, dist / m.rampWidth);
      const factor = u * u * (3 - 2 * u);
      const d = factor * m.depth;
      if (d > maxDepth) maxDepth = d;
    }
    return maxDepth;
  }

  /**
   * Zaregistruje vodní toky pro vyhloubení koryta v terénu.
   */
  setWaterways(waterways) {
    this.waterways = waterways || [];
    this.updateGeometry();
  }

  /**
   * Vypočítá zahloubení koryta v bodě (x, z). Vrací { depth, bankT }.
   */
  getWaterwayCarve(x, z) {
    if (!this.waterways.length) return { depth: 0, bankT: 0 };
    let maxDepth = 0;
    let maxBankT = 0;

    for (let i = 0; i < this.waterways.length; i++) {
      const w = this.waterways[i];
      if (x < w.minX || x > w.maxX || z < w.minZ || z > w.maxZ) continue;

      let minDistSq = Infinity;
      for (let s = 0; s < w.segs.length; s++) {
        const seg = w.segs[s];
        const px = x - seg.ax;
        const pz = z - seg.az;
        const t = Math.max(0, Math.min(1, (px * seg.dx + pz * seg.dz) / seg.lenSq));
        const cx = seg.ax + t * seg.dx;
        const cz = seg.az + t * seg.dz;
        const dSq = (x - cx) * (x - cx) + (z - cz) * (z - cz);
        if (dSq < minDistSq) minDistSq = dSq;
      }

      const outerR = w.halfWidth + w.bankWidth;
      if (minDistSq < outerR * outerR) {
        const dist = Math.sqrt(minDistSq);
        let factor = 0;
        if (dist <= w.halfWidth) {
          factor = 1;
        } else {
          const u = (dist - w.halfWidth) / w.bankWidth;
          // Hladký S-profil břehu koryta
          factor = 1 - (u * u * (3 - 2 * u));
        }
        const d = factor * w.depth;
        if (d > maxDepth) maxDepth = d;
        if (factor > maxBankT) maxBankT = factor;
      }
    }
    return { depth: maxDepth, bankT: maxBankT };
  }

  /**
   * Zaregistruje pochozí / pojízdnou plochu mostu nad terénem nebo řekou.
   */
  addBridgeSurface({ ax, az, bx, bz, halfWidth, getHeightAtT }) {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz;
    if (lenSq < 1e-4) return;
    this.bridges.push({ ax, az, bx, bz, dx, dz, lenSq, len: Math.sqrt(lenSq), halfWidth, getHeightAtT });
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

    let baseH;
    if (this.grid) {
      baseH = this.sampleGrid(x, z);
    } else {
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

      baseH = (valleyRise + hills) * centerFlatten + ebottHill;
    }

    if (this.waterways.length) {
      baseH -= this.getWaterwayCarve(x, z).depth;
    }
    if (this.moatZones.length) {
      baseH -= this.getMoatCarve(x, z);
    }
    return baseH;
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

  _mapAxis(norm, half) {
    const a = Math.abs(norm);
    return Math.sign(norm) * (0.18 * a + 0.82 * a * a) * half;
  }

  _unmapAxis(val, half) {
    const ratio = Math.min(1, Math.abs(val) / half);
    const s = (-0.18 + Math.sqrt(0.18 * 0.18 + 4 * 0.82 * ratio)) / (2 * 0.82);
    return Math.sign(val) * s;
  }

  /**
   * Vytvoří 3D síť terénu pro zadaný rozsah v metrech (hustší uprostřed města, řidší na okraji).
   */
  createMesh(size = 3600, segments = 128) {
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    geometry.rotateX(-Math.PI / 2);

    const half = size * 0.5;
    const pos = geometry.attributes.position;
    const stride = segments + 1;
    for (let iz = 0; iz <= segments; iz++) {
      const nz = (iz / segments) * 2 - 1;
      const wz = this._mapAxis(nz, half);
      for (let ix = 0; ix <= segments; ix++) {
        const nx = (ix / segments) * 2 - 1;
        const wx = this._mapAxis(nx, half);
        const idx = iz * stride + ix;
        pos.setX(idx, wx);
        pos.setZ(idx, wz);
      }
    }

    this.geometry = geometry;
    this.meshSize = size;
    this.meshSegments = segments;
    this.meshHeights = new Float32Array((segments + 1) * (segments + 1));
    this.updateGeometry();

    const material = new THREE.MeshStandardMaterial({
      map: getTerrainGrassTexture(),
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.01
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.receiveShadow = true;
    return this.mesh;
  }

  /**
   * Vrací přesnou výšku přímo na trojúhelníkové síti terénu v bodě (x, z).
   * Zabraňuje Z-fightingu a propadávání silnic/parků pod trojúhelníky terénu.
   */
  getSurfaceHeight(x, z, entityY = null) {
    if (!this.enabled) return 0;
    let surfaceY;
    if (!this.meshHeights || !this.meshSegments || !this.meshSize) {
      surfaceY = this.getHeight(x, z);
    } else {
      const half = this.meshSize * 0.5;
      const segs = this.meshSegments;

      if (Math.abs(x) >= half || Math.abs(z) >= half) {
        surfaceY = this.getHeight(x, z);
      } else {
        const gx = ((this._unmapAxis(x, half) + 1) * 0.5) * segs;
        const gz = ((this._unmapAxis(z, half) + 1) * 0.5) * segs;
        const ix = Math.min(segs - 1, Math.max(0, Math.floor(gx)));
        const iz = Math.min(segs - 1, Math.max(0, Math.floor(gz)));
        const fx = gx - ix;
        const fz = gz - iz;

        const stride = segs + 1;
        const h00 = this.meshHeights[iz * stride + ix];
        const h10 = this.meshHeights[iz * stride + (ix + 1)];
        const h01 = this.meshHeights[(iz + 1) * stride + ix];
        const h11 = this.meshHeights[(iz + 1) * stride + (ix + 1)];

        if (fx + fz <= 1) {
          surfaceY = h00 + fx * (h10 - h00) + fz * (h01 - h00);
        } else {
          surfaceY = h11 + (1 - fx) * (h01 - h11) + (1 - fz) * (h10 - h11);
        }
      }
    }

    // Kontrola pochozích ploch mostů (pokud je entita pod mostem, neportuje ji nahoru na mostovku)
    for (let i = 0; i < this.bridges.length; i++) {
      const br = this.bridges[i];
      const rx = x - br.ax;
      const rz = z - br.az;
      const t = (rx * br.dx + rz * br.dz) / br.lenSq;
      if (t >= -0.02 && t <= 1.02) {
        const perpDist = Math.abs(rx * -br.dz + rz * br.dx) / br.len;
        if (perpDist <= br.halfWidth) {
          const bh = br.getHeightAtT(Math.max(0, Math.min(1, t)));
          if (bh > surfaceY && (entityY === null || entityY >= bh - 1.4)) {
            surfaceY = bh;
          }
        }
      }
    }

    return surfaceY;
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

      // Barevné stínování podle výšky (údolí zelenější, kopce světlejší) + tráva v parku + kamenitý břeh v korytech
      const t = Math.max(0, Math.min(1, y / 75));
      let r = 0.32 + t * 0.14;
      let g = 0.48 + t * 0.1;
      let b = 0.26 + t * 0.08;

      // V oblasti zámeckého parku sjednotíme barvu terénu s parkovou travou (setHex správně převede sRGB -> linear)
      const inParkArea = x >= -285 && x <= 205 && z >= 50 && z <= 490;
      if (inParkArea) {
        color.setHex(0x15803d);
      } else {
        color.setRGB(r, g, b);
      }

      if (this.moatZones.length) {
        const md = this.getMoatCarve(x, z);
        if (md > 0.25) {
          const mt = Math.min(1, md / 3.4);
          color.lerp(new THREE.Color(0x1e5622), mt);
        }
      }

      if (this.waterways.length) {
        const bankT = this.getWaterwayCarve(x, z).bankT;
        const bankThreshold = inParkArea ? 0.55 : 0.05;
        if (bankT > bankThreshold) {
          const blend = inParkArea ? (bankT - 0.55) / 0.45 : bankT;
          color.lerp(new THREE.Color(inParkArea ? 0x166534 : 0x5c5346), blend);
        }
      }
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    pos.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }
}
