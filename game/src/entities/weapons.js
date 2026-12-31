import * as THREE from 'three';

const PICKUP_X = 332.8;
const PICKUP_Z = 228.8;

/**
 * Spravuje sbírání zbraní u Střelnice, přepínání kolečkem myši, míření a střelbu.
 */
export class WeaponSystem {
  constructor(scene, terrain, player, cars) {
    this.scene = scene;
    this.terrain = terrain;
    this.player = player;
    this.cars = cars;

    this.weapons = ['none'];
    this.selectedIdx = 0;
    this.hasPistol = false;
    this.isAiming = false;
    this.cooldown = 0;
    this.recoilTimer = 0;
    this.effects = [];
    this.pickupPos = new THREE.Vector3(PICKUP_X, 0, PICKUP_Z);

    this.raycaster = new THREE.Raycaster();
    this.ndcCenter = new THREE.Vector2(0, 0);

    this.buildHandPistol();
    this.buildPickup();
    this.buildHud();
    this.refreshPickupHeight();
    this.updateWeaponVisibility();
  }

  hasAnyWeapon() {
    return this.weapons.length > 1;
  }

  get currentWeapon() {
    return this.weapons[this.selectedIdx] || 'none';
  }

  createPistolMesh(scale = 1) {
    const g = new THREE.Group();
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.78 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });

    // Závěr a hlaveň (míří podél -Y v lokálním prostoru paže, tedy dopředu při zvednuté paži)
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.055 * scale, 0.24 * scale, 0.065 * scale), gunMetal);
    slide.position.set(0, -0.10 * scale, 0.04 * scale);
    slide.castShadow = true;
    g.add(slide);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015 * scale, 0.015 * scale, 0.06 * scale, 8), gunMetal);
    barrel.position.set(0, -0.23 * scale, 0.045 * scale);
    g.add(barrel);

    // Rukojeť směrem -Z (dolů do dlaně při zvednuté paži)
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.048 * scale, 0.075 * scale, 0.13 * scale), gripMat);
    grip.position.set(0, -0.01 * scale, -0.025 * scale);
    grip.rotation.x = 0.2;
    grip.castShadow = true;
    g.add(grip);

    return g;
  }

  buildHandPistol() {
    this.handPistol = this.createPistolMesh(1.0);
    this.handPistol.position.set(0, -0.49, 0.02);
    this.player.rightArm.add(this.handPistol);

    // Záblesk z hlavně
    const flashMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 });
    this.muzzleFlash = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), flashMat);
    this.muzzleFlash.position.set(0, -0.28, 0.045);
    this.muzzleFlash.visible = false;
    this.handPistol.add(this.muzzleFlash);
  }

  buildPickup() {
    this.pickupGroup = new THREE.Group();

    const ringGeo = new THREE.RingGeometry(0.85, 1.15, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.08;
    this.pickupGroup.add(ring);

    // Vznášející se větší pistole před vchodem do Střelnice
    this.pickupModel = this.createPistolMesh(2.4);
    this.pickupModel.rotation.x = Math.PI / 2;
    this.pickupModel.position.y = 1.05;
    this.pickupGroup.add(this.pickupModel);

    this.scene.add(this.pickupGroup);
  }

  refreshPickupHeight() {
    const y = this.terrain.getSurfaceHeight(PICKUP_X, PICKUP_Z);
    this.pickupPos.set(PICKUP_X, y, PICKUP_Z);
    if (this.pickupGroup) {
      this.pickupGroup.position.copy(this.pickupPos);
    }
  }

  buildHud() {
    const style = document.createElement('style');
    style.textContent = `
      #crosshair {
        position: fixed; left: 50%; top: 50%;
        width: 18px; height: 18px; margin: -9px 0 0 -9px;
        pointer-events: none; z-index: 40; display: none;
      }
      #crosshair::before, #crosshair::after {
        content: ''; position: absolute; background: rgba(255,255,255,0.92);
        box-shadow: 0 0 3px rgba(0,0,0,0.85);
      }
      #crosshair::before { left: 8px; top: 0; width: 2px; height: 18px; }
      #crosshair::after { top: 8px; left: 0; width: 18px; height: 2px; }
      #crosshair.aiming { transform: scale(1.25); }
      #crosshair.aiming::before, #crosshair.aiming::after { background: #facc15; }
      #weapon-badge {
        position: fixed; right: 18px; bottom: 72px; z-index: 40;
        padding: 7px 12px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.78); color: #f8fafc;
        border: 1px solid rgba(255,255,255,0.16);
        font: 600 13px/1.2 system-ui, sans-serif;
        pointer-events: none; display: none;
      }
      #weapon-toast {
        position: fixed; left: 50%; top: 76px; transform: translateX(-50%);
        z-index: 45; padding: 9px 16px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.88); color: #fde047;
        border: 1px solid rgba(250, 204, 21, 0.45);
        font: 600 14px/1.3 system-ui, sans-serif;
        pointer-events: none; display: none;
      }
    `;
    document.head.appendChild(style);

    this.crosshairEl = document.createElement('div');
    this.crosshairEl.id = 'crosshair';
    document.body.appendChild(this.crosshairEl);

    this.badgeEl = document.createElement('div');
    this.badgeEl.id = 'weapon-badge';
    document.body.appendChild(this.badgeEl);

    this.toastEl = document.createElement('div');
    this.toastEl.id = 'weapon-toast';
    document.body.appendChild(this.toastEl);
    this.toastTimer = 0;
  }

  showToast(msg, duration = 4.0) {
    if (!this.toastEl) return;
    this.toastEl.textContent = msg;
    this.toastEl.style.display = 'block';
    this.toastTimer = duration;
  }

  cycleWeapon(step = 1) {
    if (this.weapons.length <= 1) return;
    this.selectedIdx = (this.selectedIdx + step + this.weapons.length) % this.weapons.length;
    if (this.currentWeapon === 'none') {
      this.isAiming = false;
    }
    this.updateWeaponVisibility();
  }

  setAiming(aiming) {
    this.isAiming = aiming && this.currentWeapon !== 'none' && this.player.active;
    if (this.crosshairEl) {
      this.crosshairEl.classList.toggle('aiming', this.isAiming);
    }
  }

  updateWeaponVisibility() {
    const hasPistolEquipped = this.currentWeapon === 'pistol' && this.player.active;
    if (this.handPistol) {
      this.handPistol.visible = hasPistolEquipped;
    }
    if (this.crosshairEl) {
      this.crosshairEl.style.display = hasPistolEquipped ? 'block' : 'none';
      this.crosshairEl.classList.toggle('aiming', this.isAiming);
    }
    if (this.badgeEl) {
      if (this.hasAnyWeapon() && this.player.active) {
        this.badgeEl.style.display = 'block';
        this.badgeEl.textContent =
          this.currentWeapon === 'pistol' ? 'Pistole 9mm · ∞' : 'Holé ruce';
      } else {
        this.badgeEl.style.display = 'none';
      }
    }
  }

  spawnTracer(startPos, endPos) {
    const dist = startPos.distanceTo(endPos);
    if (dist < 0.1) return;
    const mat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.9 });
    const geo = new THREE.CylinderGeometry(0.018, 0.018, dist, 5);
    geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(startPos).add(endPos).multiplyScalar(0.5);
    mesh.lookAt(endPos);
    this.scene.add(mesh);
    this.effects.push({ mesh, life: 0.075, maxLife: 0.075 });
  }

  spawnImpactSpark(pos, isCar = false) {
    const mat = new THREE.MeshBasicMaterial({
      color: isCar ? 0xf97316 : 0xe2e8f0,
      transparent: true,
      opacity: 0.95
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(isCar ? 0.22 : 0.12, 7, 6), mat);
    mesh.position.copy(pos);
    this.scene.add(mesh);
    this.effects.push({ mesh, life: 0.16, maxLife: 0.16, grow: 2.2 });
  }

  shoot(camera) {
    if (this.currentWeapon !== 'pistol' || !this.player.active || this.cooldown > 0) return;

    this.cooldown = 0.22;
    this.recoilTimer = 0.16;

    // Zvedneme ruku a srovnáme hráče podle kamery
    this.player.rightArm.rotation.x = -Math.PI * 0.48;
    this.player.mesh.updateMatrixWorld(true);

    const muzzlePos = new THREE.Vector3();
    this.muzzleFlash.getWorldPosition(muzzlePos);
    this.muzzleFlash.visible = true;

    this.raycaster.setFromCamera(this.ndcCenter, camera);
    this.raycaster.far = 160;

    // Test zásahu aut
    const carMeshes = [];
    for (const c of this.cars) {
      if (c.mesh && !c.occupied) carMeshes.push(c.mesh);
    }

    const carHits = this.raycaster.intersectObjects(carMeshes, true);
    let endPos = new THREE.Vector3();
    this.raycaster.ray.at(120, endPos);
    let hitCar = null;
    let bestDist = Infinity;

    if (carHits.length > 0) {
      bestDist = carHits[0].distance;
      endPos.copy(carHits[0].point);
      let obj = carHits[0].object;
      while (obj && !obj.userData?.carEntity) obj = obj.parent;
      hitCar = obj?.userData?.carEntity || null;
    }

    // Zkontrolujeme, jestli před autem nestojí terén nebo překážka (zjednodušený check)
    if (hitCar) {
      hitCar.applyBulletHit(28);
      this.spawnImpactSpark(endPos, true);
    } else {
      this.spawnImpactSpark(endPos, false);
    }

    this.spawnTracer(muzzlePos, endPos);
  }

  update(dt, cameraYaw) {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.recoilTimer > 0) {
      this.recoilTimer = Math.max(0, this.recoilTimer - dt);
      if (this.muzzleFlash) {
        this.muzzleFlash.visible = this.recoilTimer > 0.10;
      }
    } else if (this.muzzleFlash) {
      this.muzzleFlash.visible = false;
    }

    if (this.toastTimer > 0) {
      this.toastTimer = Math.max(0, this.toastTimer - dt);
      if (this.toastTimer <= 0 && this.toastEl) {
        this.toastEl.style.display = 'none';
      }
    }

    // Animace pickupu před Střelnicí a kontrola sebrání
    if (!this.hasPistol && this.pickupGroup) {
      this.pickupModel.rotation.y += dt * 1.8;
      this.pickupModel.position.y = 1.05 + Math.sin(performance.now() * 0.003) * 0.12;

      if (this.player.active) {
        const d = Math.hypot(
          this.player.position.x - this.pickupPos.x,
          this.player.position.z - this.pickupPos.z
        );
        if (d < 2.8) {
          this.hasPistol = true;
          this.weapons.push('pistol');
          this.selectedIdx = this.weapons.length - 1;
          this.pickupGroup.visible = false;
          this.showToast('Sebrána Pistole 9mm! (Kolečko: zbraň, LMB: střelba, RMB: míření)', 5.5);
        }
      }
    }

    // Aktualizace tracerů a jisker
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        this.scene.remove(fx.mesh);
        this.effects.splice(i, 1);
      } else {
        fx.mesh.material.opacity = Math.max(0, fx.life / fx.maxLife);
        if (fx.grow) fx.mesh.scale.addScalar(dt * fx.grow);
      }
    }

    this.updateWeaponVisibility();

    // Póza ruky a natočení postavy při míření nebo výstřelu
    if (this.currentWeapon === 'pistol' && this.player.active) {
      if (this.isAiming || this.recoilTimer > 0) {
        const recoilKick = (this.recoilTimer / 0.16) * 0.28;
        this.player.rightArm.rotation.x = -Math.PI * 0.48 - recoilKick;
        this.player.yaw = cameraYaw + Math.PI;
        this.player.mesh.rotation.y = this.player.yaw;
      }
    }
  }
}
