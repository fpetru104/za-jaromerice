import * as THREE from 'three';
import { CarEntity } from '../entities/car.js';

// Hranice areálu zarovnané podél ulic Nová (sever) a Poděbradova (západ)
const LOT_POLY = [
  { x: -102.0, z: 487.5 },
  { x: -95.0, z: 486.8 },  // začátek severní brány
  { x: -86.0, z: 486.0 },  // konec severní brány
  { x: -71.0, z: 484.5 },
  { x: -71.0, z: 533.5 },
  { x: -122.0, z: 533.5 },
  { x: -114.0, z: 504.0 }
];

const KIOSK_X = -78.8;
const KIOSK_Z = 517.2;

const VW_CATALOG = [
  { model: 'up', name: 'VW up! 1.0 MPI', colorName: 'Bílá', color: 0xf8fafc, price: 4500, x: -101.5, z: 494.5, heading: 0 },
  { model: 'skoda_fabia', name: 'Škoda Fabia IV', colorName: 'Modrá', color: 0x0284c7, price: 6200, x: -96.0, z: 494.5, heading: 0 },
  { model: 'vw_beetle', name: 'VW Brouk (Beetle)', colorName: 'Žlutá', color: 0xfacc15, price: 8500, x: -81.5, z: 494.5, heading: 0 },
  { model: 'vw_golf', name: 'VW Golf VIII', colorName: 'Červená', color: 0xdc2626, price: 11000, x: -75.5, z: 494.5, heading: 0 },
  { model: 'roomster', name: 'Škoda Roomster', colorName: 'Stříbrná', color: 0xcbd5e1, price: 7500, x: -108.5, z: 504.5, heading: 0 },
  { model: 'vw_golf', name: 'VW Golf GTI', colorName: 'Černá', color: 0x111827, price: 14500, x: -102.5, z: 504.5, heading: 0 },
  { model: 'skoda_octavia', name: 'Škoda Octavia RS', colorName: 'Zelená RS', color: 0x16a34a, price: 15500, x: -96.5, z: 504.5, heading: 0 },
  { model: 'vw_passat', name: 'VW Passat B8', colorName: 'Šedá', color: 0x64748b, price: 16500, x: -81.5, z: 504.5, heading: 0 },
  { model: 'vw_tiguan', name: 'VW Tiguan R-Line', colorName: 'Oranžová', color: 0xea580c, price: 26000, x: -75.5, z: 504.5, heading: 0 },
  { model: 'up', name: 'VW up! GTI', colorName: 'Červená', color: 0xb91c1c, price: 6500, x: -112.5, z: 515.0, heading: 0 },
  { model: 'skoda_octavia', name: 'Škoda Octavia 2.0 TDI', colorName: 'Bílá', color: 0xf8fafc, price: 17000, x: -106.5, z: 515.0, heading: 0 },
  { model: 'vw_passat', name: 'VW Passat R-Line', colorName: 'Tmavě modrá', color: 0x1e3a8a, price: 18500, x: -100.5, z: 515.0, heading: 0 },
  { model: 'vw_tiguan', name: 'VW Tiguan 2.0 TDI', colorName: 'Zelená', color: 0x15803d, price: 22000, x: -94.5, z: 515.0, heading: 0 },
  { model: 'skoda_kodiaq', name: 'Škoda Kodiaq 4x4', colorName: 'Černá', color: 0x0f172a, price: 27500, x: -114.5, z: 526.0, heading: 0 },
  { model: 'skoda_kodiaq', name: 'Škoda Kodiaq RS', colorName: 'Červená', color: 0xdc2626, price: 31000, x: -107.0, z: 526.0, heading: 0 },
  { model: 'vw_transporter', name: 'VW Transporter T6', colorName: 'Bílá', color: 0xf1f5f9, price: 29000, x: -98.5, z: 526.0, heading: 0 }
];

function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, zi = poly[i].z;
    const xj = poly[j].x, zj = poly[j].z;
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

/**
 * Autobazar Kudláček – oplocený areál s prodejem různých vozů Volkswagen.
 */
export class AutobazarKudlacek {
  constructor(scene, terrain, collisionWorld, cars, weaponSystem, player) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.cars = cars;
    this.weaponSystem = weaponSystem;
    this.player = player;

    this.menuOpen = false;
    this.onBuyCar = null;
    this.kioskPos = new THREE.Vector3(KIOSK_X, 0, KIOSK_Z);
    this.entries = [];
    this.terrainSynced = [];
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.buildAsphaltAndBays();
    this.buildFenceAndGate();
    this.buildOfficeSignAndRing();
    this.spawnVehicles();
    this.buildModal();
    this.refreshPositions();
  }

  createSignTexture(titleText, subText, bg = '#0f172a', accent = '#facc15') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 160;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 148);
    ctx.fillStyle = accent;
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(titleText, 256, 72);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.fillText(subText, 256, 120);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  buildAsphaltAndBays() {
    // Mřížka asfaltu kopírující terén přesně uvnitř polygonu areálu
    const nx = 22;
    const nz = 22;
    const minX = -122.0, maxX = -71.0;
    const minZ = 484.5, maxZ = 533.5;
    const positions = [];
    const uvs = [];
    const indices = [];

    const gridIdx = Array.from({ length: nz + 1 }, () => new Array(nx + 1).fill(-1));
    for (let iz = 0; iz <= nz; iz++) {
      const tz = iz / nz;
      const z = minZ + (maxZ - minZ) * tz;
      for (let ix = 0; ix <= nx; ix++) {
        const tx = ix / nx;
        const x = minX + (maxX - minX) * tx;
        gridIdx[iz][ix] = positions.length / 3;
        positions.push(x, 0, z);
        uvs.push(tx, tz);
      }
    }

    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const cx = minX + (maxX - minX) * ((ix + 0.5) / nx);
        const cz = minZ + (maxZ - minZ) * ((iz + 0.5) / nz);
        if (!pointInPoly(cx, cz, LOT_POLY)) continue;
        const a = gridIdx[iz][ix];
        const b = gridIdx[iz][ix + 1];
        const c = gridIdx[iz + 1][ix];
        const d = gridIdx[iz + 1][ix + 1];
        indices.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const asphaltMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.88,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2
    });
    this.asphaltMesh = new THREE.Mesh(geo, asphaltMat);
    this.asphaltMesh.receiveShadow = true;
    this.group.add(this.asphaltMesh);

    // Parkovací stání s bílými čarami kopírující sklon terénu
    const padMat = new THREE.MeshBasicMaterial({
      color: 0x475569,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4
    });
    const lineMat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -6
    });

    for (const item of VW_CATALOG) {
      const bayGroup = new THREE.Group();
      const box = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.4), padMat);
      box.rotation.x = -Math.PI / 2;
      bayGroup.add(box);
      for (const s of [-1.8, 1.8]) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 5.4), lineMat);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.set(s, 0.01, 0);
        bayGroup.add(stripe);
      }
      bayGroup.rotation.y = item.heading;
      this.group.add(bayGroup);
      this.terrainSynced.push({ obj: bayGroup, x: item.x, z: item.z, yOff: 0.08 });
    }
  }

  buildFenceAndGate() {
    const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.6 });
    const meshMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.4,
      metalness: 0.5,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide
    });

    const addFenceSegment = (p1, p2) => {
      const dx = p2.x - p1.x;
      const dz = p2.z - p1.z;
      const len = Math.hypot(dx, dz);
      const steps = Math.max(2, Math.ceil(len / 3.5));
      const ang = Math.atan2(dx, dz);

      for (let i = 0; i < steps; i++) {
        const t0 = i / steps;
        const t1 = (i + 1) / steps;
        const sx = p1.x + dx * t0;
        const sz = p1.z + dz * t0;
        const ex = p1.x + dx * t1;
        const ez = p1.z + dz * t1;
        const segLen = Math.hypot(ex - sx, ez - sz);

        const segGroup = new THREE.Group();
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(segLen, 1.95), meshMat);
        panel.position.y = 1.02;
        panel.rotation.y = ang + Math.PI / 2;
        segGroup.add(panel);

        for (const ry of [0.25, 1.02, 1.92]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, segLen), postMat);
          rail.position.y = ry;
          rail.rotation.y = ang;
          segGroup.add(rail);
        }

        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.1, 0.12), postMat);
        post.position.set(sx - (sx + ex) * 0.5, 1.05, sz - (sz + ez) * 0.5);
        post.castShadow = true;
        segGroup.add(post);

        this.group.add(segGroup);
        this.terrainSynced.push({ obj: segGroup, x: (sx + ex) * 0.5, z: (sz + ez) * 0.5, yOff: 0 });
      }

      const endPost = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.1, 0.12), postMat);
      endPost.position.y = 1.05;
      endPost.castShadow = true;
      this.group.add(endPost);
      this.terrainSynced.push({ obj: endPost, x: p2.x, z: p2.z, yOff: 0 });

      if (this.collisionWorld) {
        const subSegs = Math.max(2, Math.ceil(len / 3.0));
        for (let i = 0; i < subSegs; i++) {
          const cx = p1.x + dx * ((i + 0.5) / subSegs);
          const cz = p1.z + dz * ((i + 0.5) / subSegs);
          this.collisionWorld.addBuilding({
            minX: cx - 0.55,
            maxX: cx + 0.55,
            minZ: cz - 0.55,
            maxZ: cz + 0.55,
            roofY: this.terrain.getSurfaceHeight(cx, cz) + 2.2
          });
        }
      }
    };

    // Obvodové ploty kromě otevřené severní brány (index 1 -> 2)
    for (let i = 0; i < LOT_POLY.length; i++) {
      if (i === 1) continue;
      const p1 = LOT_POLY[i];
      const p2 = LOT_POLY[(i + 1) % LOT_POLY.length];
      addFenceSegment(p1, p2);
    }

    // Severní vjezdová brána (pouze sloupky, bez horní cedule) + červené vlaječky u silnice
    const g1 = LOT_POLY[1];
    const g2 = LOT_POLY[2];
    const gateGroup = new THREE.Group();
    const gAng = Math.atan2(g2.x - g1.x, g2.z - g1.z);
    const gLen = Math.hypot(g2.x - g1.x, g2.z - g1.z);

    for (const s of [-gLen * 0.5, gLen * 0.5]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.28), postMat);
      pillar.position.set(Math.sin(gAng) * s, 1.1, Math.cos(gAng) * s);
      pillar.castShadow = true;
      gateGroup.add(pillar);
    }
    this.group.add(gateGroup);
    this.terrainSynced.push({ obj: gateGroup, x: (g1.x + g2.x) * 0.5, z: (g1.z + g2.z) * 0.5, yOff: 0 });

    // Červené bazarové vlaječky podél předního plotu u ulice Nová
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6, side: THREE.DoubleSide });
    const flagShape = new THREE.Shape();
    flagShape.moveTo(0, 0);
    flagShape.lineTo(0.65, -0.18);
    flagShape.lineTo(0, -0.45);
    flagShape.closePath();
    const flagGeo = new THREE.ShapeGeometry(flagShape);

    for (const fx of [-101, -96.5, -84.5, -79.5, -74.5]) {
      const fz = 487.5 - ((fx + 102) / 31) * 3.0;
      const fg = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.9, 6), postMat);
      pole.position.y = 1.45;
      fg.add(pole);
      const flag = new THREE.Mesh(flagGeo, flagMat);
      flag.position.set(0, 2.85, 0);
      flag.rotation.y = 0.35;
      fg.add(flag);
      this.group.add(fg);
      this.terrainSynced.push({ obj: fg, x: fx, z: fz, yOff: 0 });
    }
  }

  buildOfficeSignAndRing() {
    // Cedule AUTOBAZAR KUDLÁČEK před stávající dvoupodlažní budovou bazaru (-85.1..-72.5, 520.4..532.4)
    const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
    const signGroup = new THREE.Group();
    for (const sx of [-2.4, 2.4]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.8, 0.18), standMat);
      post.position.set(sx, 1.4, 0);
      post.castShadow = true;
      signGroup.add(post);
    }
    const roofTex = this.createSignTexture('AUTOBAZAR KUDLÁČEK', 'Kancelář & Výběr VW [E]');
    const signMat = new THREE.MeshStandardMaterial({ map: roofTex, emissive: 0xffffff, emissiveMap: roofTex, emissiveIntensity: 0.3 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.35, 0.18), signMat);
    board.position.set(0, 3.1, 0);
    signGroup.add(board);
    this.group.add(signGroup);
    this.terrainSynced.push({ obj: signGroup, x: -78.8, z: 519.4, yOff: 0 });

    // Interakční kruh před vchodem do budovy
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.0, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.82, side: THREE.DoubleSide })
    );
    this.group.add(ring);
    this.terrainSynced.push({ obj: ring, x: KIOSK_X, z: KIOSK_Z, yOff: 0.09 });
  }

  spawnVehicles() {
    for (const spec of VW_CATALOG) {
      const car = new CarEntity(this.scene, this.terrain, this.collisionWorld, {
        model: spec.model,
        color: spec.color,
        x: spec.x,
        z: spec.z,
        heading: spec.heading,
        lockedForSale: true,
        salePrice: spec.price,
        displayName: `${spec.name} (${spec.colorName})`
      });
      this.cars.push(car);
      this.entries.push({ spec, car, respawnTimer: 0 });
    }
  }

  update(dt) {
    for (const entry of this.entries) {
      if (entry.car.exploded && !entry.car.occupied) {
        entry.respawnTimer += dt;
        if (entry.respawnTimer >= 60) {
          entry.car.repair();
          entry.car.position.set(entry.spec.x, 0, entry.spec.z);
          entry.car.heading = entry.spec.heading;
          entry.car.speed = 0;
          entry.car.impactVx = 0;
          entry.car.impactVz = 0;
          entry.car.angularVel = 0;
          entry.car.snapToTerrain();
          entry.respawnTimer = 0;
        }
      } else {
        entry.respawnTimer = 0;
      }
    }
  }

  refreshPositions() {
    if (this.asphaltMesh) {
      const posAttr = this.asphaltMesh.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        posAttr.setY(i, this.terrain.getSurfaceHeight(vx, vz) + 0.05);
      }
      posAttr.needsUpdate = true;
      this.asphaltMesh.geometry.computeVertexNormals();
    }

    for (const item of this.terrainSynced) {
      item.obj.position.set(item.x, this.terrain.getSurfaceHeight(item.x, item.z) + item.yOff, item.z);
    }

    this.kioskPos.set(KIOSK_X, this.terrain.getSurfaceHeight(KIOSK_X, KIOSK_Z), KIOSK_Z);
    for (const e of this.entries) {
      e.car.snapToTerrain();
    }
  }

  isNearKiosk(pos) {
    return this.player.active && Math.hypot(pos.x - this.kioskPos.x, pos.z - this.kioskPos.z) < 5.0;
  }

  getNearestForSaleEntry(pos) {
    let best = null;
    let bestDist = 4.5;
    for (const entry of this.entries) {
      if (!entry.car.lockedForSale || entry.car.exploded) continue;
      const d = Math.hypot(pos.x - entry.car.position.x, pos.z - entry.car.position.z);
      if (d < bestDist) {
        bestDist = d;
        best = entry;
      }
    }
    return best;
  }

  isNearInteraction(pos) {
    return this.isNearKiosk(pos) || Boolean(this.getNearestForSaleEntry(pos));
  }

  getPromptText(pos) {
    const nearCar = this.getNearestForSaleEntry(pos);
    if (nearCar) {
      return `Autobazar Kudláček · Koupit ${nearCar.spec.name} (${this.weaponSystem.formatKc(nearCar.spec.price)}) [E]`;
    }
    return 'Autobazar Kudláček · Nabídka vozů VW [E]';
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

  buyEntry(entry) {
    if (!entry.car.lockedForSale) {
      this.weaponSystem.showToast('Toto auto už vlastníš! Nasedni klávesou [E].');
      return;
    }
    if (this.weaponSystem.money < entry.spec.price) {
      this.weaponSystem.showToast('Nemáš dost peněz! Vydělej si na střelnici nebo vyber z bankomatu.');
      return;
    }
    this.weaponSystem.money -= entry.spec.price;
    this.weaponSystem.updateWeaponVisibility();
    entry.car.lockedForSale = false;
    if (this.onBuyCar) this.onBuyCar(entry.spec);
    this.closeMenu();
    this.player.position.set(entry.car.position.x + 2.2, entry.car.position.y, entry.car.position.z);
    this.player.snapToTerrain();
    this.weaponSystem.showToast(`Zakoupeno: ${entry.spec.name} za ${this.weaponSystem.formatKc(entry.spec.price)}! Nasedni [E].`, 4.5);
  }

  openMenu() {
    document.exitPointerLock?.();
    this.weaponSystem.setAiming(false);
    this.weaponSystem.setFiring(false);
    this.menuOpen = true;

    const render = () => {
      const card = document.createElement('div');
      card.style.cssText =
        'width:min(540px,95vw);max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.65);';

      const title = document.createElement('div');
      title.textContent = 'Autobazar Kudláček · Vozy VW & Škoda';
      title.style.cssText = 'font-size:17px;font-weight:800;color:#facc15;margin-bottom:4px;';
      card.appendChild(title);

      const bal = document.createElement('div');
      bal.textContent = `Hotovost: ${this.weaponSystem.formatKc(this.weaponSystem.money)}`;
      bal.style.cssText = 'font-size:13px;color:#4ade80;font-weight:700;margin-bottom:12px;';
      card.appendChild(bal);

      const list = document.createElement('div');
      list.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin-bottom:14px;';

      for (const entry of this.entries) {
        const sold = !entry.car.lockedForSale;
        const row = document.createElement('div');
        row.style.cssText =
          'display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);';
        const info = document.createElement('div');
        info.innerHTML = `<div style="font-weight:700;font-size:13px;color:#f8fafc;">${entry.spec.name}</div><div style="font-size:11px;color:#94a3b8;">Barva: ${entry.spec.colorName}</div>`;
        row.appendChild(info);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = sold ? 'Vlastněno (nasednout [E])' : `Koupit · ${this.weaponSystem.formatKc(entry.spec.price)}`;
        btn.disabled = sold;
        btn.style.cssText = sold
          ? 'padding:7px 10px;border-radius:8px;border:none;background:#334155;color:#94a3b8;font:600 12px system-ui,sans-serif;cursor:default;'
          : 'padding:7px 10px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;';
        btn.addEventListener('click', () => this.buyEntry(entry));
        row.appendChild(btn);
        list.appendChild(row);
      }
      card.appendChild(list);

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
