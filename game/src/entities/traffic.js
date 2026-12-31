import * as THREE from 'three';
import { CarEntity } from './car.js';

const TRAFFIC_COLORS = [
  0xdc2626, // červená
  0x2563eb, // modrá
  0xeab308, // žlutá
  0x16a34a, // zelená
  0xcbd5e1, // stříbrná
  0x475569, // tmavě šedá
  0xf97316, // oranžová
  0xf8fafc  // bílá
];

/**
 * Simuluje provoz barevných aut (VW up! a Škoda Roomster) po propojené silniční síti z GeoJSONu.
 */
export class TrafficSystem {
  constructor(scene, terrain, collisionWorld, roadPaths, cars = null, count = 96) {
    this.terrain = terrain;
    this.roadPaths = roadPaths || [];
    this.agents = [];

    if (this.roadPaths.length === 0) return;

    // Předpočet napojení křižovatek mezi ulicemi (graf všech uzlů v okruhu 4.0 m)
    this.nodeConnections = this.buildJunctionGraph(this.roadPaths);

    for (let i = 0; i < count; i++) {
      const pathIdx = Math.floor((i * 13 + 3) % this.roadPaths.length);
      const path = this.roadPaths[pathIdx];
      const model = i % 2 === 0 ? 'up' : 'roomster';
      const color = TRAFFIC_COLORS[i % TRAFFIC_COLORS.length];

      const entity = new CarEntity(scene, terrain, collisionWorld, { model, color });
      if (cars) cars.push(entity);

      const dir = i % 3 === 0 ? -1 : 1;
      const maxSeg = Math.max(0, path.length - 2);
      const segIdx = path.length >= 2 ? ((i * 3) % (maxSeg + 1)) + (dir < 0 ? 1 : 0) : 0;

      this.agents.push({
        entity,
        pathIdx,
        path,
        segIdx: Math.min(path.length - 1, Math.max(0, segIdx)),
        t: (i * 0.23) % 1,
        dir,
        speed: 8.5 + (i % 5) * 1.4,
        rngSeed: (i * 9301 + 49297) % 233280
      });
    }
  }

  buildJunctionGraph(roadPaths) {
    const graph = roadPaths.map((pts) => pts.map(() => []));
    const snapDistSq = 4.0 * 4.0;

    for (let pA = 0; pA < roadPaths.length; pA++) {
      const ptsA = roadPaths[pA];
      for (let iA = 0; iA < ptsA.length; iA++) {
        const a = ptsA[iA];
        for (let pB = pA + 1; pB < roadPaths.length; pB++) {
          const ptsB = roadPaths[pB];
          for (let iB = 0; iB < ptsB.length; iB++) {
            const b = ptsB[iB];
            const dx = a.x - b.x;
            const dz = a.z - b.z;
            if (dx * dx + dz * dz <= snapDistSq) {
              if (iB + 1 < ptsB.length) {
                graph[pA][iA].push({ pathIdx: pB, segIdx: iB, dir: 1 });
              }
              if (iB - 1 >= 0) {
                graph[pA][iA].push({ pathIdx: pB, segIdx: iB, dir: -1 });
              }
              if (iA + 1 < ptsA.length) {
                graph[pB][iB].push({ pathIdx: pA, segIdx: iA, dir: 1 });
              }
              if (iA - 1 >= 0) {
                graph[pB][iB].push({ pathIdx: pA, segIdx: iA, dir: -1 });
              }
            }
          }
        }
      }
    }
    return graph;
  }

  nextRand(agent) {
    agent.rngSeed = (agent.rngSeed * 9301 + 49297) % 233280;
    return agent.rngSeed / 233280;
  }

  pickNextRoute(agent, curNodeIdx, ux, uz, isEndOfRoad) {
    const conns = this.nodeConnections[agent.pathIdx]?.[curNodeIdx];
    if (!conns || conns.length === 0) return false;

    // Na průjezdné křižovatce odbočíme s 40% pravděpodobností; na konci ulice vždy pokračujeme dál
    if (!isEndOfRoad && this.nextRand(agent) > 0.4) return false;

    // Preferujeme napojení, které nevrací auto ostře o 180° zpět
    const forward = [];
    for (const c of conns) {
      const targetPts = this.roadPaths[c.pathIdx];
      const n0 = targetPts[c.segIdx];
      const n1 = targetPts[c.segIdx + c.dir];
      if (!n0 || !n1) continue;
      const ndx = n1.x - n0.x;
      const ndz = n1.z - n0.z;
      const nLen = Math.hypot(ndx, ndz) || 1;
      const dot = (ndx / nLen) * ux + (ndz / nLen) * uz;
      if (dot > -0.35) {
        forward.push(c);
      }
    }

    const pool = forward.length > 0 ? forward : conns;
    const chosen = pool[Math.floor(this.nextRand(agent) * pool.length)];
    agent.pathIdx = chosen.pathIdx;
    agent.path = this.roadPaths[chosen.pathIdx];
    agent.segIdx = chosen.segIdx;
    agent.dir = chosen.dir;
    agent.t = 0;
    return true;
  }

  update(dt) {
    for (const a of this.agents) {
      if (a.entity.occupied || a.entity.takenByPlayer || a.entity.exploded) continue;
      if (a.entity.stunTimer > 0) continue;

      const pts = a.path;
      const nextIdx = a.segIdx + a.dir;

      if (nextIdx < 0 || nextIdx >= pts.length) {
        const prevIdx = Math.max(0, Math.min(pts.length - 1, a.segIdx - a.dir));
        const pPrev = pts[prevIdx];
        const pCur = pts[a.segIdx];
        const ux = pCur.x - pPrev.x;
        const uz = pCur.z - pPrev.z;
        const uLen = Math.hypot(ux, uz) || 1;
        if (!this.pickNextRoute(a, a.segIdx, ux / uLen, uz / uLen, true)) {
          a.dir *= -1;
          a.t = 0;
        }
        continue;
      }

      const p0 = pts[a.segIdx];
      const p1 = pts[nextIdx];
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      const segLen = Math.hypot(dx, dz) || 1;
      const ux = dx / segLen;
      const uz = dz / segLen;

      // Pravostranný provoz (posun o 1.5 m doprava od osy silnice)
      const laneX = -uz * 1.5;
      const laneZ = ux * 1.5;

      const curX = p0.x + dx * a.t + laneX;
      const curZ = p0.z + dz * a.t + laneZ;

      // Kontrola bezpečného odstupu od auta jedoucího vpředu (zabrání hromadným bouračkám)
      let speedFactor = 1.0;
      for (const other of this.agents) {
        if (other === a) continue;
        const ox = other.entity.position.x - curX;
        const oz = other.entity.position.z - curZ;
        if (ox * ox + oz * oz > 64) continue;
        const forward = ox * ux + oz * uz;
        const lateral = -ox * uz + oz * ux;
        if (forward > 0.3 && forward < 7.5 && Math.abs(lateral) < 2.2) {
          if (forward < 4.6) {
            speedFactor = 0;
            break;
          }
          speedFactor = Math.min(speedFactor, (forward - 4.6) / 2.9);
        }
      }

      const effSpeed = a.speed * speedFactor;
      if (effSpeed <= 0.05) {
        a.entity.trafficSpeed = 0;
        continue;
      }

      a.t += (effSpeed * dt) / segLen;
      if (a.t >= 1) {
        a.segIdx = nextIdx;
        a.t -= 1;
        const isEnd = a.segIdx + a.dir < 0 || a.segIdx + a.dir >= pts.length;
        this.pickNextRoute(a, a.segIdx, ux, uz, isEnd);
        continue;
      }

      const x = p0.x + dx * a.t + laneX;
      const z = p0.z + dz * a.t + laneZ;
      const y = this.terrain.getSurfaceHeight(x, z) + 0.24;
      const yAhead = this.terrain.getSurfaceHeight(x + ux * 1.5, z + uz * 1.5) + 0.24;
      const heading = Math.atan2(-ux, -uz);

      a.entity.position.set(x, y, z);
      a.entity.heading = heading;
      a.entity.trafficSpeed = effSpeed;
      a.entity.mesh.position.set(x, y, z);
      a.entity.mesh.rotation.order = 'YXZ';
      a.entity.mesh.rotation.y = heading;
      a.entity.mesh.rotation.x = Math.atan2(yAhead - y, 1.5);
      for (const w of a.entity.wheels) {
        w.rotation.x -= effSpeed * dt * 3.1;
      }
    }
  }
}
