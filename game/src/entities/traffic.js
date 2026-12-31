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
  constructor(scene, terrain, collisionWorld, roadPaths, cars = null, count = 96, busRoute = null, findRoadPath = null) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.cars = cars;
    this.roadPaths = roadPaths || [];
    this.findRoadPath = findRoadPath;
    this.agents = [];
    this.buses = [];
    this.stationBuses = [];
    this.activeShuttle = null;

    if (this.roadPaths.length > 0) {
      // Předpočet napojení křižovatek mezi ulicemi (graf všech uzlů v okruhu 4.0 m)
      this.nodeConnections = this.buildJunctionGraph(this.roadPaths);

      for (let i = 0; i < count; i++) {
        const pathIdx = Math.floor((i * 13 + 3) % this.roadPaths.length);
        const path = this.roadPaths[pathIdx];
        const TRAFFIC_MODELS = ['up', 'roomster', 'vw_golf', 'vw_passat', 'vw_tiguan', 'vw_transporter', 'vw_beetle', 'skoda_fabia', 'skoda_octavia', 'skoda_kodiaq'];
        const model = TRAFFIC_MODELS[i % TRAFFIC_MODELS.length];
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

    // Linkové autobusy: Moravské Budějovice -> Autobusové nádraží -> Třebíč (a zpět)
    if (busRoute && busRoute.length >= 2) {
      const busConfigs = [
        { frac: 0.12, dir: 1, stripe: 0x0284c7 },
        { frac: 0.45, dir: 1, stripe: 0xdc2626 },
        { frac: 0.58, dir: -1, stripe: 0x0284c7 },
        { frac: 0.86, dir: -1, stripe: 0x16a34a }
      ];
      for (const cfg of busConfigs) {
        const entity = new CarEntity(scene, terrain, collisionWorld, { model: 'bus', color: cfg.stripe });
        if (cars) cars.push(entity);
        const startIdx = Math.max(1, Math.min(busRoute.length - 2, Math.floor(cfg.frac * (busRoute.length - 1))));
        this.buses.push({
          entity,
          path: busRoute,
          segIdx: startIdx,
          t: 0,
          dir: cfg.dir,
          speed: 10.5,
          stopTimer: 0,
          stopCooldown: 0
        });
      }
    }

    // Čekající linkový autobus na autobusovém nádraží (CarEntity s fyzikou i zničitelností)
    const waitX = -72.5;
    const waitZ = -238.5;
    const waitHeading = Math.atan2(-(-127.7 - waitX), -(-282.0 - waitZ));
    const shuttleEntity = new CarEntity(scene, terrain, collisionWorld, {
      model: 'bus',
      color: 0x1d4ed8,
      x: waitX,
      z: waitZ,
      heading: waitHeading
    });
    if (cars) cars.push(shuttleEntity);

    this.shuttleBus = {
      entity: shuttleEntity,
      mesh: shuttleEntity.mesh,
      wheels: shuttleEntity.wheels,
      position: shuttleEntity.position,
      heading: waitHeading,
      homeX: waitX,
      homeZ: waitZ,
      homeHeading: waitHeading,
      respawnTimer: 0,
      speed: 0,
      riding: false,
      tripTime: 0,
      tripDuration: 5.2,
      startPos: new THREE.Vector3(waitX, shuttleEntity.position.y, waitZ),
      endPos: new THREE.Vector3(waitX, shuttleEntity.position.y, waitZ),
      destLabel: '',
      onArrive: null
    };
    this.stationBuses.push(this.shuttleBus);
  }

  spawnVillageBuses(villages) {
    if (!villages?.length) return;
    for (const v of villages) {
      let bx = v.x;
      let bz = v.z;
      let bHeading = Math.atan2(v.x, v.z);

      if (this.findRoadPath) {
        const route = this.findRoadPath(0, 0, v.x, v.z);
        if (route && route.length >= 2) {
          // Najdeme bod na silnici na okraji obce (~75 m před koncem trasy u obce)
          const last = route[route.length - 1];
          let chosenIdx = Math.max(0, route.length - 2);
          for (let i = route.length - 1; i >= 1; i--) {
            if (Math.hypot(route[i].x - last.x, route[i].z - last.z) >= 65) {
              chosenIdx = i;
              break;
            }
          }
          const p0 = route[chosenIdx];
          const p1 = route[Math.min(route.length - 1, chosenIdx + 1)];
          const dx = p1.x - p0.x;
          const dz = p1.z - p0.z;
          const len = Math.hypot(dx, dz) || 1;
          const ux = dx / len;
          const uz = dz / len;
          // Mírně na krajnici vpravo na příjezdu do obce
          bx = p0.x - uz * 1.8;
          bz = p0.z + ux * 1.8;
          bHeading = Math.atan2(-ux, -uz);
        }
      }

      const entity = new CarEntity(this.scene, this.terrain, this.collisionWorld, {
        model: 'bus',
        color: 0x0284c7,
        x: bx,
        z: bz,
        heading: bHeading
      });
      if (this.cars) this.cars.push(entity);

      this.stationBuses.push({
        entity,
        mesh: entity.mesh,
        wheels: entity.wheels,
        position: entity.position,
        heading: bHeading,
        homeX: bx,
        homeZ: bz,
        homeHeading: bHeading,
        respawnTimer: 0,
        speed: 0,
        riding: false,
        tripTime: 0,
        tripDuration: 7.0,
        startPos: new THREE.Vector3(bx, entity.position.y, bz),
        endPos: new THREE.Vector3(bx, entity.position.y, bz),
        destLabel: '',
        onArrive: null
      });
    }
  }

  getNearestStationBus(pos) {
    if (this.isShuttleRiding()) return null;
    let best = null;
    let bestDist = 7.0;
    for (const sb of this.stationBuses) {
      if (sb.riding || sb.entity.exploded || sb.entity.occupied) continue;
      const d = Math.hypot(pos.x - sb.position.x, pos.z - sb.position.z);
      if (d < bestDist) {
        bestDist = d;
        best = sb;
      }
    }
    return best;
  }

  isNearShuttleBus(pos) {
    return Boolean(this.getNearestStationBus(pos));
  }

  isShuttleRiding() {
    return Boolean(this.activeShuttle?.riding);
  }

  getRidingBus() {
    return this.activeShuttle?.riding ? this.activeShuttle : null;
  }

  estimateShuttleDistance(destX, destZ, busObj = null) {
    const sb = busObj || this.shuttleBus;
    if (!sb) return 0;
    const route = this.findRoadPath ? this.findRoadPath(sb.position.x, sb.position.z, destX, destZ) : [];
    if (!route || route.length < 2) {
      return Math.hypot(destX - sb.position.x, destZ - sb.position.z);
    }
    let total = 0;
    for (let i = 1; i < route.length; i++) {
      total += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z);
    }
    return total;
  }

  startShuttleTrip(destX, destZ, destLabel, onArrive, busObj = null) {
    const sb = busObj || this.shuttleBus;
    if (!sb || this.isShuttleRiding()) return;
    sb.riding = true;
    sb.tripTime = 0;
    this.activeShuttle = sb;

    let route = this.findRoadPath ? this.findRoadPath(sb.position.x, sb.position.z, destX, destZ) : [];
    if (!route || route.length < 2) {
      route = [
        { x: sb.position.x, z: sb.position.z },
        { x: destX, z: destZ }
      ];
    }

    const cumDist = [0];
    let totalDist = 0;
    for (let i = 1; i < route.length; i++) {
      totalDist += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z);
      cumDist.push(totalDist);
    }

    sb.routePts = route;
    sb.cumDist = cumDist;
    sb.totalDist = Math.max(1, totalDist);
    // Zrychlený timelapse po skutečných silnicích (~340 m/s, trvání 7 až 14 s)
    sb.tripDuration = Math.max(7.0, Math.min(14.0, sb.totalDist / 340));
    sb.destLabel = destLabel;
    sb.onArrive = onArrive;
  }

  createBusMesh(stripeColor = 0x0284c7) {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.15 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: stripeColor, roughness: 0.45 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.7 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
    const ledMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.85 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.7 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.5 });

    // Hlavní karoserie autobusu (délka 10.2 m, šířka 2.45 m, výška 2.75 m)
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.55, 10.2), bodyMat);
    hull.position.set(0, 1.65, 0);
    hull.castShadow = true;
    hull.receiveShadow = true;
    g.add(hull);

    // Barevný pruh linky po bocích
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.42, 10.22), stripeMat);
    stripe.position.set(0, 0.95, 0);
    g.add(stripe);

    // Panoramatické čelní sklo (-Z je směr jízdy) a boční okna
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.25, 0.08), glassMat);
    windshield.position.set(0, 2.0, -5.09);
    g.add(windshield);

    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.49, 1.05, 8.8), glassMat);
    sideWin.position.set(0, 2.05, 0.15);
    g.add(sideWin);

    // Oranžový LED panel linky nad čelním sklem
    const ledPanel = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.24, 0.09), ledMat);
    ledPanel.position.set(0, 2.75, -5.1);
    g.add(ledPanel);

    // Přední a zadní světla
    for (const sx of [-0.88, 0.88]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.08), headMat);
      hl.position.set(sx, 0.72, -5.1);
      g.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.08), tailMat);
      tl.position.set(sx, 0.82, 5.1);
      g.add(tl);
    }

    // 4 velká kola autobusu
    const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.3, 18);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheels = [];
    for (const [wx, wz] of [[-1.12, -3.1], [1.12, -3.1], [-1.12, 3.0], [1.12, 3.0]]) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.46, wz);
      w.castShadow = true;
      g.add(w);
      wheels.push(w);
    }

    return { mesh: g, wheels };
  }

  buildJunctionGraph(roadPaths) {
    const graph = roadPaths.map((pts) => pts.map(() => []));
    const snapDistSq = 4.0 * 4.0;
    const cellSize = 4.5;
    const grid = new Map();

    for (let pIdx = 0; pIdx < roadPaths.length; pIdx++) {
      const pts = roadPaths[pIdx];
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const key = `${Math.round(pt.x / cellSize)},${Math.round(pt.z / cellSize)}`;
        let b = grid.get(key);
        if (!b) {
          b = [];
          grid.set(key, b);
        }
        b.push({ pIdx, i, x: pt.x, z: pt.z });
      }
    }

    for (let pA = 0; pA < roadPaths.length; pA++) {
      const ptsA = roadPaths[pA];
      for (let iA = 0; iA < ptsA.length; iA++) {
        const a = ptsA[iA];
        const gx = Math.round(a.x / cellSize);
        const gz = Math.round(a.z / cellSize);
        for (let dxC = -1; dxC <= 1; dxC++) {
          for (let dzC = -1; dzC <= 1; dzC++) {
            const bucket = grid.get(`${gx + dxC},${gz + dzC}`);
            if (!bucket) continue;
            for (const item of bucket) {
              if (item.pIdx <= pA) continue;
              const dx = a.x - item.x;
              const dz = a.z - item.z;
              if (dx * dx + dz * dz <= snapDistSq) {
                const pB = item.pIdx;
                const iB = item.i;
                const ptsB = roadPaths[pB];
                if (iB + 1 < ptsB.length) graph[pA][iA].push({ pathIdx: pB, segIdx: iB, dir: 1 });
                if (iB - 1 >= 0) graph[pA][iA].push({ pathIdx: pB, segIdx: iB, dir: -1 });
                if (iA + 1 < ptsA.length) graph[pB][iB].push({ pathIdx: pA, segIdx: iA, dir: 1 });
                if (iA - 1 >= 0) graph[pB][iB].push({ pathIdx: pA, segIdx: iA, dir: -1 });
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
    for (const sb of this.stationBuses) {
      if (sb.entity?.exploded && !sb.riding && !sb.entity.occupied) {
        sb.respawnTimer = (sb.respawnTimer ?? 0) + dt;
        if (sb.respawnTimer >= 60) {
          sb.entity.repair();
          sb.entity.position.set(sb.homeX, 0, sb.homeZ);
          sb.entity.heading = sb.homeHeading;
          sb.entity.speed = 0;
          sb.entity.impactVx = 0;
          sb.entity.impactVz = 0;
          sb.entity.angularVel = 0;
          sb.entity.snapToTerrain();
          sb.heading = sb.homeHeading;
          sb.respawnTimer = 0;
        }
      } else {
        sb.respawnTimer = 0;
      }
    }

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

    // Aktualizace linkových autobusů (Moravské Budějovice <-> Autobusové nádraží <-> Třebíč)
    for (const b of this.buses) {
      if (b.entity.occupied || b.entity.takenByPlayer || b.entity.exploded) continue;
      if (b.entity.stunTimer > 0) continue;
      if (b.stopCooldown > 0) b.stopCooldown = Math.max(0, b.stopCooldown - dt);
      if (b.stopTimer > 0) {
        b.stopTimer = Math.max(0, b.stopTimer - dt);
        b.entity.trafficSpeed = 0;
        continue;
      }

      const pts = b.path;
      const nextIdx = b.segIdx + b.dir;
      if (nextIdx < 0 || nextIdx >= pts.length) {
        b.dir *= -1;
        b.t = 0;
        continue;
      }

      const p0 = pts[b.segIdx];
      const p1 = pts[nextIdx];
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      const segLen = Math.hypot(dx, dz) || 1;
      const ux = dx / segLen;
      const uz = dz / segLen;

      b.t += (b.speed * dt) / segLen;
      if (b.t >= 1) {
        b.segIdx = nextIdx;
        b.t -= 1;
        continue;
      }

      const laneX = -uz * 1.65;
      const laneZ = ux * 1.65;
      const x = p0.x + dx * b.t + laneX;
      const z = p0.z + dz * b.t + laneZ;

      // Krátké zastavení na zastávce na smyčce autobusového nádraží
      if (b.stopCooldown <= 0 && Math.hypot(x - -75.0, z - -228.0) < 4.5) {
        b.stopTimer = 2.5;
        b.stopCooldown = 25;
      }

      const y = this.terrain.getSurfaceHeight(x, z) + 0.24;
      const yAhead = this.terrain.getSurfaceHeight(x + ux * 2.5, z + uz * 2.5) + 0.24;
      const heading = Math.atan2(-ux, -uz);

      b.entity.position.set(x, y, z);
      b.entity.heading = heading;
      b.entity.trafficSpeed = b.speed;
      b.entity.mesh.position.set(x, y, z);
      b.entity.mesh.rotation.order = 'YXZ';
      b.entity.mesh.rotation.y = heading;
      b.entity.mesh.rotation.x = Math.atan2(yAhead - y, 2.5);
      for (const w of b.entity.wheels) {
        w.rotation.x -= b.speed * dt * 2.1;
      }
    }

    // Aktualizace linkového autobusu v timelapsu po skutečné silniční síti
    if (this.activeShuttle?.riding && this.activeShuttle.routePts?.length >= 2) {
      const sb = this.activeShuttle;
      sb.tripTime += dt;
      const rawT = Math.min(1, sb.tripTime / sb.tripDuration);
      const smoothT = rawT * rawT * (3 - 2 * rawT);
      const targetDist = smoothT * sb.totalDist;

      let seg = 0;
      while (seg < sb.cumDist.length - 2 && sb.cumDist[seg + 1] < targetDist) {
        seg++;
      }
      const d0 = sb.cumDist[seg];
      const d1 = sb.cumDist[seg + 1];
      const segLen = Math.max(0.01, d1 - d0);
      const localT = Math.max(0, Math.min(1, (targetDist - d0) / segLen));

      const p0 = sb.routePts[seg];
      const p1 = sb.routePts[seg + 1];
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      const ux = dx / segLen;
      const uz = dz / segLen;

      const laneX = -uz * 1.65;
      const laneZ = ux * 1.65;
      const nx = p0.x + dx * localT + laneX;
      const nz = p0.z + dz * localT + laneZ;
      const ny = this.terrain.getSurfaceHeight(nx, nz) + 0.24;
      const yAhead = this.terrain.getSurfaceHeight(nx + ux * 2.5, nz + uz * 2.5) + 0.24;
      const targetHeading = Math.atan2(-ux, -uz);
      sb.heading = targetHeading;

      const deriv = 6 * rawT * (1 - rawT);
      sb.speed = (sb.totalDist / sb.tripDuration) * deriv;
      sb.position.set(nx, ny, nz);
      sb.entity.heading = sb.heading;
      sb.entity.trafficSpeed = sb.speed;
      sb.mesh.position.copy(sb.position);
      sb.mesh.rotation.order = 'YXZ';
      sb.mesh.rotation.y = sb.heading;
      sb.mesh.rotation.x = Math.atan2(yAhead - ny, 2.5);
      for (const w of sb.wheels) {
        w.rotation.x -= Math.min(45, sb.speed) * dt * 2.0;
      }

      if (rawT >= 1) {
        sb.riding = false;
        sb.speed = 0;
        sb.entity.trafficSpeed = 0;
        this.activeShuttle = null;
        const cb = sb.onArrive;
        sb.onArrive = null;
        if (cb) cb(sb.position, sb.heading);
      }
    }
  }
}
