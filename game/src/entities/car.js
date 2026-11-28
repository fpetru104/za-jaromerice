import * as THREE from 'three';

/**
 * Jednoduché auto s 2D/3D fyzikou jízdy a kolizemi s budovami.
 */
export class CarEntity {
  constructor(scene, terrain, collisionWorld, options = {}) {
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.modelType = options.model || 'up';
    this.bodyColor = options.color ?? 0xf8fafc;

    this.position = new THREE.Vector3(options.x ?? -28, 0, options.z ?? -45);
    this.heading = options.heading ?? 0; // radiány, 0 = -Z
    this.speed = 0; // m/s
    this.steerAngle = 0;
    this.radius = 1.65;
    this.occupied = false;

    this.wheels = [];
    this.mesh =
      this.modelType === 'roomster'
        ? this.createRoomsterMesh(this.bodyColor)
        : this.createCarMesh(this.bodyColor);
    scene.add(this.mesh);
    this.snapToTerrain();
  }

  createRoomsterMesh(colorHex = 0xf8fafc) {
    const group = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.25, metalness: 0.15 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.12, metalness: 0.6 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.65 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.6 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: 0.4 });
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });

    // Spodní karoserie Škoda Roomster (delší 4.22 m) + šikmá přední kapota
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.66, 4.22), whiteMat);
    lower.position.set(0, 0.56, 0);
    group.add(lower);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.22, 1.15), whiteMat);
    hood.position.set(0, 0.88, -1.48);
    hood.rotation.x = 0.16;
    group.add(hood);

    // Vyšší zadní MPV kabina (odlišná silueta oproti VW up!)
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.74, 2.75), whiteMat);
    cabin.position.set(0, 1.26, 0.48);
    group.add(cabin);

    // Černé A-sloupky a skloněné čelní sklo ("kokpit" Roomsteru)
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.6, 0.12), glassMat);
    windshield.position.set(0, 1.18, -0.92);
    windshield.rotation.x = 0.52;
    group.add(windshield);

    for (const side of [-0.74, 0.74]) {
      const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.62, 0.14), trimMat);
      aPillar.position.set(side, 1.19, -0.91);
      aPillar.rotation.x = 0.52;
      group.add(aPillar);

      // Zpětná zrcátka v barvě vozu
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.14), whiteMat);
      mirror.position.set(side * 1.18, 0.96, -0.68);
      group.add(mirror);

      // Černá boční ochranná lišta po délce dveří
      const sideStrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 2.95), trimMat);
      sideStrip.position.set(side * 1.15, 0.48, 0.1);
      group.add(sideStrip);

      // Stupňovitá boční okna: nižší přední + vysoké panoramatické zadní okno MPV
      const fWin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.88), glassMat);
      fWin.position.set(side * 1.05, 1.16, -0.22);
      group.add(fWin);

      const rWin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 1.38), glassMat);
      rWin.position.set(side * 1.05, 1.26, 1.08);
      group.add(rWin);
    }

    // Zadní okno (bílé víko kufru, ne celoskleněné jako u VW up!)
    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.48, 0.08), glassMat);
    rearGlass.position.set(0, 1.28, 1.86);
    group.add(rearGlass);

    // Maska chladiče Škoda s chromovaným rámečkem + SPZ + spodní mřížka
    const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.34, 0.08), chromeMat);
    grilleFrame.position.set(0, 0.72, -2.1);
    group.add(grilleFrame);

    const grilleInner = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.26, 0.1), trimMat);
    grilleInner.position.set(0, 0.72, -2.1);
    group.add(grilleInner);

    const lowerGrille = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.18, 0.08), trimMat);
    lowerGrille.position.set(0, 0.36, -2.1);
    group.add(lowerGrille);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.06), plateMat);
    plate.position.set(0, 0.48, -2.12);
    group.add(plate);

    // Černé podélné střešní nosiče (hagusy) + přední anténa
    for (const side of [-0.56, 0.56]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 2.2), trimMat);
      rail.position.set(side, 1.68, 0.52);
      group.add(rail);
    }
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.26, 6), trimMat);
    antenna.position.set(0, 1.72, -0.55);
    antenna.rotation.x = -0.35;
    group.add(antenna);

    // Světlomety a zadní světla
    for (const side of [-0.62, 0.62]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.09), lightMat);
      hl.position.set(side, 0.72, -2.09);
      group.add(hl);

      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.09), tailMat);
      tl.position.set(side * 1.06, 0.86, 2.1);
      group.add(tl);
    }

    // 4 kola (přední se natáčejí)
    const tireGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.22, 16);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.24, 12);
    rimGeo.rotateZ(Math.PI / 2);

    for (const [wx, wy, wz] of [
      [-0.85, 0.34, -1.32],
      [0.85, 0.34, -1.32],
      [-0.85, 0.34, 1.32],
      [0.85, 0.34, 1.32]
    ]) {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      wGroup.add(new THREE.Mesh(tireGeo, tireMat));
      wGroup.add(new THREE.Mesh(rimGeo, rimMat));
      group.add(wGroup);
      this.wheels.push(wGroup);
    }

    group.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    return group;
  }

  createCarMesh(colorHex = 0xf8fafc) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.28, metalness: 0.15 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.15, metalness: 0.55 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const lightMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 0.6
    });
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      emissive: 0x991b1b,
      emissiveIntensity: 0.4
    });

    // Bílý třídveřový VW up! (kompaktní městský hatchback 3.55 m)
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.62, 3.52), bodyMat);
    lowerBody.position.set(0, 0.54, 0);
    group.add(lowerBody);

    // Kabina (střecha + sloupky protažené až k zádi)
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.58, 2.25), bodyMat);
    cabin.position.set(0, 1.12, 0.34);
    group.add(cabin);

    // Čelní sklo (mírně skloněné)
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.54, 0.12), glassMat);
    windshield.position.set(0, 1.1, -0.78);
    windshield.rotation.x = 0.42;
    group.add(windshield);

    // Třídveřová boční okna (velké přední + zadní okénko s černým B-sloupkem)
    for (const side of [-0.77, 0.77]) {
      const frontWin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.92), glassMat);
      frontWin.position.set(side, 1.12, -0.05);
      group.add(frontWin);

      const rearWin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.72), glassMat);
      rearWin.position.set(side, 1.13, 0.92);
      group.add(rearWin);
    }

    // Černé skleněné víko kufru + zadní světla
    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.52, 0.08), glassMat);
    rearGlass.position.set(0, 1.1, 1.46);
    group.add(rearGlass);

    for (const side of [-0.66, 0.66]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.08), tailMat);
      tl.position.set(side, 0.74, 1.75);
      group.add(tl);
    }

    // Typický černý úsměv v předním nárazníku + znak VW + světlomety
    const bumperTrim = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.24, 0.08), trimMat);
    bumperTrim.position.set(0, 0.38, -1.75);
    group.add(bumperTrim);

    const vwBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 14), rimMat);
    vwBadge.rotation.x = Math.PI / 2;
    vwBadge.position.set(0, 0.68, -1.76);
    group.add(vwBadge);

    for (const side of [-0.58, 0.58]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.08), lightMat);
      hl.position.set(side, 0.68, -1.75);
      group.add(hl);
    }

    // Střešní anténa
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.28, 6), trimMat);
    antenna.position.set(0, 1.54, 1.15);
    antenna.rotation.x = 0.25;
    group.add(antenna);

    // 4 kola se stříbrnými litými disky
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.24, 12);
    rimGeo.rotateZ(Math.PI / 2);

    const wheelOffsets = [
      [-0.82, 0.32, -1.12],
      [0.82, 0.32, -1.12],
      [-0.82, 0.32, 1.12],
      [0.82, 0.32, 1.12]
    ];

    for (const [wx, wy, wz] of wheelOffsets) {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      wGroup.add(new THREE.Mesh(wheelGeo, wheelMat));
      wGroup.add(new THREE.Mesh(rimGeo, rimMat));
      group.add(wGroup);
      this.wheels.push(wGroup);
    }

    group.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    return group;
  }

  snapToTerrain() {
    this.position.y = this.terrain.getHeight(this.position.x, this.position.z);
    this.mesh.position.copy(this.position);
  }

  update(dt, keys) {
    const maxForward = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 32 : 24;
    const maxReverse = -10;
    const accel = 18;
    const brake = 28;
    const drag = 4.2;

    if (this.occupied) {
      const throttle = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) -
        (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);

      if (throttle > 0) {
        this.speed += accel * dt;
      } else if (throttle < 0) {
        this.speed -= (this.speed > 0 ? brake : accel * 0.7) * dt;
      } else {
        // Přirozené brzdění motorem
        const sign = Math.sign(this.speed);
        const mag = Math.max(0, Math.abs(this.speed) - drag * dt);
        this.speed = sign * mag;
      }

      if (keys.has('Space')) {
        const sign = Math.sign(this.speed);
        const mag = Math.max(0, Math.abs(this.speed) - brake * 1.4 * dt);
        this.speed = sign * mag;
      }

      this.speed = Math.max(maxReverse, Math.min(maxForward, this.speed));

      // Řízení závislé na rychlosti
      const steerInput =
        (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) -
        (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0);
      const targetSteer = steerInput * 0.55;
      this.steerAngle += (targetSteer - this.steerAngle) * Math.min(1, dt * 10);

      if (Math.abs(this.speed) > 0.25) {
        const turnFactor = (this.speed / 12) * (1 / (1 + Math.abs(this.speed) * 0.03));
        this.heading += this.steerAngle * turnFactor * dt * 3.2;
      }
    } else {
      // Neobsazené auto postupně zastaví
      const sign = Math.sign(this.speed);
      const mag = Math.max(0, Math.abs(this.speed) - drag * 2 * dt);
      this.speed = sign * mag;
    }

    // Pohyb v rovině XZ (heading=0 míří do -Z)
    const dirX = -Math.sin(this.heading);
    const dirZ = -Math.cos(this.heading);
    const nextX = this.position.x + dirX * this.speed * dt;
    const nextZ = this.position.z + dirZ * this.speed * dt;

    const resolved = this.collisionWorld.resolveCircle(nextX, nextZ, this.radius);
    this.position.x = resolved.x;
    this.position.z = resolved.z;

    if (resolved.collided) {
      // Tlumení rychlosti při nárazu do budovy
      this.speed *= 0.35;
    }

    // Přizpůsobení terénu + lehký náklon podle svahu
    const yCenter = this.terrain.getHeight(this.position.x, this.position.z);
    const yFront = this.terrain.getHeight(this.position.x + dirX * 1.5, this.position.z + dirZ * 1.5);
    this.position.y = yCenter;

    this.mesh.position.copy(this.position);
    this.mesh.rotation.order = 'YXZ';
    this.mesh.rotation.y = this.heading;
    this.mesh.rotation.x = Math.atan2(yFront - yCenter, 1.5);

    // Natočení předních kol
    this.wheels[0].rotation.y = this.steerAngle;
    this.wheels[1].rotation.y = this.steerAngle;

    return Math.abs(this.speed);
  }
}
