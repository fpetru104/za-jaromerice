import * as THREE from 'three';

const PED_PATHS = [
  // Náměstí Míru & kolem radnice
  [{ x: 162, z: 25 }, { x: 205, z: 25 }, { x: 205, z: 58 }, { x: 162, z: 58 }],
  [{ x: 175, z: 12 }, { x: 215, z: 12 }, { x: 215, z: 38 }],
  // Zámecký park
  [{ x: 92, z: 168 }, { x: 102, z: 220 }, { x: 88, z: 270 }],
  [{ x: 25, z: 215 }, { x: 75, z: 235 }, { x: 135, z: 210 }],
  [{ x: -45, z: 245 }, { x: 10, z: 275 }, { x: 60, z: 255 }],
  // Autobusové nádraží & okolí
  [{ x: -102, z: -232 }, { x: -72, z: -232 }, { x: -72, z: -212 }, { x: -102, z: -212 }],
  // Nábřežní & kolem školy
  [{ x: 280, z: -135 }, { x: 308, z: -120 }, { x: 318, z: -85 }],
  [{ x: -40, z: -45 }, { x: 15, z: -45 }, { x: 35, z: -15 }]
];

const SHIRT_COLORS = [0x0369a1, 0xdc2626, 0x16a34a, 0xea580c, 0x7c3aed, 0x0d9488, 0xf59e0b, 0xec4899];
const HAIR_COLORS = [0x3b261a, 0x111827, 0x854d0e, 0x7c2d12, 0x64748b];

/**
 * Chodci vypadající jako hráč: vyhýbají se budovám, lze do nich strkat i střílet.
 */
export class PedestrianSystem {
  constructor(scene, terrain, collisionWorld = null) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.peds = [];

    const torsoProfile = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.19, 0.02),
      new THREE.Vector2(0.205, 0.14),
      new THREE.Vector2(0.195, 0.28),
      new THREE.Vector2(0.225, 0.46),
      new THREE.Vector2(0.215, 0.60),
      new THREE.Vector2(0.135, 0.66),
      new THREE.Vector2(0.08, 0.68)
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 14);
    const armGeo = new THREE.CapsuleGeometry(0.062, 0.34, 4, 8);
    const legGeo = new THREE.CapsuleGeometry(0.072, 0.44, 4, 8);
    const shoeGeo = new THREE.BoxGeometry(0.14, 0.09, 0.24);
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4c293, roughness: 0.62 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.68 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.76 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25 });

    for (let i = 0; i < 24; i++) {
      const path = PED_PATHS[i % PED_PATHS.length];
      const seg = i % path.length;
      const g = new THREE.Group();

      const shirtMat = new THREE.MeshStandardMaterial({
        color: SHIRT_COLORS[i % SHIRT_COLORS.length],
        roughness: 0.58
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: HAIR_COLORS[i % HAIR_COLORS.length],
        roughness: 0.78
      });

      const torso = new THREE.Mesh(torsoGeo, shirtMat);
      torso.scale.set(1.08, 1.0, 0.72);
      torso.position.y = 0.82;
      torso.castShadow = true;
      g.add(torso);

      const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), pantsMat);
      pelvis.scale.set(1.06, 0.76, 0.74);
      pelvis.position.y = 0.79;
      g.add(pelvis);

      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.026, 6, 14), collarMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 1.49;
      g.add(collar);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 0.13, 10), skinMat);
      neck.position.y = 1.54;
      g.add(neck);

      const headGroup = new THREE.Group();
      headGroup.position.y = 1.72;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.172, 16, 12), skinMat);
      head.scale.set(0.94, 1.06, 0.98);
      head.castShadow = true;
      headGroup.add(head);

      const hairTop = new THREE.Mesh(
        new THREE.SphereGeometry(0.178, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
        hairMat
      );
      hairTop.scale.set(0.97, 1.02, 1.01);
      hairTop.rotation.x = -0.28;
      hairTop.position.set(0, 0.02, -0.015);
      headGroup.add(hairTop);

      const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 10), hairMat);
      hairBack.scale.set(0.94, 0.85, 0.72);
      hairBack.position.set(0, -0.02, -0.065);
      headGroup.add(hairBack);

      for (const side of [-1, 1]) {
        const ew = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), eyeWhiteMat);
        ew.position.set(side * 0.056, 0.02, 0.15);
        headGroup.add(ew);
        const ep = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), eyeMat);
        ep.position.set(side * 0.056, 0.02, 0.166);
        headGroup.add(ep);
      }
      g.add(headGroup);

      const leftArm = new THREE.Group();
      leftArm.position.set(-0.27, 1.38, 0);
      const laMesh = new THREE.Mesh(armGeo, shirtMat);
      laMesh.position.y = -0.22;
      laMesh.castShadow = true;
      leftArm.add(laMesh);
      const lh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), skinMat);
      lh.position.y = -0.45;
      leftArm.add(lh);
      g.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(0.27, 1.38, 0);
      const raMesh = new THREE.Mesh(armGeo, shirtMat);
      raMesh.position.y = -0.22;
      raMesh.castShadow = true;
      rightArm.add(raMesh);
      const rh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), skinMat);
      rh.position.y = -0.45;
      rightArm.add(rh);
      g.add(rightArm);

      const leftLeg = new THREE.Group();
      leftLeg.position.set(-0.105, 0.76, 0);
      const llMesh = new THREE.Mesh(legGeo, pantsMat);
      llMesh.position.y = -0.32;
      llMesh.castShadow = true;
      leftLeg.add(llMesh);
      const ls = new THREE.Mesh(shoeGeo, shoeMat);
      ls.position.set(0, -0.68, 0.04);
      leftLeg.add(ls);
      g.add(leftLeg);

      const rightLeg = new THREE.Group();
      rightLeg.position.set(0.105, 0.76, 0);
      const rlMesh = new THREE.Mesh(legGeo, pantsMat);
      rlMesh.position.y = -0.32;
      rlMesh.castShadow = true;
      rightLeg.add(rlMesh);
      const rs = new THREE.Mesh(shoeGeo, shoeMat);
      rs.position.set(0, -0.68, 0.04);
      rightLeg.add(rs);
      g.add(rightLeg);

      const p0 = path[seg];
      const gy = this.terrain.getSurfaceHeight(p0.x, p0.z);
      g.position.set(p0.x, gy, p0.z);
      this.scene.add(g);

      const ped = {
        group: g,
        leftLeg,
        rightLeg,
        leftArm,
        rightArm,
        path,
        seg,
        t: (i * 0.23) % 1,
        x: p0.x,
        z: p0.z,
        vx: 0,
        vz: 0,
        speed: 1.35 + (i % 4) * 0.2,
        phase: i * 1.1,
        health: 60,
        dead: false,
        respawnTimer: 0
      };
      g.traverse((o) => {
        o.userData.pedEntity = ped;
      });
      this.peds.push(ped);
    }
  }

  applyBulletHit(ped, dmg, rayDir) {
    if (ped.dead) return;
    ped.health -= dmg;
    if (rayDir) {
      ped.vx += rayDir.x * 5.5;
      ped.vz += rayDir.z * 5.5;
    }
    if (ped.health <= 0) {
      ped.dead = true;
      ped.respawnTimer = 45;
      ped.group.rotation.x = Math.PI * 0.5;
    }
  }

  update(dt, player = null, cars = null) {
    for (const p of this.peds) {
      if (p.dead) {
        p.respawnTimer -= dt;
        const gy = this.terrain.getSurfaceHeight(p.x, p.z);
        p.group.position.set(p.x, gy + 0.22, p.z);
        if (p.respawnTimer <= 0) {
          p.dead = false;
          p.health = 60;
          p.vx = 0;
          p.vz = 0;
          p.group.rotation.x = 0;
          const home = p.path[p.seg];
          p.x = home.x;
          p.z = home.z;
        }
        continue;
      }

      // Strkání od hráče
      if (player?.active) {
        const dx = p.x - player.position.x;
        const dz = p.z - player.position.z;
        const dSq = dx * dx + dz * dz;
        if (dSq > 0.0001 && dSq < 0.85) {
          const d = Math.sqrt(dSq);
          const push = (0.92 - d) * 14;
          p.vx += (dx / d) * push;
          p.vz += (dz / d) * push;
        }
      }

      // Strkání a přejíždění od jedoucích aut
      if (cars) {
        for (const c of cars) {
          if (Math.abs(c.speed) < 0.6) continue;
          const dx = p.x - c.position.x;
          const dz = p.z - c.position.z;
          const dSq = dx * dx + dz * dz;
          if (dSq > 0.001 && dSq < 3.6) {
            const d = Math.sqrt(dSq);
            const push = Math.min(14, Math.abs(c.speed) * 0.85);
            p.vx += (dx / d) * push;
            p.vz += (dz / d) * push;
            if (c.occupied && Math.abs(c.speed) > 2.2) {
              const now = performance.now();
              if (!p._lastRunOverTime || now - p._lastRunOverTime > 3000) {
                p._lastRunOverTime = now;
                window.__hrejPolice?.reportCrime(3500, 'Sražení chodce');
              }
              this.applyBulletHit(p, Math.abs(c.speed) * 8, { x: dx / d, z: dz / d });
            }
          }
        }
      }

      const p0 = p.path[p.seg];
      const nextSeg = (p.seg + 1) % p.path.length;
      const p1 = p.path[nextSeg];
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      const len = Math.hypot(dx, dz) || 1;

      p.t += (p.speed * dt) / len;
      if (p.t >= 1) {
        p.t -= 1;
        p.seg = nextSeg;
      }

      const cur0 = p.path[p.seg];
      const cur1 = p.path[(p.seg + 1) % p.path.length];
      const targetX = cur0.x + (cur1.x - cur0.x) * p.t;
      const targetZ = cur0.z + (cur1.z - cur0.z) * p.t;

      // Plynulý návrat k trase + impuls ze strčení
      p.x += (targetX - p.x) * Math.min(1, dt * 1.6) + p.vx * dt;
      p.z += (targetZ - p.z) * Math.min(1, dt * 1.6) + p.vz * dt;
      p.vx *= Math.max(0, 1 - dt * 5.5);
      p.vz *= Math.max(0, 1 - dt * 5.5);

      let y = this.terrain.getSurfaceHeight(p.x, p.z);
      if (this.collisionWorld) {
        const res = this.collisionWorld.resolveCircle(p.x, p.z, 0.45, y);
        if (res.hit) {
          p.x = res.x;
          p.z = res.z;
          p.vx *= 0.2;
          p.vz *= 0.2;
        }
      }
      y = this.terrain.getSurfaceHeight(p.x, p.z);
      p.group.position.set(p.x, y, p.z);
      p.group.rotation.y = Math.atan2(cur1.x - cur0.x, cur1.z - cur0.z);

      p.phase += dt * 7.5;
      const swing = Math.sin(p.phase) * 0.45;
      p.leftLeg.rotation.x = swing;
      p.rightLeg.rotation.x = -swing;
      p.leftArm.rotation.x = -swing * 0.7;
      p.rightArm.rotation.x = swing * 0.7;
    }
  }
}
