/**
 * Prostorová mřížka (Spatial Hash Grid) pro rychlé 2D kolize hráče a auta s budovami.
 */
export class CollisionWorld {
  constructor(cellSize = 25) {
    this.cellSize = cellSize;
    this.cells = new Map();
    this.colliders = [];
  }

  clear() {
    this.cells.clear();
    this.colliders = [];
  }

  /**
   * Přidá kolizní obdélník/polygon budovy.
   * @param {{ minX: number, maxX: number, minZ: number, maxZ: number, points?: Array<{x:number, z:number}> }} box
   */
  addBuilding(box) {
    const id = this.colliders.length;
    this.colliders.push(box);

    const minCx = Math.floor(box.minX / this.cellSize);
    const maxCx = Math.floor(box.maxX / this.cellSize);
    const minCz = Math.floor(box.minZ / this.cellSize);
    const maxCz = Math.floor(box.maxZ / this.cellSize);

    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = `${cx},${cz}`;
        let list = this.cells.get(key);
        if (!list) {
          list = [];
          this.cells.set(key, list);
        }
        list.push(id);
      }
    }
  }

  /**
   * Vrátí unikátní kandidáty na kolizi v okolí kruhu (x, z, radius).
   */
  queryCircle(x, z, radius) {
    const minCx = Math.floor((x - radius) / this.cellSize);
    const maxCx = Math.floor((x + radius) / this.cellSize);
    const minCz = Math.floor((z - radius) / this.cellSize);
    const maxCz = Math.floor((z + radius) / this.cellSize);

    const seen = new Set();
    const results = [];

    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const list = this.cells.get(`${cx},${cz}`);
        if (!list) continue;
        for (const id of list) {
          if (!seen.has(id)) {
            seen.add(id);
            results.push(this.colliders[id]);
          }
        }
      }
    }

    return results;
  }

  /**
   * Vyřeší kolizi kruhu (x, z, radius) s okolními budovami (AABB + přesné hrany polygonu).
   * Vrací { x, z, collided, normalX, normalZ }.
   */
  resolveCircle(x, z, radius) {
    let outX = x;
    let outZ = z;
    let collided = false;
    let normalX = 0;
    let normalZ = 0;

    const candidates = this.queryCircle(outX, outZ, radius + 1);

    for (const b of candidates) {
      // Hrubý AABB test
      if (
        outX + radius < b.minX ||
        outX - radius > b.maxX ||
        outZ + radius < b.minZ ||
        outZ - radius > b.maxZ
      ) {
        continue;
      }

      if (b.points && b.points.length >= 3) {
        // Test proti hranám polygonu + test zda je střed uvnitř polygonu
        const push = pushOutOfPolygon(outX, outZ, radius, b.points);
        if (push) {
          outX += push.dx;
          outZ += push.dz;
          collided = true;
          normalX = push.nx;
          normalZ = push.nz;
        }
      } else {
        // Fallback na AABB
        const closestX = Math.max(b.minX, Math.min(outX, b.maxX));
        const closestZ = Math.max(b.minZ, Math.min(outZ, b.maxZ));
        const dx = outX - closestX;
        const dz = outZ - closestZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < radius * radius) {
          const dist = Math.sqrt(distSq) || 0.0001;
          const overlap = radius - dist;
          const nx = dx / dist;
          const nz = dz / dist;
          outX += nx * overlap;
          outZ += nz * overlap;
          collided = true;
          normalX = nx;
          normalZ = nz;
        }
      }
    }

    return { x: outX, z: outZ, collided, normalX, normalZ };
  }
}

function pointInPolygon(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x;
    const zi = pts[i].z;
    const xj = pts[j].x;
    const zj = pts[j].z;
    const intersect = zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pushOutOfPolygon(cx, cz, radius, pts) {
  let minDistSq = Infinity;
  let bestCx = cx;
  let bestCz = cz;

  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const abx = b.x - a.x;
    const abz = b.z - a.z;
    const lenSq = abx * abx + abz * abz;
    if (lenSq < 1e-8) continue;

    const t = Math.max(0, Math.min(1, ((cx - a.x) * abx + (cz - a.z) * abz) / lenSq));
    const px = a.x + t * abx;
    const pz = a.z + t * abz;
    const dx = cx - px;
    const dz = cz - pz;
    const dSq = dx * dx + dz * dz;

    if (dSq < minDistSq) {
      minDistSq = dSq;
      bestCx = px;
      bestCz = pz;
    }
  }

  const inside = pointInPolygon(cx, cz, pts);
  if (!inside && minDistSq >= radius * radius) {
    return null;
  }

  const dist = Math.sqrt(minDistSq) || 0.0001;
  let nx = (cx - bestCx) / dist;
  let nz = (cz - bestCz) / dist;

  if (inside) {
    nx = -nx;
    nz = -nz;
    const pushDist = radius + dist;
    return { dx: nx * pushDist, dz: nz * pushDist, nx, nz };
  }

  const overlap = radius - dist;
  return { dx: nx * overlap, dz: nz * overlap, nx, nz };
}
