import * as THREE from 'three';
import { CarEntity } from './car.js';
import { LANDMARK_LOCATIONS } from '../world/landmarks.js';
import { wgs84ToMeters } from '../world/geo.js';

const TAXI_X = -51.5;
const TAXI_Z = -216.8;
const TAXI_HEADING = Math.atan2(-( -40.5 - (-53.6) ), -( -209.3 - (-218.3) ));
const STAND_X = -55.0;
const STAND_Z = -219.5;
const RATE_KC_PER_KM = 1000;

const TAXI_VILLAGES = [
  'blatnice',
  'bohusice',
  'bonov',
  'lesunky',
  'lukov',
  'ohrazenice',
  'popovice',
  'prilozany',
  'pristpo',
  'ratiborice',
  'vacenovice'
];

/**
 * Stanoviště Taxi s aktivní zakázkou do okolní obce za 5 000 Kč a návratem zpět.
 */
export class TaxiSystem {
  constructor(scene, terrain, collisionWorld, cars, weaponSystem, player) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.cars = cars;
    this.weaponSystem = weaponSystem;
    this.player = player;

    this.standPos = new THREE.Vector3(STAND_X, 0, STAND_Z);
    this.currentJob = null;
    this.missionActive = false;
    this.returning = false;
    this.respawnTimer = 0;
    this.findRoadPath = null;

    this.car = new CarEntity(scene, terrain, collisionWorld, {
      model: 'vw_passat',
      color: 0xfacc15,
      x: TAXI_X,
      z: TAXI_Z,
      heading: TAXI_HEADING,
      displayName: 'Taxi'
    });
    this.car.isTaxi = true;
    if (this.cars) this.cars.push(this.car);

    this.addRoofTaxiSign();
    this.buildStand();
    this.buildBeacon();
    this.buildHud();
    this.pickNextJob();
    this.refreshPositions();
  }

  addRoofTaxiSign() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, 0, 128, 64);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 122, 58);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TAXI', 64, 34);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xfef08a,
      emissiveMap: tex,
      emissiveIntensity: 0.55
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.24), signMat);
    sign.position.set(0, 1.66, 0.1);
    this.car.mesh.add(sign);
  }

  buildStand() {
    this.standGroup = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 0.16), postMat);
    post.position.y = 1.1;
    post.castShadow = true;
    this.standGroup.add(post);

    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TAXI', 128, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('1 000 Kč/km', 128, 92);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.28
    });
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.85, 0.12), signMat);
    board.position.y = 2.35;
    board.rotation.y = TAXI_HEADING;
    this.standGroup.add(board);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 1.9, 24).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    ring.position.y = 0.08;
    this.standGroup.add(ring);

    this.scene.add(this.standGroup);
  }

  buildBeacon() {
    this.beaconGroup = new THREE.Group();
    const fill = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 36).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4
      })
    );
    fill.position.y = 0.16;
    this.beaconGroup.add(fill);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(5.2, 6.2, 36).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -6
      })
    );
    ring.position.y = 0.18;
    this.beaconGroup.add(ring);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 85, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    beam.position.y = 42.5;
    this.beaconGroup.add(beam);

    this.beaconGroup.visible = false;
    this.scene.add(this.beaconGroup);
  }

  buildHud() {
    this.hudEl = document.createElement('div');
    this.hudEl.style.cssText =
      'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:42;display:none;padding:9px 16px;border-radius:12px;background:rgba(15,23,42,0.92);color:#facc15;border:1px solid rgba(250,204,21,0.55);font:700 14px/1.25 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.45);pointer-events:none;';
    document.body.appendChild(this.hudEl);
  }

  setRoadFinder(findRoadPath) {
    this.findRoadPath = findRoadPath;
    if (this.currentJob) {
      this.snapJobToRoad(this.currentJob);
      const by = this.terrain.getSurfaceHeight(this.currentJob.x, this.currentJob.z);
      this.beaconGroup.position.set(this.currentJob.x, by, this.currentJob.z);
    }
  }

  snapJobToRoad(job) {
    let distMeters = Math.hypot(job.rawX - TAXI_X, job.rawZ - TAXI_Z);
    if (this.findRoadPath) {
      const route = this.findRoadPath(TAXI_X, TAXI_Z, job.rawX, job.rawZ);
      if (route && route.length > 0) {
        const endPt = route[route.length - 1];
        job.x = endPt.x;
        job.z = endPt.z;
        distMeters = 0;
        for (let i = 1; i < route.length; i++) {
          distMeters += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z);
        }
        if (distMeters < 50) {
          distMeters = Math.hypot(job.x - TAXI_X, job.z - TAXI_Z);
        }
      }
    }
    job.distKm = distMeters / 1000;
    job.reward = Math.max(500, Math.round(job.distKm * RATE_KC_PER_KM));
  }

  pickNextJob() {
    const prevKey = this.currentJob?.key;
    const pool = TAXI_VILLAGES.filter((k) => k !== prevKey && LANDMARK_LOCATIONS[k]);
    const key = pool[Math.floor(Math.random() * pool.length)] || 'blatnice';
    const loc = LANDMARK_LOCATIONS[key];
    const { x, z } = wgs84ToMeters(loc.lon, loc.lat);
    this.currentJob = {
      key,
      label: loc.label,
      rawX: x,
      rawZ: z,
      x,
      z,
      distKm: 0,
      reward: 1000
    };
    this.snapJobToRoad(this.currentJob);
    const by = this.terrain.getSurfaceHeight(this.currentJob.x, this.currentJob.z);
    this.beaconGroup.position.set(this.currentJob.x, by, this.currentJob.z);
  }

  refreshPositions() {
    const sy = this.terrain.getSurfaceHeight(STAND_X, STAND_Z);
    this.standPos.set(STAND_X, sy, STAND_Z);
    if (this.standGroup) this.standGroup.position.copy(this.standPos);
    this.car.snapToTerrain();
    if (this.currentJob) {
      const by = this.terrain.getSurfaceHeight(this.currentJob.x, this.currentJob.z);
      this.beaconGroup.position.set(this.currentJob.x, by, this.currentJob.z);
    }
  }

  isNearTaxi(pos) {
    return this.player.active && !this.car.exploded && Math.hypot(pos.x - this.car.position.x, pos.z - this.car.position.z) < 5.2;
  }

  getPromptText() {
    const dest = this.currentJob?.label || 'okolní obec';
    const rewardStr = this.weaponSystem.formatKc(this.currentJob?.reward || 1000);
    return `Nastoupit do Taxi · Zakázka: ${dest} (${rewardStr}) [E]`;
  }

  onEnterTaxi() {
    if (!this.currentJob) this.pickNextJob();
    this.missionActive = true;
    this.beaconGroup.visible = true;
    const rewardStr = this.weaponSystem.formatKc(this.currentJob.reward);
    this.weaponSystem.showToast(
      `Taxi zakázka: Dovez zákazníka do obce ${this.currentJob.label} (odměna ${rewardStr})!`,
      4.5
    );
  }

  resetTaxiToStand() {
    this.car.occupied = false;
    this.car.repair();
    this.car.position.set(TAXI_X, 0, TAXI_Z);
    this.car.heading = TAXI_HEADING;
    this.car.speed = 0;
    this.car.impactVx = 0;
    this.car.impactVz = 0;
    this.car.angularVel = 0;
    this.car.snapToTerrain();
  }

  completeMission(onReturnPlayer) {
    const doneLabel = this.currentJob?.label || 'cíl';
    const reward = this.currentJob?.reward || 1000;
    this.missionActive = false;
    this.returning = true;
    this.beaconGroup.visible = false;
    this.hudEl.style.display = 'none';

    this.weaponSystem.money += reward;
    this.weaponSystem.updateWeaponVisibility();

    this.weaponSystem.showToast(
      `Zakázka do obce ${doneLabel} dokončena! +${this.weaponSystem.formatKc(reward)} · Timelapse návrat na stanoviště…`,
      4.5
    );

    if (onReturnPlayer) {
      onReturnPlayer(TAXI_X, TAXI_Z, () => {
        this.returning = false;
        this.resetTaxiToStand();
        this.pickNextJob();
        this.weaponSystem.showToast(`Další taxi zakázka připravena: ${this.currentJob.label}`, 4.0);
      });
    } else {
      this.returning = false;
      this.resetTaxiToStand();
      this.pickNextJob();
    }
  }

  update(dt, activeCar, onReturnPlayer) {
    // Obnova zničeného taxi po 60 s
    if (this.car.exploded && !this.car.occupied) {
      this.respawnTimer += dt;
      if (this.respawnTimer >= 60) {
        this.resetTaxiToStand();
        this.respawnTimer = 0;
      }
    } else {
      this.respawnTimer = 0;
    }

    const drivingTaxi = activeCar === this.car;
    if (drivingTaxi && !this.missionActive && !this.returning) {
      this.onEnterTaxi();
    }

    this.beaconGroup.visible = this.missionActive;
    if (this.missionActive && this.currentJob) {
      const dist = Math.hypot(this.car.position.x - this.currentJob.x, this.car.position.z - this.currentJob.z);
      this.hudEl.style.display = 'block';
      this.hudEl.textContent = `Taxi zakázka: ${this.currentJob.label} · Zbývá ${Math.round(dist)} m · Odměna: ${this.weaponSystem.formatKc(this.currentJob.reward)}`;

      if (drivingTaxi && dist < 6.2) {
        this.completeMission(onReturnPlayer);
      }
    } else {
      this.hudEl.style.display = 'none';
    }
  }
}
