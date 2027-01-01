import * as THREE from 'three';

/**
 * Jednoduché auto s 2D/3D fyzikou jízdy a kolizemi s budovami.
 */
export class CarEntity {
  constructor(scene, terrain, collisionWorld, options = {}) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.modelType = options.model || 'up';
    this.bodyColor = options.color ?? 0xf8fafc;
    this.baseColor = new THREE.Color(this.modelType === 'bus' ? 0xf8fafc : this.bodyColor);
    this.stripeColor = this.bodyColor;

    this.position = new THREE.Vector3(options.x ?? -28, 0, options.z ?? -45);
    this.heading = options.heading ?? 0; // radiány, 0 = -Z
    this.speed = 0; // m/s
    this.trafficSpeed = 0;
    this.steerAngle = 0;
    this.touchSteer = 0;
    this.touchThrottle = 0;
    this.radius = this.modelType === 'bus' ? 1.95 : this.modelType === 'vw_transporter' ? 1.75 : 1.55;
    this.occupied = false;
    this.lockedForSale = Boolean(options.lockedForSale);
    this.salePrice = options.salePrice ?? 0;
    this.displayName = options.displayName ?? '';

    // Fyzika nárazů a poškození
    this.impactVx = 0;
    this.impactVz = 0;
    this.angularVel = 0;
    this.stunTimer = 0;
    this.health = 100;
    this.fuel = 100;
    this.damageLevel = 0;
    this.isBurning = false;
    this.exploded = false;
    this.smokeTimer = 0;
    this.flameTimer = 0;
    this.smokeParticles = [];
    this.explosionEffects = [];

    this.wheels = [];
    this.bodyMesh = null;
    this.bodyMat = null;
    this.lightMat = null;
    this.tailMat = null;

    this.mesh =
      this.modelType === 'bus'
        ? this.createBusMesh(this.stripeColor)
        : this.modelType === 'roomster'
          ? this.createRoomsterMesh(this.bodyColor)
          : ['vw_golf', 'vw_passat', 'vw_tiguan', 'vw_transporter', 'vw_beetle', 'skoda_fabia', 'skoda_octavia', 'skoda_kodiaq'].includes(this.modelType)
            ? this.createVwMesh(this.modelType, this.bodyColor)
            : this.createCarMesh(this.bodyColor);
    this.mesh.userData.carEntity = this;
    this.mesh.traverse((o) => {
      o.userData.carEntity = this;
    });
    scene.add(this.mesh);
    this.snapToTerrain();
  }

  createRoomsterMesh(colorHex = 0xf8fafc) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.22, metalness: 0.32 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f1b2b, roughness: 0.06, metalness: 0.85 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.65 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.85 });
    const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.4 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.65 });
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });

    // Zaoblená karoserie Škoda Roomster (4.22 m) pomocí ExtrudeGeometry se zkosenými hranami
    const shape = new THREE.Shape();
    shape.moveTo(-1.98, 0.28);
    shape.quadraticCurveTo(-2.08, 0.42, -2.06, 0.66);
    shape.quadraticCurveTo(-2.04, 0.84, -1.78, 0.90);
    shape.lineTo(-1.12, 1.02);
    shape.quadraticCurveTo(-0.88, 1.38, -0.52, 1.50);
    shape.lineTo(1.52, 1.52);
    shape.quadraticCurveTo(1.82, 1.50, 1.94, 1.18);
    shape.lineTo(2.04, 0.62);
    shape.quadraticCurveTo(2.08, 0.36, 1.95, 0.28);
    shape.closePath();

    const bodyW = 1.44;
    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: bodyW,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 4,
      curveSegments: 12
    });
    bodyGeo.translate(0, 0, -bodyW / 2);
    bodyGeo.rotateY(-Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    this.bodyMesh = bodyMesh;
    this.bodyMat = bodyMat;
    this.lightMat = lightMat;
    this.tailMat = tailMat;
    group.add(bodyMesh);

    const addCurvedWindshield = (x0, y0, cx, cy, x1, y1, width) => {
      const ws = new THREE.Shape();
      ws.moveTo(x0, y0);
      ws.quadraticCurveTo(cx, cy, x1, y1);
      ws.lineTo(x1 + 0.04, y1 - 0.05);
      ws.quadraticCurveTo(cx + 0.05, cy - 0.05, x0 + 0.05, y0 - 0.04);
      ws.closePath();
      const wGeo = new THREE.ExtrudeGeometry(ws, { depth: width, bevelEnabled: false, curveSegments: 12 });
      wGeo.translate(0, 0, -width / 2);
      wGeo.rotateY(-Math.PI / 2);
      group.add(new THREE.Mesh(wGeo, glassMat));
    };

    // Čelní sklo přesně kopírující křivku A-sloupku karoserie
    addCurvedWindshield(-1.16, 1.07, -0.94, 1.46, -0.53, 1.605, 1.38);

    for (const wx of [-0.28, 0.22]) {
      const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.03), trimMat);
      wiper.position.set(wx, 1.14, -1.11);
      wiper.rotation.z = 0.08;
      group.add(wiper);
    }

    for (const side of [-0.85, 0.85]) {
      const sign = Math.sign(side);
      const mirror = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.1, 4, 8), bodyMat);
      mirror.rotation.z = Math.PI / 2;
      mirror.position.set(sign * 0.94, 0.98, -0.68);
      group.add(mirror);

      const sideStrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 2.7, 4, 8), trimMat);
      sideStrip.rotation.x = Math.PI / 2;
      sideStrip.position.set(sign * 0.88, 0.48, 0.05);
      group.add(sideStrip);

      // Rám bočního prosklení + přední a zadní sklo
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 2.38), trimMat);
      winFrame.position.set(side, 1.25, 0.52);
      group.add(winFrame);

      const fWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.39, 0.86), glassMat);
      fWin.position.set(side + sign * 0.015, 1.24, -0.20);
      group.add(fWin);

      const rWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 1.32), glassMat);
      rWin.position.set(side + sign * 0.015, 1.26, 0.98);
      group.add(rWin);

      // Kliky dveří
      for (const hz of [0.15, 0.92]) {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.14), trimMat);
        handle.position.set(side + sign * 0.03, 0.86, hz);
        group.add(handle);
      }
    }

    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.44, 0.08), glassMat);
    rearGlass.position.set(0, 1.28, 2.04);
    rearGlass.rotation.x = -0.22;
    group.add(rearGlass);

    const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.13, 0.05), plateMat);
    rearPlate.position.set(0, 0.62, 2.13);
    group.add(rearPlate);

    // Maska chladiče Škoda s chromovaným rámečkem + SPZ
    const grilleFrame = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.48, 4, 10), chromeMat);
    grilleFrame.rotation.z = Math.PI / 2;
    grilleFrame.position.set(0, 0.68, -2.18);
    group.add(grilleFrame);

    const grilleInner = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.44, 4, 10), trimMat);
    grilleInner.rotation.z = Math.PI / 2;
    grilleInner.position.set(0, 0.68, -2.20);
    group.add(grilleInner);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.13, 0.05), plateMat);
    plate.position.set(0, 0.44, -2.19);
    group.add(plate);

    // Podélné střešní nosiče (hagusy) + anténa
    for (const side of [-0.54, 0.54]) {
      const rail = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 2.0, 4, 8), trimMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.set(side, 1.66, 0.48);
      group.add(rail);
    }
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.25, 8), trimMat);
    antenna.position.set(0, 1.74, -0.45);
    antenna.rotation.x = -0.35;
    group.add(antenna);

    // Přední světlomety (pouzdro + svítící čočka + blinkr) a zadní světla
    for (const side of [-0.62, 0.62]) {
      const sign = Math.sign(side);
      const hlHousing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.10), trimMat);
      hlHousing.position.set(side, 0.70, -2.14);
      group.add(hlHousing);

      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.08), lightMat);
      hl.position.set(side - sign * 0.03, 0.70, -2.17);
      group.add(hl);

      const blinker = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.08), amberMat);
      blinker.position.set(side + sign * 0.11, 0.70, -2.16);
      group.add(blinker);

      const tl = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.34, 4, 8), tailMat);
      tl.position.set(side * 1.15, 0.88, 2.09);
      group.add(tl);
    }

    // 4 kola s detailnějšími pneumatikami a disky
    const tireGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.22, 20);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.24, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.26, 12);
    hubGeo.rotateZ(Math.PI / 2);

    for (const [wx, wy, wz] of [
      [-0.84, 0.34, -1.32],
      [0.84, 0.34, -1.32],
      [-0.84, 0.34, 1.32],
      [0.84, 0.34, 1.32]
    ]) {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      wGroup.add(new THREE.Mesh(tireGeo, tireMat));
      wGroup.add(new THREE.Mesh(rimGeo, rimMat));
      wGroup.add(new THREE.Mesh(hubGeo, trimMat));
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

  createVwMesh(type, colorHex = 0xf8fafc) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.22, metalness: 0.34 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f1b2b, roughness: 0.06, metalness: 0.85 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.85 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.65 });

    const specs = {
      vw_golf: {
        bodyW: 1.54, wheelR: 0.34, wheelX: 0.87, wheelZ: 1.35,
        pts: [[-2.02, 0.28], [-2.12, 0.56], [-1.96, 0.86], [-1.18, 0.96], [-0.62, 1.44], [1.46, 1.44], [1.86, 1.16], [2.04, 0.58], [1.96, 0.28]],
        ws: [-1.22, 1.00, -0.94, 1.38, -0.62, 1.53],
        winY: 1.19, winH: 0.38, winZ: 0.36, winLen: 1.95,
        frontZ: -2.14, rearZ: 2.06, hlY: 0.66, roofRails: false, spoiler: true, roundHL: false
      },
      vw_passat: {
        bodyW: 1.58, wheelR: 0.35, wheelX: 0.90, wheelZ: 1.48,
        pts: [[-2.26, 0.28], [-2.36, 0.58], [-2.16, 0.86], [-1.22, 0.96], [-0.66, 1.44], [0.92, 1.44], [1.48, 1.00], [2.22, 0.94], [2.32, 0.56], [2.22, 0.28]],
        ws: [-1.26, 1.00, -0.98, 1.38, -0.66, 1.53],
        winY: 1.19, winH: 0.36, winZ: 0.14, winLen: 1.85,
        frontZ: -2.38, rearZ: 2.34, hlY: 0.68, roofRails: false, spoiler: false, roundHL: false
      },
      vw_tiguan: {
        bodyW: 1.62, wheelR: 0.39, wheelX: 0.92, wheelZ: 1.42,
        pts: [[-2.14, 0.34], [-2.24, 0.66], [-2.06, 1.00], [-1.24, 1.08], [-0.72, 1.64], [1.58, 1.64], [2.00, 1.32], [2.16, 0.68], [2.06, 0.34]],
        ws: [-1.28, 1.12, -1.00, 1.54, -0.72, 1.72],
        winY: 1.34, winH: 0.42, winZ: 0.38, winLen: 2.05,
        frontZ: -2.26, rearZ: 2.18, hlY: 0.82, roofRails: true, spoiler: true, roundHL: false
      },
      vw_transporter: {
        bodyW: 1.68, wheelR: 0.37, wheelX: 0.95, wheelZ: 1.56,
        pts: [[-2.32, 0.32], [-2.42, 0.72], [-2.26, 1.06], [-1.72, 1.12], [-1.32, 1.94], [2.18, 1.94], [2.36, 1.60], [2.40, 0.62], [2.28, 0.32]],
        ws: [-1.76, 1.16, -1.54, 1.68, -1.32, 2.02],
        winY: 1.52, winH: 0.54, winZ: 0.38, winLen: 3.15,
        frontZ: -2.44, rearZ: 2.42, hlY: 0.84, roofRails: false, spoiler: false, roundHL: false
      },
      vw_beetle: {
        bodyW: 1.52, wheelR: 0.34, wheelX: 0.88, wheelZ: 1.28,
        pts: [[-1.96, 0.28], [-2.06, 0.54], [-1.88, 0.84], [-1.26, 0.98], [-0.62, 1.50], [0.22, 1.56], [1.14, 1.38], [1.82, 0.92], [1.96, 0.52], [1.86, 0.28]],
        ws: [-1.28, 1.02, -0.96, 1.42, -0.62, 1.58],
        winY: 1.22, winH: 0.36, winZ: 0.14, winLen: 1.55,
        frontZ: -2.08, rearZ: 1.98, hlY: 0.68, roofRails: false, spoiler: false, roundHL: true
      },
      skoda_fabia: {
        bodyW: 1.50, wheelR: 0.33, wheelX: 0.85, wheelZ: 1.30,
        pts: [[-1.95, 0.27], [-2.05, 0.54], [-1.88, 0.84], [-1.14, 0.95], [-0.58, 1.42], [1.38, 1.42], [1.78, 1.12], [1.95, 0.56], [1.88, 0.27]],
        ws: [-1.18, 0.99, -0.90, 1.36, -0.58, 1.51],
        winY: 1.17, winH: 0.37, winZ: 0.32, winLen: 1.85,
        frontZ: -2.07, rearZ: 1.97, hlY: 0.65, roofRails: false, spoiler: true, roundHL: false
      },
      skoda_octavia: {
        bodyW: 1.58, wheelR: 0.35, wheelX: 0.90, wheelZ: 1.44,
        pts: [[-2.20, 0.28], [-2.30, 0.56], [-2.10, 0.86], [-1.18, 0.96], [-0.62, 1.43], [0.98, 1.43], [1.58, 1.04], [2.16, 0.94], [2.26, 0.56], [2.16, 0.28]],
        ws: [-1.22, 1.00, -0.94, 1.37, -0.62, 1.52],
        winY: 1.18, winH: 0.36, winZ: 0.16, winLen: 1.82,
        frontZ: -2.32, rearZ: 2.28, hlY: 0.67, roofRails: false, spoiler: false, roundHL: false
      },
      skoda_kodiaq: {
        bodyW: 1.66, wheelR: 0.40, wheelX: 0.94, wheelZ: 1.48,
        pts: [[-2.22, 0.35], [-2.32, 0.68], [-2.12, 1.02], [-1.26, 1.10], [-0.72, 1.68], [1.66, 1.68], [2.08, 1.34], [2.24, 0.68], [2.14, 0.35]],
        ws: [-1.30, 1.14, -1.02, 1.58, -0.72, 1.76],
        winY: 1.37, winH: 0.42, winZ: 0.40, winLen: 2.15,
        frontZ: -2.34, rearZ: 2.26, hlY: 0.84, roofRails: true, spoiler: true, roundHL: false
      }
    };

    const sp = specs[type] || specs.vw_golf;
    const shape = new THREE.Shape();
    shape.moveTo(sp.pts[0][0], sp.pts[0][1]);
    for (let i = 1; i < sp.pts.length; i++) shape.lineTo(sp.pts[i][0], sp.pts[i][1]);
    shape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: sp.bodyW,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 4,
      curveSegments: 12
    });
    bodyGeo.translate(0, 0, -sp.bodyW / 2);
    bodyGeo.rotateY(-Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    this.bodyMesh = bodyMesh;
    this.bodyMat = bodyMat;
    this.lightMat = lightMat;
    this.tailMat = tailMat;
    group.add(bodyMesh);

    const [x0, y0, cx, cy, x1, y1] = sp.ws;
    const ws = new THREE.Shape();
    ws.moveTo(x0, y0);
    ws.quadraticCurveTo(cx, cy, x1, y1);
    ws.lineTo(x1 + 0.04, y1 - 0.05);
    ws.quadraticCurveTo(cx + 0.05, cy - 0.05, x0 + 0.05, y0 - 0.04);
    ws.closePath();
    const wGeo = new THREE.ExtrudeGeometry(ws, { depth: sp.bodyW - 0.1, bevelEnabled: false, curveSegments: 12 });
    wGeo.translate(0, 0, -(sp.bodyW - 0.1) / 2);
    wGeo.rotateY(-Math.PI / 2);
    group.add(new THREE.Mesh(wGeo, glassMat));

    const sideX = sp.bodyW / 2 + 0.11;
    for (const s of [-1, 1]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, sp.winH, sp.winLen), glassMat);
      win.position.set(s * sideX, sp.winY, sp.winZ);
      group.add(win);

      const mirror = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.09, 4, 8), bodyMat);
      mirror.rotation.z = Math.PI / 2;
      mirror.position.set(s * (sideX + 0.09), sp.winY - 0.2, x0 + 0.35);
      group.add(mirror);
    }

    // Maska chladiče + znak VW + světla
    const grille = new THREE.Mesh(new THREE.BoxGeometry(sp.bodyW * 0.62, 0.16, 0.06), trimMat);
    grille.position.set(0, sp.hlY, sp.frontZ);
    group.add(grille);

    const vwBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 16), chromeMat);
    vwBadge.rotation.x = Math.PI / 2;
    vwBadge.position.set(0, sp.hlY + 0.04, sp.frontZ - 0.02);
    group.add(vwBadge);

    for (const s of [-1, 1]) {
      if (sp.roundHL) {
        const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 14), lightMat);
        hl.rotation.x = Math.PI / 2;
        hl.position.set(s * (sp.bodyW * 0.36), sp.hlY + 0.04, sp.frontZ + 0.02);
        group.add(hl);
      } else {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.08), lightMat);
        hl.position.set(s * (sp.bodyW * 0.37), sp.hlY, sp.frontZ - 0.01);
        group.add(hl);
      }
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.08), tailMat);
      tl.position.set(s * (sp.bodyW * 0.37), sp.hlY + 0.12, sp.rearZ);
      group.add(tl);
    }

    if (sp.roofRails) {
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 1.85), chromeMat);
        rail.position.set(s * (sp.bodyW * 0.38), 1.76, 0.45);
        group.add(rail);
      }
    }
    if (sp.spoiler) {
      const spMesh = new THREE.Mesh(new THREE.BoxGeometry(sp.bodyW * 0.85, 0.05, 0.24), trimMat);
      spMesh.position.set(0, sp.winY + sp.winH * 0.72, sp.rearZ - 0.22);
      group.add(spMesh);
    }

    const tireGeo = new THREE.CylinderGeometry(sp.wheelR, sp.wheelR, 0.23, 20);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(sp.wheelR * 0.62, sp.wheelR * 0.62, 0.25, 16);
    rimGeo.rotateZ(Math.PI / 2);

    for (const [wx, wy, wz] of [
      [-sp.wheelX, sp.wheelR, -sp.wheelZ],
      [sp.wheelX, sp.wheelR, -sp.wheelZ],
      [-sp.wheelX, sp.wheelR, sp.wheelZ],
      [sp.wheelX, sp.wheelR, sp.wheelZ]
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

    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.22, metalness: 0.32 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f1b2b, roughness: 0.06, metalness: 0.85 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const lightMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 0.85
    });
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.4
    });
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xb91c1c,
      emissiveIntensity: 0.65
    });

    // Zaoblený třídveřový VW up! (3.55 m) pomocí ExtrudeGeometry se zkosenými hranami
    const shape = new THREE.Shape();
    shape.moveTo(-1.66, 0.26);
    shape.quadraticCurveTo(-1.76, 0.40, -1.73, 0.64);
    shape.quadraticCurveTo(-1.68, 0.82, -1.42, 0.88);
    shape.lineTo(-0.98, 0.96);
    shape.quadraticCurveTo(-0.74, 1.32, -0.36, 1.40);
    shape.lineTo(1.24, 1.40);
    shape.quadraticCurveTo(1.48, 1.38, 1.56, 1.02);
    shape.lineTo(1.66, 0.56);
    shape.quadraticCurveTo(1.70, 0.34, 1.58, 0.26);
    shape.closePath();

    const bodyW = 1.42;
    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: bodyW,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 4,
      curveSegments: 12
    });
    bodyGeo.translate(0, 0, -bodyW / 2);
    bodyGeo.rotateY(-Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    this.bodyMesh = bodyMesh;
    this.bodyMat = bodyMat;
    this.lightMat = lightMat;
    this.tailMat = tailMat;
    group.add(bodyMesh);

    const addCurvedWindshield = (x0, y0, cx, cy, x1, y1, width) => {
      const ws = new THREE.Shape();
      ws.moveTo(x0, y0);
      ws.quadraticCurveTo(cx, cy, x1, y1);
      ws.lineTo(x1 + 0.04, y1 - 0.05);
      ws.quadraticCurveTo(cx + 0.05, cy - 0.05, x0 + 0.05, y0 - 0.04);
      ws.closePath();
      const wGeo = new THREE.ExtrudeGeometry(ws, { depth: width, bevelEnabled: false, curveSegments: 12 });
      wGeo.translate(0, 0, -width / 2);
      wGeo.rotateY(-Math.PI / 2);
      group.add(new THREE.Mesh(wGeo, glassMat));
    };

    // Čelní sklo přesně kopírující křivku A-sloupku karoserie
    addCurvedWindshield(-1.02, 1.01, -0.80, 1.40, -0.37, 1.505, 1.34);

    for (const wx of [-0.26, 0.20]) {
      const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.02, 0.03), trimMat);
      wiper.position.set(wx, 1.07, -0.97);
      wiper.rotation.z = 0.08;
      group.add(wiper);
    }

    // Boční okna + černé rámy + zrcátka
    for (const side of [-0.84, 0.84]) {
      const sign = Math.sign(side);
      const mirror = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.09, 4, 8), bodyMat);
      mirror.rotation.z = Math.PI / 2;
      mirror.position.set(sign * 0.93, 0.92, -0.58);
      group.add(mirror);

      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 1.66), trimMat);
      winFrame.position.set(side, 1.18, 0.36);
      group.add(winFrame);

      const frontWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.82), glassMat);
      frontWin.position.set(side + sign * 0.015, 1.18, -0.05);
      group.add(frontWin);

      const rearWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.64), glassMat);
      rearWin.position.set(side + sign * 0.015, 1.18, 0.82);
      group.add(rearWin);

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.13), trimMat);
      handle.position.set(side + sign * 0.03, 0.84, 0.28);
      group.add(handle);
    }

    // Skleněné víko kufru + zadní světla + SPZ
    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.44, 0.08), glassMat);
    rearGlass.position.set(0, 1.15, 1.67);
    rearGlass.rotation.x = -0.24;
    group.add(rearGlass);

    for (const side of [-0.66, 0.66]) {
      const tl = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.24, 4, 8), tailMat);
      tl.position.set(side, 0.78, 1.72);
      group.add(tl);
    }

    // Typický černý úsměv v nárazníku + znak VW + detailní světlomety s blinkry
    const bumperTrim = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 1.1, 4, 8), trimMat);
    bumperTrim.rotation.z = Math.PI / 2;
    bumperTrim.position.set(0, 0.38, -1.82);
    group.add(bumperTrim);

    const vwBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 16), rimMat);
    vwBadge.rotation.x = Math.PI / 2;
    vwBadge.position.set(0, 0.70, -1.84);
    group.add(vwBadge);

    for (const side of [-0.58, 0.58]) {
      const sign = Math.sign(side);
      const hlHousing = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.17, 0.10), trimMat);
      hlHousing.position.set(side, 0.68, -1.80);
      group.add(hlHousing);

      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.12, 0.08), lightMat);
      hl.position.set(side - sign * 0.03, 0.68, -1.83);
      group.add(hl);

      const blinker = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.08), amberMat);
      blinker.position.set(side + sign * 0.10, 0.68, -1.82);
      group.add(blinker);
    }

    // Střešní anténa
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.26, 8), trimMat);
    antenna.position.set(0, 1.52, 1.05);
    antenna.rotation.x = 0.25;
    group.add(antenna);

    // 4 kola se stříbrnými litými disky
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 20);
    wheelGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.24, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.26, 12);
    hubGeo.rotateZ(Math.PI / 2);

    const wheelOffsets = [
      [-0.81, 0.32, -1.12],
      [0.81, 0.32, -1.12],
      [-0.81, 0.32, 1.12],
      [0.81, 0.32, 1.12]
    ];

    for (const [wx, wy, wz] of wheelOffsets) {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      wGroup.add(new THREE.Mesh(wheelGeo, wheelMat));
      wGroup.add(new THREE.Mesh(rimGeo, rimMat));
      wGroup.add(new THREE.Mesh(hubGeo, trimMat));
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

  createVwMesh(type, colorHex = 0xf8fafc) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.22, metalness: 0.34 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f1b2b, roughness: 0.06, metalness: 0.85 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.85 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.65 });

    const specs = {
      vw_golf: {
        bodyW: 1.54, wheelR: 0.34, wheelX: 0.87, wheelZ: 1.35,
        pts: [[-2.02, 0.28], [-2.12, 0.56], [-1.96, 0.86], [-1.18, 0.96], [-0.62, 1.44], [1.46, 1.44], [1.86, 1.16], [2.04, 0.58], [1.96, 0.28]],
        ws: [-1.22, 1.00, -0.94, 1.38, -0.62, 1.53],
        winY: 1.19, winH: 0.38, winZ: 0.36, winLen: 1.95,
        frontZ: -2.14, rearZ: 2.06, hlY: 0.66, roofRails: false, spoiler: true, roundHL: false
      },
      vw_passat: {
        bodyW: 1.58, wheelR: 0.35, wheelX: 0.90, wheelZ: 1.48,
        pts: [[-2.26, 0.28], [-2.36, 0.58], [-2.16, 0.86], [-1.22, 0.96], [-0.66, 1.44], [0.92, 1.44], [1.48, 1.00], [2.22, 0.94], [2.32, 0.56], [2.22, 0.28]],
        ws: [-1.26, 1.00, -0.98, 1.38, -0.66, 1.53],
        winY: 1.19, winH: 0.36, winZ: 0.14, winLen: 1.85,
        frontZ: -2.38, rearZ: 2.34, hlY: 0.68, roofRails: false, spoiler: false, roundHL: false
      },
      vw_tiguan: {
        bodyW: 1.62, wheelR: 0.39, wheelX: 0.92, wheelZ: 1.42,
        pts: [[-2.14, 0.34], [-2.24, 0.66], [-2.06, 1.00], [-1.24, 1.08], [-0.72, 1.64], [1.58, 1.64], [2.00, 1.32], [2.16, 0.68], [2.06, 0.34]],
        ws: [-1.28, 1.12, -1.00, 1.54, -0.72, 1.72],
        winY: 1.34, winH: 0.42, winZ: 0.38, winLen: 2.05,
        frontZ: -2.26, rearZ: 2.18, hlY: 0.82, roofRails: true, spoiler: true, roundHL: false
      },
      vw_transporter: {
        bodyW: 1.68, wheelR: 0.37, wheelX: 0.95, wheelZ: 1.56,
        pts: [[-2.32, 0.32], [-2.42, 0.72], [-2.26, 1.06], [-1.72, 1.12], [-1.32, 1.94], [2.18, 1.94], [2.36, 1.60], [2.40, 0.62], [2.28, 0.32]],
        ws: [-1.76, 1.16, -1.54, 1.68, -1.32, 2.02],
        winY: 1.52, winH: 0.54, winZ: 0.38, winLen: 3.15,
        frontZ: -2.44, rearZ: 2.42, hlY: 0.84, roofRails: false, spoiler: false, roundHL: false
      },
      vw_beetle: {
        bodyW: 1.52, wheelR: 0.34, wheelX: 0.88, wheelZ: 1.28,
        pts: [[-1.96, 0.28], [-2.06, 0.54], [-1.88, 0.84], [-1.26, 0.98], [-0.62, 1.50], [0.22, 1.56], [1.14, 1.38], [1.82, 0.92], [1.96, 0.52], [1.86, 0.28]],
        ws: [-1.28, 1.02, -0.96, 1.42, -0.62, 1.58],
        winY: 1.22, winH: 0.36, winZ: 0.14, winLen: 1.55,
        frontZ: -2.08, rearZ: 1.98, hlY: 0.68, roofRails: false, spoiler: false, roundHL: true
      },
      skoda_fabia: {
        bodyW: 1.50, wheelR: 0.33, wheelX: 0.85, wheelZ: 1.30,
        pts: [[-1.95, 0.27], [-2.05, 0.54], [-1.88, 0.84], [-1.14, 0.95], [-0.58, 1.42], [1.38, 1.42], [1.78, 1.12], [1.95, 0.56], [1.88, 0.27]],
        ws: [-1.18, 0.99, -0.90, 1.36, -0.58, 1.51],
        winY: 1.17, winH: 0.37, winZ: 0.32, winLen: 1.85,
        frontZ: -2.07, rearZ: 1.97, hlY: 0.65, roofRails: false, spoiler: true, roundHL: false
      },
      skoda_octavia: {
        bodyW: 1.58, wheelR: 0.35, wheelX: 0.90, wheelZ: 1.44,
        pts: [[-2.20, 0.28], [-2.30, 0.56], [-2.10, 0.86], [-1.18, 0.96], [-0.62, 1.43], [0.98, 1.43], [1.58, 1.04], [2.16, 0.94], [2.26, 0.56], [2.16, 0.28]],
        ws: [-1.22, 1.00, -0.94, 1.37, -0.62, 1.52],
        winY: 1.18, winH: 0.36, winZ: 0.16, winLen: 1.82,
        frontZ: -2.32, rearZ: 2.28, hlY: 0.67, roofRails: false, spoiler: false, roundHL: false
      },
      skoda_kodiaq: {
        bodyW: 1.66, wheelR: 0.40, wheelX: 0.94, wheelZ: 1.48,
        pts: [[-2.22, 0.35], [-2.32, 0.68], [-2.12, 1.02], [-1.26, 1.10], [-0.72, 1.68], [1.66, 1.68], [2.08, 1.34], [2.24, 0.68], [2.14, 0.35]],
        ws: [-1.30, 1.14, -1.02, 1.58, -0.72, 1.76],
        winY: 1.37, winH: 0.42, winZ: 0.40, winLen: 2.15,
        frontZ: -2.34, rearZ: 2.26, hlY: 0.84, roofRails: true, spoiler: true, roundHL: false
      }
    };

    const sp = specs[type] || specs.vw_golf;
    const shape = new THREE.Shape();
    shape.moveTo(sp.pts[0][0], sp.pts[0][1]);
    for (let i = 1; i < sp.pts.length; i++) shape.lineTo(sp.pts[i][0], sp.pts[i][1]);
    shape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: sp.bodyW,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 4,
      curveSegments: 12
    });
    bodyGeo.translate(0, 0, -sp.bodyW / 2);
    bodyGeo.rotateY(-Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    this.bodyMesh = bodyMesh;
    this.bodyMat = bodyMat;
    this.lightMat = lightMat;
    this.tailMat = tailMat;
    group.add(bodyMesh);

    const [x0, y0, cx, cy, x1, y1] = sp.ws;
    const ws = new THREE.Shape();
    ws.moveTo(x0, y0);
    ws.quadraticCurveTo(cx, cy, x1, y1);
    ws.lineTo(x1 + 0.04, y1 - 0.05);
    ws.quadraticCurveTo(cx + 0.05, cy - 0.05, x0 + 0.05, y0 - 0.04);
    ws.closePath();
    const wGeo = new THREE.ExtrudeGeometry(ws, { depth: sp.bodyW - 0.1, bevelEnabled: false, curveSegments: 12 });
    wGeo.translate(0, 0, -(sp.bodyW - 0.1) / 2);
    wGeo.rotateY(-Math.PI / 2);
    group.add(new THREE.Mesh(wGeo, glassMat));

    const sideX = sp.bodyW / 2 + 0.11;
    for (const s of [-1, 1]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, sp.winH, sp.winLen), glassMat);
      win.position.set(s * sideX, sp.winY, sp.winZ);
      group.add(win);

      const mirror = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.09, 4, 8), bodyMat);
      mirror.rotation.z = Math.PI / 2;
      mirror.position.set(s * (sideX + 0.09), sp.winY - 0.2, x0 + 0.35);
      group.add(mirror);
    }

    // Maska chladiče + znak VW + světla
    const grille = new THREE.Mesh(new THREE.BoxGeometry(sp.bodyW * 0.62, 0.16, 0.06), trimMat);
    grille.position.set(0, sp.hlY, sp.frontZ);
    group.add(grille);

    const vwBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 16), chromeMat);
    vwBadge.rotation.x = Math.PI / 2;
    vwBadge.position.set(0, sp.hlY + 0.04, sp.frontZ - 0.02);
    group.add(vwBadge);

    for (const s of [-1, 1]) {
      if (sp.roundHL) {
        const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 14), lightMat);
        hl.rotation.x = Math.PI / 2;
        hl.position.set(s * (sp.bodyW * 0.36), sp.hlY + 0.04, sp.frontZ + 0.02);
        group.add(hl);
      } else {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.08), lightMat);
        hl.position.set(s * (sp.bodyW * 0.37), sp.hlY, sp.frontZ - 0.01);
        group.add(hl);
      }
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.08), tailMat);
      tl.position.set(s * (sp.bodyW * 0.37), sp.hlY + 0.12, sp.rearZ);
      group.add(tl);
    }

    if (sp.roofRails) {
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 1.85), chromeMat);
        rail.position.set(s * (sp.bodyW * 0.38), 1.76, 0.45);
        group.add(rail);
      }
    }
    if (sp.spoiler) {
      const spMesh = new THREE.Mesh(new THREE.BoxGeometry(sp.bodyW * 0.85, 0.05, 0.24), trimMat);
      spMesh.position.set(0, sp.winY + sp.winH * 0.72, sp.rearZ - 0.22);
      group.add(spMesh);
    }

    const tireGeo = new THREE.CylinderGeometry(sp.wheelR, sp.wheelR, 0.23, 20);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(sp.wheelR * 0.62, sp.wheelR * 0.62, 0.25, 16);
    rimGeo.rotateZ(Math.PI / 2);

    for (const [wx, wy, wz] of [
      [-sp.wheelX, sp.wheelR, -sp.wheelZ],
      [sp.wheelX, sp.wheelR, -sp.wheelZ],
      [-sp.wheelX, sp.wheelR, sp.wheelZ],
      [sp.wheelX, sp.wheelR, sp.wheelZ]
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

  createBusMesh(stripeColor = 0x0284c7) {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.15 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: stripeColor, roughness: 0.45 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.7 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
    const ledMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.85 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.7 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.5 });

    this.bodyMat = bodyMat;
    this.lightMat = headMat;
    this.tailMat = tailMat;

    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.55, 10.2), bodyMat);
    hull.position.set(0, 1.65, 0);
    hull.castShadow = true;
    hull.receiveShadow = true;
    g.add(hull);
    this.bodyMesh = hull;

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.42, 10.22), stripeMat);
    stripe.position.set(0, 0.95, 0);
    g.add(stripe);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.25, 0.08), glassMat);
    windshield.position.set(0, 2.0, -5.09);
    g.add(windshield);

    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.49, 1.05, 8.8), glassMat);
    sideWin.position.set(0, 2.05, 0.15);
    g.add(sideWin);

    const ledPanel = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.24, 0.09), ledMat);
    ledPanel.position.set(0, 2.75, -5.1);
    g.add(ledPanel);

    for (const sx of [-0.88, 0.88]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.08), headMat);
      hl.position.set(sx, 0.72, -5.1);
      g.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.08), tailMat);
      tl.position.set(sx, 0.82, 5.1);
      g.add(tl);
    }

    const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.3, 18);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const [wx, wz] of [[-1.12, -3.1], [1.12, -3.1], [-1.12, 3.0], [1.12, 3.0]]) {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, 0.46, wz);
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.castShadow = true;
      wGroup.add(w);
      g.add(wGroup);
      this.wheels.push(wGroup);
    }

    return g;
  }

  snapToTerrain() {
    this.position.y = this.terrain.getSurfaceHeight(this.position.x, this.position.z) + 0.24;
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.heading;
  }

  applyDamage(impactSpeed) {
    if (impactSpeed < 3.5) return;
    const dmg = Math.min(45, (impactSpeed - 3.0) * 4.2);
    this.health = Math.max(0, this.health - dmg);
    this.damageLevel = 1 - this.health / 100;

    if (this.mesh) {
      const d = this.damageLevel;
      this.mesh.scale.set(1 + d * 0.03, 1 - d * 0.04, 1 - d * 0.05);
    }

    if (this.bodyMat) {
      const d = this.damageLevel;
      const scorched = new THREE.Color(0x334155);
      this.bodyMat.color.copy(this.baseColor).lerp(scorched, d * 0.45);
      this.bodyMat.roughness = 0.26 + d * 0.55;
    }

    if (this.health < 65 && this.lightMat) {
      this.lightMat.emissiveIntensity = 0.05;
      this.lightMat.color.setHex(0x475569);
    }
    if (this.health < 40 && this.tailMat) {
      this.tailMat.emissiveIntensity = 0.05;
    }
  }

  applyBulletHit(dmg = 28) {
    if (this.exploded) return;
    this.health = Math.max(0, this.health - dmg);
    this.damageLevel = 1 - this.health / 100;

    if (this.bodyMat) {
      const scorched = new THREE.Color(0x334155);
      this.bodyMat.color.copy(this.baseColor).lerp(scorched, this.damageLevel * 0.55);
      this.bodyMat.roughness = 0.26 + this.damageLevel * 0.6;
    }

    if (this.health <= 50 && this.health > 0) {
      this.isBurning = true;
    }
    if (this.health <= 0) {
      this.explode();
    }
  }

  explode() {
    if (this.exploded) return;
    this.exploded = true;
    window.__hrejSound?.playExplosion();
    this.isBurning = false;
    this.health = 0;
    this.damageLevel = 1;
    this.speed = 0;
    this.trafficSpeed = 0;
    this.stunTimer = 999999;

    if (this.mesh) {
      this.mesh.scale.set(1.03, 0.91, 1.02);
    }
    if (this.bodyMat) {
      this.bodyMat.color.setHex(0x111827);
      this.bodyMat.roughness = 0.96;
      this.bodyMat.metalness = 0.04;
    }
    if (this.lightMat) {
      this.lightMat.emissiveIntensity = 0;
      this.lightMat.color.setHex(0x1f2937);
    }
    if (this.tailMat) {
      this.tailMat.emissiveIntensity = 0;
      this.tailMat.color.setHex(0x1f2937);
    }

    // Vizuální exploze: ohnivá koule + žlutooranžový záblesk
    const fireballMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.92 });
    const fireball = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 10), fireballMat);
    fireball.position.set(this.position.x, this.position.y + 1.1, this.position.z);
    this.scene.add(fireball);
    this.explosionEffects.push({ mesh: fireball, life: 0.75, maxLife: 0.75, grow: 4.5 });

    const coreMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 8), coreMat);
    core.position.set(this.position.x, this.position.y + 1.2, this.position.z);
    this.scene.add(core);
    this.explosionEffects.push({ mesh: core, life: 0.45, maxLife: 0.45, grow: 5.5 });
  }

  repair() {
    this.health = 100;
    this.fuel = 100;
    this.damageLevel = 0;
    this.isBurning = false;
    this.exploded = false;
    this._bazarFineCharged = false;
    this.stunTimer = 0;
    if (this.mesh) {
      this.mesh.scale.set(1, 1, 1);
    }
    if (this.bodyMat) {
      this.bodyMat.color.copy(this.baseColor);
      this.bodyMat.roughness = 0.26;
      this.bodyMat.metalness = 0.35;
    }
    if (this.lightMat) {
      this.lightMat.emissiveIntensity = 0.65;
      this.lightMat.color.setHex(0xfef08a);
    }
    if (this.tailMat) {
      this.tailMat.emissiveIntensity = 0.45;
    }
  }

  updateSmoke(dt) {
    // Aktualizace exploze
    for (let i = this.explosionEffects.length - 1; i >= 0; i--) {
      const ex = this.explosionEffects[i];
      ex.life -= dt;
      if (ex.life <= 0) {
        this.scene.remove(ex.mesh);
        this.explosionEffects.splice(i, 1);
      } else {
        ex.mesh.scale.addScalar(dt * ex.grow);
        ex.mesh.position.y += dt * 1.8;
        ex.mesh.material.opacity = Math.max(0, (ex.life / ex.maxLife) * 0.92);
      }
    }

    // Aktualizace stávajících částic kouře a plamenů
    for (let i = this.smokeParticles.length - 1; i >= 0; i--) {
      const p = this.smokeParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.smokeParticles.splice(i, 1);
      } else {
        p.mesh.position.y += dt * (p.rise || 2.4);
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.scale.addScalar(dt * (p.grow || 1.1));
        p.mesh.material.opacity = Math.max(0, (p.life / p.maxLife) * (p.baseOpacity || 0.55));
      }
    }

    // Plameny při hoření před výbuchem
    if (this.isBurning) {
      this.flameTimer -= dt;
      if (this.flameTimer <= 0) {
        this.flameTimer = 0.08;
        const dirX = -Math.sin(this.heading);
        const dirZ = -Math.cos(this.heading);
        const flameColor = Math.random() > 0.4 ? 0xf97316 : 0xfacc15;
        const flameMat = new THREE.MeshBasicMaterial({ color: flameColor, transparent: true, opacity: 0.88 });
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.28, 7, 6), flameMat);
        flame.position.set(
          this.position.x + dirX * 1.2 + (Math.random() - 0.5) * 0.6,
          this.position.y + 1.0,
          this.position.z + dirZ * 1.2 + (Math.random() - 0.5) * 0.6
        );
        this.scene.add(flame);
        this.smokeParticles.push({
          mesh: flame,
          life: 0.42,
          maxLife: 0.42,
          vx: (Math.random() - 0.5) * 0.6,
          vz: (Math.random() - 0.5) * 0.6,
          rise: 3.1,
          grow: 0.5,
          baseOpacity: 0.88
        });
      }
    }

    if (this.health >= 60 && !this.exploded && !this.isBurning) return;
    this.smokeTimer -= dt;
    if (this.smokeTimer <= 0) {
      this.smokeTimer = this.isBurning ? 0.09 : (this.exploded ? 0.22 : (this.health < 25 ? 0.12 : 0.25));
      const dirX = -Math.sin(this.heading);
      const dirZ = -Math.cos(this.heading);
      const puffMat = new THREE.MeshBasicMaterial({
        color: this.exploded || this.isBurning || this.health < 25 ? 0x111827 : 0x64748b,
        transparent: true,
        opacity: 0.65
      });
      const puff = new THREE.Mesh(new THREE.SphereGeometry(this.exploded ? 0.34 : 0.24, 7, 6), puffMat);
      puff.position.set(
        this.position.x + dirX * 1.25 + (Math.random() - 0.5) * 0.4,
        this.position.y + 1.15,
        this.position.z + dirZ * 1.25 + (Math.random() - 0.5) * 0.4
      );
      this.scene.add(puff);
      this.smokeParticles.push({
        mesh: puff,
        life: this.exploded ? 1.5 : 1.1,
        maxLife: this.exploded ? 1.5 : 1.1,
        vx: (Math.random() - 0.5) * 0.8,
        vz: (Math.random() - 0.5) * 0.8
      });
    }
  }

  update(dt, keys) {
    this.updateSmoke(dt);
    if (this.exploded) return 0;

    if (this.stunTimer > 0) {
      this.stunTimer = Math.max(0, this.stunTimer - dt);
    }

    const damageSlow = this.health <= 0 ? 0.45 : 1 - this.damageLevel * 0.25;
    const maxForward = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 32 : 24) * damageSlow;
    const maxReverse = -10;
    const accel = 18 * damageSlow;
    const brake = 28;
    const drag = 4.2;

    if (this.occupied) {
      if (keys.has('KeyR')) {
        this.repair();
      }
      let throttle =
        this.touchThrottle +
        (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) -
        (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);

      if (this.fuel <= 0) {
        throttle = 0;
      } else if (Math.abs(this.speed) > 0.2) {
        this.fuel = Math.max(0, this.fuel - Math.abs(this.speed) * dt * 0.045);
      }

      if (throttle > 0.1) {
        this.speed += accel * Math.min(1, throttle) * dt;
      } else if (throttle < -0.1) {
        this.speed -= (this.speed > 0 ? brake : accel * 0.7) * Math.min(1, -throttle) * dt;
      } else {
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

      const steerInput =
        this.touchSteer +
        (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) -
        (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0);
      const targetSteer = Math.max(-1, Math.min(1, steerInput)) * 0.55;
      this.steerAngle += (targetSteer - this.steerAngle) * Math.min(1, dt * 10);

      if (Math.abs(this.speed) > 0.25) {
        const turnFactor = (this.speed / 12) * (1 / (1 + Math.abs(this.speed) * 0.03));
        this.heading += this.steerAngle * turnFactor * dt * 3.2;
      }
    } else {
      const sign = Math.sign(this.speed);
      const mag = Math.max(0, Math.abs(this.speed) - drag * 2 * dt);
      this.speed = sign * mag;
    }

    // Útlum nárazového impulsu a rotace po srážce
    this.heading += this.angularVel * dt;
    this.angularVel *= Math.max(0, 1 - dt * 5.5);

    const dirX = -Math.sin(this.heading);
    const dirZ = -Math.cos(this.heading);
    const nextX = this.position.x + (dirX * this.speed + this.impactVx) * dt;
    const nextZ = this.position.z + (dirZ * this.speed + this.impactVz) * dt;

    this.impactVx *= Math.max(0, 1 - dt * 4.5);
    this.impactVz *= Math.max(0, 1 - dt * 4.5);

    const isFreeOrPlayer =
      this.occupied ||
      this.takenByPlayer ||
      this.stunTimer > 0 ||
      Math.abs(this.impactVx) > 0.2 ||
      Math.abs(this.impactVz) > 0.2 ||
      Math.abs(this.speed) > 0.1;

    if (isFreeOrPlayer) {
      const resolved = this.collisionWorld.resolveCircle(nextX, nextZ, this.radius);
      this.position.x = resolved.x;
      this.position.z = resolved.z;

      if (resolved.collided) {
        const impactSpeed = Math.hypot(dirX * this.speed + this.impactVx, dirZ * this.speed + this.impactVz);
        if (impactSpeed > 4.0) {
          this.applyDamage(impactSpeed);
        }
        this.speed = -this.speed * 0.25;
        this.impactVx *= -0.25;
        this.impactVz *= -0.25;
      }

      const yCenter = this.terrain.getSurfaceHeight(this.position.x, this.position.z) + 0.24;
      const yFront = this.terrain.getSurfaceHeight(this.position.x + dirX * 1.5, this.position.z + dirZ * 1.5) + 0.24;
      this.position.y = yCenter;

      this.mesh.position.copy(this.position);
      this.mesh.rotation.order = 'YXZ';
      this.mesh.rotation.y = this.heading;
      this.mesh.rotation.x = Math.atan2(yFront - yCenter, 1.5);
    }

    this.wheels[0].rotation.y = this.steerAngle;
    this.wheels[1].rotation.y = this.steerAngle;

    return Math.abs(this.speed);
  }
}

/**
 * Fyzikální kolize mezi všemi auty ve světě (nárazy, odhození, rotace a poškození).
 */
export function resolveCarCollisions(cars) {
  const minDist = 2.75;
  const minDistSq = minDist * minDist;

  for (let i = 0; i < cars.length; i++) {
    const a = cars[i];
    for (let j = i + 1; j < cars.length; j++) {
      const b = cars[j];
      const dx = b.position.x - a.position.x;
      const dz = b.position.z - a.position.z;
      const distSq = dx * dx + dz * dz;
      if (distSq >= minDistSq || distSq < 1e-6) continue;

      const dist = Math.sqrt(distSq);
      const nx = dx / dist;
      const nz = dz / dist;
      const overlap = (minDist - dist) * 0.5;

      a.position.x -= nx * overlap;
      a.position.z -= nz * overlap;
      b.position.x += nx * overlap;
      b.position.z += nz * overlap;

      const aSpeed = a.occupied ? a.speed : a.trafficSpeed;
      const bSpeed = b.occupied ? b.speed : b.trafficSpeed;
      const avx = -Math.sin(a.heading) * aSpeed + a.impactVx;
      const avz = -Math.cos(a.heading) * aSpeed + a.impactVz;
      const bvx = -Math.sin(b.heading) * bSpeed + b.impactVx;
      const bvz = -Math.cos(b.heading) * bSpeed + b.impactVz;

      const aIsTraffic = !a.occupied && !a.takenByPlayer && Math.hypot(a.impactVx, a.impactVz) < 0.5;
      const bIsTraffic = !b.occupied && !b.takenByPlayer && Math.hypot(b.impactVx, b.impactVz) < 0.5;
      if (aIsTraffic && bIsTraffic) continue;

      const relVn = (avx - bvx) * nx + (avz - bvz) * nz;
      if (relVn > 0.4) {
        const impulse = relVn * 0.72;
        a.impactVx -= nx * impulse;
        a.impactVz -= nz * impulse;
        b.impactVx += nx * impulse;
        b.impactVz += nz * impulse;

        a.speed *= 0.4;
        b.speed *= 0.4;
        a.angularVel += ((Math.random() - 0.5) * 0.6) * Math.min(3, relVn * 0.25);
        b.angularVel += ((Math.random() - 0.5) * 0.9) * Math.min(4, relVn * 0.35);

        if (!a.occupied) a.stunTimer = Math.max(a.stunTimer, 2.5);
        if (!b.occupied) b.stunTimer = Math.max(b.stunTimer, 2.5);

        a.applyDamage(relVn);
        b.applyDamage(relVn);

        if ((a.occupied || b.occupied) && relVn > 4.2) {
          const playerCar = a.occupied ? a : b;
          const otherCar = a.occupied ? b : a;
          const now = performance.now();
          if (!playerCar._lastCrashCrime || now - playerCar._lastCrashCrime > 3500) {
            playerCar._lastCrashCrime = now;
            const fine = otherCar.lockedForSale && otherCar.salePrice > 0 ? Math.min(otherCar.salePrice, 5000) : 1500;
            window.__hrejPolice?.reportCrime(fine, 'Dopravní nehoda');
          }
        }
      }
    }
  }
}
