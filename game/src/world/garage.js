import * as THREE from 'three';
import { CarEntity } from '../entities/car.js';

const GARAGE_X = 319.0;
const GARAGE_Z = -117.5;
const SPAWN_X = 313.5;
const SPAWN_Z = -115.0;

/**
 * Vlastní garáž hráče – vyvolání zakoupených vozů uložených v localStorage.
 */
export class GarageSystem {
  constructor(scene, terrain, collisionWorld, cars, weaponSystem, player, initialOwned = []) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.cars = cars;
    this.weaponSystem = weaponSystem;
    this.player = player;

    this.ownedCars = Array.isArray(initialOwned) ? initialOwned : [];
    this.spawnedCar = null;
    this.menuOpen = false;
    this.pos = new THREE.Vector3(GARAGE_X, 0, GARAGE_Z);
    this.onChange = null;

    this.buildStand();
    this.buildModal();
    this.refreshPositions();
  }

  addOwnedCar(spec) {
    this.ownedCars.push({
      model: spec.model,
      name: spec.name,
      colorName: spec.colorName,
      color: spec.color
    });
    if (this.onChange) this.onChange();
  }

  buildStand() {
    this.group = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 1.95, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    ring.position.y = 0.08;
    this.group.add(ring);

    const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.9, 0.18), postMat);
    post.position.set(1.9, 0.95, -1.2);
    post.castShadow = true;
    this.group.add(post);

    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VLASTNÍ GARÁŽ', 128, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('Vyvolat auto [E]', 128, 92);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.28
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 0.12), signMat);
    sign.position.set(1.9, 2.05, -1.2);
    sign.rotation.y = -Math.PI * 0.5;
    this.group.add(sign);

    this.scene.add(this.group);
  }

  refreshPositions() {
    const gy = this.terrain.getSurfaceHeight(GARAGE_X, GARAGE_Z);
    this.pos.set(GARAGE_X, gy, GARAGE_Z);
    this.group.position.copy(this.pos);
  }

  isNearGarage(pos) {
    return this.player.active && Math.hypot(pos.x - this.pos.x, pos.z - this.pos.z) < 5.0;
  }

  buildModal() {
    this.modalEl = document.createElement('div');
    this.modalEl.style.cssText =
      'position:fixed;inset:0;z-index:65;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.74);backdrop-filter:blur(4px);';
    document.body.appendChild(this.modalEl);
  }

  closeMenu() {
    this.menuOpen = false;
    this.modalEl.style.display = 'none';
  }

  summonCar(item) {
    if (this.spawnedCar && !this.spawnedCar.occupied) {
      this.scene.remove(this.spawnedCar.mesh);
      const idx = this.cars.indexOf(this.spawnedCar);
      if (idx >= 0) this.cars.splice(idx, 1);
    }
    const car = new CarEntity(this.scene, this.terrain, this.collisionWorld, {
      model: item.model,
      color: item.color,
      x: SPAWN_X,
      z: SPAWN_Z,
      heading: Math.PI * 0.5,
      displayName: `${item.name} (${item.colorName})`
    });
    car.fuel = 100;
    this.cars.push(car);
    this.spawnedCar = car;
    this.closeMenu();
    this.weaponSystem.showToast(`Přistaveno z garáže: ${item.name} (${item.colorName})! Nasedni [E].`, 4.0);
  }

  openMenu() {
    document.exitPointerLock?.();
    this.weaponSystem.setAiming(false);
    this.weaponSystem.setFiring(false);
    this.menuOpen = true;

    const card = document.createElement('div');
    card.style.cssText =
      'width:min(460px,94vw);max-height:82vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.65);';

    const title = document.createElement('div');
    title.textContent = 'Vlastní garáž · Tvoje zakoupená auta';
    title.style.cssText = 'font-size:16px;font-weight:800;color:#38bdf8;margin-bottom:10px;';
    card.appendChild(title);

    if (this.ownedCars.length === 0) {
      const empty = document.createElement('div');
      empty.textContent = 'V garáži zatím nemáš žádné koupené auto. Kup si vůz v Autobazaru Kudláček!';
      empty.style.cssText = 'font-size:13px;color:#94a3b8;margin-bottom:14px;line-height:1.45;';
      card.appendChild(empty);
    } else {
      const list = document.createElement('div');
      list.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin-bottom:14px;';
      for (const item of this.ownedCars) {
        const row = document.createElement('div');
        row.style.cssText =
          'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);';
        const info = document.createElement('div');
        info.innerHTML = `<div style="font-weight:700;font-size:13px;">${item.name}</div><div style="font-size:11px;color:#94a3b8;">Barva: ${item.colorName}</div>`;
        row.appendChild(info);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Přistavit';
        btn.style.cssText =
          'padding:7px 14px;border-radius:8px;border:none;background:#0284c7;color:#fff;font:700 12px system-ui,sans-serif;cursor:pointer;';
        btn.addEventListener('click', () => this.summonCar(item));
        row.appendChild(btn);
        list.appendChild(row);
      }
      card.appendChild(list);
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
}
