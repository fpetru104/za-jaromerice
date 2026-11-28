import * as THREE from 'three';
import { wgs84ToMeters } from './geo.js';

/**
 * Vytvoří detailní strukturu zámeckého parku v Jaroměřicích nad Rokytnou:
 * 1) Horní francouzskou zahradu mezi zámkem/kostelem a řekou Rokytnou (partery se živými ploty a kašnou)
 * 2) Dolní park za řekou s centrálním rondelem a hvězdicovými alejemi se živými ploty a stromy
 */
export function createChateauPark(scene, terrain) {
  const group = new THREE.Group();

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
      const ly = Math.max(terrain.getSurfaceHeight(lx, lz), cy) + 0.14;
      const ry = Math.max(terrain.getSurfaceHeight(rx, rz), cy) + 0.14;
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
  };

  // =========================================================================
  // 1. HORNÍ FRANCOUZSKÁ ZAHRADA (mezi zámkem/kostelem a řekou Rokytnou)
  // =========================================================================
  const gardenCenter = wgs84ToMeters(15.8919, 49.09305);
  const angleGarden = -0.14; // Mírné natočení podle osy zámku a řeky

  const localToWorld = (origin, lx, lz, angle) => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: origin.x + lx * cos - lz * sin,
      z: origin.z + lx * sin + lz * cos
    };
  };

  // Hlavní pískové cesty francouzské zahrady
  addPath(gardenCenter.x, gardenCenter.z, 190, 4.5, angleGarden);

  // 4 symetrické partery se živými ploty (vlevo před kostelem i přímo před zámkem)
  const parterOffsets = [
    { lx: -64, lz: -6, w: 38, d: 28 },
    { lx: -18, lz: -6, w: 38, d: 28 },
    { lx: 28, lz: -6, w: 38, d: 28 },
    { lx: 72, lz: -6, w: 32, d: 28 }
  ];

  for (const p of parterOffsets) {
    const c = localToWorld(gardenCenter, p.lx, p.lz, angleGarden);
    // Pískový rám okolo parteru
    addPath(c.x, c.z, p.w + 4, p.d + 4, angleGarden);

    // Obvodové živé ploty parteru
    const n = localToWorld(c, 0, -p.d / 2, angleGarden);
    const s = localToWorld(c, 0, p.d / 2, angleGarden);
    const wSide = localToWorld(c, -p.w / 2, 0, angleGarden);
    const eSide = localToWorld(c, p.w / 2, 0, angleGarden);

    addHedge(n.x, n.z, p.w, 0.85, angleGarden, 0.85);
    addHedge(s.x, s.z, p.w, 0.85, angleGarden, 0.85);
    addHedge(wSide.x, wSide.z, 0.85, p.d, angleGarden, 0.85);
    addHedge(eSide.x, eSide.z, 0.85, p.d, angleGarden, 0.85);

    // Vnitřní kříž a ornamentální čtverce živých plotů
    addHedge(c.x, c.z, p.w * 0.72, 0.65, angleGarden, 0.65);
    addHedge(c.x, c.z, 0.65, p.d * 0.72, angleGarden, 0.65);

    // Kruhový živý plot uprostřed parteru
    const ringSegments = 8;
    for (let i = 0; i < ringSegments; i++) {
      const a = (i / ringSegments) * Math.PI * 2;
      const rx = Math.cos(a) * 5.2;
      const rz = Math.sin(a) * 5.2;
      const rp = localToWorld(c, rx, rz, angleGarden);
      addHedge(rp.x, rp.z, 3.6, 0.65, angleGarden - a + Math.PI / 2, 0.65);
    }

    // Rohové tvarované keře (topiary)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tp = localToWorld(c, sx * (p.w * 0.34), sz * (p.d * 0.34), angleGarden);
        const ty = terrain.getSurfaceHeight(tp.x, tp.z);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.2, 8), topiaryMat);
        cone.position.set(tp.x, ty + 1.1, tp.z);
        cone.castShadow = true;
        group.add(cone);
      }
    }
  }

  // Centrální kašna před zámkem
  const fountainPos = localToWorld(gardenCenter, 28, 15, angleGarden);
  const fy = terrain.getSurfaceHeight(fountainPos.x, fountainPos.z);
  const fRim = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.8, 0.7, 24), stoneMat);
  fRim.position.set(fountainPos.x, fy + 0.35, fountainPos.z);
  fRim.receiveShadow = true;
  group.add(fRim);

  const fWater = new THREE.Mesh(new THREE.CylinderGeometry(4.9, 4.9, 0.74, 24), waterMat);
  fWater.position.set(fountainPos.x, fy + 0.36, fountainPos.z);
  group.add(fWater);

  // =========================================================================
  // 2. DOLNÍ ZÁMECKÝ PARK ZA ŘEKOU (centrální rondel + hvězdicová alej)
  // Přesný střed kruhového rondelu z map.geojson (way/31779151): lon=15.8890079, lat=49.0917934
  // =========================================================================
  const rondel = wgs84ToMeters(15.8890079, 49.0917934);
  const rondelY = terrain.getSurfaceHeight(rondel.x, rondel.z);

  // Kruhový rondel (kašna + pískový prstenec přesně na kruhové cestě o poloměru ~11 m)
  const rondelPath = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.5, 0.1, 32), gravelMat);
  rondelPath.position.set(rondel.x, rondelY + 0.08, rondel.z);
  rondelPath.receiveShadow = true;
  group.add(rondelPath);

  const rondelWall = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.1, 0.85, 24), stoneMat);
  rondelWall.position.set(rondel.x, rondelY + 0.42, rondel.z);
  group.add(rondelWall);

  const rondelWater = new THREE.Mesh(new THREE.CylinderGeometry(6.1, 6.1, 0.88, 24), waterMat);
  rondelWater.position.set(rondel.x, rondelY + 0.43, rondel.z);
  group.add(rondelWater);

  // 7 paprskových alejí přesně podle geometrie cest ze zámeckého parku v map.geojson:
  // - way/31779150 (ZSZ k řece a západnímu cípu)
  // - way/31779149 (SZ k řece a severozápadnímu cípu)
  // - way/31779148 (S k řece Rokytné naproti zámku)
  // - way/31779147 (VSV k východní části parku a lávce)
  // - paprsek JV k obvodové cestě (way/127708360)
  // - paprsek JJZ k jižní obvodové cestě (way/127708360)
  // - way/31779146 (ZJZ k jihozápadní obvodové cestě)
  const rays = [
    { angle: -2.731, len: 167 }, // ZSZ k řece / obvodové cestě (way/31779150)
    { angle: -2.133, len: 123 }, // SZ k severozápadnímu cípu (way/31779149)
    { angle: -1.390, len: 142 }, // S k řece Rokytné a zámku (way/31779148)
    { angle: -0.490, len: 135 }, // VSV k východní části parku (way/31779147)
    { angle: 1.046, len: 123 },  // JV k jihovýchodní obvodové cestě
    { angle: 1.934, len: 142 },  // JJZ k jižní obvodové cestě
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

    // Živé ploty a stromy po obou stranách každé paprskové aleje
    const nx = -sin;
    const nz = cos;

    for (const side of [-1, 1]) {
      // Souvislý živý plot podél cesty
      const hx = rondel.x + cos * midDist + nx * side * 3.0;
      const hz = rondel.z + sin * midDist + nz * side * 3.0;
      addHedge(hx, hz, rayLen, 1.2, -ray.angle, 1.35);

      // Alej stromů každých 11 m
      for (let dist = startDist + 6; dist < ray.len - 2; dist += 11) {
        const tx = rondel.x + cos * dist + nx * side * 4.8;
        const tz = rondel.z + sin * dist + nz * side * 4.8;
        treePositions.push({
          x: tx,
          y: terrain.getSurfaceHeight(tx, tz),
          z: tz,
          scale: 0.85 + ((Math.abs(Math.sin(dist + ray.angle)) * 0.45))
        });
      }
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
  }

  scene.add(group);
  return { hedgeCount: hedgeBoxes.length, treeCount: treePositions.length };
}
