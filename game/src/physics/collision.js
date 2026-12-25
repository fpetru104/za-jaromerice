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
   * Vrátí výšku střechy budovy pod bodem (x, z), nebo -Infinity pokud tam žádná budova není.
   */
  getRoofHeightAt(x, z) {
    let maxRoof = -Infinity;
    const candidates = this.queryCircle(x, z, 0.5);
    for (const b of candidates) {
      if (b.roofY === undefined || b.skipRoofBox) continue;
      if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) continue;
      if (b.points && b.points.length >= 3) {
        if (pointInPolygon(x, z, b.points) && b.roofY > maxRoof) {
          maxRoof = b.roofY;
        }
      } else if (b.roofY > maxRoof) {
        maxRoof = b.roofY;
      }
    }
    return maxRoof;
  }

  /**
   * Vyřeší kolizi kruhu (x, z, radius) s okolními budovami (AABB + přesné hrany polygonu).
   * Pokud je předáno `entityY >= b.roofY - 0.6`, budova se ignoruje (hráč stojí nebo letí nad střechou).
   * Vrací { x, z, collided, normalX, normalZ }.
   */
  resolveCircle(x, z, radius, entityY = null) {
    let outX = x;
    let outZ = z;
    let collided = false;
    let normalX = 0;
    let normalZ = 0;

    // 3 relaxační průchody zabrání protlačení do sousední řadové budovy
    for (let iter = 0; iter < 3; iter++) {
      let movedInIter = false;
      const candidates = this.queryCircle(outX, outZ, radius + 1.5);

      for (const b of candidates) {
        if (entityY !== null && b.roofY !== undefined && entityY >= b.roofY - 0.6) {
          continue;
        }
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
          const push = pushOutOfPolygon(outX, outZ, radius, b.points);
          if (push) {
            outX += push.dx;
            outZ += push.dz;
            collided = true;
            movedInIter = true;
            normalX = push.nx;
            normalZ = push.nz;
          }
        } else {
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
            movedInIter = true;
            normalX = nx;
            normalZ = nz;
          }
        }
      }

      if (!movedInIter) break;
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
  let bestSegAx = 0;
  let bestSegAz = 0;
  let bestSegBx = 1;
  let bestSegBz = 0;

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
      bestSegAx = a.x;
      bestSegAz = a.z;
      bestSegBx = b.x;
      bestSegBz = b.z;
    }
  }

  const inside = pointInPolygon(cx, cz, pts);
  if (!inside && minDistSq >= radius * radius) {
    return null;
  }

  const dist = Math.sqrt(minDistSq);
  let nx;
  let nz;

  if (dist > 1e-5) {
    nx = (cx - bestCx) / dist;
    nz = (cz - bestCz) / dist;
    if (inside) {
      nx = -nx;
      nz = -nz;
    }
  } else {
    // Střed leží přesně na hraně: určíme normálu kolmou k hraně a otestujeme směr ven
    const ex = bestSegBx - bestSegAx;
    const ez = bestSegBz - bestSegAz;
    const elen = Math.hypot(ex, ez) || 1;
    nx = -ez / elen;
    nz = ex / elen;
    if (pointInPolygon(cx + nx * 0.05, cz + nz * 0.05, pts)) {
      nx = -nx;
      nz = -nz;
    }
  }

  if (inside) {
    const pushDist = radius + dist;
    return { dx: nx * pushDist, dz: nz * pushDist, nx, nz };
  }

  const overlap = radius - dist;
  return { dx: nx * overlap, dz: nz * overlap, nx, nz };
}
