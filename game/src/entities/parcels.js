import * as THREE from 'three';
import { LANDMARK_LOCATIONS } from '../world/landmarks.js';
import { wgs84ToMeters } from '../world/geo.js';

const BOX_HUB_X = -91.8;
const BOX_HUB_Z = -222.5;

const PARCEL_TARGETS = [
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
  'vacenovice',
  'zamek',
  'radnice',
  'nemocnice',
  'skola'
];

/**
 * Rozvoz balíků z výdejních boxů (AlzaBox, GLS Box, Z-BOX) za odměnu.
 */
export class ParcelDeliverySystem {
  constructor(scene, terrain, weaponSystem, player) {
    this.scene = scene;
    this.terrain = terrain;
    this.weaponSystem = weaponSystem;
    this.player = player;

    this.hubPos = new THREE.Vector3(BOX_HUB_X, 0, BOX_HUB_Z);
    this.activeJob = null;
    this.findRoadPath = null;
    this.menuOpen = false;

    this.buildHubRing();
    this.buildTargetRing();
    this.buildHud();
    this.buildModal();
    this.refreshPositions();
  }

  buildHubRing() {
    this.hubRing = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.1, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    this.scene.add(this.hubRing);
  }

  buildTargetRing() {
    this.targetGroup = new THREE.Group();
    const fill = new THREE.Mesh(
      new THREE.CircleGeometry(5.0, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4
      })
    );
    fill.position.y = 0.16;
    this.targetGroup.add(fill);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(5.0, 6.0, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -6
      })
    );
    ring.position.y = 0.18;
    this.targetGroup.add(ring);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 80, 14, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    beam.position.y = 40;
    this.targetGroup.add(beam);

    this.targetGroup.visible = false;
    this.scene.add(this.targetGroup);
  }

  buildHud() {
    this.hudEl = document.createElement('div');
    this.hudEl.style.cssText =
      'position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:42;display:none;padding:8px 14px;border-radius:12px;background:rgba(15,23,42,0.92);color:#67e8f9;border:1px solid rgba(34,211,238,0.5);font:700 13px/1.25 system-ui,sans-serif;pointer-events:none;';
    document.body.appendChild(this.hudEl);
  }

  buildModal() {
    this.modalEl = document.createElement('div');
    this.modalEl.style.cssText =
      'position:fixed;inset:0;z-index:65;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.74);backdrop-filter:blur(4px);';
    document.body.appendChild(this.modalEl);
  }

  setRoadFinder(fn) {
    this.findRoadPath = fn;
  }

  refreshPositions() {
    const hy = this.terrain.getSurfaceHeight(BOX_HUB_X, BOX_HUB_Z);
    this.hubPos.set(BOX_HUB_X, hy, BOX_HUB_Z);
    this.hubRing.position.set(BOX_HUB_X, hy + 0.08, BOX_HUB_Z);
    if (this.activeJob) {
      const ty = this.terrain.getSurfaceHeight(this.activeJob.x, this.activeJob.z);
      this.targetGroup.position.set(this.activeJob.x, ty, this.activeJob.z);
    }
  }

  isNearHub(pos) {
    return this.player.active && Math.hypot(pos.x - this.hubPos.x, pos.z - this.hubPos.z) < 6.5;
  }

  closeMenu() {
    this.menuOpen = false;
    this.modalEl.style.display = 'none';
  }

  startJob(brand) {
    const key = PARCEL_TARGETS[Math.floor(Math.random() * PARCEL_TARGETS.length)];
    const loc = LANDMARK_LOCATIONS[key];
    if (!loc) return;
    let { x, z } = wgs84ToMeters(loc.lon, loc.lat);
    let distMeters = Math.hypot(x - BOX_HUB_X, z - BOX_HUB_Z);

    if (this.findRoadPath) {
      const route = this.findRoadPath(BOX_HUB_X, BOX_HUB_Z, x, z);
      if (route && route.length > 0) {
        const endPt = route[route.length - 1];
        x = endPt.x;
        z = endPt.z;
        distMeters = 0;
        for (let i = 1; i < route.length; i++) {
          distMeters += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z);
        }
        if (distMeters < 60) distMeters = Math.hypot(x - BOX_HUB_X, z - BOX_HUB_Z);
      }
    }

    const reward = Math.max(600, Math.round((distMeters / 1000) * 850));
    this.activeJob = { brand, label: loc.label, x, z, reward };
    const ty = this.terrain.getSurfaceHeight(x, z);
    this.targetGroup.position.set(x, ty, z);
    this.targetGroup.visible = true;
    this.closeMenu();
    this.weaponSystem.showToast(
      `Balík z ${brand}: Doruč do ${loc.label} (odměna ${this.weaponSystem.formatKc(reward)})!`,
      4.5
    );
  }

  openMenu() {
    document.exitPointerLock?.();
    this.weaponSystem.setAiming(false);
    this.weaponSystem.setFiring(false);
    this.menuOpen = true;

    const card = document.createElement('div');
    card.style.cssText =
      'width:min(400px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(34,211,238,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.65);';

    const title = document.createElement('div');
    title.textContent = 'Rozvoz balíků · Výdejní boxy';
    title.style.cssText = 'font-size:16px;font-weight:800;color:#22d3ee;margin-bottom:6px;';
    card.appendChild(title);

    const sub = document.createElement('div');
    sub.textContent = this.activeJob
      ? `Aktuální zásilka (${this.activeJob.brand}): ${this.activeJob.label}`
      : 'Vyber výdejní box a rozvez zásilku autem nebo pěšky (850 Kč/km):';
    sub.style.cssText = 'font-size:13px;color:#cbd5e1;margin-bottom:12px;';
    card.appendChild(sub);

    for (const brand of ['AlzaBox', 'GLS Box', 'Z-BOX']) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `Vyzvednout balík z ${brand}`;
      btn.style.cssText =
        'width:100%;padding:10px;border-radius:10px;border:none;background:#0891b2;color:#fff;font:700 13px system-ui,sans-serif;cursor:pointer;margin-bottom:8px;';
      btn.addEventListener('click', () => this.startJob(brand));
      card.appendChild(btn);
    }

    if (this.activeJob) {
      const cancelJobBtn = document.createElement('button');
      cancelJobBtn.type = 'button';
      cancelJobBtn.textContent = 'Zrušit aktuální rozvoz';
      cancelJobBtn.style.cssText =
        'width:100%;padding:8px;border-radius:10px;border:1px solid rgba(239,68,68,0.45);background:transparent;color:#f87171;font:600 12px system-ui,sans-serif;cursor:pointer;margin-bottom:8px;';
      cancelJobBtn.addEventListener('click', () => {
        this.activeJob = null;
        this.targetGroup.visible = false;
        this.hudEl.style.display = 'none';
        this.closeMenu();
      });
      card.appendChild(cancelJobBtn);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = 'Zavřít [Esc]';
    closeBtn.style.cssText =
      'width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;';
    closeBtn.addEventListener('click', () => this.closeMenu());
    card.appendChild(closeBtn);

    this.modalEl.innerHTML = '';
    this.modalEl.appendChild(card);
    this.modalEl.style.display = 'flex';
  }

  update(activePos) {
    if (!this.activeJob) {
      this.hudEl.style.display = 'none';
      this.targetGroup.visible = false;
      return;
    }
    const dist = Math.hypot(activePos.x - this.activeJob.x, activePos.z - this.activeJob.z);
    this.targetGroup.visible = true;
    this.hudEl.style.display = 'block';
    this.hudEl.textContent = `Balík (${this.activeJob.brand}): ${this.activeJob.label} · Zbývá ${Math.round(dist)} m · ${this.weaponSystem.formatKc(this.activeJob.reward)}`;

    if (dist < 6.5) {
      const done = this.activeJob;
      this.activeJob = null;
      this.targetGroup.visible = false;
      this.hudEl.style.display = 'none';
      this.weaponSystem.money += done.reward;
      this.weaponSystem.updateWeaponVisibility();
      this.weaponSystem.showToast(
        `Balík z ${done.brand} doručen do ${done.label}! +${this.weaponSystem.formatKc(done.reward)}`,
        4.5
      );
    }
  }
}
