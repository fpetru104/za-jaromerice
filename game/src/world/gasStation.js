import * as THREE from 'three';

const FUEL_X = -167.5;
const FUEL_Z = 609.0;

/**
 * Čerpací stanice v Jaroměřicích – tankování paliva a oprava vozidla.
 */
export class GasStationSystem {
  constructor(scene, terrain, collisionWorld, weaponSystem, player) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.weaponSystem = weaponSystem;
    this.player = player;

    this.pos = new THREE.Vector3(FUEL_X, 0, FUEL_Z);
    this.menuOpen = false;

    this.buildStation();
    this.buildModal();
    this.refreshPositions();
  }

  buildStation() {
    this.group = new THREE.Group();
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.4 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.35 });
    const pumpMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.3 });

    const pad = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.14, 7.5), concreteMat);
    pad.position.y = 0.05;
    pad.receiveShadow = true;
    this.group.add(pad);

    for (const px of [-4.4, 4.4]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.2, 0.42), canopyMat);
      col.position.set(px, 2.1, 0);
      col.castShadow = true;
      this.group.add(col);
    }

    const roof = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.5, 6.8), canopyMat);
    roof.position.y = 4.35;
    roof.castShadow = true;
    this.group.add(roof);

    const fascia = new THREE.Mesh(new THREE.BoxGeometry(11.3, 0.22, 6.9), stripeMat);
    fascia.position.y = 4.18;
    this.group.add(fascia);

    for (const px of [-2.0, 2.0]) {
      const pump = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.5, 0.55), pumpMat);
      pump.position.set(px, 0.85, 0);
      pump.castShadow = true;
      this.group.add(pump);

      const top = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.26, 0.58), stripeMat);
      top.position.set(px, 1.55, 0);
      this.group.add(top);
    }

    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 88);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BENZÍNKA', 128, 42);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('Palivo & Oprava [E]', 128, 74);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.3 });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.2, 0.14), signMat);
    sign.position.set(0, 5.15, 3.4);
    this.group.add(sign);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 4.7, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    ring.position.y = 0.13;
    this.group.add(ring);

    this.scene.add(this.group);
  }

  refreshPositions() {
    const fy = this.terrain.getSurfaceHeight(FUEL_X, FUEL_Z);
    this.pos.set(FUEL_X, fy, FUEL_Z);
    this.group.position.copy(this.pos);
  }

  isNearStation(pos) {
    return Math.hypot(pos.x - this.pos.x, pos.z - this.pos.z) < 8.5;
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

  openMenu(activeCar) {
    if (!activeCar) {
      this.weaponSystem.showToast('Přijeď sem autem, které chceš natankovat nebo opravit!');
      return;
    }
    document.exitPointerLock?.();
    this.weaponSystem.setAiming(false);
    this.weaponSystem.setFiring(false);
    this.menuOpen = true;

    const render = () => {
      const missingFuel = Math.max(0, Math.round(100 - (activeCar.fuel ?? 100)));
      const fuelCost = Math.max(20, missingFuel * 6);
      const needsRepair = activeCar.health < 99 || activeCar.damageLevel > 0.05;
      const repairCost = 300;

      const card = document.createElement('div');
      card.style.cssText =
        'width:min(380px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(239,68,68,0.5);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.65);';

      const title = document.createElement('div');
      title.textContent = 'Čerpací stanice Jaroměřice';
      title.style.cssText = 'font-size:16px;font-weight:800;color:#f87171;margin-bottom:6px;';
      card.appendChild(title);

      const status = document.createElement('div');
      status.innerHTML = `Palivo: <b>${Math.round(activeCar.fuel ?? 100)} %</b> · Stav vozu: <b>${Math.round(activeCar.health)} %</b> · Hotovost: <b style="color:#4ade80;">${this.weaponSystem.formatKc(this.weaponSystem.money)}</b>`;
      status.style.cssText = 'font-size:13px;color:#cbd5e1;margin-bottom:14px;';
      card.appendChild(status);

      const refuelBtn = document.createElement('button');
      refuelBtn.type = 'button';
      refuelBtn.disabled = missingFuel <= 0;
      refuelBtn.textContent = missingFuel <= 0 ? 'Nádrž je plná (100 %)' : `Natankovat do plna (${this.weaponSystem.formatKc(fuelCost)})`;
      refuelBtn.style.cssText =
        'width:100%;padding:10px;border-radius:10px;border:none;background:#dc2626;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;margin-bottom:8px;';
      if (missingFuel <= 0) {
        refuelBtn.style.background = '#334155';
        refuelBtn.style.color = '#94a3b8';
        refuelBtn.style.cursor = 'default';
      }
      refuelBtn.addEventListener('click', () => {
        if (this.weaponSystem.money < fuelCost) {
          this.weaponSystem.showToast('Nemáš dost peněz na natankování!');
          return;
        }
        this.weaponSystem.money -= fuelCost;
        activeCar.fuel = 100;
        this.weaponSystem.updateWeaponVisibility();
        this.weaponSystem.showToast(`Natankováno do plna (-${this.weaponSystem.formatKc(fuelCost)})`);
        render();
      });
      card.appendChild(refuelBtn);

      const repBtn = document.createElement('button');
      repBtn.type = 'button';
      repBtn.disabled = !needsRepair;
      repBtn.textContent = !needsRepair ? 'Auto je v 100% stavu' : `Opravit a umýt auto (${this.weaponSystem.formatKc(repairCost)})`;
      repBtn.style.cssText =
        'width:100%;padding:10px;border-radius:10px;border:none;background:#0284c7;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;margin-bottom:8px;';
      if (!needsRepair) {
        repBtn.style.background = '#334155';
        repBtn.style.color = '#94a3b8';
        repBtn.style.cursor = 'default';
      }
      repBtn.addEventListener('click', () => {
        if (this.weaponSystem.money < repairCost) {
          this.weaponSystem.showToast('Nemáš dost peněz na opravu!');
          return;
        }
        this.weaponSystem.money -= repairCost;
        activeCar.repair();
        this.weaponSystem.updateWeaponVisibility();
        this.weaponSystem.showToast(`Auto opraveno (-${this.weaponSystem.formatKc(repairCost)})`);
        render();
      });
      card.appendChild(repBtn);

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = 'Zavřít [Esc]';
      closeBtn.style.cssText =
        'width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;';
      closeBtn.addEventListener('click', () => this.closeMenu());
      card.appendChild(closeBtn);

      this.modalEl.innerHTML = '';
      this.modalEl.appendChild(card);
    };

    render();
    this.modalEl.style.display = 'flex';
  }
}
