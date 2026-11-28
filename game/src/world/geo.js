// Převod WGS84 souřadnic (lon, lat) na lokální metrickou síť (X = východ, Z = jih)
// Střed: náměstí Míru / Zámek Jaroměřice nad Rokytnou

export const ORIGIN_LON = 15.8905;
export const ORIGIN_LAT = 49.0945;

const EARTH_RADIUS = 6378137;
const DEG_TO_RAD = Math.PI / 180;
const COS_ORIGIN_LAT = Math.cos(ORIGIN_LAT * DEG_TO_RAD);

/**
 * Převede GPS [lon, lat] na lokální metry [x, z] v souřadnicích Three.js.
 * Východ = +X, Sever = -Z (standardní pravotočivá soustava Three.js).
 */
export function wgs84ToMeters(lon, lat) {
  const x = (lon - ORIGIN_LON) * DEG_TO_RAD * EARTH_RADIUS * COS_ORIGIN_LAT;
  const z = -(lat - ORIGIN_LAT) * DEG_TO_RAD * EARTH_RADIUS;
  return { x, z };
}

/**
 * Převede lokální metry [x, z] zpět na WGS84 [lon, lat].
 */
export function metersToWgs84(x, z) {
  const lon = ORIGIN_LON + x / (DEG_TO_RAD * EARTH_RADIUS * COS_ORIGIN_LAT);
  const lat = ORIGIN_LAT - z / (DEG_TO_RAD * EARTH_RADIUS);
  return { lon, lat };
}

/**
 * Vypočítá těžiště a obálku (AABB) z pole 2D bodů [{ x, z }].
 */
export function computeBounds(points) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  let sumX = 0;
  let sumZ = 0;

  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
    sumX += p.x;
    sumZ += p.z;
  }

  const n = points.length || 1;
  return {
    minX,
    maxX,
    minZ,
    maxZ,
    width: maxX - minX,
    depth: maxZ - minZ,
    centerX: sumX / n,
    centerZ: sumZ / n
  };
}

/**
 * Vypočítá minimální orientovaný obdélník (OBB) podle skutečných hran polygonu.
 * Vrací { centerX, centerZ, length, thickness, angle } kde `angle` je rotace kolem osy Y
 * tak, aby lokální osa +X mířila podél delší strany (`length`) a +Z podél kratší (`thickness`).
 */
export function computeOrientedBounds(points) {
  if (!points || points.length < 3) {
    return { centerX: 0, centerZ: 0, length: 10, thickness: 10, angle: 0 };
  }

  let bestArea = Infinity;
  let best = null;

  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const edgeLen = Math.hypot(dx, dz);
    if (edgeLen < 0.2) continue;

    const ux = dx / edgeLen;
    const uz = dz / edgeLen;
    const vx = -uz;
    const vz = ux;

    let minU = Infinity;
    let maxU = -Infinity;
    let minV = Infinity;
    let maxV = -Infinity;

    for (const p of points) {
      const pu = p.x * ux + p.z * uz;
      const pv = p.x * vx + p.z * vz;
      if (pu < minU) minU = pu;
      if (pu > maxU) maxU = pu;
      if (pv < minV) minV = pv;
      if (pv > maxV) maxV = pv;
    }

    const spanU = maxU - minU;
    const spanV = maxV - minV;
    const area = spanU * spanV;

    if (area < bestArea) {
      bestArea = area;
      const midU = (minU + maxU) / 2;
      const midV = (minV + maxV) / 2;
      const centerX = midU * ux + midV * vx;
      const centerZ = midU * uz + midV * vz;

      const uIsLong = spanU >= spanV;
      const length = uIsLong ? spanU : spanV;
      const thickness = uIsLong ? spanV : spanU;
      const lx = uIsLong ? ux : vx;
      const lz = uIsLong ? uz : vz;

      // Three.js rotation.y: lokální (1,0,0) -> (cos(a), 0, -sin(a)) => angle = atan2(-lz, lx)
      const angle = Math.atan2(-lz, lx);

      best = { centerX, centerZ, length, thickness, angle };
    }
  }

  return best || { centerX: 0, centerZ: 0, length: 10, thickness: 10, angle: 0 };
}
