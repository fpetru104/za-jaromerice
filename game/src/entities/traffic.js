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
 * Simuluje provoz barevných aut (VW up! a Škoda Roomster) po silniční síti z GeoJSONu.
 */
export class TrafficSystem {
  constructor(scene, terrain, collisionWorld, roadPaths, cars = null, count = 48) {
    this.terrain = terrain;
    this.agents = [];

    if (!roadPaths || roadPaths.length === 0) return;

    for (let i = 0; i < count; i++) {
      const path = roadPaths[Math.floor((i * 7 + 3) % roadPaths.length)];
      const model = i % 2 === 0 ? 'up' : 'roomster';
      const color = TRAFFIC_COLORS[i % TRAFFIC_COLORS.length];

      const entity = new CarEntity(scene, terrain, collisionWorld, { model, color });
      if (cars) cars.push(entity);

      const dir = i % 3 === 0 ? -1 : 1;
      const segIdx = dir > 0 ? 0 : path.length - 1;

      this.agents.push({
        entity,
        path,
        segIdx,
        t: (i * 0.17) % 1,
        dir,
        speed: 8.5 + (i % 5) * 1.4
      });
    }
  }

  update(dt) {
    for (const a of this.agents) {
      if (a.entity.occupied || a.entity.takenByPlayer) continue;
      if (a.entity.stunTimer > 0) continue;

      const pts = a.path;
      const nextIdx = a.segIdx + a.dir;

      if (nextIdx < 0 || nextIdx >= pts.length) {
        a.dir *= -1;
        a.t = 0;
        continue;
      }

      const p0 = pts[a.segIdx];
      const p1 = pts[nextIdx];
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      const segLen = Math.hypot(dx, dz) || 1;

      a.t += (a.speed * dt) / segLen;
      if (a.t >= 1) {
        a.segIdx = nextIdx;
        a.t -= 1;
        continue;
      }

      const ux = dx / segLen;
      const uz = dz / segLen;
      // Pravostranný provoz (posun o 1.5 m doprava od osy silnice)
      const laneX = -uz * 1.5;
      const laneZ = ux * 1.5;

      const x = p0.x + dx * a.t + laneX;
      const z = p0.z + dz * a.t + laneZ;
      const y = this.terrain.getSurfaceHeight(x, z) + 0.24;
      const yAhead = this.terrain.getSurfaceHeight(x + ux * 1.5, z + uz * 1.5) + 0.24;
      const heading = Math.atan2(-ux, -uz);

      a.entity.position.set(x, y, z);
      a.entity.heading = heading;
      a.entity.trafficSpeed = a.speed;
      a.entity.mesh.position.set(x, y, z);
      a.entity.mesh.rotation.order = 'YXZ';
      a.entity.mesh.rotation.y = heading;
      a.entity.mesh.rotation.x = Math.atan2(yAhead - y, 1.5);
      for (const w of a.entity.wheels) {
        w.rotation.x -= a.speed * dt * 3.1;
      }
    }
  }
}
