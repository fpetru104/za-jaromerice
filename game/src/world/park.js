import * as THREE from 'three';
import { wgs84ToMeters } from './geo.js';

/**
 * Vytvoří detailní strukturu zámeckého parku v Jaroměřicích nad Rokytnou:
 * 1) Horní francouzskou zahradu mezi zámkem/kostelem a řekou Rokytnou (partery se živými ploty a kašnou)
 * 2) Dolní park za řekou s centrálním rondelem a hvězdicovými alejemi se živými ploty a stromy
 */
export function createChateauPark(scene, terrain, collisionWorld = null) {
  const group = new THREE.Group();

  // Hluboký zámecký příkop na obou stranách a pod vstupním mostkem k zámku
  const moatPts = [
    { x: 105.0, z: 37.5 },
    { x: 136.0, z: 35.5 },
    { x: 147.0, z: 37.5 },
    { x: 175.0, z: 51.5 },
    { x: 179.0, z: 65.0 },
    { x: 175.0, z: 82.0 },
    { x: 162.0, z: 80.0 },
    { x: 158.0, z: 62.0 },
    { x: 138.0, z: 53.0 },
    { x: 130.0, z: 52.0 },
    { x: 107.0, z: 52.5 }
  ];
  const moatXs = moatPts.map((p) => p.x);
  const moatZs = moatPts.map((p) => p.z);
  terrain.setMoatZones([
    {
      minX: Math.min(...moatXs) - 1,
      maxX: Math.max(...moatXs) + 1,
      minZ: Math.min(...moatZs) - 1,
      maxZ: Math.max(...moatZs) + 1,
      pts: moatPts,
      rampWidth: 2.6,
      depth: 3.6
    }
  ]);

  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x1b5e20, roughness: 0.9 });
  const topiaryMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.85 });
  const gravelMat = new THREE.MeshStandardMaterial({
    color: 0xdfd3b3,
    roughness: 0.95,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.75 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.15, metalness: 0.3 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x226b2a, roughness: 0.88 });

  const hedgeBoxes = []; // { x, y, z, w, h, d, rotY }
  const treePositions = []; // { x, y, z, scale }

  const addHedge = (x, z, w, d, rotY = 0, h = 0.9) => {
    const y = terrain.getSurfaceHeight(x, z);
    hedgeBoxes.push({ x, y, z, w, h, d, rotY });
  };

  // Písková cesta dělená po 8m úsecích přesně kopírujících povrch terénu (bez Z-fightingu)
  const walkMeshes = [];
  const addPath = (x, z, w, d, rotY = 0) => {
    const cos = Math.cos(-rotY);
    const sin = Math.sin(-rotY);
    const nx = -sin;
    const nz = cos;
    const halfW = w * 0.5;
    const halfD = d * 0.5;
    const segCount = Math.max(1, Math.ceil(w / 8));
    const positions = [];
    const indices = [];

    for (let i = 0; i <= segCount; i++) {
      const t = -halfW + (w * i) / segCount;
      const cx = x + cos * t;
      const cz = z + sin * t;
      const lx = cx + nx * halfD;
      const lz = cz + nz * halfD;
      const rx = cx - nx * halfD;
      const rz = cz - nz * halfD;
      const cy = terrain.getSurfaceHeight(cx, cz);
      const ly = Math.max(terrain.getSurfaceHeight(lx, lz), cy) + 0.19;
      const ry = Math.max(terrain.getSurfaceHeight(rx, rz), cy) + 0.19;
      positions.push(lx, ly, lz, rx, ry, rz);

      if (i < segCount) {
        const base = i * 2;
        indices.push(base, base + 1, base + 2);
        indices.push(base + 1, base + 3, base + 2);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, gravelMat);
    mesh.receiveShadow = true;
    mesh.renderOrder = 4;
    group.add(mesh);
    walkMeshes.push(mesh);
  };

  const parkGrassMat = new THREE.MeshStandardMaterial({
    color: 0x15803d,
    roughness: 0.95,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  // Doplnění zeleně (trávníku) do jižního zámeckého nádvoří mezi zahradní křídla i před jejich čela
  const courtyardGrassGeo = new THREE.PlaneGeometry(90, 56, 24, 16);
  courtyardGrassGeo.rotateX(-Math.PI / 2);
  const cgPos = courtyardGrassGeo.attributes.position;
  const cgCenter = { x: 125.87, z: 85.97 };
  const cgAngle = -0.2888;
  const cgCos = Math.cos(cgAngle);
  const cgSin = Math.sin(cgAngle);
  for (let i = 0; i < cgPos.count; i++) {
    const lx = cgPos.getX(i);
    const lz = cgPos.getZ(i) + 24.0;
    const wx = cgCenter.x + lx * cgCos + lz * cgSin;
    const wz = cgCenter.z - lx * cgSin + lz * cgCos;
    cgPos.setXYZ(i, wx, terrain.getSurfaceHeight(wx, wz) + 0.11, wz);
  }
  courtyardGrassGeo.computeVertexNormals();
  const courtyardGrass = new THREE.Mesh(courtyardGrassGeo, parkGrassMat);
  courtyardGrass.receiveShadow = true;
  courtyardGrass.renderOrder = 1;
  group.add(courtyardGrass);

  // =========================================================================
  // 1. HORNÍ FRANCOUZSKÁ ZAHRADA (2 čtvercové vysoké živé ploty + kašna v okruhu)
  // =========================================================================
  const addSquareHedge = (corners, gapCenters = {}, inset = 1.5, thickness = 1.6, height = 4.6) => {
    const cx = corners.reduce((s, p) => s + p.x, 0) / corners.length;
    const cz = corners.reduce((s, p) => s + p.z, 0) / corners.length;
    const insetPoint = (p) => {
      const dx = cx - p.x;
      const dz = cz - p.z;
      const len = Math.hypot(dx, dz) || 1;
      return { x: p.x + (dx / len) * inset, z: p.z + (dz / len) * inset };
    };
    const insetPts = corners.map(insetPoint);

    for (let i = 0; i < insetPts.length; i++) {
      const a = insetPts[i];
      const b = insetPts[(i + 1) % insetPts.length];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const edgeLen = Math.hypot(dx, dz);
      const rotY = -Math.atan2(dz, dx);

      // Průchod přesně v ose křížící cesty (gapCenters[i] v souřadnicích cesty)
      const gapPt = gapCenters[i];
      if (gapPt) {
        const ux = dx / (edgeLen || 1);
        const uz = dz / (edgeLen || 1);
        const gapHalf = 1.75;
        const proj = Math.max(gapHalf + 0.5, Math.min(edgeLen - gapHalf - 0.5, (gapPt.x - a.x) * ux + (gapPt.z - a.z) * uz));

        const len1 = proj - gapHalf;
        const m1x = a.x + ux * (len1 * 0.5);
        const m1z = a.z + uz * (len1 * 0.5);
        addHedge(m1x, m1z, len1 + thickness * 0.25, thickness, rotY, height);

        const len2 = edgeLen - (proj + gapHalf);
        const m2x = b.x - ux * (len2 * 0.5);
        const m2z = b.z - uz * (len2 * 0.5);
        addHedge(m2x, m2z, len2 + thickness * 0.25, thickness, rotY, height);
      } else {
        const mx = (a.x + b.x) * 0.5;
        const mz = (a.z + b.z) * 0.5;
        addHedge(mx, mz, edgeLen + thickness * 0.6, thickness, rotY, height);
      }
    }
  };

  // Levý čtvercový živý plot (way/156776882) s průchody přesně v ose příčné cesty
  addSquareHedge(
    [
      { x: 36.92, z: 119.4 },
      { x: 73.69, z: 129.62 },
      { x: 64.09, z: 163.91 },
      { x: 27.36, z: 153.54 }
    ],
    { 1: { x: 68.46, z: 148.43 }, 3: { x: 31.69, z: 138.21 } }
  );

  // Pravý čtvercový živý plot (way/156776804) s průchody přesně v ose příčné cesty
  addSquareHedge(
    [
      { x: 153.56, z: 152.95 },
      { x: 180.4, z: 160.6 },
      { x: 171.34, z: 195.14 },
      { x: 144.74, z: 187.66 }
    ],
    { 1: { x: 175.4, z: 179.64 }, 3: { x: 148.75, z: 171.91 } }
  );

  // Fontána uprostřed kruhového okruhu (way/31779142, poloměr okruhu 7.0 m)
  const upperFountainPos = wgs84ToMeters(15.8919804, 49.0930655);
  const ufy = terrain.getSurfaceHeight(upperFountainPos.x, upperFountainPos.z);
  const ufRim = new THREE.Mesh(new THREE.CylinderGeometry(5.3, 5.6, 0.75, 28), stoneMat);
  ufRim.position.set(upperFountainPos.x, ufy + 0.375, upperFountainPos.z);
  ufRim.castShadow = true;
  ufRim.receiveShadow = true;
  group.add(ufRim);

  const ufWater = new THREE.Mesh(new THREE.CylinderGeometry(4.7, 4.7, 0.78, 28), waterMat);
  ufWater.position.set(upperFountainPos.x, ufy + 0.39, upperFountainPos.z);
  group.add(ufWater);

  const ufPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 1.8, 12), stoneMat);
  ufPillar.position.set(upperFountainPos.x, ufy + 0.9, upperFountainPos.z);
  ufPillar.castShadow = true;
  group.add(ufPillar);

  if (collisionWorld) {
    const ufPts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ufPts.push({ x: upperFountainPos.x + Math.cos(a) * 5.6, z: upperFountainPos.z + Math.sin(a) * 5.6 });
    }
    collisionWorld.addBuilding({
      minX: upperFountainPos.x - 5.6,
      maxX: upperFountainPos.x + 5.6,
      minZ: upperFountainPos.z - 5.6,
      maxZ: upperFountainPos.z + 5.6,
      roofY: ufy + 2.4,
      points: ufPts
    });
  }

  // 4 čtverce kolem fontány s nízkým bludišťovým živým plotem a zakulacením podél kruhové cestičky
  const parterAngle = 0.27;
  const parterCos = Math.cos(parterAngle);
  const parterSin = Math.sin(parterAngle);
  const toParterWorld = (cx, cz, lx, lz) => ({
    x: cx + lx * parterCos - lz * parterSin,
    z: cz + lx * parterSin + lz * parterCos
  });

  const fountainClearRadius = 8.45; // vnější okraj kruhové cestičky kolem fontány

  // Přidá přímý segment nízkého plotu rozdělený na jemné kousky tak, aby nikdy nezasáhl do kruhové cesty
  const addClippedMazeLine = (cx, cz, lx0, lz0, lx1, lz1, thickness = 0.4) => {
    const len = Math.hypot(lx1 - lx0, lz1 - lz0);
    const steps = Math.max(1, Math.ceil(len / 1.2));
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const mx = lx0 + (lx1 - lx0) * t;
      const mz = lz0 + (lz1 - lz0) * t;
      const wp = toParterWorld(cx, cz, mx, mz);
      if (Math.hypot(wp.x - upperFountainPos.x, wp.z - upperFountainPos.z) < fountainClearRadius) continue;
      const ang = Math.atan2(lz1 - lz0, lx1 - lx0);
      addHedge(wp.x, wp.z, len / steps + 0.08, thickness, -parterAngle - ang, 0.54);
    }
  };

  // Přidá obloukový segment nízkého plotu (pro zakulacení u fontány i barokní voluty bludiště)
  const addWorldArcHedge = (ox, oz, radius, aStart, aEnd, segs, thickness = 0.42, clipFountain = true) => {
    const arcLen = Math.abs(aEnd - aStart) * radius;
    const segLen = arcLen / segs + 0.08;
    for (let i = 0; i < segs; i++) {
      const a = aStart + ((aEnd - aStart) * (i + 0.5)) / segs;
      const hx = ox + Math.cos(a) * radius;
      const hz = oz + Math.sin(a) * radius;
      if (clipFountain && Math.hypot(hx - upperFountainPos.x, hz - upperFountainPos.z) < fountainClearRadius) continue;
      addHedge(hx, hz, segLen, thickness, Math.PI / 2 - a, 0.54);
    }
  };

  const arcClear = 0.28; // vůle na obou koncích oblouku, aby nezasahoval do křížových cest
  const parterSquares = [
    { cx: 100.5, cz: 144.2, w: 15.0, d: 17.0, arcStart: parterAngle + Math.PI + arcClear, arcEnd: parterAngle + Math.PI * 1.5 - arcClear },       // SZ
    { cx: 122.2, cz: 150.4, w: 15.0, d: 17.0, arcStart: parterAngle + Math.PI * 1.5 + arcClear, arcEnd: parterAngle + Math.PI * 2 - arcClear }, // SV
    { cx: 115.6, cz: 173.8, w: 15.0, d: 17.0, arcStart: parterAngle + arcClear, arcEnd: parterAngle + Math.PI * 0.5 - arcClear },                 // JV
    { cx: 93.8, cz: 167.4, w: 15.0, d: 17.0, arcStart: parterAngle + Math.PI * 0.5 + arcClear, arcEnd: parterAngle + Math.PI - arcClear }       // JZ
  ];

  // Zakulacené obrubní oblouky živého plotu přesně podél vnějšího okraje kruhové cesty kolem fontány
  for (const ps of parterSquares) {
    addWorldArcHedge(upperFountainPos.x, upperFountainPos.z, 8.6, ps.arcStart, ps.arcEnd, 10, 0.44, false);
  }

  for (const ps of parterSquares) {
    const hw = ps.w * 0.5;
    const hd = ps.d * 0.5;

    // Vnější obvodový rám čtverce (automaticky oříznutý u kruhu fontány)
    addClippedMazeLine(ps.cx, ps.cz, -hw, -hd, hw, -hd, 0.44);
    addClippedMazeLine(ps.cx, ps.cz, -hw, hd, hw, hd, 0.44);
    addClippedMazeLine(ps.cx, ps.cz, -hw, -hd, -hw, hd, 0.44);
    addClippedMazeLine(ps.cx, ps.cz, hw, -hd, hw, hd, 0.44);

    // Vnitřní druhý okruh s průchody uprostřed stran
    const ihw = hw * 0.68;
    const ihd = hd * 0.68;
    addClippedMazeLine(ps.cx, ps.cz, -ihw, -ihd, -1.3, -ihd, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, 1.3, -ihd, ihw, -ihd, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, -ihw, ihd, -1.3, ihd, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, 1.3, ihd, ihw, ihd, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, -ihw, -ihd, -ihw, -1.4, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, -ihw, 1.4, -ihw, ihd, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, ihw, -ihd, ihw, -1.4, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, ihw, 1.4, ihw, ihd, 0.36);

    // Centrální barokní rozeta (kruh) + 4 zakroucené voluty v rozích bludiště
    const centerW = toParterWorld(ps.cx, ps.cz, 0, 0);
    addWorldArcHedge(centerW.x, centerW.z, 2.2, 0, Math.PI * 2, 14, 0.36, true);
    addWorldArcHedge(centerW.x, centerW.z, 0.85, 0, Math.PI * 2, 8, 0.34, true);

    for (const [vx, vz] of [
      [-hw * 0.42, -hd * 0.42],
      [hw * 0.42, -hd * 0.42],
      [-hw * 0.42, hd * 0.42],
      [hw * 0.42, hd * 0.42]
    ]) {
      const vw = toParterWorld(ps.cx, ps.cz, vx, vz);
      addWorldArcHedge(vw.x, vw.z, 1.55, 0, Math.PI * 1.55, 8, 0.34, true);
    }

    // Křížová ramena propojující rozetu s okraji
    addClippedMazeLine(ps.cx, ps.cz, -hw * 0.88, 0, -2.3, 0, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, 2.3, 0, hw * 0.88, 0, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, 0, -hd * 0.88, 0, -2.3, 0.36);
    addClippedMazeLine(ps.cx, ps.cz, 0, 2.3, 0, hd * 0.88, 0.36);
  }

  // Malé tvarované keříky (polštáře) na bočních trávnících podél parterů
  const shrubGeo = new THREE.SphereGeometry(0.68, 10, 8);
  const shrubSpots = [
    // Západní boční trávníky (mezi cestami u levého parteru)
    [85.2, 132.5], [83.6, 138.8], [82.0, 145.2], [80.4, 151.5],
    [79.2, 157.5], [77.6, 163.8], [76.0, 170.2],
    [88.8, 133.5], [87.2, 139.8], [85.6, 146.2], [82.8, 158.5], [81.2, 164.8], [79.6, 171.2],
    // Východní boční trávníky (mezi cestami u pravého parteru)
    [136.5, 146.5], [134.9, 152.8], [133.3, 159.2],
    [131.8, 169.5], [130.2, 175.8], [128.6, 182.2],
    [140.2, 147.5], [138.6, 153.8], [137.0, 160.2], [135.4, 170.5], [133.8, 176.8], [132.2, 183.2]
  ];
  const shrubInst = new THREE.InstancedMesh(shrubGeo, topiaryMat, shrubSpots.length);
  shrubInst.castShadow = true;
  shrubInst.receiveShadow = true;
  const shrubDummy = new THREE.Object3D();
  shrubSpots.forEach(([sx, sz], idx) => {
    const sy = terrain.getSurfaceHeight(sx, sz);
    shrubDummy.position.set(sx, sy + 0.36, sz);
    shrubDummy.scale.set(1.0, 0.62, 1.0);
    shrubDummy.updateMatrix();
    shrubInst.setMatrixAt(idx, shrubDummy.matrix);
  });
  shrubInst.instanceMatrix.needsUpdate = true;
  group.add(shrubInst);

  // =========================================================================
  // 2. DOLNÍ ZÁMECKÝ PARK ZA ŘEKOU (centrální rondel + hvězdicová alej)
  // Přesný střed kruhového rondelu z map.geojson (way/31779151): lon=15.8890079, lat=49.0917934
  // =========================================================================
  const rondel = wgs84ToMeters(15.8890079, 49.0917934);
  const rondelY = terrain.getSurfaceHeight(rondel.x, rondel.z);

  // Kruhový rondel (pískový prstenec kopírující povrch terénu + okruh živého plotu uprostřed)
  const rondelGeo = new THREE.RingGeometry(6.4, 13.5, 48, 2);
  rondelGeo.rotateX(-Math.PI / 2);
  const rPos = rondelGeo.attributes.position;
  for (let i = 0; i < rPos.count; i++) {
    const vx = rondel.x + rPos.getX(i);
    const vz = rondel.z + rPos.getZ(i);
    rPos.setY(i, terrain.getSurfaceHeight(vx, vz) + 0.2);
  }
  rondelGeo.computeVertexNormals();
  const rondelPath = new THREE.Mesh(rondelGeo, gravelMat);
  rondelPath.position.set(rondel.x, 0, rondel.z);
  rondelPath.receiveShadow = true;
  rondelPath.renderOrder = 4;
  group.add(rondelPath);
  walkMeshes.push(rondelPath);

  // Okruh živého plotu uprostřed rondelu (místo fontány)
  const ringRadius = 6.5;
  const ringSegments = 24;
  const segLen = (2 * Math.PI * ringRadius) / ringSegments + 0.25;
  for (let i = 0; i < ringSegments; i++) {
    const a = (i / ringSegments) * Math.PI * 2;
    const hx = rondel.x + Math.cos(a) * ringRadius;
    const hz = rondel.z + Math.sin(a) * ringRadius;
    addHedge(hx, hz, segLen, 1.2, Math.PI / 2 - a, 1.35);
  }

  // 5 paprskových alejí přesně podle skutečných cest ze zámeckého parku v map.geojson:
  // - way/31779150 (ZSZ k řece a západnímu cípu)
  // - way/31779149 (SZ k řece a severozápadnímu cípu)
  // - way/31779148 (S k řece Rokytné naproti zámku)
  // - way/31779147 (VSV k východní části parku a lávce)
  // - way/31779146 (ZJZ k západní obvodové cestě)
  const rays = [
    { angle: -2.731, len: 167 }, // ZSZ k řece / obvodové cestě (way/31779150)
    { angle: -2.133, len: 123 }, // SZ k severozápadnímu cípu (way/31779149)
    { angle: -1.390, len: 142 }, // S k řece Rokytné a zámku (way/31779148)
    { angle: -0.490, len: 135 }, // VSV k východní části parku (way/31779147)
    { angle: 2.684, len: 109 }   // ZJZ k západní obvodové cestě (way/31779146)
  ];

  for (const ray of rays) {
    const cos = Math.cos(ray.angle);
    const sin = Math.sin(ray.angle);
    const startDist = 13;
    const midDist = (startDist + ray.len) / 2;
    const rayLen = ray.len - startDist;

    // Písková alej
    const px = rondel.x + cos * midDist;
    const pz = rondel.z + sin * midDist;
    addPath(px, pz, rayLen, 3.4, -ray.angle);

    // Stromy po obou stranách každé paprskové aleje (končí v bezpečné vzdálenosti od obvodové cestičky)
    const nx = -sin;
    const nz = cos;

    for (const side of [-1, 1]) {
      // Alej stromů každých 11 m (končí před obvodovou cestou, aby ji stromy nekřížily)
      for (let dist = startDist + 8; dist < ray.len - 13; dist += 11) {
        const tx = rondel.x + cos * dist + nx * side * 4.5;
        const tz = rondel.z + sin * dist + nz * side * 4.5;
        treePositions.push({
          x: tx,
          y: terrain.getSurfaceHeight(tx, tz),
          z: tz,
          scale: 0.85 + ((Math.abs(Math.sin(dist + ray.angle)) * 0.45))
        });
      }
    }
  }

  // Stromy lemující celý vnější obvod dolního parku podél obvodové cesty (way/127708360)
  const lowerPerimeter = [
    [-4.3, 186.9], [-6.2, 208.1], [-5.3, 217.4], [6.2, 240.2], [12.6, 253.7],
    [18.3, 280.2], [21.7, 301.9], [22.9, 323.7], [20.0, 335.3], [16.9, 343.0],
    [7.2, 358.9], [-0.5, 370.0], [-11.4, 379.8], [-31.5, 396.1], [-47.1, 407.8],
    [-63.9, 418.3], [-79.4, 427.9], [-92.2, 434.2], [-113.4, 443.7], [-122.1, 445.3],
    [-135.4, 442.4], [-160.1, 436.5], [-163.9, 432.0], [-181.0, 400.8], [-206.4, 349.3],
    [-261.7, 234.7], [-174.5, 197.1], [-130.4, 178.1], [-83.3, 161.7], [-4.3, 186.9]
  ];
  for (let i = 0; i < lowerPerimeter.length - 1; i++) {
    const [ax, az] = lowerPerimeter[i];
    const [bx, bz] = lowerPerimeter[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const segLen = Math.hypot(dx, dz);
    const steps = Math.max(1, Math.floor(segLen / 14));
    for (let s = 0; s < steps; s++) {
      const t = (s + 0.5) / steps;
      const px = ax + dx * t;
      const pz = az + dz * t;
      // Posun o 3.6 m dovnitř směrem ke středu rondelu, aby stromy nestály v cestě
      const toCx = rondel.x - px;
      const toCz = rondel.z - pz;
      const toLen = Math.hypot(toCx, toCz) || 1;
      const tx = px + (toCx / toLen) * 3.6;
      const tz = pz + (toCz / toLen) * 3.6;
      treePositions.push({
        x: tx,
        y: terrain.getSurfaceHeight(tx, tz),
        z: tz,
        scale: 0.9 + (Math.abs(Math.sin(tx * 0.1 + tz * 0.1)) * 0.35)
      });
    }
  }

  // InstancedMesh pro všechny živé ploty (1 draw call)
  if (hedgeBoxes.length > 0) {
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const hedgeInst = new THREE.InstancedMesh(boxGeo, hedgeMat, hedgeBoxes.length);
    hedgeInst.castShadow = true;
    hedgeInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    hedgeBoxes.forEach((b, idx) => {
      dummy.position.set(b.x, b.y + b.h / 2, b.z);
      dummy.rotation.set(0, b.rotY, 0);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      hedgeInst.setMatrixAt(idx, dummy.matrix);
    });
    hedgeInst.instanceMatrix.needsUpdate = true;
    group.add(hedgeInst);

    if (collisionWorld) {
      for (const b of hedgeBoxes) {
        const hw = b.w * 0.5;
        const hd = b.d * 0.5;
        const cos = Math.cos(b.rotY);
        const sin = Math.sin(b.rotY);
        const pts = [
          [-hw, -hd],
          [hw, -hd],
          [hw, hd],
          [-hw, hd]
        ].map(([lx, lz]) => ({
          x: b.x + lx * cos + lz * sin,
          z: b.z - lx * sin + lz * cos
        }));
        const xs = pts.map((p) => p.x);
        const zs = pts.map((p) => p.z);
        collisionWorld.addBuilding({
          minX: Math.min(...xs),
          maxX: Math.max(...xs),
          minZ: Math.min(...zs),
          maxZ: Math.max(...zs),
          roofY: b.y + b.h * 0.5,
          points: pts
        });
      }
    }
  }

  // InstancedMesh pro kmeny a koruny stromů v alejích (2 draw cally)
  if (treePositions.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.32, 3.0, 7);
    const crownGeo = new THREE.DodecahedronGeometry(2.3, 1);

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, treePositions.length);
    trunkInst.castShadow = true;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    treePositions.forEach((t, idx) => {
      dummy.position.set(t.x, t.y + 1.5 * t.scale, t.z);
      dummy.rotation.set(0, idx * 0.7, 0);
      dummy.scale.setScalar(t.scale);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(t.x, t.y + 4.0 * t.scale, t.z);
      dummy.scale.set(t.scale, t.scale * 1.15, t.scale);
      dummy.updateMatrix();
      crownInst.setMatrixAt(idx, dummy.matrix);
    });

    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    group.add(trunkInst);
    group.add(crownInst);

    if (collisionWorld) {
      for (const t of treePositions) {
        const r = 0.35 * t.scale;
        collisionWorld.addBuilding({ minX: t.x - r, maxX: t.x + r, minZ: t.z - r, maxZ: t.z + r, roofY: t.y + 5.5 * t.scale });
      }
    }
  }

  // =========================================================================
  // 3. VYSOKÁ KAMENNÁ ZEĎ KOLEM PARKU (podél silnic, s mezerou u řeky Rokytné)
  // =========================================================================
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xbcb3a3, roughness: 0.9 });
  const wallCapMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.85 });

  const wallH = 4.0;
  const wallThick = 0.7;

  const wallChains = [
    // Jihozápadní, jižní a jihovýchodní obvod podél silnic až k brance u mostu
    {
      h: wallH,
      pts: [
        { x: -271.3, z: 233.4 },
        { x: -166.3, z: 442.0 },
        { x: -151.2, z: 472.1 },
        { x: -135.7, z: 479.2 },
        { x: -1.6, z: 389.8 },
        { x: 33.3, z: 365.4 },
        { x: 39.0, z: 365.7 },
        { x: 44.6, z: 372.9 },
        { x: 133.86, z: 303.74 }
      ]
    },
    // Pokračování zdi za brankou až přesně ke břehu řeky Rokytné
    {
      h: wallH,
      pts: [
        { x: 136.51, z: 301.62 },
        { x: 180.1, z: 265.8 },
        { x: 184.9, z: 240.3 },
        { x: 187.2, z: 236.2 }
      ]
    },
    // Východní obvod od severního břehu řeky podél silnice Dobrovského až k bráně u pěší cesty (z = 155.9)
    {
      h: wallH,
      pts: [
        { x: 190.9, z: 226.6 },
        { x: 190.6, z: 217.0 },
        { x: 185.3, z: 210.3 },
        { x: 189.5, z: 158.3 }
      ]
    },
    // Pokračování zdi za černou kovovou bránou podél Dobrovského k malé brance (z = 129.7)
    {
      h: wallH,
      pts: [
        { x: 189.6, z: 153.0 },
        { x: 189.7, z: 129.7 }
      ]
    },
    // Pokračování zdi za malou průhlednou brankou (z = 127.1) podél Dobrovského a nám. Míru až k zámku
    {
      h: wallH,
      pts: [
        { x: 189.7, z: 127.1 },
        { x: 189.6, z: 121.1 },
        { x: 187.9, z: 98.7 },
        { x: 185.1, z: 81.1 },
        { x: 181.3, z: 64.1 },
        { x: 179.0, z: 54.9 },
        { x: 176.5, z: 50.3 },
        { x: 174.9, z: 49.1 },
        { x: 147.8, z: 36.0 },
        { x: 145.2, z: 33.2 }
      ]
    },
    // Zeď od zámeckého mostku podél náměstí a Helfertovy (na straně zámku a kostela) – pod mostkem je volný průchod příkopem
    {
      h: 2.0,
      pts: [
        { x: 138.5, z: 31.2 },
        { x: 131.5, z: 31.8 },
        { x: 125.6, z: 32.0 },
        { x: 103.8, z: 34.7 },
        { x: 94.6, z: 25.0 },
        { x: 91.0, z: 27.5 },
        { x: 87.8, z: 29.5 },
        { x: 55.5, z: 48.0 },
        { x: 49.5, z: 51.5 },
        { x: 64.5, z: 62.5 }
      ]
    },
    // Severozápadní a severní obvodová zeď parku od rohu u lihovaru podél Helfertovy až před kostel a k zámku
    {
      h: 4.5,
      pts: [
        { x: 74.5, z: 107.5, h: 4.5 },
        { x: 27.5, z: 107.5, h: 4.5 },
        { x: 18.5, z: 107.8, h: 4.5 },
        { x: 0.5, z: 104.2, h: 4.0 },
        { x: -5.5, z: 102.6, h: 3.6 },
        { x: -22.2, z: 97.6, h: 3.4 },
        { x: -30.5, z: 95.6, h: 3.2 },
        { x: -37.2, z: 92.8, h: 3.2 },
        { x: -45.2, z: 90.0, h: 3.0 },
        { x: -55.0, z: 80.5, h: 3.0 },
        { x: -65.5, z: 73.8, h: 3.0 },
        { x: -83.5, z: 56.5, h: 2.8 },
        { x: -91.5, z: 68.0, h: 2.0 },
        { x: -101.0, z: 82.0, h: 1.2 },
        { x: -110.5, z: 96.0, h: 0.35 }
      ]
    }
  ];

  const wallSegs = [];

  wallChains.forEach(({ h: segH, pts: chain }) => {
    for (let i = 0; i < chain.length - 1; i++) {
      const a = chain[i];
      const b = chain[i + 1];
      const ha = a.h ?? segH;
      const hb = b.h ?? segH;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const totalLen = Math.hypot(dx, dz);
      const stepLen = Math.abs(ha - hb) > 0.05 ? 4.0 : 12.0;
      const subCount = Math.max(1, Math.ceil(totalLen / stepLen));
      const rotY = -Math.atan2(dz, dx);

      for (let s = 0; s < subCount; s++) {
        const t0 = s / subCount;
        const t1 = (s + 1) / subCount;
        const tMid = (t0 + t1) * 0.5;
        const ax = a.x + dx * t0;
        const az = a.z + dz * t0;
        const bx = a.x + dx * t1;
        const bz = a.z + dz * t1;
        const mx = (ax + bx) * 0.5;
        const mz = (az + bz) * 0.5;
        const segLen = Math.hypot(bx - ax, bz - az) + 0.15;
        const rawY = terrain.getSurfaceHeight(mx, mz);
        const moatDrop = terrain.getMoatCarve ? terrain.getMoatCarve(mx, mz) : 0;
        const my = rawY;
        const localH = ha + (hb - ha) * tMid;
        const effectiveH = localH + moatDrop;

        wallSegs.push({ x: mx, y: my, z: mz, len: segLen, rotY, h: effectiveH });

        if (collisionWorld) {
          const halfT = wallThick * 0.5;
          const nx = -Math.sin(-rotY) * halfT;
          const nz = Math.cos(-rotY) * halfT;
          const pts = [
            { x: ax + nx, z: az + nz },
            { x: bx + nx, z: bz + nz },
            { x: bx - nx, z: bz - nz },
            { x: ax - nx, z: az - nz }
          ];
          collisionWorld.addBuilding({
            minX: Math.min(ax, bx) - halfT,
            maxX: Math.max(ax, bx) + halfT,
            minZ: Math.min(az, bz) - halfT,
            maxZ: Math.max(az, bz) + halfT,
            roofY: my + effectiveH,
            points: pts
          });
        }
      }
    }
  });

  if (wallSegs.length > 0) {
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const wallInst = new THREE.InstancedMesh(unitBox, wallMat, wallSegs.length);
    const capInst = new THREE.InstancedMesh(unitBox, wallCapMat, wallSegs.length);
    wallInst.castShadow = true;
    wallInst.receiveShadow = true;
    capInst.castShadow = true;
    capInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const depthBelow = 8.0;
    wallSegs.forEach((seg, idx) => {
      const sh = seg.h;
      const totalH = sh + depthBelow;
      dummy.position.set(seg.x, seg.y + (sh - depthBelow) * 0.5 - 0.1, seg.z);
      dummy.rotation.set(0, seg.rotY, 0);
      dummy.scale.set(seg.len, totalH, wallThick);
      dummy.updateMatrix();
      wallInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(seg.x, seg.y + sh - 0.04, seg.z);
      dummy.scale.set(seg.len + 0.04, 0.18, wallThick + 0.16);
      dummy.updateMatrix();
      capInst.setMatrixAt(idx, dummy.matrix);
    });
    wallInst.instanceMatrix.needsUpdate = true;
    capInst.instanceMatrix.needsUpdate = true;
    group.add(wallInst);
    group.add(capInst);
  }

  // Zeleň (tráva, stromy a keře) v západním předpolí zámku u Helfertovy a kostela (mimo hluboký příkop)
  const forecourtPolys = [
    [
      { x: 103.5, z: 35.5 },
      { x: 94.5, z: 26.5 },
      { x: 56.5, z: 48.5 },
      { x: 65.5, z: 61.5 },
      { x: 84.0, z: 62.0 },
      { x: 99.0, z: 50.0 }
    ]
  ];
  for (const poly of forecourtPolys) {
    const fShape = new THREE.Shape();
    poly.forEach((p, idx) => {
      if (idx === 0) fShape.moveTo(p.x, -p.z);
      else fShape.lineTo(p.x, -p.z);
    });
    fShape.closePath();
    const fGeo = new THREE.ShapeGeometry(fShape);
    fGeo.rotateX(-Math.PI / 2);
    const fPos = fGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const vx = fPos.getX(i);
      const vz = fPos.getZ(i);
      fPos.setY(i, terrain.getSurfaceHeight(vx, vz) + 0.12);
    }
    fGeo.computeVertexNormals();
    const fMesh = new THREE.Mesh(fGeo, parkGrassMat);
    fMesh.receiveShadow = true;
    fMesh.renderOrder = 1;
    group.add(fMesh);
  }

  const forecourtTrees = [
    [92.0, 33.5, 1.15],
    [84.0, 38.0, 1.05],
    [76.5, 43.5, 1.2],
    [69.0, 49.5, 0.95],
    [88.0, 45.0, 1.0],
    [79.5, 52.0, 1.1]
  ];
  for (const [tx, tz, sc] of forecourtTrees) {
    const ty = terrain.getSurfaceHeight(tx, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * sc, 0.3 * sc, 2.8 * sc, 7), trunkMat);
    trunk.position.set(tx, ty + 1.4 * sc, tz);
    trunk.castShadow = true;
    group.add(trunk);

    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1 * sc, 1), crownMat);
    crown.position.set(tx, ty + 3.8 * sc, tz);
    crown.scale.set(1, 1.12, 1);
    crown.castShadow = true;
    crown.receiveShadow = true;
    group.add(crown);

    if (collisionWorld) {
      const r = 0.34 * sc;
      collisionWorld.addBuilding({ minX: tx - r, maxX: tx + r, minZ: tz - r, maxZ: tz + r, roofY: ty + 5.5 * sc });
    }
  }

  const forecourtBushes = [
    [96.5, 33.0, 0.9], [90.0, 39.5, 1.05], [81.5, 46.5, 0.9],
    [73.5, 55.0, 1.0], [64.0, 52.5, 0.85], [93.5, 48.0, 0.85]
  ];
  for (const [bx, bz, sc] of forecourtBushes) {
    const by = terrain.getSurfaceHeight(bx, bz);
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85 * sc, 1), hedgeMat);
    bush.position.set(bx, by + 0.52 * sc, bz);
    bush.scale.set(1.2, 0.78, 1.2);
    bush.castShadow = true;
    bush.receiveShadow = true;
    group.add(bush);
  }

  // Náhodně rozmístěné listnaté stromy na východním trávníku mezi zámkem a obvodovou zdí
  const eastLawnCrownAltMat = new THREE.MeshStandardMaterial({ color: 0x388e3c, roughness: 0.86 });
  const eastLawnTrees = [
    [176.2, 60.0, 0.9],
    [178.0, 70.5, 1.05],
    [176.0, 81.5, 1.15],
    [182.2, 87.5, 0.95],
    [177.5, 96.0, 1.2],
    [184.5, 104.5, 1.0],
    [175.0, 107.0, 1.25],
    [166.0, 111.0, 1.1],
    [182.0, 116.5, 1.15],
    [171.5, 119.5, 0.95],
    [159.5, 117.5, 1.2],
    [178.5, 128.0, 1.3],
    [166.0, 129.5, 1.05],
    [154.0, 124.5, 1.15],
    [184.5, 134.5, 0.9],
    [172.0, 138.5, 1.2],
    [160.5, 137.0, 1.0],
    [179.0, 143.0, 1.05],
    // Západní parter u křížové cesty pod kostelem a zdí
    [-4.0, 118.0, 1.05],
    [-11.0, 115.5, 0.95],
    [-15.5, 124.0, 1.1],
    [3.5, 117.5, 1.0],
    [7.5, 124.0, 0.9],
    [15.5, 119.5, 1.15],
    [21.0, 126.5, 0.95],
    [-13.0, 136.5, 1.05],
    [-21.5, 135.0, 1.15],
    [1.0, 141.0, 0.95],
    [12.5, 145.5, 1.1],
    [22.5, 148.5, 0.9],
    // Východní pás podél obvodové zdi od pravého živého plotu k řece
    [182.0, 169.5, 0.95],
    [180.0, 177.5, 1.05],
    [178.5, 186.5, 1.0],
    [177.0, 195.5, 1.1],
    [181.5, 204.5, 0.95],
    [183.5, 213.5, 1.05],
    [177.5, 218.5, 1.1],
    // Jižní trojúhelník na ostrově mezi cestou k bráně a řekou
    [48.5, 290.0, 1.1],
    [58.0, 288.5, 1.25],
    [69.0, 291.5, 1.0],
    [81.0, 294.0, 1.3],
    [93.0, 295.0, 1.15],
    [105.0, 295.5, 0.95],
    [52.5, 303.0, 1.2],
    [64.5, 304.5, 1.05],
    [76.5, 306.0, 1.35],
    [89.5, 307.0, 1.0],
    [100.5, 304.0, 1.15],
    [57.5, 317.0, 1.1],
    [69.5, 319.5, 1.25],
    [81.0, 318.0, 0.95],
    [62.0, 330.0, 1.05],
    // Velká jižní louka u rondelu (místo vrb více listnatých stromů)
    [-142.0, 370.0, 1.25],
    [-132.0, 352.0, 1.05],
    [-125.0, 388.0, 1.35],
    [-116.0, 342.0, 1.15],
    [-112.0, 368.0, 0.95],
    [-108.0, 405.0, 1.3],
    [-98.0, 335.0, 1.2],
    [-94.0, 360.0, 1.4],
    [-90.0, 390.0, 1.05],
    [-82.0, 412.0, 1.25],
    [-76.0, 345.0, 1.1],
    [-72.0, 375.0, 1.35],
    [-64.0, 328.0, 1.0],
    [-60.0, 395.0, 1.2],
    [-52.0, 352.0, 1.3],
    [-44.0, 378.0, 1.05],
    [-34.0, 335.0, 1.25],
    [-26.0, 362.0, 1.15],
    // Vzrostlé listnaté stromy v prostranství u ZŠ Otokara Březiny / Svatého Josefa
    [-18.5, -21.5, 1.35],
    [-11.0, -23.0, 1.5],
    [-4.5, -18.5, 1.25],
    [-12.5, -12.0, 1.4],
    [-5.0, -6.5, 1.3],
    [-6.0, 12.5, 1.55],
    [2.0, 14.0, 1.3],
    [-8.5, 23.0, 1.45],
    [1.5, 25.5, 1.6],
    [-5.5, 34.0, 1.35],
    [3.5, 36.5, 1.45],
    [-12.0, 39.5, 1.25],
    [-17.5, 48.0, 1.5],
    [-7.5, 46.5, 1.35],
    [2.5, 49.0, 1.25],
    [-21.0, 58.0, 1.4],
    [-11.5, 59.5, 1.6],
    [-1.5, 57.5, 1.3],
    [-23.5, 70.0, 1.55],
    [-13.5, 72.0, 1.35],
    [-4.0, 69.5, 1.45],
    [-18.0, 82.0, 1.3],
    [-7.5, 83.0, 1.5]
  ];
  eastLawnTrees.forEach(([tx, tz, sc], idx) => {
    const ty = terrain.getSurfaceHeight(tx, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.19 * sc, 0.29 * sc, 2.7 * sc, 7), trunkMat);
    trunk.position.set(tx, ty + 1.35 * sc, tz);
    trunk.castShadow = true;
    group.add(trunk);

    const cMat = idx % 2 === 0 ? crownMat : eastLawnCrownAltMat;
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.05 * sc, 1), cMat);
    crown.position.set(tx, ty + 3.7 * sc, tz);
    crown.scale.set(1.05, 1.12, 0.98);
    crown.rotation.y = (idx * 1.37) % (Math.PI * 2);
    crown.castShadow = true;
    crown.receiveShadow = true;
    group.add(crown);

    if (collisionWorld) {
      const r = 0.34 * sc;
      collisionWorld.addBuilding({ minX: tx - r, maxX: tx + r, minZ: tz - r, maxZ: tz + r, roofY: ty + 5.4 * sc });
    }
  });

  // =========================================================================
  // 4. DŘEVĚNÉ OBLOUKOVÉ MOSTY PŘES ŘEKU ROKYTNOU (s pochozí plochou)
  // =========================================================================
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.85 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: 0.9 });
  const whiteWoodMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });
  const whiteRailMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.65 });

  const addArchedBridge = ({ start, end, width = 3.2, archH = 1.4, plankCount = 30, postStep = 3, deckMat, railMat }) => {
    const dx = end.x - start.x;
    const dz = end.z - start.z;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const baseY =
      (terrain.getSurfaceHeight(start.x, start.z) + terrain.getSurfaceHeight(end.x, end.z)) * 0.5 + 0.14;
    const nx = -Math.sin(angle);
    const nz = Math.cos(angle);
    const bGroup = new THREE.Group();

    for (let i = 0; i < plankCount; i++) {
      const t = (i + 0.5) / plankCount;
      const archY = Math.sin(t * Math.PI) * archH;
      const slopeAngle = Math.atan2(Math.cos(t * Math.PI) * Math.PI * archH, len);
      const px = start.x + dx * t;
      const pz = start.z + dz * t;
      const py = baseY + archY;

      const plank = new THREE.Mesh(new THREE.BoxGeometry(len / plankCount + 0.03, 0.12, width), deckMat);
      plank.position.set(px, py, pz);
      plank.rotation.y = -angle;
      plank.rotation.z = slopeAngle;
      plank.castShadow = true;
      plank.receiveShadow = true;
      bGroup.add(plank);

      if (i % postStep === 0 || i === plankCount - 1) {
        for (const side of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.05, 0.11), railMat);
          post.position.set(px + nx * side * (width * 0.46), py + 0.52, pz + nz * side * (width * 0.46));
          post.castShadow = true;
          bGroup.add(post);
        }
      }
    }

    for (let i = 0; i < plankCount - 1; i++) {
      const t0 = (i + 0.5) / plankCount;
      const t1 = (i + 1.5) / plankCount;
      const y0 = baseY + Math.sin(t0 * Math.PI) * archH + 1.02;
      const y1 = baseY + Math.sin(t1 * Math.PI) * archH + 1.02;
      const segDx = dx * (t1 - t0);
      const segDz = dz * (t1 - t0);
      const segDy = y1 - y0;
      const segLen = Math.hypot(segDx, segDz, segDy);

      for (const side of [-1, 1]) {
        const mx = start.x + dx * ((t0 + t1) * 0.5) + nx * side * (width * 0.46);
        const mz = start.z + dz * ((t0 + t1) * 0.5) + nz * side * (width * 0.46);
        const my = (y0 + y1) * 0.5;
        const rail = new THREE.Mesh(new THREE.BoxGeometry(segLen + 0.04, 0.09, 0.1), railMat);
        rail.position.set(mx, my, mz);
        rail.rotation.y = -angle;
        rail.rotation.z = Math.atan2(segDy, Math.hypot(segDx, segDz));
        rail.castShadow = true;
        bGroup.add(rail);
      }
    }
    group.add(bGroup);

    terrain.addBridgeSurface({
      ax: start.x,
      az: start.z,
      bx: end.x,
      bz: end.z,
      halfWidth: width * 0.5,
      getHeightAtT: (t) => baseY + Math.sin(t * Math.PI) * archH + 0.06
    });
  };

  // 4a. Dřevěný obloukový most do obráceného U k brance u Poděbradovy (way/473127523)
  addArchedBridge({
    start: { x: 119.5, z: 292.1 },
    end: { x: 133.2, z: 301.2 },
    width: 3.2,
    archH: 1.35,
    plankCount: 26,
    postStep: 3,
    deckMat: woodMat,
    railMat: darkWoodMat
  });

  // 4b. Zahnutý bílý dřevěný most od zámku na ostrov (way/1003548954)
  addArchedBridge({
    start: { x: 100.8, z: 186.5 },
    end: { x: 94.2, z: 212.0 },
    width: 3.2,
    archH: 1.65,
    plankCount: 36,
    postStep: 4,
    deckMat: whiteWoodMat,
    railMat: whiteRailMat
  });

  // 4c. Dřevěný obloukový most na západním vstupu do horní zahrady (way/1061655124)
  addArchedBridge({
    start: { x: -2.7, z: 181.6 },
    end: { x: 3.7, z: 159.7 },
    width: 3.2,
    archH: 1.45,
    plankCount: 30,
    postStep: 3,
    deckMat: woodMat,
    railMat: darkWoodMat
  });

  // 4d. Dřevěný obloukový most mezi dolním parkem a ostrovem (way/127714251)
  addArchedBridge({
    start: { x: 10.68, z: 237.6 },
    end: { x: 24.24, z: 231.12 },
    width: 3.2,
    archH: 1.25,
    plankCount: 24,
    postStep: 3,
    deckMat: woodMat,
    railMat: darkWoodMat
  });

  // Kamenné pilíře branky a otevřená kovaná branka v průchodu do ulice
  const gatePillars = [
    { x: 133.86, z: 303.74, openDir: -1 },
    { x: 136.51, z: 301.62, openDir: 1 }
  ];
  const gateRot = -Math.atan2(301.62 - 303.74, 136.51 - 133.86);

  for (const gp of gatePillars) {
    const gy = terrain.getSurfaceHeight(gp.x, gp.z);
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 4.35, 0.95), wallMat);
    pillar.position.set(gp.x, gy + 2.1, gp.z);
    pillar.rotation.y = gateRot;
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    group.add(pillar);

    const pCap = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.22, 1.12), wallCapMat);
    pCap.position.set(gp.x, gy + 4.35, gp.z);
    pCap.rotation.y = gateRot;
    pCap.castShadow = true;
    group.add(pCap);

    // Otevřené křídlo branky vyklopené směrem do parku
    const leafGroup = new THREE.Group();
    leafGroup.position.set(gp.x, gy, gp.z);
    leafGroup.rotation.y = gateRot + gp.openDir * 1.15;

    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.2, 0.08), ironMat);
    frame.position.set(-gp.openDir * 0.72, 1.25, 0);
    frame.castShadow = true;
    leafGroup.add(frame);
    group.add(leafGroup);
  }

  // Černá kovová brána ve vchodu do parku u pěší cesty z ulice Dobrovského (way/156776803)
  const blackIronMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.75 });
  const mainGatePillars = [
    { x: 189.5, z: 158.3, openDir: 1 },
    { x: 189.6, z: 153.0, openDir: -1 }
  ];
  const mainGateRot = Math.PI / 2;

  for (const mg of mainGatePillars) {
    const gy = terrain.getSurfaceHeight(mg.x, mg.z);
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 4.45, 1.05), wallMat);
    pillar.position.set(mg.x, gy + 2.15, mg.z);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    group.add(pillar);

    const pCap = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.24, 1.22), wallCapMat);
    pCap.position.set(mg.x, gy + 4.45, mg.z);
    pCap.castShadow = true;
    group.add(pCap);

    // Otevřené křídlo černé kovové kované brány se svislými pruty směrem do parku
    const leafGroup = new THREE.Group();
    leafGroup.position.set(mg.x, gy, mg.z);
    leafGroup.rotation.y = mainGateRot + mg.openDir * 1.3;

    const leafW = 2.4;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.1, 0.08), blackIronMat);
    topRail.position.set(mg.openDir * (leafW * 0.5), 3.15, 0);
    leafGroup.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.12, 0.08), blackIronMat);
    botRail.position.set(mg.openDir * (leafW * 0.5), 0.35, 0);
    leafGroup.add(botRail);

    for (let b = 0; b <= 7; b++) {
      const bx = mg.openDir * (0.15 + (b / 7) * (leafW - 0.25));
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.95, 6), blackIronMat);
      bar.position.set(bx, 1.75, 0);
      bar.castShadow = true;
      leafGroup.add(bar);
    }
    group.add(leafGroup);
  }

  // Malá zavřená průhledná kovová branka v průchodu zdi u příjezdové cesty (z = 128.4)
  const smallGateX = 189.7;
  const smallGateZ = 128.4;
  const smallGateY = terrain.getSurfaceHeight(smallGateX, smallGateZ);
  const smallGateGroup = new THREE.Group();
  smallGateGroup.position.set(smallGateX, smallGateY, smallGateZ);
  smallGateGroup.rotation.y = Math.PI / 2;

  const sgW = 2.6;
  const sgH = 2.6;
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(sgW, 0.1, 0.08), blackIronMat);
  topBar.position.set(0, sgH, 0);
  topBar.castShadow = true;
  smallGateGroup.add(topBar);
  const midBar = new THREE.Mesh(new THREE.BoxGeometry(sgW, 0.07, 0.07), blackIronMat);
  midBar.position.set(0, sgH * 0.52, 0);
  midBar.castShadow = true;
  smallGateGroup.add(midBar);
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(sgW, 0.1, 0.08), blackIronMat);
  botBar.position.set(0, 0.15, 0);
  botBar.castShadow = true;
  smallGateGroup.add(botBar);
  for (const sx of [-sgW * 0.5, sgW * 0.5]) {
    const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.1, sgH, 0.1), blackIronMat);
    sideBar.position.set(sx, sgH * 0.5 + 0.05, 0);
    sideBar.castShadow = true;
    smallGateGroup.add(sideBar);
  }
  for (let b = 1; b < 9; b++) {
    const bx = -sgW * 0.5 + (b / 9) * sgW;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, sgH - 0.12, 6), blackIronMat);
    bar.position.set(bx, sgH * 0.5 + 0.08, 0);
    bar.castShadow = true;
    smallGateGroup.add(bar);
  }
  group.add(smallGateGroup);

  if (collisionWorld) {
    collisionWorld.addBuilding({
      minX: smallGateX - 0.35,
      maxX: smallGateX + 0.35,
      minZ: smallGateZ - sgW * 0.5,
      maxZ: smallGateZ + sgW * 0.5,
      roofY: smallGateY + sgH + 1.0
    });
  }

  // =========================================================================
  // 5. KAMENNÉ SILNIČNÍ MOSTY PŘES ŘEKU ROKYTNOU (s plynulým nájezdem bez schodu)
  // =========================================================================
  const addStoneRoadBridge = ({ start, end, roadW = 7.6, roadColor = 0x3f4b5b, archLift = 0.24 }) => {
    const dx = end.x - start.x;
    const dz = end.z - start.z;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const nx = -Math.sin(angle);
    const nz = Math.cos(angle);

    // Přesná výška silnice na obou koncích, aby byl nájezd zcela plynulý bez schodu
    const yStart = terrain.getSurfaceHeight(start.x, start.z) + 0.26;
    const yEnd = terrain.getSurfaceHeight(end.x, end.z) + 0.26;
    const heightAtT = (t) => (1 - t) * yStart + t * yEnd + Math.sin(t * Math.PI) * archLift;

    const asphaltMat = new THREE.MeshStandardMaterial({
      color: roadColor,
      roughness: 0.9,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4
    });

    const segs = 12;
    const halfRoadW = roadW * 0.5;
    const halfDeckW = halfRoadW + 0.5;
    const roadPos = [];
    const roadIdx = [];
    const deckPos = [];
    const deckIdx = [];

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const cx = start.x + dx * t;
      const cz = start.z + dz * t;
      const cy = heightAtT(t);

      // Vozovka (plynule navazuje na silnici na obou březích)
      roadPos.push(cx + nx * halfRoadW, cy, cz + nz * halfRoadW);
      roadPos.push(cx - nx * halfRoadW, cy, cz - nz * halfRoadW);

      // Kamenná nosná deska pod vozovkou
      deckPos.push(cx + nx * halfDeckW, cy - 0.04, cz + nz * halfDeckW);
      deckPos.push(cx - nx * halfDeckW, cy - 0.04, cz - nz * halfDeckW);
      deckPos.push(cx + nx * halfDeckW, cy - 0.52, cz + nz * halfDeckW);
      deckPos.push(cx - nx * halfDeckW, cy - 0.52, cz - nz * halfDeckW);

      if (i < segs) {
        const rb = i * 2;
        roadIdx.push(rb, rb + 1, rb + 2, rb + 1, rb + 3, rb + 2);

        const db = i * 4;
        const dn = (i + 1) * 4;
        // Horní plocha kamenné desky + oba boky
        deckIdx.push(db, db + 1, dn, db + 1, dn + 1, dn);
        deckIdx.push(db, dn, db + 2, db + 2, dn, dn + 2);
        deckIdx.push(db + 1, db + 3, dn + 1, db + 3, dn + 3, dn + 1);
      }
    }

    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadPos, 3));
    roadGeo.setIndex(roadIdx);
    roadGeo.computeVertexNormals();
    const roadMesh = new THREE.Mesh(roadGeo, asphaltMat);
    roadMesh.receiveShadow = true;
    roadMesh.renderOrder = 5;
    group.add(roadMesh);

    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(deckPos, 3));
    deckGeo.setIndex(deckIdx);
    deckGeo.computeVertexNormals();
    const deckMesh = new THREE.Mesh(deckGeo, wallMat);
    deckMesh.castShadow = true;
    deckMesh.receiveShadow = true;
    group.add(deckMesh);

    // Kamenná zábradlí a římsy sledující sklon mostu
    const bGroup = new THREE.Group();
    const midY = heightAtT(0.5);
    const slopeAngle = Math.atan2(yEnd - yStart, len);
    const cx = (start.x + end.x) * 0.5;
    const cz = (start.z + end.z) * 0.5;
    bGroup.position.set(cx, (yStart + yEnd) * 0.5 + archLift * 0.5, cz);
    bGroup.rotation.order = 'YXZ';
    bGroup.rotation.y = -angle;
    bGroup.rotation.z = slopeAngle;

    for (const side of [-1, 1]) {
      const zSide = side * (halfRoadW + 0.25);
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(len, 0.92, 0.44), wallMat);
      parapet.position.set(0, 0.42, zSide);
      parapet.castShadow = true;
      parapet.receiveShadow = true;
      bGroup.add(parapet);

      const pCap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.14, 0.56), wallCapMat);
      pCap.position.set(0, 0.92, zSide);
      pCap.castShadow = true;
      bGroup.add(pCap);

      for (const endX of [-len * 0.5 + 0.35, 0, len * 0.5 - 0.35]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.15, 0.68), wallCapMat);
        pier.position.set(endX, 0.5, zSide);
        pier.castShadow = true;
        bGroup.add(pier);
      }
    }
    group.add(bGroup);

    terrain.addBridgeSurface({
      ax: start.x,
      az: start.z,
      bx: end.x,
      bz: end.z,
      halfWidth: halfRoadW + 0.3,
      getHeightAtT: heightAtT
    });
  };

  // 5a. Východní kamenný most (way/113942422 na silnici 152)
  addStoneRoadBridge({
    start: { x: 196.17, z: 214.96 },
    end: { x: 193.39, z: 244.91 },
    roadW: 7.6,
    roadColor: 0x3f4b5b,
    archLift: 0.28
  });

  // 5b. Západní kamenný most v Kaunicově ulici (way/127708355, nízký plynulý profil)
  addStoneRoadBridge({
    start: { x: -274.95, z: 235.65 },
    end: { x: -285.01, z: 215.68 },
    roadW: 6.6,
    roadColor: 0x475569,
    archLift: 0.18
  });

  // 5c. Východní kamenný most v ulici K Ráji u Pekařství Malena (way/127708353)
  addStoneRoadBridge({
    start: { x: 332.69, z: 61.54 },
    end: { x: 320.4, z: 61.54 },
    roadW: 7.6,
    roadColor: 0x3f4b5b,
    archLift: 0.22
  });

  // =========================================================================
  // 6. MOST PŘES PŘÍKOP A KOVOVÁ BRÁNA DO AREÁLU ZÁMKU (bez vody)
  // =========================================================================
  // Kamenný most přes příkop kolmo k bráně čestného dvora (napojený přesně na way/1423927790)
  addStoneRoadBridge({
    start: { x: 141.85, z: 32.19 },
    end: { x: 134.73, z: 56.15 },
    roadW: 6.4,
    roadColor: 0x64748b,
    archLift: 0.32
  });

  // Kovová dvoukřídlá brána mezi vstupními pilíři zámku (x = 130.42 a 139.04)
  const castleGateY = terrain.getSurfaceHeight(134.73, 56.15);
  for (const cg of [
    { x: 131.05, z: 55.05, dir: 1 },
    { x: 138.4, z: 57.25, dir: -1 }
  ]) {
    const leafGroup = new THREE.Group();
    leafGroup.position.set(cg.x, castleGateY, cg.z);
    // Otevřená křídla dovnitř do čestného dvora podle natočení zámku
    leafGroup.rotation.y = -0.2888 + cg.dir * 1.15;

    const leafW = 3.5;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.12, 0.09), blackIronMat);
    topRail.position.set(cg.dir * (leafW * 0.5), 3.1, 0);
    leafGroup.add(topRail);

    const midRail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.09, 0.08), blackIronMat);
    midRail.position.set(cg.dir * (leafW * 0.5), 1.65, 0);
    leafGroup.add(midRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.14, 0.09), blackIronMat);
    botRail.position.set(cg.dir * (leafW * 0.5), 0.3, 0);
    leafGroup.add(botRail);

    for (let b = 0; b <= 10; b++) {
      const bx = cg.dir * (0.15 + (b / 10) * (leafW - 0.3));
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 3.05, 6), blackIronMat);
      bar.position.set(bx, 1.72, 0);
      bar.castShadow = true;
      leafGroup.add(bar);
    }
    group.add(leafGroup);
  }

  // =========================================================================
  // 7. OSTROV: ALEJ HRANATÝCH STROMŮ (HABROVÉ ŠPALÍRY) + MALÝ JEHLIČNATÝ LES
  // =========================================================================
  const boxCanopyMat = new THREE.MeshStandardMaterial({ color: 0x246b29, roughness: 0.88 });
  const coniferMat = new THREE.MeshStandardMaterial({ color: 0x164e26, roughness: 0.9 });

  const addBoxTreeAlley = (start, end) => {
    const dx = end.x - start.x;
    const dz = end.z - start.z;
    const fullLen = Math.hypot(dx, dz);
    const angle = Math.atan2(dz, dx);
    const nx = -Math.sin(angle);
    const nz = Math.cos(angle);
    const trimStart = 0.08;
    const trimEnd = 0.92;
    const alleyLen = fullLen * (trimEnd - trimStart);
    const trunkSteps = Math.max(4, Math.floor(alleyLen / 4.6));

    for (const side of [-1, 1]) {
      const ox = nx * side * 3.1;
      const oz = nz * side * 3.1;

      // Souvislá hranatá střižená koruna na kmenech (podle reálných habrových špalírů)
      const segs = 6;
      for (let s = 0; s < segs; s++) {
        const t0 = trimStart + ((trimEnd - trimStart) * s) / segs;
        const t1 = trimStart + ((trimEnd - trimStart) * (s + 1)) / segs;
        const tm = (t0 + t1) * 0.5;
        const mx = start.x + dx * tm + ox;
        const mz = start.z + dz * tm + oz;
        const my = terrain.getSurfaceHeight(mx, mz);
        const segLen = (alleyLen / segs) + 0.08;

        const canopy = new THREE.Mesh(new THREE.BoxGeometry(segLen, 3.6, 2.2), boxCanopyMat);
        canopy.position.set(mx, my + 2.2 + 1.8, mz);
        canopy.rotation.y = -angle;
        canopy.castShadow = true;
        canopy.receiveShadow = true;
        group.add(canopy);
      }

      // Řada kmenů pod hranatou korunou
      for (let k = 0; k <= trunkSteps; k++) {
        const t = trimStart + ((trimEnd - trimStart) * k) / trunkSteps;
        const tx = start.x + dx * t + ox;
        const tz = start.z + dz * t + oz;
        const ty = terrain.getSurfaceHeight(tx, tz);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 2.4, 7), trunkMat);
        trunk.position.set(tx, ty + 1.2, tz);
        trunk.castShadow = true;
        group.add(trunk);

        if (collisionWorld) {
          collisionWorld.addBuilding({ minX: tx - 0.3, maxX: tx + 0.3, minZ: tz - 0.3, maxZ: tz + 0.3, roofY: ty + 5.5 });
        }
      }
    }
  };

  // Dvě aleje hranatých stromů na ostrově (way/31779153 a way/31779154)
  addBoxTreeAlley({ x: 73.99, z: 211.38 }, { x: 57.96, z: 276.64 });
  addBoxTreeAlley({ x: 114.86, z: 223.16 }, { x: 98.76, z: 287.29 });

  // Malý jehličnatý les vlevo (východní cíp ostrova v trojúhelníku cest)
  const coniferSpots = [
    [118.5, 232.0, 1.15], [125.0, 234.5, 1.0], [132.0, 236.0, 1.25], [139.5, 238.5, 0.95],
    [146.5, 241.0, 1.1], [152.5, 243.5, 0.9], [116.5, 240.0, 1.3], [123.5, 242.5, 1.05],
    [130.5, 245.0, 1.2], [138.0, 246.5, 1.35], [145.0, 248.5, 1.0], [114.5, 249.0, 1.1],
    [121.5, 251.5, 1.25], [129.0, 253.0, 0.95], [136.5, 254.5, 1.15], [143.0, 255.0, 0.9],
    [112.0, 257.5, 1.2], [119.5, 259.5, 1.05], [127.0, 260.5, 1.3], [133.5, 262.0, 1.0],
    [109.5, 266.0, 1.15], [117.0, 267.5, 1.25], [124.0, 269.0, 0.95], [107.0, 274.5, 1.05],
    [114.0, 275.5, 1.2], [105.0, 281.5, 0.95]
  ];

  for (const [cx, cz, sc] of coniferSpots) {
    const cy = terrain.getSurfaceHeight(cx, cz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * sc, 0.26 * sc, 2.8 * sc, 7), trunkMat);
    trunk.position.set(cx, cy + 1.4 * sc, cz);
    trunk.castShadow = true;
    group.add(trunk);

    for (const [coneY, rad, h] of [
      [2.8, 1.85, 3.0],
      [4.5, 1.45, 2.7],
      [6.0, 1.0, 2.3]
    ]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(rad * sc, h * sc, 9), coniferMat);
      cone.position.set(cx, cy + coneY * sc, cz);
      cone.castShadow = true;
      cone.receiveShadow = true;
      group.add(cone);
    }

    if (collisionWorld) {
      const r = 0.32 * sc;
      collisionWorld.addBuilding({ minX: cx - r, maxX: cx + r, minZ: cz - r, maxZ: cz + r, roofY: cy + 7.2 * sc });
    }
  }

  scene.add(group);
  return { hedgeCount: hedgeBoxes.length, treeCount: treePositions.length, walkMeshes };
}
