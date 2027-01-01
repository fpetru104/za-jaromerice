import * as THREE from 'three';

const RANGE_X = 332.8;
const RANGE_Z = 228.8;
const MINIGAME_X = 338.0;
const MINIGAME_Z = 244.0;
const ATM_X = 203.8;
const ATM_Z = 47.2;

const WEAPON_DEFS = {
  pistol: {
    id: 'pistol',
    name: 'Pistole 9mm',
    desc: 'Přesná ruční zbraň na krátkou a střední vzdálenost',
    price: 1200,
    damage: 28,
    cooldown: 0.24,
    pellets: 1,
    spread: 0,
    auto: false
  },
  shotgun: {
    id: 'shotgun',
    name: 'Brokovnice',
    desc: 'Silný rozptyl 6 broků – zničí auto na 1–2 rány',
    price: 3500,
    damage: 18,
    cooldown: 0.85,
    pellets: 6,
    spread: 0.045,
    auto: false
  },
  rifle: {
    id: 'rifle',
    name: 'Útočná puška',
    desc: 'Rychlá automatická palba při podržení levého tlačítka',
    price: 6000,
    damage: 22,
    cooldown: 0.11,
    pellets: 1,
    spread: 0.012,
    auto: true
  }
};

/**
 * Spravuje peníze, bankomat u radnice, obchod Střelnice, 3 zbraně a univerzální náboje.
 */
export class WeaponSystem {
  constructor(scene, terrain, player, cars, collisionWorld = null) {
    this.scene = scene;
    this.terrain = terrain;
    this.player = player;
    this.cars = cars;
    this.collisionWorld = collisionWorld;

    this.money = 500;
    this.bankMoney = 0;
    this.ammo = 0;
    this.weapons = ['none'];
    this.onStateChange = null;
    this._lastSavedMoney = 500;
    this.selectedIdx = 0;
    this.isAiming = false;
    this.isFiring = false;
    this.cooldown = 0;
    this.recoilTimer = 0;
    this.effects = [];
    this.menuOpen = false;
    this.minigameActive = false;
    this.minigameEarned = 0;
    this.minigameHits = 0;
    this.savedLoadout = null;
    this.minigameTime = 0;
    this.targets = [];

    this.rangePos = new THREE.Vector3(RANGE_X, 0, RANGE_Z);
    this.minigamePos = new THREE.Vector3(MINIGAME_X, 0, MINIGAME_Z);
    this.atmPos = new THREE.Vector3(ATM_X, 0, ATM_Z);

    this.raycaster = new THREE.Raycaster();
    this.ndcCenter = new THREE.Vector2(0, 0);

    this.buildHandModels();
    this.buildRangeStand();
    this.buildTargetRange();
    this.buildAtmModel();
    this.buildHud();
    this.refreshPositions();
    this.updateWeaponVisibility();
  }

  hasAnyWeapon() {
    return this.weapons.length > 1;
  }

  get currentWeapon() {
    return this.weapons[this.selectedIdx] || 'none';
  }

  createGunMesh(type) {
    const g = new THREE.Group();
    const gunMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.78 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 });

    if (type === 'pistol') {
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.24, 0.065), gunMetal);
      slide.position.set(0, -0.10, 0.04);
      slide.castShadow = true;
      g.add(slide);

      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.06, 8), gunMetal);
      barrel.position.set(0, -0.23, 0.045);
      g.add(barrel);

      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.075, 0.13), gripMat);
      grip.position.set(0, -0.01, -0.025);
      grip.rotation.x = 0.2;
      grip.castShadow = true;
      g.add(grip);
    } else if (type === 'shotgun') {
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.10), woodMat);
      stock.position.set(0, 0.06, 0.01);
      stock.castShadow = true;
      g.add(stock);

      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.68, 8), gunMetal);
      barrel.position.set(0, -0.34, 0.045);
      barrel.castShadow = true;
      g.add(barrel);

      const pump = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.07), woodMat);
      pump.position.set(0, -0.32, 0.015);
      g.add(pump);
    } else if (type === 'rifle') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.44, 0.10), gunMetal);
      body.position.set(0, -0.14, 0.04);
      body.castShadow = true;
      g.add(body);

      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.34, 8), gunMetal);
      barrel.position.set(0, -0.48, 0.05);
      barrel.castShadow = true;
      g.add(barrel);

      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.08, 0.18), gripMat);
      mag.position.set(0, -0.22, -0.08);
      mag.rotation.x = -0.22;
      g.add(mag);

      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.07, 0.12), gripMat);
      grip.position.set(0, -0.02, -0.03);
      g.add(grip);
    }

    return g;
  }

  buildHandModels() {
    this.handModels = {
      pistol: this.createGunMesh('pistol'),
      shotgun: this.createGunMesh('shotgun'),
      rifle: this.createGunMesh('rifle')
    };
    for (const key of Object.keys(this.handModels)) {
      const m = this.handModels[key];
      m.position.set(0, -0.49, 0.02);
      m.visible = false;
      this.player.rightArm.add(m);
    }

    const flashMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 });
    this.muzzleFlash = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), flashMat);
    this.muzzleFlash.position.set(0, -0.82, 0.05);
    this.muzzleFlash.visible = false;
    this.player.rightArm.add(this.muzzleFlash);
  }

  buildRangeStand() {
    this.rangeGroup = new THREE.Group();

    const ringGeo = new THREE.RingGeometry(1.1, 1.45, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.position.y = 0.08;
    this.rangeGroup.add(ring);

    const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.8, 0.22), standMat);
    post.position.y = 0.9;
    post.castShadow = true;
    this.rangeGroup.add(post);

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
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STŘELNICE', 128, 54);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillText('Zbraně a náboje [E]', 128, 92);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.25
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 0.14), signMat);
    sign.position.y = 2.05;
    sign.rotation.y = -Math.PI / 2;
    this.rangeGroup.add(sign);

    this.scene.add(this.rangeGroup);
  }

  buildTargetRange() {
    this.minigameStandGroup = new THREE.Group();

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 2.15, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    ring.position.y = 0.08;
    this.minigameStandGroup.add(ring);

    const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.8, 0.2), standMat);
    post.position.y = 0.9;
    post.castShadow = true;
    this.minigameStandGroup.add(post);

    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#052e16';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TERČOVÁ STŘELBA', 128, 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('Zdarma · Výdělek [E]', 128, 90);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.25
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 0.14), signMat);
    sign.position.y = 2.05;
    this.minigameStandGroup.add(sign);
    this.scene.add(this.minigameStandGroup);

    // Střelecký pult (čára palby)
    this.benchGroup = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const topPlank = new THREE.Mesh(new THREE.BoxGeometry(20, 0.12, 0.7), woodMat);
    topPlank.position.set(347, 0.92, 246.2);
    topPlank.castShadow = true;
    topPlank.receiveShadow = true;
    this.benchGroup.add(topPlank);
    for (const bx of [337.5, 347, 356.5]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.92, 0.2), woodMat);
      leg.position.set(bx, 0.46, 246.2);
      leg.castShadow = true;
      this.benchGroup.add(leg);
    }
    this.scene.add(this.benchGroup);

    // Textura terče
    const tc = document.createElement('canvas');
    tc.width = 256;
    tc.height = 256;
    const tctx = tc.getContext('2d');
    tctx.fillStyle = '#f8fafc';
    tctx.fillRect(0, 0, 256, 256);
    const rings = [
      { r: 118, col: '#0f172a' },
      { r: 92, col: '#f8fafc' },
      { r: 66, col: '#dc2626' },
      { r: 40, col: '#f8fafc' },
      { r: 18, col: '#facc15' }
    ];
    for (const rg of rings) {
      tctx.beginPath();
      tctx.arc(128, 128, rg.r, 0, Math.PI * 2);
      tctx.fillStyle = rg.col;
      tctx.fill();
    }
    const targetTex = new THREE.CanvasTexture(tc);
    targetTex.colorSpace = THREE.SRGBColorSpace;
    const targetMat = new THREE.MeshStandardMaterial({ map: targetTex, roughness: 0.55 });

    const specs = [
      { x: 339.5, z: 253.0, amp: 0, speed: 0, phase: 0, reward: 25 },
      { x: 351.5, z: 255.0, amp: 0, speed: 0, phase: 0, reward: 30 },
      { x: 345.0, z: 259.0, amp: 3.2, speed: 1.4, phase: 0.4, reward: 45 },
      { x: 339.5, z: 263.5, amp: 3.8, speed: 1.9, phase: 1.8, reward: 60 },
      { x: 352.5, z: 267.5, amp: 4.4, speed: 2.3, phase: 3.1, reward: 75 }
    ];

    for (const sp of specs) {
      const group = new THREE.Group();
      const tPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.14), woodMat);
      tPost.position.y = 0.675;
      tPost.castShadow = true;
      group.add(tPost);

      const pivot = new THREE.Group();
      pivot.position.y = 1.35;
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.08), targetMat);
      board.position.y = 0.35;
      board.castShadow = true;
      pivot.add(board);
      group.add(pivot);

      this.scene.add(group);
      const tEntity = {
        group,
        pivot,
        board,
        baseX: sp.x,
        baseZ: sp.z,
        amp: sp.amp,
        speed: sp.speed,
        phase: sp.phase,
        reward: sp.reward,
        hitCooldown: 0
      };
      board.userData.targetEntity = tEntity;
      this.targets.push(tEntity);
    }
  }

  buildAtmModel() {
    this.atmGroup = new THREE.Group();
    this.atmGroup.rotation.y = Math.PI - 0.15;

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4, metalness: 0.35 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35, metalness: 0.6 });
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.75,
      roughness: 0.2
    });

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.6, 0.85), bodyMat);
    base.position.y = 0.5; // -1.3 až +2.3 m (zapuštěno do země)
    base.castShadow = true;
    base.receiveShadow = true;
    this.atmGroup.add(base);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.52), screenMat);
    screen.position.set(0, 1.55, 0.44);
    this.atmGroup.add(screen);

    const keypad = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.24), trimMat);
    keypad.position.set(0, 1.1, 0.48);
    keypad.rotation.x = 0.35;
    this.atmGroup.add(keypad);

    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BANKOMAT', 128, 34);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const header = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.24),
      new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.35 })
    );
    header.position.set(0, 2.08, 0.44);
    this.atmGroup.add(header);

    const ringGeo = new THREE.RingGeometry(1.0, 1.3, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.position.set(0, 0.08, 0.9);
    this.atmGroup.add(ring);

    this.scene.add(this.atmGroup);

    if (this.collisionWorld) {
      this.collisionWorld.addBuilding({
        minX: ATM_X - 0.65,
        maxX: ATM_X + 0.65,
        minZ: ATM_Z - 0.55,
        maxZ: ATM_Z + 0.55,
        roofY: this.terrain.getSurfaceHeight(ATM_X, ATM_Z) + 2.4
      });
    }
  }

  refreshPositions() {
    const ry = this.terrain.getSurfaceHeight(RANGE_X, RANGE_Z);
    this.rangePos.set(RANGE_X, ry, RANGE_Z);
    if (this.rangeGroup) this.rangeGroup.position.copy(this.rangePos);

    const my = this.terrain.getSurfaceHeight(MINIGAME_X, MINIGAME_Z);
    this.minigamePos.set(MINIGAME_X, my, MINIGAME_Z);
    if (this.minigameStandGroup) this.minigameStandGroup.position.copy(this.minigamePos);

    if (this.benchGroup) {
      const by = this.terrain.getSurfaceHeight(347, 246.2);
      this.benchGroup.position.y = by;
    }
    for (const t of this.targets) {
      const ty = this.terrain.getSurfaceHeight(t.baseX, t.baseZ);
      t.group.position.set(t.baseX, ty, t.baseZ);
    }

    const ay = this.terrain.getSurfaceHeight(ATM_X, ATM_Z);
    this.atmPos.set(ATM_X, ay, ATM_Z);
    if (this.atmGroup) this.atmGroup.position.copy(this.atmPos);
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
      #money-badge {
        position: fixed; right: 18px; bottom: 112px; z-index: 40;
        padding: 7px 12px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.82); color: #4ade80;
        border: 1px solid rgba(74, 222, 128, 0.35);
        font: 700 14px/1.2 system-ui, sans-serif;
        pointer-events: none;
      }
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
        background: rgba(15, 23, 42, 0.9); color: #fde047;
        border: 1px solid rgba(250, 204, 21, 0.45);
        font: 600 14px/1.3 system-ui, sans-serif;
        pointer-events: none; display: none;
      }
      #interact-prompt {
        position: fixed; left: 50%; bottom: 140px; transform: translateX(-50%);
        z-index: 45; padding: 10px 18px; border-radius: 12px;
        background: rgba(15, 23, 42, 0.9); color: #facc15;
        border: 1px solid rgba(250, 204, 21, 0.5);
        font: 600 14px/1.2 system-ui, sans-serif;
        cursor: pointer; display: none;
      }
      #econ-modal {
        position: fixed; inset: 0; z-index: 65; display: none;
        align-items: center; justify-content: center;
        background: rgba(2, 6, 23, 0.72); backdrop-filter: blur(4px);
      }
    `;
    document.head.appendChild(style);

    this.crosshairEl = document.createElement('div');
    this.crosshairEl.id = 'crosshair';
    document.body.appendChild(this.crosshairEl);

    this.moneyEl = document.createElement('div');
    this.moneyEl.id = 'money-badge';
    document.body.appendChild(this.moneyEl);

    this.badgeEl = document.createElement('div');
    this.badgeEl.id = 'weapon-badge';
    document.body.appendChild(this.badgeEl);

    this.toastEl = document.createElement('div');
    this.toastEl.id = 'weapon-toast';
    document.body.appendChild(this.toastEl);
    this.toastTimer = 0;

    this.promptEl = document.createElement('button');
    this.promptEl.type = 'button';
    this.promptEl.id = 'interact-prompt';
    document.body.appendChild(this.promptEl);
    this.promptEl.addEventListener('click', () => {
      if (this.isNearAtm(this.player.position)) this.openAtmMenu();
      else if (this.isNearShootingRange(this.player.position)) this.openShopMenu();
      else if (this.isNearTargetRange(this.player.position)) this.toggleTargetMinigame();
    });

    this.modalEl = document.createElement('div');
    this.modalEl.id = 'econ-modal';
    document.body.appendChild(this.modalEl);
  }

  formatKc(n) {
    return `${Math.round(n).toLocaleString('cs-CZ')} Kč`;
  }

  showToast(msg, duration = 3.5) {
    if (!this.toastEl) return;
    this.toastEl.textContent = msg;
    this.toastEl.style.display = 'block';
    this.toastTimer = duration;
  }

  isNearAtm(pos) {
    return this.player.active && Math.hypot(pos.x - this.atmPos.x, pos.z - this.atmPos.z) < 4.8;
  }

  isNearShootingRange(pos) {
    return this.player.active && Math.hypot(pos.x - this.rangePos.x, pos.z - this.rangePos.z) < 4.8;
  }

  isNearTargetRange(pos) {
    if (!this.player.active) return false;
    if (Math.hypot(pos.x - this.minigamePos.x, pos.z - this.minigamePos.z) < 4.8) return true;
    return this.minigameActive && pos.x >= 334 && pos.x <= 360 && pos.z >= 241 && pos.z <= 248.5;
  }

  startTargetMinigame() {
    if (this.minigameActive || !this.player.active) return;
    this.savedLoadout = {
      weapons: [...this.weapons],
      selectedIdx: this.selectedIdx
    };
    this.minigameActive = true;
    this.minigameEarned = 0;
    this.minigameHits = 0;
    this.weapons = ['none', 'pistol'];
    this.selectedIdx = 1;
    this.isAiming = false;
    this.isFiring = false;
    this.updateWeaponVisibility();
    this.showToast('Zkušební střelba spuštěna! Náboje jsou zdarma – zasahuj terče a vydělávej peníze.', 4.5);
  }

  stopTargetMinigame(reason = '') {
    if (!this.minigameActive) return;
    this.minigameActive = false;
    this.isAiming = false;
    this.isFiring = false;
    if (this.savedLoadout) {
      this.weapons = this.savedLoadout.weapons;
      this.selectedIdx = Math.min(this.savedLoadout.selectedIdx, this.weapons.length - 1);
      this.savedLoadout = null;
    } else {
      this.weapons = ['none'];
      this.selectedIdx = 0;
    }
    this.updateWeaponVisibility();
    const suffix = reason ? ` (${reason})` : '';
    this.showToast(`Zkušební střelba ukončena${suffix}. Vyděláno: ${this.formatKc(this.minigameEarned)}`, 4.0);
  }

  toggleTargetMinigame() {
    if (this.minigameActive) this.stopTargetMinigame();
    else this.startTargetMinigame();
  }

  closeMenus() {
    this.menuOpen = false;
    if (this.modalEl) this.modalEl.style.display = 'none';
  }

  openAtmMenu() {
    if (this.minigameActive) this.stopTargetMinigame();
    document.exitPointerLock?.();
    this.isAiming = false;
    this.isFiring = false;
    this.menuOpen = true;

    const card = document.createElement('div');
    card.style.cssText =
      'width:min(400px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.4);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);';

    const title = document.createElement('div');
    title.textContent = 'Bankomat · Radnice Jaroměřice';
    title.style.cssText = 'font-size:16px;font-weight:700;color:#38bdf8;margin-bottom:6px;';
    card.appendChild(title);

    const bal = document.createElement('div');
    bal.style.cssText =
      'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;padding:10px;border-radius:10px;background:#1e293b;';
    const updateBalances = () => {
      bal.innerHTML = `
        <div><div style="font-size:11px;color:#94a3b8;">Hotovost u sebe</div><div style="font-size:15px;font-weight:700;color:#4ade80;">${this.formatKc(this.money)}</div></div>
        <div><div style="font-size:11px;color:#94a3b8;">Uloženo v bankomatu</div><div style="font-size:15px;font-weight:700;color:#38bdf8;">${this.formatKc(this.bankMoney)}</div></div>
      `;
    };
    updateBalances();
    card.appendChild(bal);

    const label = document.createElement('div');
    label.textContent = 'Zadej částku (Kč):';
    label.style.cssText = 'font-size:13px;color:#cbd5e1;margin-bottom:6px;';
    card.appendChild(label);

    const input = document.createElement('input');
    input.type = 'number';
    input.min = '1';
    input.step = '50';
    input.value = '500';
    input.style.cssText =
      'width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#f8fafc;font:600 15px system-ui,sans-serif;margin-bottom:10px;';
    card.appendChild(input);

    const quickRow = document.createElement('div');
    quickRow.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;';
    for (const amt of [100, 500, 1000, 5000]) {
      const qb = document.createElement('button');
      qb.type = 'button';
      qb.textContent = `+${amt.toLocaleString('cs-CZ')}`;
      qb.style.cssText =
        'padding:7px 4px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#e2e8f0;font:600 12px system-ui,sans-serif;cursor:pointer;';
      qb.addEventListener('click', () => {
        input.value = String((Number(input.value) || 0) + amt);
      });
      quickRow.appendChild(qb);
    }
    card.appendChild(quickRow);

    const actionRow = document.createElement('div');
    actionRow.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;';

    const depositBtn = document.createElement('button');
    depositBtn.type = 'button';
    depositBtn.textContent = 'Uložit peníze';
    depositBtn.style.cssText =
      'padding:10px;border-radius:10px;border:none;background:#16a34a;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;';
    depositBtn.addEventListener('click', () => {
      const val = Math.max(0, Math.floor(Number(input.value) || 0));
      if (val <= 0) return;
      if (val > this.money) {
        this.showToast('Nemáš u sebe tolik hotovosti!');
        return;
      }
      this.money -= val;
      this.bankMoney += val;
      updateBalances();
      this.updateWeaponVisibility();
      this.showToast(`Uloženo ${this.formatKc(val)} do bankomatu`);
    });
    actionRow.appendChild(depositBtn);

    const withdrawBtn = document.createElement('button');
    withdrawBtn.type = 'button';
    withdrawBtn.textContent = 'Vybrat peníze';
    withdrawBtn.style.cssText =
      'padding:10px;border-radius:10px;border:none;background:#0284c7;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;';
    withdrawBtn.addEventListener('click', () => {
      const val = Math.max(0, Math.floor(Number(input.value) || 0));
      if (val <= 0) return;
      if (val > this.bankMoney) {
        this.showToast('V bankomatu nemáš tolik uložených peněz!');
        return;
      }
      this.bankMoney -= val;
      this.money += val;
      updateBalances();
      this.updateWeaponVisibility();
      this.showToast(`Vybráno ${this.formatKc(val)} z bankomatu`);
    });
    actionRow.appendChild(withdrawBtn);
    card.appendChild(actionRow);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = 'Zavřít [Esc]';
    closeBtn.style.cssText =
      'width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;';
    closeBtn.addEventListener('click', () => this.closeMenus());
    card.appendChild(closeBtn);

    this.modalEl.innerHTML = '';
    this.modalEl.appendChild(card);
    this.modalEl.style.display = 'flex';
  }

  openShopMenu() {
    if (this.minigameActive) this.stopTargetMinigame();
    document.exitPointerLock?.();
    this.isAiming = false;
    this.isFiring = false;
    this.menuOpen = true;

    const renderShop = () => {
      const card = document.createElement('div');
      card.style.cssText =
        'width:min(460px,94vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);';

      const title = document.createElement('div');
      title.textContent = 'Střelnice · Obchod se zbraněmi';
      title.style.cssText = 'font-size:16px;font-weight:700;color:#facc15;margin-bottom:4px;';
      card.appendChild(title);

      const info = document.createElement('div');
      info.textContent = `Hotovost: ${this.formatKc(this.money)}  ·  Univerzální náboje: ${this.ammo} ks`;
      info.style.cssText = 'font-size:13px;font-weight:600;color:#4ade80;margin-bottom:14px;';
      card.appendChild(info);

      const sec1 = document.createElement('div');
      sec1.textContent = 'Zbraně (3 varianty):';
      sec1.style.cssText = 'font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;';
      card.appendChild(sec1);

      for (const w of Object.values(WEAPON_DEFS)) {
        const owned = this.weapons.includes(w.id);
        const row = document.createElement('div');
        row.style.cssText =
          'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.1);margin-bottom:8px;';

        const left = document.createElement('div');
        left.innerHTML = `<div style="font-weight:700;font-size:14px;">${w.name}</div><div style="font-size:12px;color:#94a3b8;">${w.desc}</div>`;
        row.appendChild(left);

        const btn = document.createElement('button');
        btn.type = 'button';
        if (owned) {
          btn.textContent = 'Zakoupeno';
          btn.disabled = true;
          btn.style.cssText =
            'padding:7px 11px;border-radius:8px;border:none;background:#14532d;color:#86efac;font:600 12px system-ui,sans-serif;';
        } else {
          btn.textContent = this.formatKc(w.price);
          btn.style.cssText =
            'padding:7px 11px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;';
          btn.addEventListener('click', () => {
            if (this.money < w.price) {
              this.showToast('Nemáš dost peněz! Zajdi si k bankomatu u radnice.');
              return;
            }
            this.money -= w.price;
            this.weapons.push(w.id);
            this.selectedIdx = this.weapons.length - 1;
            this.updateWeaponVisibility();
            this.showToast(`Zakoupena zbraň: ${w.name}`);
            renderShop();
          });
        }
        row.appendChild(btn);
        card.appendChild(row);
      }

      const sec2 = document.createElement('div');
      sec2.textContent = 'Univerzální náboje (pro všechny zbraně):';
      sec2.style.cssText = 'font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin:12px 0 8px;';
      card.appendChild(sec2);

      const ammoRow = document.createElement('div');
      ammoRow.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;';
      for (const pack of [
        { count: 30, price: 300 },
        { count: 100, price: 850 },
        { count: 300, price: 2200 }
      ]) {
        const ab = document.createElement('button');
        ab.type = 'button';
        ab.innerHTML = `<div style="font-weight:700;">+${pack.count} ks</div><div style="font-size:11px;color:#fde047;">${this.formatKc(pack.price)}</div>`;
        ab.style.cssText =
          'padding:8px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#f8fafc;font:600 13px system-ui,sans-serif;cursor:pointer;';
        ab.addEventListener('click', () => {
          if (this.money < pack.price) {
            this.showToast('Nemáš dost peněz! Zajdi si k bankomatu u radnice.');
            return;
          }
          this.money -= pack.price;
          this.ammo += pack.count;
          this.updateWeaponVisibility();
          this.showToast(`Dokoupeno +${pack.count} univerzálních nábojů`);
          renderShop();
        });
        ammoRow.appendChild(ab);
      }
      card.appendChild(ammoRow);

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = 'Zavřít [Esc]';
      closeBtn.style.cssText =
        'width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;';
      closeBtn.addEventListener('click', () => this.closeMenus());
      card.appendChild(closeBtn);

      this.modalEl.innerHTML = '';
      this.modalEl.appendChild(card);
    };

    renderShop();
    this.modalEl.style.display = 'flex';
  }

  cycleWeapon(step = 1) {
    if (this.weapons.length <= 1) return;
    this.selectedIdx = (this.selectedIdx + step + this.weapons.length) % this.weapons.length;
    if (this.currentWeapon === 'none') {
      this.isAiming = false;
      this.isFiring = false;
    }
    this.updateWeaponVisibility();
  }

  setAiming(aiming) {
    this.isAiming = aiming && this.currentWeapon !== 'none' && this.player.active && !this.menuOpen;
    if (this.crosshairEl) {
      this.crosshairEl.classList.toggle('aiming', this.isAiming);
    }
  }

  setFiring(firing) {
    this.isFiring = firing && this.currentWeapon !== 'none' && this.player.active && !this.menuOpen;
  }

  updateWeaponVisibility() {
    const wId = this.currentWeapon;
    const hasGun = wId !== 'none' && this.player.active;

    for (const [key, mesh] of Object.entries(this.handModels)) {
      mesh.visible = hasGun && key === wId;
    }

    if (this.crosshairEl) {
      this.crosshairEl.style.display = hasGun ? 'block' : 'none';
      this.crosshairEl.classList.toggle('aiming', this.isAiming);
    }
    if (this.moneyEl) {
      this.moneyEl.textContent = this.formatKc(this.money);
    }
    if (this.money > this._lastSavedMoney) {
      window.__hrejSound?.playCash();
    }
    this._lastSavedMoney = this.money;
    if (this.onStateChange) this.onStateChange();
    if (this.badgeEl) {
      if (this.minigameActive && this.player.active) {
        this.badgeEl.style.display = 'block';
        this.badgeEl.textContent = `Zkušební pistole · Náboje zdarma (∞) · Výdělek: ${this.formatKc(this.minigameEarned)}`;
      } else if (this.hasAnyWeapon() && this.player.active) {
        this.badgeEl.style.display = 'block';
        const def = WEAPON_DEFS[wId];
        this.badgeEl.textContent = def ? `${def.name} · ${this.ammo} nábojů` : `Holé ruce · ${this.ammo} nábojů`;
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
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(isCar ? 0.24 : 0.12, 7, 6), mat);
    mesh.position.copy(pos);
    this.scene.add(mesh);
    this.effects.push({ mesh, life: 0.16, maxLife: 0.16, grow: 2.2 });
  }

  shoot(camera) {
    const def = WEAPON_DEFS[this.currentWeapon];
    if (!def || !this.player.active || this.menuOpen || this.cooldown > 0) return;

    if (!this.minigameActive) {
      if (this.ammo <= 0) {
        this.cooldown = 0.35;
        this.showToast('Došly náboje! Kup si univerzální náboje na Střelnici.', 2.5);
        return;
      }
      this.ammo -= 1;
    }

    this.cooldown = def.cooldown;
    this.recoilTimer = Math.min(0.16, def.cooldown * 0.85);
    window.__hrejSound?.playGunshot(this.currentWeapon);

    this.player.rightArm.rotation.x = -Math.PI * 0.48;
    this.player.mesh.updateMatrixWorld(true);

    const muzzlePos = new THREE.Vector3();
    this.muzzleFlash.getWorldPosition(muzzlePos);
    this.muzzleFlash.visible = true;

    const carMeshes = [];
    const pedMeshes = [];
    if (!this.minigameActive) {
      for (const c of this.cars) {
        if (c.mesh && !c.occupied) carMeshes.push(c.mesh);
      }
      if (this.pedestrianSystem?.peds) {
        for (const ped of this.pedestrianSystem.peds) {
          if (!ped.dead) pedMeshes.push(ped.group);
        }
      }
      if (window.__hrejPolice?.policeUnits) {
        for (const u of window.__hrejPolice.policeUnits) {
          if (u.officer?.active && !u.officer.dead) pedMeshes.push(u.officer.group);
        }
      }
    }
    const targetMeshes = this.minigameActive
      ? this.targets.filter((t) => t.hitCooldown <= 0).map((t) => t.board)
      : [];

    for (let p = 0; p < def.pellets; p++) {
      const aimX = (Math.random() - 0.5) * def.spread * 2;
      const aimY = (Math.random() - 0.5) * def.spread * 2;
      this.raycaster.setFromCamera(new THREE.Vector2(aimX, aimY), camera);
      this.raycaster.far = 160;

      const endPos = new THREE.Vector3();
      this.raycaster.ray.at(120, endPos);

      if (this.minigameActive && targetMeshes.length > 0) {
        const tHits = this.raycaster.intersectObjects(targetMeshes, false);
        if (tHits.length > 0) {
          endPos.copy(tHits[0].point);
          const tEnt = tHits[0].object.userData?.targetEntity;
          if (tEnt && tEnt.hitCooldown <= 0) {
            const centerWorld = new THREE.Vector3();
            tEnt.board.getWorldPosition(centerWorld);
            const bullseye = tHits[0].point.distanceTo(centerWorld) < 0.22;
            const reward = bullseye ? tEnt.reward * 2 : tEnt.reward;
            this.money += reward;
            this.minigameEarned += reward;
            this.minigameHits += 1;
            tEnt.hitCooldown = 0.75;
            this.spawnImpactSpark(endPos, true);
            this.showToast(`+${this.formatKc(reward)}${bullseye ? ' (STŘED!)' : ''}`, 1.8);
            this.spawnTracer(muzzlePos, endPos);
            continue;
          }
        }
      }

      if (pedMeshes.length > 0) {
        const pedHits = this.raycaster.intersectObjects(pedMeshes, true);
        if (pedHits.length > 0) {
          endPos.copy(pedHits[0].point);
          const pedEnt = pedHits[0].object.userData?.pedEntity;
          const copEnt = pedHits[0].object.userData?.policeOfficer;
          if (copEnt) {
            window.__hrejPolice?.applyOfficerHit(copEnt, def.damage);
            this.spawnImpactSpark(endPos, true);
            this.spawnTracer(muzzlePos, endPos);
            continue;
          }
          if (pedEnt) {
            this.pedestrianSystem.applyBulletHit(pedEnt, def.damage, this.raycaster.ray.direction);
            window.__hrejPolice?.reportCrime(3000, 'Střelba do chodce');
            this.spawnImpactSpark(endPos, true);
            this.spawnTracer(muzzlePos, endPos);
            continue;
          }
        }
      }

      const carHits = carMeshes.length > 0 ? this.raycaster.intersectObjects(carMeshes, true) : [];
      let hitCar = null;

      if (carHits.length > 0) {
        endPos.copy(carHits[0].point);
        let obj = carHits[0].object;
        while (obj && !obj.userData?.carEntity) obj = obj.parent;
        hitCar = obj?.userData?.carEntity || null;
      }

      if (hitCar) {
        hitCar.applyBulletHit(def.damage);
        if (!this.minigameActive) {
          if (hitCar.lockedForSale && hitCar.salePrice > 0) {
            if (!hitCar._bazarFineCharged) {
              hitCar._bazarFineCharged = true;
              window.__hrejPolice?.reportCrime(
                hitCar.salePrice,
                `Poškození vozu v autobazaru (${hitCar.displayName || 'VW/Škoda'})`
              );
            }
          } else {
            window.__hrejPolice?.reportCrime(1500, 'Střelba do vozidla');
          }
        }
        this.spawnImpactSpark(endPos, true);
      } else {
        this.spawnImpactSpark(endPos, false);
      }

      this.spawnTracer(muzzlePos, endPos);
    }

    this.updateWeaponVisibility();
  }

  update(dt, cameraYaw, camera = null) {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.recoilTimer > 0) {
      this.recoilTimer = Math.max(0, this.recoilTimer - dt);
      if (this.muzzleFlash) {
        this.muzzleFlash.visible = this.recoilTimer > 0.08;
      }
    } else if (this.muzzleFlash) {
      this.muzzleFlash.visible = false;
    }

    if (this.isFiring && camera && WEAPON_DEFS[this.currentWeapon]?.auto) {
      this.shoot(camera);
    }

    if (this.toastTimer > 0) {
      this.toastTimer = Math.max(0, this.toastTimer - dt);
      if (this.toastTimer <= 0 && this.toastEl) {
        this.toastEl.style.display = 'none';
      }
    }

    // Animace terčů a kontrola opuštění zóny minihry
    this.minigameTime += dt;
    for (const t of this.targets) {
      if (t.amp > 0) {
        const nx = t.baseX + Math.sin(this.minigameTime * t.speed + t.phase) * t.amp;
        t.group.position.x = nx;
        t.group.position.y = this.terrain.getSurfaceHeight(nx, t.baseZ);
      }
      if (t.hitCooldown > 0) {
        t.hitCooldown = Math.max(0, t.hitCooldown - dt);
        t.pivot.rotation.x = THREE.MathUtils.lerp(t.pivot.rotation.x, Math.PI * 0.45, Math.min(1, dt * 18));
      } else {
        t.pivot.rotation.x = THREE.MathUtils.lerp(t.pivot.rotation.x, 0, Math.min(1, dt * 14));
      }
    }

    if (this.minigameActive) {
      const p = this.player.position;
      const inZone = this.player.active && p.x >= 330 && p.x <= 364 && p.z >= 238 && p.z <= 252;
      if (!inZone) {
        this.stopTargetMinigame('opuštěna střelnice');
      }
    }

    // Zobrazení výzvy [E] u bankomatu nebo Střelnice
    if (this.promptEl) {
      if (!this.menuOpen && this.isNearAtm(this.player.position)) {
        this.promptEl.textContent = 'Bankomat – vklad a výběr [E]';
        this.promptEl.style.display = 'block';
      } else if (!this.menuOpen && this.isNearShootingRange(this.player.position)) {
        this.promptEl.textContent = 'Otevřít obchod Střelnice [E]';
        this.promptEl.style.display = 'block';
      } else if (!this.menuOpen && this.isNearTargetRange(this.player.position)) {
        this.promptEl.textContent = this.minigameActive
          ? 'Ukončit zkušební střelbu [E]'
          : 'Spustit zkušební střelbu na terče [E]';
        this.promptEl.style.display = 'block';
      } else {
        this.promptEl.style.display = 'none';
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

    if (this.currentWeapon !== 'none' && this.player.active) {
      if (this.isAiming || this.recoilTimer > 0) {
        const recoilKick = (this.recoilTimer / 0.16) * 0.28;
        this.player.rightArm.rotation.x = -Math.PI * 0.48 - recoilKick;
        this.player.yaw = cameraYaw + Math.PI;
        this.player.mesh.rotation.y = this.player.yaw;
      }
    }
  }
}
