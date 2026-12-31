import * as THREE from 'three';
import { CollisionWorld } from '../physics/collision.js';
import { wgs84ToMeters } from './geo.js';
import { getFacadeTexture, getRoofTexture } from './textures.js';

/**
 * GPS souřadnice hlavních dominant Jaroměřic nad Rokytnou
 * pro spolehlivé rozpoznání i bez ohledu na OSM tagy.
 */
export const LANDMARK_LOCATIONS = {
  namesti: { label: 'Náměstí Míru', lon: 15.8929, lat: 49.09445 },
  zamek: { label: 'Zámek Jaroměřice nad Rokytnou', lon: 15.89195, lat: 49.09338 },
  kostel: { label: 'Kostel sv. Markéty', lon: 15.8910, lat: 49.0939 },
  radnice: { label: 'Radnice', lon: 15.8932, lat: 49.0940 },
  ebott: { label: 'Hora Ebott', lon: 15.88279, lat: 49.10027 },
  bonov: { label: 'Boňov', lon: 15.9186, lat: 49.1178 },
  ohrazenice: { label: 'Ohrazenice', lon: 15.8911, lat: 49.0557 },
  popovice: { label: 'Popovice', lon: 15.8603, lat: 49.0978 },
  prilozany: { label: 'Příložany', lon: 15.9295, lat: 49.1020 },
  ratiborice: { label: 'Ratibořice', lon: 15.9079, lat: 49.1326 },
  vacenovice: { label: 'Vacenovice', lon: 15.8682, lat: 49.1225 },
  blatnice: { label: 'Blatnice', lon: 15.87025, lat: 49.06941 },
  bohusice: { label: 'Bohušice', lon: 15.85232, lat: 49.08532 },
  lesunky: { label: 'Lesůňky', lon: 15.84157, lat: 49.10775 },
  lukov: { label: 'Lukov', lon: 15.83200, lat: 49.07300 },
  pristpo: { label: 'Příštpo', lon: 15.93800, lat: 49.07200 }
};

/**
 * Rozpozná, zda polygon budovy odpovídá některé ze 4 dominant.
 * Vrací klíč ('zamek' | 'kostel' | 'radnice' | 'nadrazi') nebo null.
 */
export function matchLandmark(featureId, props, center) {
  const name = (props?.name || '').toLowerCase();

  if (featureId === 'way/92440227' || props?.historic === 'castle' || name.includes('zámek')) {
    return 'zamek';
  }
  if (featureId === 'way/92440224' || props?.building === 'church' || name.includes('markét')) {
    return 'kostel';
  }
  if (featureId === 'way/322209817' || (props?.building === 'chapel' && name.includes('vít'))) {
    return 'kaple_ohrazenice';
  }
  if (featureId === 'way/358380911' || (props?.building === 'school' && name.includes('březin'))) {
    return 'zs_breziny';
  }
  if (featureId === 'way/113942423') {
    return 'hotel_opera';
  }
  if (featureId === 'way/358381165') {
    return 'od_rokyta';
  }
  if (featureId === 'way/127708726' || name.includes('radnice')) {
    return 'radnice';
  }
  if (featureId === 'way/358381087' || (props?.building === 'chapel' && name.includes('kateřin'))) {
    return 'kaple_katerina';
  }
  if (featureId === 'way/380109231' || (props?.building === 'chapel' && name.includes('antonín'))) {
    return 'kaple_popovice';
  }
  if (featureId === 'way/380110467') {
    return 'kaple_prilozany';
  }
  if (featureId === 'way/358380946') {
    return 'kaple_josef';
  }

  if (featureId === 'way/358382939') {
    return 'stara_zbrojnice';
  }
  if (featureId === 'way/831217442' || props?.amenity === 'fire_station' || name.includes('hasiči')) {
    return 'nova_zbrojnice';
  }

  if (featureId === 'way/379154516' || props?.amenity === 'bus_station' || name.includes('autobusové nádraží')) {
    return 'autobusove_nadrazi';
  }

  const nadraziPos = wgs84ToMeters(15.8825, 49.0985);
  if (
    props?.railway === 'station' ||
    name.includes('nádraží') ||
    Math.hypot(center.x - nadraziPos.x, center.z - nadraziPos.z) < 35
  ) {
    return 'nadrazi';
  }

  return null;
}

/**
 * Vytvoří detailní procedurální 3D model pro vybranou dominantu.
 */
export function createLandmarkModel(type, bounds, baseY, obb = null, collisionWorld = null) {
  const group = new THREE.Group();
  const cx =
    type === 'zamek'
      ? 125.87
      : obb && ['nova_zbrojnice', 'stara_zbrojnice', 'autobusove_nadrazi', 'hotel_opera', 'od_rokyta', 'k_raji_405', 'radnice'].includes(type)
        ? obb.centerX
        : bounds.centerX;
  const cz =
    type === 'zamek'
      ? 85.97
      : obb && ['nova_zbrojnice', 'stara_zbrojnice', 'autobusove_nadrazi', 'hotel_opera', 'od_rokyta', 'k_raji_405', 'radnice'].includes(type)
        ? obb.centerZ
        : bounds.centerZ;
  group.position.set(cx, baseY, cz);

  if (type === 'zamek') {
    buildZamek(group, bounds, cx, cz, baseY, collisionWorld);
  } else if (type === 'kostel') {
    buildKostel(group, bounds);
  } else if (type === 'radnice') {
    buildRadnice(group, bounds, obb);
  } else if (type === 'stara_zbrojnice') {
    buildStaraZbrojnice(group, bounds, obb);
  } else if (type === 'nova_zbrojnice') {
    buildNovaZbrojnice(group, bounds, obb);
  } else if (type === 'nadrazi') {
    buildNadrazi(group, bounds);
  } else if (type === 'autobusove_nadrazi') {
    buildAutobusoveNadrazi(group, bounds, obb);
  } else if (type === 'kaple_ohrazenice') {
    buildKapleOhrazenice(group, bounds);
  } else if (type === 'zs_breziny') {
    buildZsBreziny(group, bounds, obb);
  } else if (type === 'kaple_katerina') {
    buildKapleKaterina(group, bounds);
  } else if (type === 'kaple_popovice') {
    buildKaplePopovice(group, bounds);
  } else if (type === 'kaple_prilozany') {
    buildKaplePrilozany(group, bounds);
  } else if (type === 'kaple_josef') {
    buildKapleJosef(group, bounds);
  } else if (type === 'hotel_opera') {
    buildHotelOpera(group, bounds, obb);
  } else if (type === 'od_rokyta') {
    buildOdRokyta(group, bounds, obb);
  } else if (type === 'zdravotni_stredisko') {
    buildZdravotniStredisko(group, bounds);
  } else if (type === 'k_raji_405') {
    buildKRaji405(group, bounds, obb);
  }

  // Univerzální kamenná podstava pod všechny dominanty (kromě zámku, který má podstavu pod každým křídlem), aby na svahu DMR 5G nelétaly
  if (type !== 'zamek' && obb) {
    const foundMat = new THREE.MeshStandardMaterial({ color: 0x8b8172, roughness: 0.9 });
    const foundH = 5.4;
    const foundGeo = new THREE.BoxGeometry(obb.length * 0.92, foundH, obb.width * 0.92);
    const foundMesh = new THREE.Mesh(foundGeo, foundMat);
    foundMesh.position.set(0, -foundH / 2 + 0.15, 0);
    foundMesh.rotation.y = -obb.angle;
    group.add(foundMesh);
  }

  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return group;
}

function buildZamek(group, bounds, originX = 125.87, originZ = 85.97, baseY = 0, collisionWorld = null) {
  const zamekRotY = -0.2888;
  group.rotation.y = zamekRotY; // Přesné natočení podle osy zámecké zahrady a OSM půdorysu
  const w = Math.max(66, Math.min(92, bounds.width * 0.94));
  const d = Math.max(46, Math.min(72, bounds.depth * 0.92));

  const addZamekCollider = (lx, lz, cw, cd, ch) => {
    if (!collisionWorld) return;
    const cos = Math.cos(zamekRotY);
    const sin = Math.sin(zamekRotY);
    const hw = cw * 0.5;
    const hd = cd * 0.5;
    const pts = [
      [-hw, -hd],
      [hw, -hd],
      [hw, hd],
      [-hw, hd]
    ].map(([dx, dz]) => {
      const rx = lx + dx;
      const rz = lz + dz;
      return {
        x: originX + rx * cos + rz * sin,
        z: originZ - rx * sin + rz * cos
      };
    });
    const xs = pts.map((p) => p.x);
    const zs = pts.map((p) => p.z);
    collisionWorld.addBuilding({
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      minZ: Math.min(...zs),
      maxZ: Math.max(...zs),
      roofY: baseY + ch,
      points: pts
    });
  };

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4cf6b, roughness: 0.76 });
  const ochreDarkMat = new THREE.MeshStandardMaterial({ color: 0xd9a738, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xfef9e7, roughness: 0.68 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xc2410c, roughness: 0.65 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.2 });
  const shutterMat = new THREE.MeshStandardMaterial({ color: 0x452719, roughness: 0.75 });

  const mats = { wallMat, ochreDarkMat, trimMat, roofMat, winMat, shutterMat, addZamekCollider };

  const mainH = 15.2;
  const wingThick = 12.5;
  const roofH = 4.6;

  // 1. Hlavní středové křídlo (východ–západ) – 2 okenní osy po stranách rizalitu
  addBaroqueWing(group, 0, 0, w, wingThick, mainH, roofH, true, mats, {
    longBays: 11,
    endBays: 3
  });

  // 2. Středový rizalit (3 klenuté osy × 3 patra + atika se 3 okny + tympanon)
  const risalitW = 16.5;
  const risalitD = wingThick + 3.2;
  const risalitH = mainH + 2.4;
  const risalit = new THREE.Mesh(new THREE.BoxGeometry(risalitW, risalitH, risalitD), wallMat);
  risalit.position.set(0, risalitH / 2, 0);
  group.add(risalit);

  const risalitPlinth = new THREE.Mesh(new THREE.BoxGeometry(risalitW + 0.4, 7.4, risalitD + 0.4), ochreDarkMat);
  risalitPlinth.position.set(0, -1.5, 0);
  group.add(risalitPlinth);

  // Římsy rizalitu
  for (const ry of [1.6, 5.2, 10.0, 14.5, risalitH]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(risalitW + 0.5, 0.5, risalitD + 0.5), trimMat);
    band.position.set(0, ry, 0);
    group.add(band);
  }

  // 4 svislé pilastry a 3 osy oken + zahradní portál na obou průčelích rizalitu
  for (const zSide of [-1, 1]) {
    const faceZ = zSide * (risalitD / 2 + 0.06);
    for (let p = 0; p < 4; p++) {
      const px = -risalitW / 2 + 0.8 + p * ((risalitW - 1.6) / 3);
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.95, risalitH, 0.35), ochreDarkMat);
      pil.position.set(px, risalitH / 2, faceZ);
      group.add(pil);
    }

    for (let i = -1; i <= 1; i++) {
      const wx = i * 4.6;
      // Přízemí: uprostřed klenutý zahradní portál, po stranách okna
      if (i === 0) {
        const portal = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.8, 0.35), winMat);
        portal.position.set(wx, 1.9, faceZ);
        group.add(portal);
      } else {
        addDetailedWindow(group, wx, 3.0, faceZ, 0, mats, false);
      }
      // 1. a 2. patro (vysoká okna) + atika (3 klenutá okna)
      addDetailedWindow(group, wx, 7.6, faceZ, 0, mats, true);
      addDetailedWindow(group, wx, 12.2, faceZ, 0, mats, false);
      const atticWin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.2, 0.3), winMat);
      atticWin.position.set(wx, 16.0, faceZ);
      group.add(atticWin);
    }
  }

  // Trojúhelníkový tympanon na jižní i severní straně rizalitu
  const tympanon = createPitchedRoofPrism(risalitW + 0.6, risalitD + 0.6, 4.0, false, roofMat);
  tympanon.position.set(0, risalitH, 0);
  group.add(tympanon);

  for (const zSide of [-1, 1]) {
    const gableFill = createGableTriangle(risalitW - 0.4, 3.7, trimMat);
    gableFill.position.set(0, risalitH, zSide * (risalitD / 2 + 0.14));
    if (zSide < 0) gableFill.rotation.y = Math.PI;
    group.add(gableFill);
  }

  // 3. Dvě jižní zahradní křídla (7 os na délku, 3 osy na čele + atika se 3 bílými poli + tympanon)
  const southLen = d * 0.44;
  const southX = w * 0.36;
  const southZ = wingThick / 2 + southLen / 2 - 1;

  for (const side of [-1, 1]) {
    const sx = side * southX;
    addBaroqueWing(group, sx, southZ, wingThick, southLen, mainH - 0.6, 3.8, false, mats, {
      longBays: 7,
      endBays: 3,
      addFrontPortal: true,
      addAtticPanels: true
    });

    // Bílý barokní štít na jižním čele křídla
    const gable = createGableTriangle(wingThick - 0.4, 3.5, trimMat);
    gable.position.set(sx, mainH + 2.4, southZ + southLen / 2 + 0.12);
    group.add(gable);
  }

  // 4. Dvě severní křídla čestného dvora (směrem k náměstí Míru) + brána
  const northLen = d * 0.38;
  const northZ = -(wingThick / 2 + northLen / 2 - 1);

  for (const side of [-1, 1]) {
    const nx = side * southX;
    addBaroqueWing(group, nx, northZ, wingThick, northLen, mainH - 1.2, 3.8, false, mats, {
      longBays: 6,
      endBays: 3,
      addAtticPanels: true
    });

    const gableN = createGableTriangle(wingThick - 0.4, 3.5, trimMat);
    gableN.position.set(nx, mainH + 1.8, northZ - northLen / 2 - 0.12);
    gableN.rotation.y = Math.PI;
    group.add(gableN);
  }

  // Vstupní pilíře čestného dvora na severní straně + podezdívka až na dno příkopu
  const gateZ = northZ - northLen / 2 + 1.5;
  const gateDepthBelow = 8.0;
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.2 + gateDepthBelow, 1.4), trimMat);
    pillar.position.set(side * 4.5, (4.2 - gateDepthBelow) * 0.5, gateZ);
    group.add(pillar);
    addZamekCollider(side * 4.5, gateZ, 1.4, 1.4, 4.2);
  }
  const lowWallW = southX - wingThick / 2 - 5;
  const lowWallCx = (southX - wingThick / 2 + 4.5) / 2;
  const lowWallL = new THREE.Mesh(new THREE.BoxGeometry(lowWallW, 1.6 + gateDepthBelow, 0.7), trimMat);
  lowWallL.position.set(-lowWallCx, (1.6 - gateDepthBelow) * 0.5, gateZ);
  group.add(lowWallL);
  addZamekCollider(-lowWallCx, gateZ, lowWallW, 0.7, 1.6);

  const lowWallR = lowWallL.clone();
  lowWallR.position.x = lowWallCx;
  group.add(lowWallR);
  addZamekCollider(lowWallCx, gateZ, lowWallW, 0.7, 1.6);

  // 5. Západní spojovací křídlo směrem ke kostelu sv. Markéty
  const connW = 16;
  addBaroqueWing(group, -w / 2 - connW / 2 + 2, -2, connW, 10.5, 12.2, 3.4, true, mats, {
    longBays: 3,
    endBays: 2
  });
}

function addDetailedWindow(group, x, y, z, rotY, mats, hasPediment = false) {
  const wg = new THREE.Group();
  wg.position.set(x, y, z);
  wg.rotation.y = rotY;

  // Bílá šambrána
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.7, 0.18), mats.trimMat);
  wg.add(frame);

  // Tmavé okenice / sklo
  const pane = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.25, 0.24), hasPediment ? mats.shutterMat : mats.winMat);
  wg.add(pane);

  // Nadokenní římsa (fronton) pro piano nobile
  if (hasPediment) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.3, 0.34), mats.trimMat);
    cap.position.y = 1.5;
    wg.add(cap);
  }

  group.add(wg);
}

function addBaroqueWing(group, x, z, width, depth, height, roofH, ridgeAlongX, mats, opts = {}) {
  const { wallMat, ochreDarkMat, trimMat, roofMat } = mats;
  const totalWallH = opts.addAtticPanels ? height + 3.0 : height;

  // Hlavní tělo křídla
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, totalWallH, depth), wallMat);
  body.position.set(x, totalWallH / 2, z);
  group.add(body);
  mats.addZamekCollider?.(x, z, width, depth, totalWallH);

  // Sokl a podstava do svahu + horizontální kordonové římsy mezi patry
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 7.4, depth + 0.4), ochreDarkMat);
  plinth.position.set(x, -1.5, z);
  group.add(plinth);

  for (const ry of [2.3, 6.4, 10.6, height - 0.15, totalWallH - 0.15]) {
    if (ry > totalWallH) continue;
    const band = new THREE.Mesh(new THREE.BoxGeometry(width + 0.5, 0.38, depth + 0.5), trimMat);
    band.position.set(x, ry, z);
    group.add(band);
  }

  // Sedlová střecha + komíny
  const roof = createPitchedRoofPrism(width + 0.8, depth + 0.8, roofH, ridgeAlongX, roofMat);
  roof.position.set(x, totalWallH, z);
  group.add(roof);

  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.2, roofH + 1.4, 1.2), trimMat);
  chimney.position.set(x + (ridgeAlongX ? width * 0.22 : 0), totalWallH + (roofH + 1.4) / 2, z + (ridgeAlongX ? 0 : depth * 0.2));
  group.add(chimney);

  const floorHeights = [4.3, 8.5, 12.6].filter((wy) => wy + 1.5 <= height);

  // Okna a pilastry na podélných stranách
  const longCount = opts.longBays || 7;
  if (ridgeAlongX) {
    const step = (width - 3.6) / longCount;
    for (let i = 0; i < longCount; i++) {
      const wx = x - ((longCount - 1) * step) / 2 + i * step;
      for (const zs of [-1, 1]) {
        const fz = z + zs * (depth / 2 + 0.05);
        floorHeights.forEach((wy, fi) => addDetailedWindow(group, wx, wy, fz, 0, mats, fi === 1));
      }
    }
  } else {
    const step = (depth - 3.6) / longCount;
    for (let i = 0; i < longCount; i++) {
      const wz = z - ((longCount - 1) * step) / 2 + i * step;
      for (const xs of [-1, 1]) {
        const fx = x + xs * (width / 2 + 0.05);
        floorHeights.forEach((wy, fi) => addDetailedWindow(group, fx, wy, wz, Math.PI / 2, mats, fi === 1));
      }
    }
  }

  // Okna, pilastry a atiková pole na čelních (štítových) stranách!
  const endCount = opts.endBays || 3;
  if (!ridgeAlongX) {
    const step = (width - 2.6) / endCount;
    for (const zs of [-1, 1]) {
      const fz = z + zs * (depth / 2 + 0.05);
      // Svislé pilastry mezi okenními osami
      for (let p = 0; p <= endCount; p++) {
        const px = x - width / 2 + 0.65 + p * ((width - 1.3) / endCount);
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.75, totalWallH - 2.3, 0.26), ochreDarkMat);
        pil.position.set(px, 2.3 + (totalWallH - 2.3) / 2, fz);
        group.add(pil);
      }

      for (let i = 0; i < endCount; i++) {
        const wx = x - ((endCount - 1) * step) / 2 + i * step;
        floorHeights.forEach((wy, fi) => addDetailedWindow(group, wx, wy, fz, 0, mats, fi === 1));

        // Bílá obdélníková pole v atice (jak na fotce nad 3. patrem)
        if (opts.addAtticPanels) {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.1, 0.2), trimMat);
          panel.position.set(wx, height + 1.45, fz);
          group.add(panel);
        }
      }

      // Přízemní klenutý portál uprostřed čelní fasády
      if (opts.addFrontPortal && zs > 0) {
        const portal = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.1, 0.28), mats.winMat);
        portal.position.set(x, 1.05, fz);
        group.add(portal);
      }
    }
  }
}

function createPitchedRoofPrism(width, depth, height, ridgeAlongX, material) {
  const hw = width / 2;
  const hd = depth / 2;
  const shape = new THREE.Shape();

  if (ridgeAlongX) {
    shape.moveTo(-hd, 0);
    shape.lineTo(hd, 0);
    shape.lineTo(0, height);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
    geo.rotateY(Math.PI / 2);
    geo.translate(-hw, 0, 0);
    return new THREE.Mesh(geo, material);
  }

  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(0, height);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: false });
  geo.translate(0, 0, -hd);
  return new THREE.Mesh(geo, material);
}

function createGableTriangle(baseWidth, height, material) {
  const hw = baseWidth / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  return new THREE.Mesh(geo, material);
}

function buildKostel(group, bounds) {
  const w = Math.max(22, Math.min(34, bounds.width * 0.88));
  const d = Math.max(30, Math.min(46, bounds.depth * 0.88));
  const rx = w * 0.48;
  // Rozšíříme loď i kopuli do obou stran (osa Z), aby nebyla šišatá, při zachování osy X (napojení na zámek)
  const rz = Math.max(rx * 0.94, d * 0.46);

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfaf3e0, roughness: 0.78 });
  const ochreMat = new THREE.MeshStandardMaterial({ color: 0xe2a83b, roughness: 0.74 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.48, metalness: 0.25 });
  const ribMat = new THREE.MeshStandardMaterial({ color: 0x525b68, roughness: 0.45, metalness: 0.3 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.2 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.8 });
  const clockFaceMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });

  // 1. Spodní sokl a oválná barokní loď (otevřená na západní straně -X pro vstupní portál)
  const doorGap = 0.24;
  const wallStart = -Math.PI / 2 + doorGap;
  const wallLen = Math.PI * 2 - doorGap * 2;

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(rx + 0.5, rx + 0.7, 7.4, 24, 1, true, wallStart, wallLen),
    ochreMat
  );
  plinth.scale.set(1, 1, rz / rx);
  plinth.position.set(0, -1.3, -d * 0.04);
  group.add(plinth);

  // Horní krycí deska soklu (zavírá mezeru mezi soklem a zdí lodi proti pohledu shora)
  const plinthCap = new THREE.Mesh(
    new THREE.CylinderGeometry(rx + 0.52, rx + 0.52, 0.35, 24, 1, false, wallStart, wallLen),
    ochreMat
  );
  plinthCap.scale.set(1, 1, rz / rx);
  plinthCap.position.set(0, 2.25, -d * 0.04);
  group.add(plinthCap);

  const naveH = 14.5;
  const nave = new THREE.Mesh(
    new THREE.CylinderGeometry(rx, rx, naveH, 24, 1, true, wallStart, wallLen),
    creamMat
  );
  nave.scale.set(1, 1, rz / rx);
  nave.position.set(0, 2.4 + naveH / 2, -d * 0.04);
  group.add(nave);

  // Vnitřní barokní stěna lodi (umělý růžovo-okrový mramor + horní freskový pás)
  const wallIntCanvas = document.createElement('canvas');
  wallIntCanvas.width = 512;
  wallIntCanvas.height = 256;
  const wctx = wallIntCanvas.getContext('2d');
  wctx.fillStyle = '#e7d8c5';
  wctx.fillRect(0, 0, 512, 256);
  // Horní freska pod římsou
  const fGrad = wctx.createLinearGradient(0, 0, 0, 72);
  fGrad.addColorStop(0, '#c29b70');
  fGrad.addColorStop(0.5, '#9f7b65');
  fGrad.addColorStop(1, '#d8c3a5');
  wctx.fillStyle = fGrad;
  wctx.fillRect(0, 0, 512, 72);
  // Růžovo-mramorové pilastry a obloukové niky
  for (let i = 0; i < 4; i++) {
    const bx = i * 128;
    wctx.fillStyle = '#b98374';
    wctx.fillRect(bx + 6, 72, 24, 184);
    wctx.fillStyle = '#d4af37';
    wctx.fillRect(bx + 4, 72, 28, 12);
    wctx.fillStyle = '#5c4033';
    wctx.fillRect(bx + 48, 110, 54, 95);
  }
  const wallIntTex = new THREE.CanvasTexture(wallIntCanvas);
  wallIntTex.wrapS = THREE.RepeatWrapping;
  wallIntTex.colorSpace = THREE.SRGBColorSpace;
  wallIntTex.repeat.set(3, 1);
  const innerWallMat = new THREE.MeshStandardMaterial({
    map: wallIntTex,
    roughness: 0.72,
    side: THREE.BackSide
  });

  const innerNave = new THREE.Mesh(
    new THREE.CylinderGeometry(rx - 0.55, rx - 0.55, naveH + 2.4, 24, 1, true, wallStart, wallLen),
    innerWallMat
  );
  innerNave.scale.set(1, 1, rz / rx);
  innerNave.position.set(0, (naveH + 2.4) / 2, -d * 0.04);
  group.add(innerNave);

  // Okrové pilastry a okna po obvodu hlavní lodi (vynecháme střed západního vstupu i === 6)
  const pilasterCount = 12;
  for (let i = 0; i < pilasterCount; i++) {
    const a = (i / pilasterCount) * Math.PI * 2;
    if (i !== 6) {
      const px = Math.cos(a) * rx;
      const pz = -d * 0.04 + Math.sin(a) * rz;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(1.15, naveH, 0.7), ochreMat);
      pil.position.set(px, 2.4 + naveH / 2, pz);
      pil.rotation.y = -a + Math.PI / 2;
      group.add(pil);
    }

    // Okno mezi pilastry
    const wa = a + Math.PI / pilasterCount;
    const wx = Math.cos(wa) * (rx - 0.05);
    const wz = -d * 0.04 + Math.sin(wa) * (rz - 0.05);
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.7, 4.4, 0.4), winMat);
    win.position.set(wx, 10.5, wz);
    win.rotation.y = -wa + Math.PI / 2;
    group.add(win);
  }

  // Výrazná okrová římsa nad hlavní lodí
  const mainCornice = new THREE.Mesh(new THREE.CylinderGeometry(rx + 0.8, rx + 0.4, 1.2, 24), ochreMat);
  mainCornice.scale.set(1, 1, rz / rx);
  mainCornice.position.set(0, 17.3, -d * 0.04);
  group.add(mainCornice);

  // 2. Tambur (horní prosklený válec pod kopulí — viditelný i zevnitř)
  const drumRx = rx * 0.82;
  const drumRz = rz * 0.82;
  const drumMat = new THREE.MeshStandardMaterial({ color: 0xfaf3e0, roughness: 0.75, side: THREE.DoubleSide });
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(drumRx, drumRx, 5.2, 24, 1, true), drumMat);
  drum.scale.set(1, 1, drumRz / drumRx);
  drum.position.set(0, 20.5, -d * 0.04);
  group.add(drum);

  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const wx = Math.cos(a) * drumRx;
    const wz = -d * 0.04 + Math.sin(a) * drumRz;
    const dWin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.0, 0.4), winMat);
    dWin.position.set(wx, 20.5, wz);
    dWin.rotation.y = -a + Math.PI / 2;
    group.add(dWin);
  }

  const drumCornice = new THREE.Mesh(new THREE.CylinderGeometry(drumRx + 0.6, drumRx + 0.2, 0.9, 24), ochreMat);
  drumCornice.scale.set(1, 1, drumRz / drumRx);
  drumCornice.position.set(0, 23.3, -d * 0.04);
  group.add(drumCornice);

  // 3. Tmavě břidlicová žebrovaná barokní kopule
  const domeGroup = new THREE.Group();
  domeGroup.position.set(0, 23.6, -d * 0.04);
  domeGroup.scale.set(1, 1.05, drumRz / drumRx);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(drumRx * 0.98, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
    slateMat
  );
  domeGroup.add(dome);

  // Vnitřní barokní fresková kupole
  const frescoCanvas = document.createElement('canvas');
  frescoCanvas.width = 512;
  frescoCanvas.height = 512;
  const fctx = frescoCanvas.getContext('2d');
  const radGrad = fctx.createRadialGradient(256, 256, 24, 256, 256, 256);
  radGrad.addColorStop(0, '#fef3c7');
  radGrad.addColorStop(0.35, '#e6b87d');
  radGrad.addColorStop(0.7, '#9c6b4e');
  radGrad.addColorStop(1, '#6b4c3b');
  fctx.fillStyle = radGrad;
  fctx.fillRect(0, 0, 512, 512);
  fctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
  fctx.lineWidth = 6;
  for (let r = 80; r <= 230; r += 50) {
    fctx.beginPath();
    fctx.arc(256, 256, r, 0, Math.PI * 2);
    fctx.stroke();
  }
  const frescoTex = new THREE.CanvasTexture(frescoCanvas);
  frescoTex.colorSpace = THREE.SRGBColorSpace;
  const innerDomeMat = new THREE.MeshStandardMaterial({ map: frescoTex, roughness: 0.7, side: THREE.BackSide });
  const innerDome = new THREE.Mesh(
    new THREE.SphereGeometry(drumRx * 0.94, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
    innerDomeMat
  );
  domeGroup.add(innerDome);

  // Žebra kopule (škálují se společně s kopulí)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(drumRx * 0.985, 0.22, 6, 16, Math.PI * 0.5),
      ribMat
    );
    rib.rotation.y = a;
    domeGroup.add(rib);
  }
  group.add(domeGroup);

  // Lucerna na vrcholu kopule + kříž
  const domeTopY = 23.6 + drumRx * 1.05;
  const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.9, 1.0, 12), ochreMat);
  lanternBase.position.set(0, domeTopY - 0.3, -d * 0.04);
  group.add(lanternBase);

  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 4.4, 12), creamMat);
  lantern.position.set(0, domeTopY + 2.2, -d * 0.04);
  group.add(lantern);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const lWin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.4, 0.3), winMat);
    lWin.position.set(Math.cos(a) * 2.25, domeTopY + 2.2, -d * 0.04 + Math.sin(a) * 2.25);
    lWin.rotation.y = -a + Math.PI / 2;
    group.add(lWin);
  }

  const lanternCornice = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.4, 0.55, 12), ochreMat);
  lanternCornice.position.set(0, domeTopY + 4.4, -d * 0.04);
  group.add(lanternCornice);

  const lanternCap = createBaroqueCupola(2.8, 4.2, slateMat);
  lanternCap.position.set(0, domeTopY + 4.3, -d * 0.04);
  group.add(lanternCap);

  const mainCross = createGoldenCross(2.2, goldMat);
  mainCross.position.set(0, domeTopY + 8.5, -d * 0.04);
  group.add(mainCross);

  // 4. Dvě průčelní zvonice na západní straně (-X, směrem od zámku)
  const towerW = 7.8;
  const towerH = 32.5;
  const towerX = -rx * 0.96;
  const towerZOffset = rz * 0.92;
  const centerZ = -d * 0.04;

  // Procedurální textury pro reálné barokní průčelí kostela sv. Markéty
  const makeRusticatedOchreTex = () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e2a83b';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(120, 72, 10, 0.28)';
    for (let y = 16; y < 256; y += 32) {
      ctx.fillRect(0, y, 256, 3);
    }
    ctx.fillStyle = 'rgba(255, 240, 195, 0.22)';
    for (let y = 19; y < 256; y += 32) {
      ctx.fillRect(0, y, 256, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const makeChurchWinTex = () => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 192;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2b2420';
    ctx.fillRect(0, 0, 128, 192);
    // Skleněné tabulky s jemným odleskem
    const g = ctx.createLinearGradient(0, 0, 128, 192);
    g.addColorStop(0, '#3e4756');
    g.addColorStop(0.5, '#272c35');
    g.addColorStop(1, '#1e2229');
    ctx.fillStyle = g;
    ctx.fillRect(8, 8, 112, 176);
    // Mřížka okenních příček
    ctx.fillStyle = '#5c432d';
    for (let x = 36; x < 112; x += 28) ctx.fillRect(x, 8, 4, 176);
    for (let y = 38; y < 176; y += 34) ctx.fillRect(8, y, 112, 4);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const makeChurchDoorTex = () => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#52341e';
    ctx.fillRect(0, 0, 128, 256);
    // Svislá prkna a středová spára dvoukřídlých vrat
    ctx.fillStyle = '#3b2313';
    for (let x = 16; x < 128; x += 16) ctx.fillRect(x, 0, 2, 256);
    ctx.fillRect(62, 0, 4, 256);
    // Jemná diagonální výztuha
    ctx.strokeStyle = 'rgba(30, 16, 8, 0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(8, 240);
    ctx.lineTo(60, 140);
    ctx.moveTo(120, 240);
    ctx.lineTo(68, 140);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const makeClockDialTex = () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const cx = 256;
    const cy = 256;

    // Jemný namodrale šedý barokní ciferník jako na reálném kostele
    const bgGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 248);
    bgGrad.addColorStop(0, '#eef4f8');
    bgGrad.addColorStop(0.75, '#d5e1eb');
    bgGrad.addColorStop(1, '#bccbd8');
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 248, 0, Math.PI * 2);
    ctx.fill();

    // Vnější a vnitřní kruhové linky minutové stupnice
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, 238, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 214, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#b48224';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 138, 0, Math.PI * 2);
    ctx.stroke();

    // 60 minutových a 12 hodinových rysek
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const isHour = i % 5 === 0;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.fillStyle = '#0f172a';
      if (isHour) {
        ctx.fillRect(-4, -236, 8, 22);
      } else {
        ctx.fillRect(-1.5, -234, 3, 14);
      }
      ctx.restore();
    }

    // Římské číslice orientované radiálně po obvodu jako na reálném kostele
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 36px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.fillText(numerals[i], 0, -172);
      ctx.restore();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const rustOchreMat = new THREE.MeshStandardMaterial({ map: makeRusticatedOchreTex(), roughness: 0.78 });
  const churchWinMat = new THREE.MeshStandardMaterial({ map: makeChurchWinTex(), roughness: 0.42, metalness: 0.15 });
  const churchDoorMat = new THREE.MeshStandardMaterial({ map: makeChurchDoorTex(), roughness: 0.78 });
  const clockDialTex = makeClockDialTex();
  const clockDialMat = new THREE.MeshStandardMaterial({
    map: clockDialTex,
    emissive: 0xfef3c7,
    emissiveMap: clockDialTex,
    emissiveIntensity: 0.0,
    roughness: 0.35
  });
  window.__hrejClockDialMat = clockDialMat;

  // Pomocník pro přidání obloukového okna nebo dveří na západní (-X) stěnu
  const addArchedOpening = (xFront, yBottom, zCenter, width, height, fillMat, withSill = false, withHood = true) => {
    const archR = width / 2;
    const rectH = Math.max(0.4, height - archR);

    // Okrový vnější rám (pilastry po stranách + oblouk nahoře)
    const frameW = 0.22;
    for (const s of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.16, rectH, frameW), ochreMat);
      jamb.position.set(xFront - 0.06, yBottom + rectH / 2, zCenter + s * (width / 2 + frameW / 2 - 0.02));
      group.add(jamb);
    }

    // Výplň (obdélník + půlkruhový oblouk)
    const rectFill = new THREE.Mesh(new THREE.BoxGeometry(0.12, rectH, width), fillMat);
    rectFill.position.set(xFront - 0.04, yBottom + rectH / 2, zCenter);
    group.add(rectFill);

    const archFill = new THREE.Mesh(
      new THREE.CylinderGeometry(archR, archR, 0.12, 14, 1, false, 0, Math.PI),
      fillMat
    );
    archFill.rotation.z = Math.PI / 2;
    archFill.position.set(xFront - 0.04, yBottom + rectH, zCenter);
    group.add(archFill);

    // Okrový archivolt nad obloukem
    if (withHood) {
      const hood = new THREE.Mesh(
        new THREE.TorusGeometry(archR + 0.16, 0.14, 6, 14, Math.PI),
        ochreMat
      );
      hood.rotation.y = Math.PI / 2;
      hood.position.set(xFront - 0.08, yBottom + rectH, zCenter);
      group.add(hood);

      const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, 0.3), ochreMat);
      keystone.position.set(xFront - 0.1, yBottom + rectH + archR + 0.16, zCenter);
      group.add(keystone);
    }

    if (withSill) {
      const sill = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, width + 0.65), ochreMat);
      sill.position.set(xFront - 0.1, yBottom - 0.12, zCenter);
      group.add(sill);
    }
  };

  for (const side of [-1, 1]) {
    const tx = towerX;
    const tz = centerZ + side * towerZOffset;
    const tFrontX = tx - towerW / 2;

    // 4a. Spodní rustikovaný okrový sokl věže (-5.0 až 11.2 m do svahu)
    const baseH = 11.2;
    const tBase = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.12, baseH + 5.0, towerW + 0.12), rustOchreMat);
    tBase.position.set(tx, (baseH - 5.0) / 2, tz);
    group.add(tBase);

    // Dolní obruba věže
    const tPlinth = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.45, 5.9, towerW + 0.45), ochreMat);
    tPlinth.position.set(tx, -2.05, tz);
    group.add(tPlinth);

    // Malé boční dveře a čtvercové okénko na čelní straně věže
    const tDoor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.5, 1.55), churchDoorMat);
    tDoor.position.set(tFrontX - 0.08, 1.25, tz);
    group.add(tDoor);
    const tDoorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.7, 1.85), ochreMat);
    tDoorFrame.position.set(tFrontX - 0.05, 1.35, tz);
    group.add(tDoorFrame);

    const tSmallWin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.9), churchWinMat);
    tSmallWin.position.set(tFrontX - 0.08, 3.65, tz);
    group.add(tSmallWin);
    const tSmallWinFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 1.15), ochreMat);
    tSmallWinFrame.position.set(tFrontX - 0.05, 3.65, tz);
    group.add(tSmallWinFrame);

    // 4b. Střední a horní bílé tělo věže (11.2 m až towerH)
    const upperH = towerH - baseH;
    const tBody = new THREE.Mesh(new THREE.BoxGeometry(towerW, upperH, towerW), creamMat);
    tBody.position.set(tx, baseH + upperH / 2, tz);
    group.add(tBody);

    // Okrové nárožní pilastry nad rustikovaným soklem
    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        const corner = new THREE.Mesh(new THREE.BoxGeometry(1.05, upperH, 1.05), ochreMat);
        corner.position.set(tx + cx * (towerW / 2 - 0.36), baseH + upperH / 2, tz + cz * (towerW / 2 - 0.36));
        group.add(corner);
      }
    }

    // Patrové okrové římsy věže
    for (const ry of [baseH, 18.8, 21.2, towerH]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.6, 0.75, towerW + 0.6), ochreMat);
      band.position.set(tx, ry, tz);
      group.add(band);
    }

    // Střední obloukové okno na čelní straně věže (12.8 až 16.4 m)
    addArchedOpening(tFrontX, 12.9, tz, 1.9, 3.4, churchWinMat, true, true);

    // Zvonicová oblouková okna + precizní věžní hodiny na všech 4 stranách horního patra
    const belfryY = 25.0;
    const clockY = 29.55;
    const handMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.3 });

    for (let f = 0; f < 4; f++) {
      const fa = (f * Math.PI) / 2;
      const faceGroup = new THREE.Group();
      faceGroup.position.set(tx, 0, tz);
      faceGroup.rotation.y = fa;

      const zFace = towerW / 2 + 0.05;

      // Obloukové zvonicové okno
      const bWin = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.8, 0.3), churchWinMat);
      bWin.position.set(0, belfryY, zFace);
      faceGroup.add(bWin);

      const bArch = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.15, 0.3, 16, 1, false, 0, Math.PI),
        churchWinMat
      );
      bArch.rotation.x = Math.PI / 2;
      bArch.position.set(0, belfryY + 1.9, zFace);
      faceGroup.add(bArch);

      const bFrame = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.15, 8, 16, Math.PI),
        ochreMat
      );
      bFrame.position.set(0, belfryY + 1.9, zFace + 0.04);
      faceGroup.add(bFrame);

      // Precizní věžní hodiny (okrový rám + zlatá obruba + ciferník s římskými číslicemi + 3D ručičky)
      const clockGroup = new THREE.Group();
      clockGroup.position.set(0, clockY, zFace + 0.06);

      const outerBezel = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.13, 10, 32), ochreMat);
      clockGroup.add(outerBezel);

      const innerGoldRing = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.045, 8, 32), goldMat);
      innerGoldRing.position.z = 0.03;
      clockGroup.add(innerGoldRing);

      const dialMesh = new THREE.Mesh(new THREE.CircleGeometry(1.14, 32), clockDialMat);
      dialMesh.position.z = 0.02;
      clockGroup.add(dialMesh);

      // 3D hodinová a minutová ručička + středový čep
      const hourHandPivot = new THREE.Group();
      hourHandPivot.position.z = 0.05;
      hourHandPivot.rotation.z = 0.85;
      const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.62, 0.03), handMat);
      hourHand.position.y = 0.25;
      hourHandPivot.add(hourHand);
      clockGroup.add(hourHandPivot);

      const minHandPivot = new THREE.Group();
      minHandPivot.position.z = 0.065;
      minHandPivot.rotation.z = -0.95;
      const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.88, 0.03), handMat);
      minHand.position.y = 0.36;
      minHandPivot.add(minHand);
      clockGroup.add(minHandPivot);

      const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 12), goldMat);
      centerPin.rotation.x = Math.PI / 2;
      centerPin.position.z = 0.06;
      clockGroup.add(centerPin);

      // Hlavice okrových pilastrů po stranách hodin
      for (const s of [-1, 1]) {
        const capBase = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.55, 0.28), ochreMat);
        capBase.position.set(s * 2.55, clockY - 0.05, zFace + 0.04);
        faceGroup.add(capBase);

        const capAbacus = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.24, 0.36), ochreMat);
        capAbacus.position.set(s * 2.55, clockY + 0.3, zFace + 0.06);
        faceGroup.add(capAbacus);
      }

      faceGroup.add(clockGroup);
      group.add(faceGroup);
    }

    // Výrazná profilovaná horní římsa věže s tmavou oplechovanou hranou
    const topCorniceOchre = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.95, 0.65, towerW + 0.95), ochreMat);
    topCorniceOchre.position.set(tx, towerH + 0.22, tz);
    group.add(topCorniceOchre);

    const topCorniceSlate = new THREE.Mesh(new THREE.BoxGeometry(towerW + 1.1, 0.2, towerW + 1.1), slateMat);
    topCorniceSlate.position.set(tx, towerH + 0.62, tz);
    group.add(topCorniceSlate);

    // Barokní nástavec (atika) s půlkruhovým okénkem, volutami a nízkou břidlicovou stříškou (místo báně)
    const atticW = towerW * 0.66;
    const atticH = 2.2;
    const atticY = towerH + 0.72 + atticH / 2;

    const atticBody = new THREE.Mesh(new THREE.BoxGeometry(atticW, atticH, atticW), creamMat);
    atticBody.position.set(tx, atticY, tz);
    group.add(atticBody);

    // Půlkruhová okénka a okrové voluty po všech 4 stranách atiky
    for (let f = 0; f < 4; f++) {
      const fa = (f * Math.PI) / 2;
      const ag = new THREE.Group();
      ag.position.set(tx, atticY, tz);
      ag.rotation.y = fa;

      const az = atticW / 2 + 0.04;
      const semiWin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.72, 0.72, 0.14, 14, 1, false, 0, Math.PI),
        churchWinMat
      );
      semiWin.rotation.x = Math.PI / 2;
      semiWin.position.set(0, -0.35, az);
      ag.add(semiWin);

      const semiRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.78, 0.11, 6, 14, Math.PI),
        ochreMat
      );
      semiRim.position.set(0, -0.35, az + 0.03);
      ag.add(semiRim);

      // Okrové voluty po stranách atiky
      for (const s of [-1, 1]) {
        const volute = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.7, 0.28), ochreMat);
        volute.position.set(s * (atticW / 2 + 0.12), -0.15, az - 0.12);
        volute.rotation.z = s * 0.22;
        ag.add(volute);
      }

      group.add(ag);
    }

    const atticCornice = new THREE.Mesh(new THREE.BoxGeometry(atticW + 0.65, 0.42, atticW + 0.65), ochreMat);
    atticCornice.position.set(tx, towerH + 0.72 + atticH + 0.18, tz);
    group.add(atticCornice);

    // Tmavá oplechovaná hrana na římse atiky + tvarovaná barokní čtyřboká zvoncová střecha
    const atticRoofBaseY = towerH + 0.72 + atticH + 0.39;
    const atticEaves = new THREE.Mesh(new THREE.BoxGeometry(atticW + 0.78, 0.14, atticW + 0.78), slateMat);
    atticEaves.position.set(tx, atticRoofBaseY, tz);
    group.add(atticEaves);

    const rRoof = (atticW + 0.68) * 0.71;
    const roofProfile = [
      new THREE.Vector2(rRoof, 0.0),
      new THREE.Vector2(rRoof * 0.94, 0.16),
      new THREE.Vector2(rRoof * 0.84, 0.52),
      new THREE.Vector2(rRoof * 0.68, 1.02),
      new THREE.Vector2(rRoof * 0.44, 1.48),
      new THREE.Vector2(rRoof * 0.20, 1.88),
      new THREE.Vector2(0.05, 2.35)
    ];
    const atticRoof = new THREE.Mesh(new THREE.LatheGeometry(roofProfile, 4), slateMat);
    atticRoof.rotation.y = Math.PI / 4;
    atticRoof.position.set(tx, atticRoofBaseY + 0.04, tz);
    group.add(atticRoof);

    const tOrb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), goldMat);
    tOrb.position.set(tx, atticRoofBaseY + 2.45, tz);
    group.add(tOrb);

    const tCross = createGoldenCross(1.65, goldMat);
    tCross.position.set(tx, atticRoofBaseY + 2.65, tz);
    group.add(tCross);
  }

  // Spojovací 5osé barokní průčelí mezi věžemi na západní straně (-X) s otevřeným středovým vstupem
  const facadeD = towerZOffset * 2 - towerW;
  const doorW = 3.2;
  const doorH = 4.6;
  const facadeH = 17.0;
  const facadeFrontX = towerX + 0.2 - 5.6 / 2;

  if (facadeD > doorW + 1) {
    const sideW = (facadeD - doorW) / 2;
    for (const side of [-1, 1]) {
      const sz = centerZ + side * (doorW / 2 + sideW / 2);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(5.6, facadeH, sideW), creamMat);
      wing.position.set(towerX + 0.2, facadeH / 2, sz);
      group.add(wing);

      const wingPlinth = new THREE.Mesh(new THREE.BoxGeometry(5.85, 6.0, sideW + 0.1), ochreMat);
      wingPlinth.position.set(towerX + 0.2, -2.0, sz);
      group.add(wingPlinth);
    }

    // Překlad nad otevřeným středovým vstupem
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.6, facadeH - doorH, doorW), creamMat);
    lintel.position.set(towerX + 0.2, doorH + (facadeH - doorH) / 2, centerZ);
    group.add(lintel);

    // Horní kladí a profilovaná okrová římsa
    const frieze = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.45, facadeD + 0.2), ochreMat);
    frieze.position.set(towerX + 0.2, facadeH - 1.0, centerZ);
    group.add(frieze);

    const entryTop = new THREE.Mesh(new THREE.BoxGeometry(6.15, 0.85, facadeD + 0.5), ochreMat);
    entryTop.position.set(towerX + 0.2, facadeH + 0.25, centerZ);
    group.add(entryTop);

    // 6 svislých okrových pilastrů rozdělujících průčelí na 5 os
    const bayW = facadeD / 5;
    for (let p = 0; p <= 5; p++) {
      const pz = centerZ - facadeD / 2 + p * bayW;
      const pilW = (p === 0 || p === 5) ? 0.55 : 0.72;
      const pilOffsetZ = p === 0 ? 0.28 : p === 5 ? -0.28 : 0;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.32, facadeH - 0.8, pilW), ochreMat);
      pil.position.set(facadeFrontX - 0.14, (facadeH - 0.8) / 2, pz + pilOffsetZ);
      group.add(pil);

      // Hlavice pilastru pod římsou
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, pilW + 0.22), ochreMat);
      cap.position.set(facadeFrontX - 0.16, facadeH - 1.45, pz + pilOffsetZ);
      group.add(cap);
    }

    // Rám a oblouk otevřeného hlavního vstupu (osa 3 — průchod zůstává volný)
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, doorW + 0.8), ochreMat);
    frameTop.position.set(facadeFrontX - 0.15, doorH + 0.2, centerZ);
    group.add(frameTop);
    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.5, doorH, 0.42), ochreMat);
      jamb.position.set(facadeFrontX - 0.15, doorH / 2, centerZ + side * (doorW / 2 + 0.18));
      group.add(jamb);
    }
    const centerArchHood = new THREE.Mesh(
      new THREE.TorusGeometry(doorW / 2 + 0.25, 0.18, 6, 16, Math.PI),
      ochreMat
    );
    centerArchHood.rotation.y = Math.PI / 2;
    centerArchHood.position.set(facadeFrontX - 0.18, doorH + 0.35, centerZ);
    group.add(centerArchHood);

    // 5 os průčelí: přízemní dveře/okna + horní okna + parapetní výplně
    for (let b = 0; b < 5; b++) {
      const bz = centerZ - facadeD / 2 + (b + 0.5) * bayW;

      // Přízemí (osy 1 a 5: obloukové dřevěné dveře, osy 2 a 4: oblouková okna, osa 3: otevřený portál)
      if (b === 0 || b === 4) {
        addArchedOpening(facadeFrontX, 0.0, bz, 2.35, 5.2, churchDoorMat, false, true);
      } else if (b === 1 || b === 3) {
        addArchedOpening(facadeFrontX, 2.1, bz, 1.9, 3.6, churchWinMat, true, true);
      }

      // Horní patro: všech 5 os má obloukové okno
      addArchedOpening(facadeFrontX, 10.6, bz, 1.85, 3.5, churchWinMat, true, true);

      // Dekorativní okrově orámovaná parapetní pole pod okny ve středních 3 osách (2, 3, 4)
      if (b >= 1 && b <= 3) {
        const panelOuter = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.35, 2.3), ochreMat);
        panelOuter.position.set(facadeFrontX - 0.04, 8.75, bz);
        group.add(panelOuter);

        const panelInner = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.95, 1.9), creamMat);
        panelInner.position.set(facadeFrontX - 0.06, 8.75, bz);
        group.add(panelInner);
      }
    }
  }

  // 5. Presbytář (východní křídlo směrem k zámku — průchozí zevnitř)
  const apseW = rx * 0.75;
  const apseH = 14.5;
  const apseD = rz * 0.72;
  const apseX = rx * 0.95;
  const marblePilMat = new THREE.MeshStandardMaterial({ color: 0xb98374, roughness: 0.45 });
  const redCarpetMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.9 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.75 });
  const whiteStatueMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
  const altarpieceMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.6 });

  const apseBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, apseH, apseD), new THREE.MeshStandardMaterial({ color: 0xfaf3e0, roughness: 0.78 }));
  apseBackWall.position.set(apseX + apseW / 2, apseH / 2, centerZ);
  group.add(apseBackWall);
  for (const side of [-1, 1]) {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(apseW, apseH, 0.6), creamMat);
    sideWall.position.set(apseX, apseH / 2, centerZ + side * (apseD / 2));
    group.add(sideWall);
  }

  const apseRoof = new THREE.Mesh(new THREE.ConeGeometry(rz * 0.58, 4.8, 4), slateMat);
  apseRoof.rotation.y = Math.PI / 4;
  apseRoof.position.set(apseX, 16.9, centerZ);
  group.add(apseRoof);

  // =========================================================================
  // 6. BAROKNÍ INTERIÉR KOSTELA SV. MARKÉTY
  // =========================================================================
  // Šachovnicová mramorová podlaha
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 256;
  floorCanvas.height = 256;
  const flctx = floorCanvas.getContext('2d');
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      flctx.fillStyle = (x + y) % 2 === 0 ? '#f5ebe0' : '#8c4a32';
      flctx.fillRect(x * 64, y * 64, 64, 64);
    }
  }
  const floorTex = new THREE.CanvasTexture(floorCanvas);
  floorTex.wrapS = THREE.RepeatWrapping;
  floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.colorSpace = THREE.SRGBColorSpace;
  floorTex.repeat.set(14, 14);
  const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.45 });

  const naveFloor = new THREE.Mesh(new THREE.CylinderGeometry(rx - 0.65, rx - 0.65, 0.2, 24), floorMat);
  naveFloor.scale.set(1, 1, rz / rx);
  naveFloor.position.set(0, 0.1, centerZ);
  naveFloor.receiveShadow = true;
  group.add(naveFloor);

  const entryFloor = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.2, doorW + 1.2), floorMat);
  entryFloor.position.set(towerX + 0.3, 0.1, centerZ);
  group.add(entryFloor);

  const apseFloor = new THREE.Mesh(new THREE.BoxGeometry(apseW, 0.2, apseD), floorMat);
  apseFloor.position.set(apseX, 0.1, centerZ);
  group.add(apseFloor);

  // Červený koberec střední uličkou k hlavnímu oltáři
  const carpet = new THREE.Mesh(new THREE.BoxGeometry(rx * 2.1, 0.04, 2.2), redCarpetMat);
  carpet.position.set(rx * 0.18, 0.22, centerZ);
  group.add(carpet);

  // Vnitřní růžovo-mramorové pilastry se zlacenými hlavicemi
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    if (Math.abs(Math.sin(a)) < 0.25) continue; // necháme volný vstup i průhled do presbytáře
    const px = Math.cos(a) * (rx - 1.0);
    const pz = centerZ + Math.sin(a) * (rz - 1.0);
    const iPil = new THREE.Mesh(new THREE.BoxGeometry(1.1, naveH, 0.9), marblePilMat);
    iPil.position.set(px, naveH / 2, pz);
    iPil.rotation.y = -a + Math.PI / 2;
    group.add(iPil);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.85, 1.1), goldMat);
    cap.position.set(px, naveH - 0.5, pz);
    cap.rotation.y = -a + Math.PI / 2;
    group.add(cap);
  }

  // Dřevěné kostelní lavice ve dvou řadách
  for (const rowSide of [-1, 1]) {
    for (let b = 0; b < 7; b++) {
      const bx = -rx * 0.52 + b * 2.2;
      const bz = centerZ + rowSide * 3.4;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 3.8), darkWoodMat);
      seat.position.set(bx, 0.45, bz);
      group.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 3.8), darkWoodMat);
      back.position.set(bx - 0.28, 0.72, bz);
      group.add(back);
    }
  }

  // Zlacená barokní kazatelna vlevo
  const pulpit = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.65, 2.1, 8), goldMat);
  pulpit.position.set(rx * 0.35, 3.8, centerZ - rz * 0.42);
  group.add(pulpit);

  // Hlavní oltář na východní straně (+X)
  const sanctuaryStep = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.45, apseD * 0.72), redCarpetMat);
  sanctuaryStep.position.set(apseX + apseW * 0.15, 0.32, centerZ);
  group.add(sanctuaryStep);

  const altarTable = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.25, 3.6), whiteStatueMat);
  altarTable.position.set(apseX + apseW * 0.25, 1.15, centerZ);
  group.add(altarTable);

  const tabernacle = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 1.1), goldMat);
  tabernacle.position.set(apseX + apseW * 0.32, 2.3, centerZ);
  group.add(tabernacle);

  const altarpieceFrame = new THREE.Mesh(new THREE.BoxGeometry(0.5, 9.2, 4.8), goldMat);
  altarpieceFrame.position.set(apseX + apseW * 0.43, 6.2, centerZ);
  group.add(altarpieceFrame);

  const altarpiecePainting = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.2, 4.0), altarpieceMat);
  altarpiecePainting.position.set(apseX + apseW * 0.42, 6.2, centerZ);
  group.add(altarpiecePainting);

  for (const sSide of [-1, 1]) {
    const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 2.6, 8), whiteStatueMat);
    statue.position.set(apseX + apseW * 0.36, 3.2, centerZ + sSide * 3.0);
    group.add(statue);
  }

  // Teplé osvětlení interiéru kostela
  const naveLight = new THREE.PointLight(0xffe4b5, 2.2, 42, 1.2);
  naveLight.position.set(0, 12.0, centerZ);
  group.add(naveLight);

  const altarLight = new THREE.PointLight(0xffedd5, 2.4, 28, 1.2);
  altarLight.position.set(apseX, 7.5, centerZ);
  group.add(altarLight);
}

function createBaroqueCupola(radius, height, material) {
  const pts = [
    new THREE.Vector2(radius, 0),
    new THREE.Vector2(radius * 0.95, height * 0.22),
    new THREE.Vector2(radius * 0.52, height * 0.5),
    new THREE.Vector2(radius * 0.62, height * 0.68),
    new THREE.Vector2(radius * 0.18, height * 0.92),
    new THREE.Vector2(0.02, height)
  ];
  const geo = new THREE.LatheGeometry(pts, 12);
  return new THREE.Mesh(geo, material);
}

function createGoldenCross(height, material) {
  const g = new THREE.Group();
  const v = new THREE.Mesh(new THREE.BoxGeometry(0.16, height, 0.16), material);
  v.position.y = height / 2;
  g.add(v);
  const h = new THREE.Mesh(new THREE.BoxGeometry(height * 0.55, 0.16, 0.16), material);
  h.position.y = height * 0.72;
  g.add(h);
  return g;
}

function buildRadnice(group, bounds, obb) {
  // Radnice nyní používá přímo svůj přesný OSM půdorys a integrovanou funkcionalistickou
  // fasádní texturu ('radnice' v textures.js) bez předsazených nalepených desek.
}

function buildNadrazi(group, bounds) {
  const w = Math.max(22, Math.min(38, bounds.width));
  const d = Math.max(11, Math.min(16, bounds.depth));

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.8 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.72 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.4 });

  // Hlavní budova nádraží
  const main = new THREE.Mesh(new THREE.BoxGeometry(w, 8.5, d), wallMat);
  main.position.set(0, 4.25, 0);
  group.add(main);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 1.5, 2.8, d + 1.5), roofMat);
  roof.position.set(0, 9.9, 0);
  group.add(roof);

  // Středový štít
  const centerHall = new THREE.Mesh(new THREE.BoxGeometry(w * 0.36, 11, d + 1), wallMat);
  centerHall.position.set(0, 5.5, 0);
  group.add(centerHall);

  // Přístřešek nástupiště
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(w + 8, 0.35, 5), canopyMat);
  canopy.position.set(0, 3.6, d / 2 + 2.5);
  group.add(canopy);
}

function buildKapleOhrazenice(group, bounds) {
  group.rotation.y = Math.PI / 2;
  const w = Math.max(5.2, Math.min(7.2, bounds.width));
  const d = Math.max(6.8, Math.min(9.5, bounds.depth));
  const wallH = 3.8;
  const roofH = 2.6;

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf3df9b, roughness: 0.78 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.85 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.55, metalness: 0.2 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.75 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.25 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });

  // 1. Bordó/červenohnědý sokl a hlavní tělo kaple
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.45, d + 0.16), plinthMat);
  plinth.position.set(0, 0.225, 0);
  group.add(plinth);

  const body = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), creamMat);
  body.position.set(0, wallH / 2, 0);
  group.add(body);

  // Bílé nárožní pilastry a korunní římsa
  for (const cx of [-1, 1]) {
    for (const cz of [-1, 1]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.45, wallH, 0.45), whiteMat);
      pil.position.set(cx * (w / 2 - 0.18), wallH / 2, cz * (d / 2 - 0.18));
      group.add(pil);
    }
  }

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.28, d + 0.3), whiteMat);
  cornice.position.set(0, wallH, 0);
  group.add(cornice);

  // 2. Sedlová střecha + bílý trojúhelníkový štít
  const roof = createPitchedRoofPrism(w + 0.45, d + 0.4, roofH, false, roofMat);
  roof.position.set(0, wallH + 0.1, 0);
  group.add(roof);

  for (const zs of [-1, 1]) {
    const gable = createGableTriangle(w - 0.15, roofH - 0.15, creamMat);
    gable.position.set(0, wallH + 0.1, zs * (d / 2 + 0.04));
    if (zs < 0) gable.rotation.y = Math.PI;
    group.add(gable);
  }

  // 3. Čelní vstup s bílým lemováním, dvoukřídlými dřevěnými dveřmi a kruhovým okénkem ve štítu
  const frontZ = d / 2 + 0.05;
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.9, 0.16), whiteMat);
  doorFrame.position.set(0, 1.45, frontZ);
  group.add(doorFrame);

  const door = new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.5, 0.22), woodMat);
  door.position.set(0, 1.25, frontZ + 0.02);
  group.add(door);

  const oculusRim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.14, 16), whiteMat);
  oculusRim.rotation.x = Math.PI / 2;
  oculusRim.position.set(0, wallH + 1.05, frontZ + 0.02);
  group.add(oculusRim);

  const oculusGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.18, 16), glassMat);
  oculusGlass.rotation.x = Math.PI / 2;
  oculusGlass.position.set(0, wallH + 1.05, frontZ + 0.03);
  group.add(oculusGlass);

  // Boční půlkruhová okna
  for (const xs of [-1, 1]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.75), whiteMat);
    sw.position.set(xs * (w / 2 + 0.03), 2.1, 0);
    group.add(sw);
    const sg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.7, 0.55), glassMat);
    sg.position.set(xs * (w / 2 + 0.04), 2.1, 0);
    group.add(sg);
  }

  // 4. Dřevěná/oplechovaná zvonička s cibulovou bání a křížkem na hřebeni
  const turretZ = d * 0.18;
  const turretY = wallH + roofH - 0.3;
  const turretBase = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.7, 1.35), woodMat);
  turretBase.position.set(0, turretY, turretZ);
  group.add(turretBase);

  for (const px of [-0.5, 0.5]) {
    for (const pz of [-0.5, 0.5]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.5, 0.18), woodMat);
      post.position.set(px, turretY + 1.1, turretZ + pz);
      group.add(post);
    }
  }

  const bell = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 10), stoneMat);
  bell.position.set(0, turretY + 1.2, turretZ);
  group.add(bell);

  const turretCap = createBaroqueCupola(0.88, 1.8, roofMat);
  turretCap.position.set(0, turretY + 1.85, turretZ);
  group.add(turretCap);

  const turretCross = createGoldenCross(0.85, woodMat);
  turretCross.position.set(0, turretY + 3.65, turretZ);
  group.add(turretCross);

  // 5. Kamenný křížek před kaplí vpravo od vchodu
  const crossX = w * 0.32;
  const crossZ = d / 2 + 0.95;
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.4, 0.75), stoneMat);
  pedestal.position.set(crossX, 0.7, crossZ);
  group.add(pedestal);

  const waysideCross = createGoldenCross(1.35, woodMat);
  waysideCross.position.set(crossX, 1.4, crossZ);
  group.add(waysideCross);
}

function orientAngleToFront(angle, targetX, targetZ) {
  const nx = Math.sin(angle);
  const nz = Math.cos(angle);
  return nx * targetX + nz * targetZ < 0 ? angle + Math.PI : angle;
}

function buildZsBreziny(group, bounds) {
  // Historická budova leží přesně podél severní hrany (ul. Komenského)
  const nw = wgs84ToMeters(15.8894901, 49.0947286);
  const ne = wgs84ToMeters(15.8901323, 49.0946135);
  const dx = ne.x - nw.x;
  const dz = ne.z - nw.z;
  const len = Math.hypot(dx, dz); // ~48.5 m přesně podle Komenského
  const depth = 14.5;
  const wallH = 14.4;
  const roofH = 3.8;

  // Střed severní hrany + posun dovnitř (0.4 m přesah na sever, aby dveře a okna nebyly překryty OSM podkladem)
  const edgeMidX = (nw.x + ne.x) / 2;
  const edgeMidZ = (nw.z + ne.z) / 2;
  const inwardX = -dz / len;
  const inwardZ = dx / len;
  const targetWorldX = edgeMidX + inwardX * (depth / 2 - 0.4);
  const targetWorldZ = edgeMidZ + inwardZ * (depth / 2 - 0.4);

  // `group` je na bounds.centerX/Z, takže schoolGroup posuneme relativně
  const schoolGroup = new THREE.Group();
  schoolGroup.position.set(targetWorldX - bounds.centerX, 0, targetWorldZ - bounds.centerZ);
  // Lokální +X míří od nw k ne; lokální -Z míří na sever (přímo k hotelu Opera, přesně uvnitř OSM půdorysu)
  schoolGroup.rotation.y = Math.atan2(-dz, dx);

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf3ebd0, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.7 });
  const redRoofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xb91c1c, roughness: 0.58 });
  const lanternMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.4 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.25 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.7 });

  // 1. Hlavní třípodlažní budova + římsy + sedlová střecha
  const body = new THREE.Mesh(new THREE.BoxGeometry(len, wallH, depth), creamMat);
  body.position.set(0, wallH / 2, 0);
  schoolGroup.add(body);

  // Horizontální bosáž v přízemí (pod a nad okny) a kordonové římsy mezi patry
  for (const ry of [0.8, 4.1, 4.7, 9.5, wallH]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(len + 0.5, 0.32, depth + 0.5), trimMat);
    band.position.set(0, ry, 0);
    schoolGroup.add(band);
  }

  const mainRoof = createPitchedRoofPrism(len - 8, depth + 0.6, roofH, true, redRoofMat);
  mainRoof.position.set(0, wallH, 0);
  schoolGroup.add(mainRoof);

  // 1b. Boční křídla historické budovy do tvaru U (západní podél Tyršovy a východní do dvora, navazují na tělocvičnu)
  const wingW = 11.5;
  const wingD = 22.5;
  for (const side of [-1, 1]) {
    const wx = side * (len / 2 - wingW / 2);
    const wz = depth / 2 + wingD / 2 - 1.0;
    const wBody = new THREE.Mesh(new THREE.BoxGeometry(wingW, wallH - 0.4, wingD), creamMat);
    wBody.position.set(wx, (wallH - 0.4) / 2, wz);
    schoolGroup.add(wBody);

    const wRoof = createPitchedRoofPrism(wingW + 0.6, wingD + 0.6, roofH - 0.4, false, redRoofMat);
    wRoof.position.set(wx, wallH - 0.4, wz);
    schoolGroup.add(wRoof);

    // Okna na bočním křídle (směrem do Tyršovy / ven i do dvora)
    for (let wi = -1; wi <= 1; wi++) {
      for (const wy of [2.4, 7.1, 11.8]) {
        for (const xs of [-1, 1]) {
          const wg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 1.1), winMat);
          wg.position.set(wx + xs * (wingW / 2 + 0.05), wy, wz + wi * 4.2);
          schoolGroup.add(wg);
        }
      }
    }
  }

  // 2. Dva nárožní pavilony s červenými báněmi, štíty s kulatým oknem a střešními altánky
  const pavW = 10.5;
  const pavD = depth + 1.8;
  const pavH = wallH + 0.8;

  for (const side of [-1, 1]) {
    const px = side * (len / 2 - pavW / 2);
    const pav = new THREE.Mesh(new THREE.BoxGeometry(pavW, pavH, pavD), creamMat);
    pav.position.set(px, pavH / 2, 0);
    schoolGroup.add(pav);

    const pavCornice = new THREE.Mesh(new THREE.BoxGeometry(pavW + 0.5, 0.5, pavD + 0.5), trimMat);
    pavCornice.position.set(px, pavH, 0);
    schoolGroup.add(pavCornice);

    // Zakřivená červená báň pavilonu
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(pavW * 0.48, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      redRoofMat
    );
    dome.scale.set(1, 0.95, pavD / pavW);
    dome.position.set(px, pavH + 0.1, 0);
    schoolGroup.add(dome);

    // Štít s kulatým okénkem na přední straně pavilonu
    for (const zs of [-1, 1]) {
      const gable = new THREE.Mesh(new THREE.BoxGeometry(pavW * 0.58, 2.4, 0.5), trimMat);
      gable.position.set(px, pavH + 1.2, zs * (pavD / 2 - 0.1));
      schoolGroup.add(gable);

      const gTri = createGableTriangle(pavW * 0.62, 1.5, trimMat);
      gTri.position.set(px, pavH + 2.4, zs * (pavD / 2 + 0.16));
      if (zs < 0) gTri.rotation.y = Math.PI;
      schoolGroup.add(gTri);

      const oculus = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.6, 14), winMat);
      oculus.rotation.x = Math.PI / 2;
      oculus.position.set(px, pavH + 1.35, zs * (pavD / 2 - 0.05));
      schoolGroup.add(oculus);
    }

    // Střešní kovový altánek (lucerna) na vrcholu báně
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 2.6), lanternMat);
    lantern.position.set(px, pavH + pavW * 0.48 + 0.8, 0);
    schoolGroup.add(lantern);
  }

  // 3. Středový rizalit se dvěma klenutými vchody a neobarokním štítem
  const centW = 8.4;
  const centD = depth + 1.4;
  const cent = new THREE.Mesh(new THREE.BoxGeometry(centW, wallH + 0.4, centD), creamMat);
  cent.position.set(0, (wallH + 0.4) / 2, 0);
  schoolGroup.add(cent);

  for (const zs of [-1, 1]) {
    const fz = zs * (centD / 2 + 0.05);
    const isStreetSide = zs === -1;
    // Dva dřevěné vchody pouze na uliční straně; na dvorní straně běžná okna
    for (const dx of [-1.6, 1.6]) {
      if (isStreetSide) {
        const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.3, 0.28), doorMat);
        door.position.set(dx, 1.65, fz);
        schoolGroup.add(door);
      } else {
        const gWin = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.3, 0.24), winMat);
        gWin.position.set(dx, 2.4, fz);
        schoolGroup.add(gWin);
      }

      // Párová okna nad vchody (1. a 2. patro)
      for (const wy of [7.1, 11.8]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.5, 0.24), winMat);
        win.position.set(dx, wy, fz);
        schoolGroup.add(win);
      }
    }

    // Středový štít s kulatým oknem
    const cGable = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.4, 0.5), trimMat);
    cGable.position.set(0, wallH + 1.4, zs * (centD / 2 - 0.1));
    schoolGroup.add(cGable);

    const cCap = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.5, 16, 1, false, 0, Math.PI), redRoofMat);
    cCap.rotation.z = Math.PI / 2;
    cCap.rotation.y = Math.PI / 2;
    cCap.position.set(0, wallH + 2.6, zs * (centD / 2 - 0.1));
    schoolGroup.add(cCap);

    const cOculus = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.6, 14), winMat);
    cOculus.rotation.x = Math.PI / 2;
    cOculus.position.set(0, wallH + 1.6, zs * (centD / 2 - 0.05));
    schoolGroup.add(cOculus);
  }

  // 4. Pravidelné okenní osy po obou stranách středového rizalitu (5 + 5) a na pavilonech (2 + 2)
  const floorYs = [2.4, 7.1, 11.8];
  const xPositions = [];
  // Levý pavilon (2 osy)
  xPositions.push(-len / 2 + pavW * 0.28, -len / 2 + pavW * 0.72);
  // Levé a pravé křídlo (5 os rovnoměrně mezi středovým rizalitem a pavilonem)
  const wingStart = centW / 2 + 1.2;
  const wingEnd = len / 2 - pavW - 1.2;
  const wingStep = (wingEnd - wingStart) / 4;
  for (let i = 0; i < 5; i++) {
    xPositions.push(-(wingStart + i * wingStep));
    xPositions.push(wingStart + i * wingStep);
  }
  // Pravý pavilon (2 osy)
  xPositions.push(len / 2 - pavW * 0.72, len / 2 - pavW * 0.28);

  for (const wx of xPositions) {
    const isPav = Math.abs(wx) > len / 2 - pavW;
    const fzBase = (isPav ? pavD : depth) / 2 + 0.05;
    for (const zs of [-1, 1]) {
      for (let fi = 0; fi < floorYs.length; fi++) {
        const wy = floorYs[fi];
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.75, 0.16), trimMat);
        frame.position.set(wx, wy, zs * fzBase);
        schoolGroup.add(frame);

        const glass = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.3, 0.22), winMat);
        glass.position.set(wx, wy, zs * (fzBase + 0.02));
        schoolGroup.add(glass);

        // Trojúhelníkové nadokenní římsy v 1. patře
        if (fi === 1) {
          const ped = createGableTriangle(1.65, 0.55, trimMat);
          ped.position.set(wx, wy + 1.45, zs * (fzBase + 0.1));
          if (zs < 0) ped.rotation.y = Math.PI;
          schoolGroup.add(ped);
        }
      }
    }
  }

  // Malé prostranství východně vedle levé věže (2 velké stromy a 2 červené lavičky ze Street View)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x226b2a, roughness: 0.88 });
  const benchMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.65 });

  for (const tz of [-3.5, 4.5]) {
    const tx = len / 2 + 6.5;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 5.5, 8), trunkMat);
    trunk.position.set(tx, 2.75, tz);
    schoolGroup.add(trunk);

    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(4.2, 1), crownMat);
    crown.position.set(tx, 8.2, tz);
    schoolGroup.add(crown);
  }

  for (const bx of [len / 2 + 12, len / 2 + 16]) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.55, 0.7), benchMat);
    bench.position.set(bx, 0.45, -depth / 2 - 1.5);
    schoolGroup.add(bench);
  }

  group.add(schoolGroup);
}

function buildKapleKaterina(group, bounds) {
  const w = Math.max(6.5, Math.min(9.0, bounds.width));
  const d = Math.max(9.0, Math.min(13.0, bounds.depth));
  const wallH = 4.8;
  const roofH = 3.2;

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf4e09d, roughness: 0.78 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xc2410c, roughness: 0.65 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x452719, roughness: 0.75 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), creamMat);
  body.position.set(0, wallH / 2, 0);
  group.add(body);

  for (const cx of [-1, 1]) {
    for (const cz of [-1, 1]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.6, wallH, 0.6), whiteMat);
      pil.position.set(cx * (w / 2 - 0.2), wallH / 2, cz * (d / 2 - 0.2));
      group.add(pil);
    }
  }

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.35, d + 0.4), whiteMat);
  cornice.position.set(0, wallH, 0);
  group.add(cornice);

  const roof = createPitchedRoofPrism(w + 0.5, d + 0.4, roofH, false, roofMat);
  roof.position.set(0, wallH + 0.1, 0);
  group.add(roof);

  for (const zs of [-1, 1]) {
    const gable = createGableTriangle(w - 0.1, roofH - 0.1, creamMat);
    gable.position.set(0, wallH + 0.1, zs * (d / 2 + 0.05));
    if (zs < 0) gable.rotation.y = Math.PI;
    group.add(gable);
  }

  // Průčelí s klenutým vchodem a kruhovým okénkem ve štítu
  const fz = d / 2 + 0.08;
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.9, 0.2), woodMat);
  door.position.set(0, 1.45, fz);
  group.add(door);

  const oculus = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.2, 14), glassMat);
  oculus.rotation.x = Math.PI / 2;
  oculus.position.set(0, wallH + 1.2, fz);
  group.add(oculus);

  const finial = createGoldenCross(0.9, whiteMat);
  finial.position.set(0, wallH + roofH + 0.1, fz - 0.1);
  group.add(finial);
}

function buildKaplePopovice(group, bounds) {
  const w = Math.max(4.8, Math.min(6.4, bounds.width));
  const d = Math.max(5.8, Math.min(7.8, bounds.depth));
  const wallH = 3.6;
  const roofH = 2.2;

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf1dd9c, roughness: 0.78 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xb91c1c, roughness: 0.65 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.75 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), creamMat);
  body.position.set(0, wallH / 2, 0);
  group.add(body);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.28, d + 0.35), whiteMat);
  cornice.position.set(0, wallH, 0);
  group.add(cornice);

  const roof = createPitchedRoofPrism(w + 0.4, d + 0.4, roofH, false, roofMat);
  roof.position.set(0, wallH + 0.1, 0);
  group.add(roof);

  // Čtvercová zvonice nad předním štítem s červenou stanovou střechou
  const towerW = 2.1;
  const towerH = 2.8;
  const towerZ = d / 2 - towerW / 2 - 0.2;
  const tower = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH, towerW), creamMat);
  tower.position.set(0, wallH + towerH / 2 + 0.4, towerZ);
  group.add(tower);

  const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(towerW * 0.78, 1.8, 4), roofMat);
  towerRoof.rotation.y = Math.PI / 4;
  towerRoof.position.set(0, wallH + towerH + 1.3, towerZ);
  group.add(towerRoof);

  const cross = createGoldenCross(0.85, woodMat);
  cross.position.set(0, wallH + towerH + 2.2, towerZ);
  group.add(cross);

  // Zvonicová okénka
  const bWin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.0, 0.2), glassMat);
  bWin.position.set(0, wallH + towerH * 0.65 + 0.4, towerZ + towerW / 2 + 0.02);
  group.add(bWin);

  // Přední vchod
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.3, 0.2), woodMat);
  door.position.set(0, 1.15, d / 2 + 0.05);
  group.add(door);

  // Kamenný kříž před kaplí
  const ped = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.3, 0.7), stoneMat);
  ped.position.set(w * 0.35, 0.65, d / 2 + 1.1);
  group.add(ped);

  const frontCross = createGoldenCross(1.4, stoneMat);
  frontCross.position.set(w * 0.35, 1.3, d / 2 + 1.1);
  group.add(frontCross);
}

function buildKaplePrilozany(group, bounds) {
  const r = Math.max(2.6, Math.min(3.8, Math.max(bounds.width, bounds.depth) * 0.48));
  const wallH = 3.4;

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf3e2a9, roughness: 0.78 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xc2410c, roughness: 0.62 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.5, metalness: 0.25 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.75 });

  // Šestiboká kaplička s jehlancovou taškovou střechou a tmavou zvoničkou
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, wallH, 6), creamMat);
  body.position.set(0, wallH / 2, 0);
  group.add(body);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(r + 0.35, 2.8, 6), roofMat);
  roof.position.set(0, wallH + 1.4, 0);
  group.add(roof);

  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.7, 1.8, 6), slateMat);
  turret.position.set(0, wallH + 3.1, 0);
  group.add(turret);

  const cupola = createBaroqueCupola(0.8, 1.5, slateMat);
  cupola.position.set(0, wallH + 4.0, 0);
  group.add(cupola);

  const cross = createGoldenCross(0.8, woodMat);
  cross.position.set(0, wallH + 5.5, 0);
  group.add(cross);
}

function buildAutobusoveNadrazi(group, bounds, obb) {
  const len = obb ? obb.length * 0.96 : Math.max(18, Math.min(26, Math.max(bounds.width, bounds.depth) * 0.95));
  const depth = obb ? obb.thickness * 0.92 : Math.max(6.5, Math.min(9.5, Math.min(bounds.width, bounds.depth)));
  const wallH = 3.8;

  // Otočíme čelem k západu (-X) směrem k nástupištím a pohledu hráče
  const busGroup = new THREE.Group();
  busGroup.rotation.y = obb ? orientAngleToFront(obb.angle, -1, 0) : -Math.PI / 2;

  const blueWallMat = new THREE.MeshStandardMaterial({ color: 0x9ab8d8, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.35 });
  const signBlueMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4, metalness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    metalness: 0.2,
    transparent: true,
    opacity: 0.55
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
  const ledMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.8 });

  // 1. Hlavní světle modrá budova nádraží s pultovou plechovou střechou
  const body = new THREE.Mesh(new THREE.BoxGeometry(len, wallH, depth), blueWallMat);
  body.position.set(0, wallH / 2, 0);
  busGroup.add(body);

  // Šikmá plechová střecha
  const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 1.4, 0.35, depth + 2.2), roofMat);
  roof.position.set(0, wallH + 0.55, 0.4);
  roof.rotation.x = 0.09;
  busGroup.add(roof);

  // Modrý podstřešní pás s nápisem
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(len * 0.65, 0.65, 0.25), signBlueMat);
  fascia.position.set(-len * 0.12, wallH - 0.15, depth / 2 + 0.85);
  busGroup.add(fascia);

  // Prosklené výlohy a vstupní dveře na čelní straně (+Z v busGroup -> -X ve světě)
  for (let i = -2; i <= 2; i++) {
    const wx = i * (len * 0.18);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.5, 0.16), frameMat);
    frame.position.set(wx, 1.45, depth / 2 + 0.05);
    busGroup.add(frame);

    const pane = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.2, 0.2), glassMat);
    pane.position.set(wx, 1.45, depth / 2 + 0.06);
    busGroup.add(pane);
  }

  // 2. Přístřešky a informační panel (bez levitující asfaltové desky)

  // 3. Skleněné zastávkové přístřešky (u budovy i na protějším ostrůvku)
  const addShelter = (sx, sz, rotY = 0) => {
    const sg = new THREE.Group();
    sg.position.set(sx, 0, sz);
    sg.rotation.y = rotY;

    const sRoof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 2.1), darkSteelMat);
    sRoof.position.set(0, 2.55, 0);
    sRoof.rotation.x = 0.08;
    sg.add(sRoof);

    const sBack = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.35, 0.08), glassMat);
    sBack.position.set(0, 1.25, -0.85);
    sg.add(sBack);

    for (const px of [-3.1, 0, 3.1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.55, 0.12), darkSteelMat);
      post.position.set(px, 1.27, -0.85);
      sg.add(post);
    }
    busGroup.add(sg);
  };

  addShelter(-2.0, depth / 2 + 3.2, 0);
  addShelter(-1.5, depth / 2 + 16.5, Math.PI);

  // 4. Digitální LED tabule (hodiny / odjezdy) vpravo u nástupiště
  const ledX = len / 2 + 2.8;
  const ledZ = depth / 2 + 2.2;
  for (const px of [-0.6, 0.6]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.1, 0.12), darkSteelMat);
    p.position.set(ledX + px, 1.55, ledZ);
    busGroup.add(p);
  }
  const ledBox = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 0.18), darkSteelMat);
  ledBox.position.set(ledX, 2.85, ledZ);
  busGroup.add(ledBox);
  const ledFace = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.28, 0.2), ledMat);
  ledFace.position.set(ledX, 2.85, ledZ);
  busGroup.add(ledFace);

  // 5. Válcové cykloboxy vpravo od budovy
  for (let i = 0; i < 3; i++) {
    const locker = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 2.1, 12), frameMat);
    locker.rotation.z = Math.PI / 2;
    locker.position.set(len / 2 + 4.8 + i * 2.2, 0.85, 0.5);
    busGroup.add(locker);
  }

  group.add(busGroup);
}

function buildStaraZbrojnice(group, bounds, obb) {
  // Zachováme původní OSM půdorys way/358382939 (vytažený v mapLoader.js včetně stěn a ortofota)
  // a přidáme charakteristickou hasičskou věž na roh původního půdorysu
  const w = obb ? obb.thickness * 0.94 : Math.max(12, Math.min(18, bounds.width * 0.92));
  const d = obb ? obb.length * 0.94 : Math.max(9.5, Math.min(13, bounds.depth * 0.92));

  if (obb) {
    group.rotation.y = orientAngleToFront(obb.angle, 0, 1) + Math.PI / 2;
  }

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xded7c8, roughness: 0.82 });
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.9 });
  const louverMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.8 });

  // Vysoká hasičská věž (sušák na hadice) na rohu původního půdorysu
  const towerW = 3.2;
  const towerH = 14.5;
  const towerX = -w / 2 + towerW / 2;

  const tower = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH, towerW), wallMat);
  tower.position.set(towerX, towerH / 2, -d / 2 + towerW / 2);
  group.add(tower);

  const towerCap = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.5, 0.35, towerW + 0.5), plinthMat);
  towerCap.position.set(towerX, towerH + 0.17, -d / 2 + towerW / 2);
  group.add(towerCap);

  const siren = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.5, 10), plinthMat);
  siren.position.set(towerX, towerH + 0.6, -d / 2 + towerW / 2);
  group.add(siren);

  for (const ly of [3.5, 6.5, 9.5, 12.2]) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.8, 0.16), louverMat);
    louver.position.set(towerX, ly, -d / 2 - 0.05);
    group.add(louver);
  }
}

function buildNovaZbrojnice(group, bounds, obb) {
  const totalW = obb ? obb.length * 0.96 : Math.max(24, Math.min(34, Math.max(bounds.width, bounds.depth) * 0.92));
  const depth = obb ? obb.thickness * 0.92 : Math.max(10, Math.min(14, Math.min(bounds.width, bounds.depth)));

  if (obb) {
    // Garážová vrata (+Z) míří k jihozápadu (Kapinusova ulice)
    group.rotation.y = orientAngleToFront(obb.angle, -0.5, 0.86);
  }

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.78 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.35 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.25 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.3 });

  // 1. Pravá garážová hala se 3 černými vraty, bílým pruhem a červeným lemem
  const hallW = totalW * 0.56;
  const hallH = 6.2;
  const hallX = totalW * 0.22;

  const hallBody = new THREE.Mesh(new THREE.BoxGeometry(hallW, hallH, depth), wallMat);
  hallBody.position.set(hallX, hallH / 2, 0);
  group.add(hallBody);

  const hallRoof = createPitchedRoofPrism(hallW + 0.8, depth + 1.0, 2.8, true, roofMat);
  hallRoof.position.set(hallX, hallH, 0);
  group.add(hallRoof);

  // Červený vodorovný překlad a boční sloupy nad 3 garážovými stáními (+Z čelní strana)
  const frontZ = depth / 2 + 0.08;
  const redBeam = new THREE.Mesh(new THREE.BoxGeometry(hallW - 0.6, 0.55, 0.45), redMat);
  redBeam.position.set(hallX, 4.65, frontZ + 0.1);
  group.add(redBeam);

  // 3 černá garážová vrata s bílým pruhem a červeným spodním okrajem
  const bayStep = (hallW - 2.2) / 3;
  for (let i = 0; i < 3; i++) {
    const bx = hallX - bayStep + i * bayStep;
    const door = new THREE.Mesh(new THREE.BoxGeometry(bayStep - 0.85, 4.35, 0.2), doorMat);
    door.position.set(bx, 2.18, frontZ);
    group.add(door);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(bayStep - 0.85, 0.52, 0.24), whiteMat);
    stripe.position.set(bx, 1.05, frontZ);
    group.add(stripe);

    const bottomRed = new THREE.Mesh(new THREE.BoxGeometry(bayStep - 0.85, 0.22, 0.24), redMat);
    bottomRed.position.set(bx, 0.11, frontZ);
    group.add(bottomRed);
  }

  // 2. Levé administrativní křídlo s pásovými okny a červenými sloupky
  const officeW = totalW * 0.44;
  const officeH = 4.9;
  const officeX = -totalW * 0.28;

  const officeBody = new THREE.Mesh(new THREE.BoxGeometry(officeW, officeH, depth * 0.9), wallMat);
  officeBody.position.set(officeX, officeH / 2, 0);
  group.add(officeBody);

  const officeRoof = createPitchedRoofPrism(officeW + 0.8, depth * 0.9 + 1.2, 2.0, true, roofMat);
  officeRoof.position.set(officeX, officeH, 0);
  group.add(officeRoof);

  // Pásová okna v přízemí i pod střechou
  const offFrontZ = (depth * 0.9) / 2 + 0.06;
  const lowerWin = new THREE.Mesh(new THREE.BoxGeometry(officeW * 0.78, 0.75, 0.18), glassMat);
  lowerWin.position.set(officeX, 2.1, offFrontZ);
  group.add(lowerWin);

  const upperWin = new THREE.Mesh(new THREE.BoxGeometry(officeW * 0.72, 0.7, 0.18), glassMat);
  upperWin.position.set(officeX, 4.3, offFrontZ);
  group.add(upperWin);

  // Červené nosné sloupky pod přesahem střechy
  for (const cx of [-officeW * 0.42, -officeW * 0.05]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.6, 8), redMat);
    col.position.set(officeX + cx, 1.8, offFrontZ + 0.45);
    group.add(col);
  }

  // Malý červený boční přístavek vpravo
  const annex = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, depth * 0.65), redMat);
  annex.position.set(hallX + hallW / 2 + 1.2, 1.6, 0);
  group.add(annex);
}

function buildHotelOpera(group, bounds, obb) {
  const len = obb ? obb.length * 0.96 : Math.max(24, Math.min(36, bounds.width * 0.92));
  const depth = obb ? Math.min(20, obb.thickness * 0.92) : 16;

  if (obb) {
    // Čelní vstup hotelu Opera (+Z) míří k jihu (naproti ZŠ Otokara Březiny)
    group.rotation.y = orientAngleToFront(obb.angle, 0, 1);
  }

  const brownCladMat = new THREE.MeshStandardMaterial({ color: 0x5c382a, roughness: 0.78 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x452719, roughness: 0.85 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc2baa6, roughness: 0.88 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.35 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b2f2f, roughness: 0.5, metalness: 0.2 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });

  // Zachováme původní OSM půdorys way/113942423 (vytažený v mapLoader.js včetně střechy z ČÚZK ortofota)
  const hotelW = len * 0.92;
  const hotelH = 11.2;
  const hotelX = -len * 0.04;
  const frontZ = depth / 2 + 0.12;

  // Cihlový obklad přízemí vlevo a uprostřed (podle reálné fasády)
  const brickW = hotelW * 0.58;
  const brickClad = new THREE.Mesh(new THREE.BoxGeometry(brickW, 3.25, 0.22), brownCladMat);
  brickClad.position.set(hotelX - hotelW * 0.14, 1.625, frontZ);
  group.add(brickClad);

  // Krytá dřevěná zahrádka / pergola před cihlovou částí + nízká opěrná zídka
  const terraceW = hotelW * 0.44;
  const terraceX = hotelX - hotelW * 0.2;
  const terraceWall = new THREE.Mesh(new THREE.BoxGeometry(terraceW, 0.75, 2.2), stoneMat);
  terraceWall.position.set(terraceX, 0.375, frontZ + 1.15);
  group.add(terraceWall);

  const pergolaRoof = new THREE.Mesh(new THREE.BoxGeometry(terraceW + 0.2, 0.14, 2.35), woodMat);
  pergolaRoof.position.set(terraceX, 2.85, frontZ + 1.15);
  group.add(pergolaRoof);

  for (const px of [-terraceW * 0.45, -terraceW * 0.15, terraceW * 0.15, terraceW * 0.45]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.1, 0.12), woodMat);
    post.position.set(terraceX + px, 1.8, frontZ + 2.15);
    group.add(post);
  }

  // Pravý prosklený vstup se schodištěm a bílým poutačem HOTEL OPERA
  const entryX = hotelX + hotelW * 0.28;
  const entryW = hotelW * 0.28;

  const entryGlass = new THREE.Mesh(new THREE.BoxGeometry(entryW, 3.0, 0.18), glassMat);
  entryGlass.position.set(entryX, 1.5, frontZ);
  group.add(entryGlass);

  for (const mx of [-entryW * 0.48, -entryW * 0.16, entryW * 0.16, entryW * 0.48]) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.09, 3.05, 0.24), frameMat);
    mullion.position.set(entryX + mx, 1.52, frontZ + 0.02);
    group.add(mullion);
  }

  // Vstupní schody před proskleným vchodem
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(entryW * 0.9, 0.18, 0.45), stoneMat);
    step.position.set(entryX, 0.09 + s * 0.16, frontZ + 1.2 - s * 0.38);
    group.add(step);
  }

  // Poutač HOTEL OPERA nad vstupem
  const signCanvas = document.createElement('canvas');
  signCanvas.width = 512;
  signCanvas.height = 128;
  const sctx = signCanvas.getContext('2d');
  sctx.fillStyle = '#f8fafc';
  sctx.fillRect(0, 0, 512, 128);
  sctx.strokeStyle = '#cbd5e1';
  sctx.lineWidth = 6;
  sctx.strokeRect(4, 4, 504, 120);
  sctx.fillStyle = '#1e293b';
  sctx.font = 'bold 54px sans-serif';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';
  sctx.fillText('HOTEL OPERA', 256, 68);
  const signTex = new THREE.CanvasTexture(signCanvas);
  signTex.colorSpace = THREE.SRGBColorSpace;
  const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 });

  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(entryW * 1.06, 0.95, 0.3), [
    whiteMat,
    whiteMat,
    whiteMat,
    whiteMat,
    signMat,
    whiteMat
  ]);
  signBoard.position.set(entryX, 3.55, frontZ + 0.25);
  group.add(signBoard);

  // Horní atikové konzoly podél střešní římsy
  const bracketCount = 9;
  for (let i = 0; i < bracketCount; i++) {
    const bx = hotelX - hotelW * 0.44 + (i / (bracketCount - 1)) * (hotelW * 0.88);
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.22), stoneMat);
    bracket.position.set(bx, hotelH - 0.35, frontZ + 0.06);
    group.add(bracket);
  }
}

function buildOdRokyta(group, bounds, obb) {
  // Zachováme původní OSM půdorys way/358381165 (vytažený v mapLoader.js včetně střechy z ČÚZK ortofota)
  // a na jižní uliční hranu přisadíme charakteristickou čelní fasádu OD Rokytná (COOP)
  const coopW = obb ? obb.thickness * 0.92 : Math.max(20, Math.min(34, bounds.width * 0.92));
  const depth = obb ? obb.length : Math.max(24, Math.min(40, bounds.depth));
  const coopH = 8.6;

  if (obb) {
    group.rotation.y = orientAngleToFront(obb.angle, 0, 1) + Math.PI / 2;
  }

  const frontGroup = new THREE.Group();
  frontGroup.position.set(0, 0, depth / 2 + 0.35);
  group.add(frontGroup);

  const coopYellowMat = new THREE.MeshStandardMaterial({ color: 0xe2c06d, roughness: 0.75 });
  const brickMat = new THREE.MeshStandardMaterial({ color: 0x5c3a2e, roughness: 0.85 });
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xe59a45, roughness: 0.72 });
  const orangeSignMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.5 });
  const wallBaseMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.3 });

  // Prosklená výloha přízemí + bílá opěrná zídka parkoviště
  const coopShopWin = new THREE.Mesh(new THREE.BoxGeometry(coopW * 0.92, 2.5, 0.25), glassMat);
  coopShopWin.position.set(0, 1.75, -0.25);
  frontGroup.add(coopShopWin);

  const retainingWall = new THREE.Mesh(new THREE.BoxGeometry(coopW, 1.0, 0.45), wallBaseMat);
  retainingWall.position.set(0, 0.5, 1.2);
  frontGroup.add(retainingWall);

  // Horní cihelný pás + 6 předsazených béžovožlutých panelů
  const brickBack = new THREE.Mesh(new THREE.BoxGeometry(coopW, coopH - 3.6, 0.4), brickMat);
  brickBack.position.set(0, 3.6 + (coopH - 3.6) / 2, 0.05);
  frontGroup.add(brickBack);

  const panelCount = 6;
  const bayW = coopW / panelCount;
  for (let i = 0; i < panelCount; i++) {
    const px = -coopW / 2 + bayW * (i + 0.5);

    const panel = new THREE.Mesh(new THREE.BoxGeometry(bayW * 0.72, coopH - 3.7, 0.38), coopYellowMat);
    panel.position.set(px - bayW * 0.1, 3.6 + (coopH - 3.7) / 2, 0.35);
    frontGroup.add(panel);

    const vWin = new THREE.Mesh(new THREE.BoxGeometry(bayW * 0.2, 3.2, 0.25), glassMat);
    vWin.position.set(px + bayW * 0.36, 6.4, 0.25);
    frontGroup.add(vWin);

    const col = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.6, 0.55), pillarMat);
    col.position.set(px - bayW * 0.38, 1.8, 0.25);
    frontGroup.add(col);

    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 0.18), orangeSignMat);
    sign.position.set(px, 3.2, 0.28);
    frontGroup.add(sign);
  }
}

function buildZdravotniStredisko(group, bounds) {
  const w = Math.max(16, Math.min(24, bounds.width * 0.92));
  const d = Math.max(12, Math.min(18, bounds.depth * 0.92));
  const wallH = 9.2;

  const ochreMat = new THREE.MeshStandardMaterial({ color: 0xebb955, roughness: 0.76 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xfef9e7, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xb84528, roughness: 0.65 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), ochreMat);
  body.position.set(0, wallH / 2, 0);
  group.add(body);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.45, d + 0.5), trimMat);
  cornice.position.set(0, wallH, 0);
  group.add(cornice);

  const roof = createPitchedRoofPrism(w + 0.6, d + 0.6, 3.2, true, roofMat);
  roof.position.set(0, wallH, 0);
  group.add(roof);

  // Středová červená báň/štít viditelný z Komenského náměstí
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    roofMat
  );
  dome.position.set(0, wallH + 1.8, 0);
  group.add(dome);

  for (let i = -2; i <= 2; i++) {
    for (const wy of [2.6, 6.4]) {
      for (const zs of [-1, 1]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 0.2), winMat);
        win.position.set(i * (w * 0.17), wy, zs * (d / 2 + 0.05));
        group.add(win);
      }
    }
  }
}

function buildKapleJosef(group, bounds) {
  const w = Math.max(5.8, Math.min(8.2, bounds.width));
  const d = Math.max(6.8, Math.min(9.5, bounds.depth));
  const wallH = 4.6;
  const roofH = 2.8;

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf5eedc, roughness: 0.78 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xb84528, roughness: 0.65 });
  const turretMat = new THREE.MeshStandardMaterial({ color: 0x3b424c, roughness: 0.48, metalness: 0.3 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.78 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });

  // 1. Hlavní obdélníková loď kaple + sedlová střecha + barokní štít
  const naveD = d * 0.65;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, naveD), creamMat);
  body.position.set(0, wallH / 2, -d * 0.15);
  group.add(body);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.25, naveD + 0.35), roofMat);
  cornice.position.set(0, wallH, -d * 0.15);
  group.add(cornice);

  const roof = createPitchedRoofPrism(w + 0.4, naveD + 0.4, roofH, false, roofMat);
  roof.position.set(0, wallH + 0.1, -d * 0.15);
  group.add(roof);

  // Tvarovaný barokní štít na jižní straně + kamenný křížek na vrcholu
  const gableZ = -d * 0.15 + naveD / 2;
  const gable = createGableTriangle(w - 0.1, roofH + 0.4, creamMat);
  gable.position.set(0, wallH + 0.1, gableZ + 0.05);
  group.add(gable);

  const gableCross = createGoldenCross(0.9, stoneMat);
  gableCross.position.set(0, wallH + roofH + 0.45, gableZ);
  group.add(gableCross);

  // 2. Charakteristická půlkruhová vstupní předsíň (rotunda) vepředu (+Z)
  const vestR = w * 0.34;
  const vestH = 3.5;
  const vestZ = gableZ + vestR * 0.72;

  const vest = new THREE.Mesh(new THREE.CylinderGeometry(vestR, vestR, vestH, 18), whiteMat);
  vest.position.set(0, vestH / 2, vestZ);
  group.add(vest);

  const vestRoof = new THREE.Mesh(new THREE.ConeGeometry(vestR + 0.3, 1.8, 18), roofMat);
  vestRoof.position.set(0, vestH + 0.9, vestZ);
  group.add(vestRoof);

  // Kamenné ostění a dvoukřídlé tmavě hnědé dveře
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.35, 0.25), stoneMat);
  doorFrame.position.set(0, 1.18, vestZ + vestR - 0.02);
  group.add(doorFrame);

  const door = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.1, 0.28), woodMat);
  door.position.set(0, 1.05, vestZ + vestR);
  group.add(door);

  // 3. Tmavá oplechovaná zvonička nad kuželovou střechou předsíně + kříž
  const turretY = vestH + 1.3;
  const turretBase = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 1.0, 6), turretMat);
  turretBase.position.set(0, turretY + 0.5, vestZ);
  group.add(turretBase);

  const turretTop = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 1.1, 6), turretMat);
  turretTop.position.set(0, turretY + 1.55, vestZ);
  group.add(turretTop);

  const turretCap = createBaroqueCupola(0.7, 1.4, turretMat);
  turretCap.position.set(0, turretY + 2.1, vestZ);
  group.add(turretCap);

  const turretCross = createGoldenCross(0.75, turretMat);
  turretCross.position.set(0, turretY + 3.5, vestZ);
  group.add(turretCross);

  // 4. Kamenné schodiště před vchodem a křížek vlevo
  for (let s = 0; s < 4; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.42), stoneMat);
    step.position.set(0, 0.08 + (3 - s) * 0.14, vestZ + vestR + 0.4 + s * 0.4);
    group.add(step);
  }

  const ped = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.1, 0.55), stoneMat);
  ped.position.set(-vestR - 0.7, 0.55, vestZ + 0.3);
  group.add(ped);

  const sideCross = createGoldenCross(1.25, woodMat);
  sideCross.position.set(-vestR - 0.7, 1.1, vestZ + 0.3);
  group.add(sideCross);
}

function buildKRaji405(group, bounds, obb) {
  const w = obb ? obb.thickness * 0.98 : Math.max(10, Math.min(14, bounds.width * 0.94));
  const fullD = obb ? obb.length : Math.max(8, Math.min(12, bounds.depth * 0.94));
  const d = Math.min(10.5, fullD * 0.95);
  const wallH = 6.2;
  const roofH = 2.8;

  if (obb) {
    // Čelní fasáda (+Z) míří na sever (0, -1) přímo do ulice K Ráji
    group.rotation.y = orientAngleToFront(obb.angle + Math.PI / 2, 0, -1);
  }

  // Posuneme přední část k uliční čáře (+Z v lokálním prostoru, 0.35 m před OSM podklad proti Z-fightingu)
  const frontShiftZ = (fullD - d) / 2 + 0.35;
  const houseGroup = new THREE.Group();
  houseGroup.position.set(0, 0, frontShiftZ);
  group.add(houseGroup);

  const caramelMat = new THREE.MeshStandardMaterial({ color: 0xb5854b, roughness: 0.8 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 });
  const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x452719, roughness: 0.68 });
  const garageMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.7 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.25 });
  const skylightMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.2, metalness: 0.35 });

  // Hlavní dvoupatrový dům
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), caramelMat);
  body.position.set(0, wallH / 2, 0);
  houseGroup.add(body);

  // Tmavě hnědá sedlová střecha + 4 střešní okna
  const roof = createPitchedRoofPrism(w + 0.4, d + 0.5, roofH, true, darkRoofMat);
  roof.position.set(0, wallH, 0);
  houseGroup.add(roof);

  for (let i = 0; i < 4; i++) {
    const sx = -w * 0.32 + i * (w * 0.21);
    const sky = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 1.15), skylightMat);
    sky.position.set(sx, wallH + roofH * 0.52, d * 0.24);
    sky.rotation.x = 0.52;
    houseGroup.add(sky);
  }

  const frontZ = d / 2 + 0.04;

  // Přízemí: společný bílý rám pro garážová vrata a vstupní dveře vlevo + okno vpravo
  const portalFrame = new THREE.Mesh(new THREE.BoxGeometry(w * 0.48, 2.75, 0.16), whiteMat);
  portalFrame.position.set(-w * 0.16, 1.38, frontZ);
  houseGroup.add(portalFrame);

  const garageDoor = new THREE.Mesh(new THREE.BoxGeometry(w * 0.26, 2.1, 0.2), garageMat);
  garageDoor.position.set(-w * 0.24, 1.05, frontZ + 0.02);
  houseGroup.add(garageDoor);

  const entryDoor = new THREE.Mesh(new THREE.BoxGeometry(w * 0.12, 2.3, 0.2), winMat);
  entryDoor.position.set(-w * 0.02, 1.15, frontZ + 0.02);
  houseGroup.add(entryDoor);

  const addFramedWin = (wx, wy, ww, wh) => {
    const fr = new THREE.Mesh(new THREE.BoxGeometry(ww + 0.35, wh + 0.35, 0.14), whiteMat);
    fr.position.set(wx, wy, frontZ);
    houseGroup.add(fr);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(ww, wh, 0.18), winMat);
    gl.position.set(wx, wy, frontZ + 0.02);
    houseGroup.add(gl);
  };

  // Přízemí vpravo (3-dílné okno)
  addFramedWin(w * 0.26, 1.55, w * 0.22, 1.45);

  // Patro: velké okno vlevo, úzké uprostřed, velké vpravo
  addFramedWin(-w * 0.26, 4.35, w * 0.24, 1.5);
  addFramedWin(-w * 0.02, 4.35, w * 0.09, 1.45);
  addFramedWin(w * 0.26, 4.35, w * 0.22, 1.45);
}

/**
 * Vytvoří samostatný detailní 3D model zeleného kopce Hora Ebott přesně ve tvaru okruhu cesty (way/431553457 + way/431553458).
 */
export function createEbottHill(scene, terrain) {
  const loopWgs84 = [
    [15.883091, 49.100311],
    [15.883006, 49.100219],
    [15.882948, 49.100165],
    [15.882890, 49.100099],
    [15.882838, 49.100033],
    [15.882809, 49.100011],
    [15.882767, 49.099994],
    [15.882718, 49.100006],
    [15.882683, 49.100044],
    [15.882663, 49.100125],
    [15.882644, 49.100203],
    [15.882611, 49.100303],
    [15.882587, 49.100389],
    [15.882577, 49.100451],
    [15.882573, 49.100480],
    [15.882581, 49.100505],
    [15.882617, 49.100518],
    [15.882693, 49.100521],
    [15.882746, 49.100508],
    [15.882840, 49.100464],
    [15.882914, 49.100415],
    [15.882985, 49.100354],
    [15.883027, 49.100327]
  ];

  const worldPts = loopWgs84.map(([lon, lat]) => wgs84ToMeters(lon, lat));
  const pos = wgs84ToMeters(LANDMARK_LOCATIONS.ebott.lon, LANDMARK_LOCATIONS.ebott.lat);
  const baseY = terrain.getSurfaceHeight(pos.x, pos.z);
  const group = new THREE.Group();
  group.position.set(pos.x, baseY, pos.z);

  const localPts = worldPts.map((p) => ({ x: p.x - pos.x, z: p.z - pos.z }));
  const peakH = 5.8;

  // Vrstevnicový 3D kopec přesně usazený na skutečnou výšku terénu v každém bodě
  const rings = [
    { scale: 0.88, h: 0.12 },
    { scale: 0.72, h: peakH * 0.28 },
    { scale: 0.54, h: peakH * 0.58 },
    { scale: 0.34, h: peakH * 0.84 },
    { scale: 0.15, h: peakH }
  ];

  const positions = [];
  const indices = [];
  const n = localPts.length;
  const ringHeights = [];

  for (let ri = 0; ri < rings.length; ri++) {
    const r = rings[ri];
    const t = ri / (rings.length - 1);
    const rowY = [];
    for (const p of localPts) {
      const lx = p.x * r.scale;
      const lz = p.z * r.scale;
      const groundDelta = terrain.getSurfaceHeight(pos.x + lx, pos.z + lz) - baseY;
      // U paty kopce přesně sleduje terén, směrem k vrcholu plynule přechází do rovné koruny
      const vy = groundDelta * (1 - t) + r.h;
      positions.push(lx, vy, lz);
      rowY.push(vy);
    }
    ringHeights.push(rowY);
  }

  for (let ri = 0; ri < rings.length - 1; ri++) {
    const row0 = ri * n;
    const row1 = (ri + 1) * n;
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      indices.push(row0 + i, row0 + next, row1 + i);
      indices.push(row0 + next, row1 + next, row1 + i);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const hillMat = new THREE.MeshStandardMaterial({
    color: 0x2e7d32,
    roughness: 0.92,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const hillMesh = new THREE.Mesh(geo, hillMat);
  hillMesh.castShadow = true;
  hillMesh.receiveShadow = true;
  group.add(hillMesh);

  // Tmavý kráter na vrcholu + zelená koruna a stromy po svahu
  const holeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95 });
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 1.6, 0.45, 16), holeMat);
  hole.position.set(0, peakH - 0.12, 0);
  group.add(hole);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x1b5e20, roughness: 0.88 });

  for (let i = 0; i < 8; i++) {
    const idx = Math.floor((i / 8) * n);
    const pt = localPts[idx];
    const rx = pt.x * 0.56;
    const rz = pt.z * 0.56;
    const ry = ringHeights[2][idx];

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 2.2, 7), trunkMat);
    trunk.position.set(rx, ry + 1.0, rz);
    group.add(trunk);

    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.75, 1), crownMat);
    crown.position.set(rx, ry + 2.8, rz);
    group.add(crown);
  }

  scene.add(group);
  return { pos, baseY, peakH };
}

/**
 * Vytvoří dlažbu náměstí Míru, osmihrannou kašnu se stromy a lavičkami
 * a barokní sousoší Nejsvětější Trojice (morový sloup).
 */
export function createNamestiMiru(scene, terrain, collisionWorld = null) {
  const group = new THREE.Group();

  const makeCobblestoneTex = () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#736d65';
    ctx.fillRect(0, 0, 256, 256);

    const rows = 8;
    const cols = 8;
    const cellW = 256 / cols;
    const cellH = 256 / rows;
    const tones = ['#c7c1b6', '#b8b2a6', '#d1cbc0', '#aca69b', '#bfb9ad', '#c2bcb0'];

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cellW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const x = col * cellW + offset + 2;
        const y = r * cellH + 2;
        const w = cellW - 4;
        const h = cellH - 4;
        const idx = ((r * 7 + (col + 4) * 13) % tones.length + tones.length) % tones.length;
        ctx.fillStyle = tones[idx];
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 4);
        ctx.fill();

        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(x + 2, y + 1, w - 4, 3);
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        ctx.fillRect(x + 2, y + h - 3, w - 4, 2);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const stonePavingMat = new THREE.MeshStandardMaterial({
    map: makeCobblestoneTex(),
    color: 0xffffff,
    roughness: 0.9,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const graniteMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.78 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.15, metalness: 0.35 });
  const ochreMat = new THREE.MeshStandardMaterial({ color: 0xf4cf6b, roughness: 0.76 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfef9e7, roughness: 0.7 });
  const columnMat = new THREE.MeshStandardMaterial({ color: 0x785c48, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.3, metalness: 0.75 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.88 });
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.75 });

  // 1. Dlážděná plocha náměstí Míru z kočičích hlav až k obvodu okolních domů a ulic
  const p0 = { x: 101.0, z: 10.5 };
  const p1 = { x: 216.0, z: -38.5 };
  const p2 = wgs84ToMeters(15.89342, 49.09417);
  const p3 = wgs84ToMeters(15.89296, 49.09406);
  const gridN = 24;
  const plazaPositions = [];
  const plazaUvs = [];
  const plazaIndices = [];

  for (let iy = 0; iy <= gridN; iy++) {
    const v = iy / gridN;
    for (let ix = 0; ix <= gridN; ix++) {
      const u = ix / gridN;
      const vx = (1 - u) * (1 - v) * p0.x + u * (1 - v) * p1.x + u * v * p2.x + (1 - u) * v * p3.x;
      const vz = (1 - u) * (1 - v) * p0.z + u * (1 - v) * p1.z + u * v * p2.z + (1 - u) * v * p3.z;
      const vy = terrain.getSurfaceHeight(vx, vz) + 0.14;
      plazaPositions.push(vx, vy, vz);
      plazaUvs.push(vx * 0.42, vz * 0.42);
    }
  }
  for (let iy = 0; iy < gridN; iy++) {
    for (let ix = 0; ix < gridN; ix++) {
      const a = iy * (gridN + 1) + ix;
      const b = a + 1;
      const c = a + (gridN + 1);
      const d = c + 1;
      plazaIndices.push(a, c, b, b, c, d);
    }
  }

  const plazaGeo = new THREE.BufferGeometry();
  plazaGeo.setAttribute('position', new THREE.Float32BufferAttribute(plazaPositions, 3));
  plazaGeo.setAttribute('uv', new THREE.Float32BufferAttribute(plazaUvs, 2));
  plazaGeo.setIndex(plazaIndices);
  plazaGeo.computeVertexNormals();
  const plazaMesh = new THREE.Mesh(plazaGeo, stonePavingMat);
  plazaMesh.receiveShadow = true;
  plazaMesh.renderOrder = 1;
  group.add(plazaMesh);

  // 1b. Parkoviště na východní straně náměstí Míru – pouze bílé čáry přímo na kočičích hlavách
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });

  // Vodorovné parkovací čáry pro obě řady stání
  for (let z = -11.75; z <= 26.8; z += 5.5) {
    for (const lx of [197.0, 206.0]) {
      const lineGeo = new THREE.PlaneGeometry(4.4, 0.14);
      lineGeo.rotateX(-Math.PI / 2);
      const line = new THREE.Mesh(lineGeo, lineMat);
      line.position.set(lx, terrain.getSurfaceHeight(lx, z) + 0.17, z);
      line.renderOrder = 3;
      group.add(line);
    }
  }

  // Podélné vnější bílé čáry ohraničující parkovací zónu přímo na dlažbě
  for (const bx of [194.8, 208.2]) {
    const borderGeo = new THREE.PlaneGeometry(0.14, 38.5, 1, 14);
    borderGeo.rotateX(-Math.PI / 2);
    const bPos = borderGeo.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const bz = 7.5 + bPos.getZ(i);
      bPos.setY(i, terrain.getSurfaceHeight(bx, bz) + 0.17);
    }
    const border = new THREE.Mesh(borderGeo, lineMat);
    border.position.set(bx, 0, 7.5);
    border.renderOrder = 3;
    group.add(border);
  }

  // 2. Osmihranná kamenná kašna (přesně na místě way/1205163378) se 4 stromy a lavičkami
  const fountainPos = wgs84ToMeters(15.892989, 49.094367);
  const fy = terrain.getSurfaceHeight(fountainPos.x, fountainPos.z);

  const fWall = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 0.85, 8), graniteMat);
  fWall.position.set(fountainPos.x, fy + 0.425, fountainPos.z);
  fWall.castShadow = true;
  fWall.receiveShadow = true;
  group.add(fWall);

  const fWater = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.75, 0.88, 8), waterMat);
  fWater.position.set(fountainPos.x, fy + 0.45, fountainPos.z);
  group.add(fWater);

  const fPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 1.9, 8), graniteMat);
  fPillar.position.set(fountainPos.x, fy + 0.95, fountainPos.z);
  group.add(fPillar);

  if (collisionWorld) {
    const fPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      fPts.push({ x: fountainPos.x + Math.cos(a) * 3.4, z: fountainPos.z + Math.sin(a) * 3.4 });
    }
    collisionWorld.addBuilding({
      minX: fountainPos.x - 3.4,
      maxX: fountainPos.x + 3.4,
      minZ: fountainPos.z - 3.4,
      maxZ: fountainPos.z + 3.4,
      roofY: fy + 2.2,
      points: fPts
    });
  }

  for (const [dx, dz] of [[-5.2, -5.2], [5.2, -5.2], [-5.2, 5.2], [5.2, 5.2]]) {
    const tx = fountainPos.x + dx;
    const tz = fountainPos.z + dz;
    const ty = terrain.getSurfaceHeight(tx, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 2.8, 7), trunkMat);
    trunk.position.set(tx, ty + 1.4, tz);
    group.add(trunk);
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 1), crownMat);
    crown.position.set(tx, ty + 3.8, tz);
    crown.castShadow = true;
    group.add(crown);

    if (collisionWorld) {
      const r = 0.35;
      collisionWorld.addBuilding({ minX: tx - r, maxX: tx + r, minZ: tz - r, maxZ: tz + r, roofY: ty + 5.5 });
    }
  }

  for (const [bx, bz, rot] of [
    [-7.5, 0, Math.PI / 2],
    [7.5, 0, Math.PI / 2],
    [0, -7.5, 0],
    [0, 7.5, 0]
  ]) {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.5, 0.65), benchMat);
    bench.position.set(fountainPos.x + bx, fy + 0.35, fountainPos.z + bz);
    bench.rotation.y = rot;
    group.add(bench);

    if (collisionWorld) {
      const hw = rot === 0 ? 1.0 : 0.33;
      const hd = rot === 0 ? 0.33 : 1.0;
      const cxB = fountainPos.x + bx;
      const czB = fountainPos.z + bz;
      collisionWorld.addBuilding({ minX: cxB - hw, maxX: cxB + hw, minZ: czB - hd, maxZ: czB + hd, roofY: fy + 1.1 });
    }
  }

  // 3. Sousoší Nejsvětější Trojice (morový sloup se dvěma sloupy)
  const colPos = wgs84ToMeters(15.89242, 49.09434);
  const cy = terrain.getSurfaceHeight(colPos.x, colPos.z);
  if (collisionWorld) {
    collisionWorld.addBuilding({
      minX: colPos.x - 2.3,
      maxX: colPos.x + 2.3,
      minZ: colPos.z - 1.7,
      maxZ: colPos.z + 1.7,
      roofY: cy + 12.0
    });
  }
  const colGroup = new THREE.Group();
  colGroup.position.set(colPos.x, cy, colPos.z);

  // Spodní okrový barokní podstavec s bílými poli
  const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.4, 3.2), ochreMat);
  baseBlock.position.set(0, 1.2, 0);
  colGroup.add(baseBlock);

  const basePanel = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.7, 3.28), whiteMat);
  basePanel.position.set(0, 1.2, 0);
  colGroup.add(basePanel);

  // Střední sokl + 2 postranní sochy světců
  const midPed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.4, 1.8), ochreMat);
  midPed.position.set(0, 3.6, 0);
  colGroup.add(midPed);

  for (const sx of [-1.6, 1.6]) {
    const sidePed = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.1, 0.95), whiteMat);
    sidePed.position.set(sx, 2.95, 0);
    colGroup.add(sidePed);

    const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 1.6, 8), whiteMat);
    statue.position.set(sx, 4.3, 0);
    colGroup.add(statue);
  }

  // Dva vysoké hnědé korintské sloupy se zlatými hlavicemi
  for (const cx of [-0.52, 0.52]) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 6.2, 12), columnMat);
    shaft.position.set(cx, 7.9, 0);
    colGroup.add(shaft);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.28, 0.65, 10), goldMat);
    cap.position.set(cx, 11.2, 0);
    colGroup.add(cap);
  }

  // Vrcholové sousoší a zlatý kříž
  const cloud = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), whiteMat);
  cloud.position.set(0, 12.1, 0);
  cloud.scale.set(1.3, 0.85, 0.9);
  colGroup.add(cloud);

  const topCross = createGoldenCross(1.4, goldMat);
  topCross.position.set(0, 12.6, 0);
  colGroup.add(topCross);

  colGroup.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  group.add(colGroup);

  scene.add(group);
  return [plazaMesh];
}

/**
 * Postaví reklamní billboard Multifunkční sportovní haly na zelený trávník v zádech autobusového nádraží.
 */
export function createSportHallBillboard(scene, terrain, collisionWorld = null) {
  const bx = -58.5;
  const bz = -159.5;
  const by = terrain.getSurfaceHeight(bx, bz);
  const rotY = 0.45;

  const group = new THREE.Group();
  group.position.set(bx, by, bz);
  group.rotation.y = rotY;

  const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.65 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.55 });

  // Dvě ocelové nosné nohy zapuštěné do země
  const legH = 6.2; // 4.2 m nad zemí + 2.0 m do země
  for (const lx of [-4.1, 4.1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, legH, 10), steelMat);
    leg.position.set(lx, legH * 0.5 - 2.0, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    group.add(leg);

    if (collisionWorld) {
      const cos = Math.cos(rotY);
      const sin = Math.sin(rotY);
      const wx = bx + lx * cos;
      const wz = bz - lx * sin;
      collisionWorld.addBuilding({
        minX: wx - 0.3,
        maxX: wx + 0.3,
        minZ: wz - 0.3,
        maxZ: wz + 0.3,
        roofY: by + 10.6
      });
    }
  }

  // Ocelový rám tabule (poměr stran 16:9 odpovídá obrázku haly)
  const boardW = 11.2;
  const boardH = 6.3;
  const boardCy = 4.2 + boardH * 0.5;
  const backing = new THREE.Mesh(new THREE.BoxGeometry(boardW + 0.35, boardH + 0.35, 0.28), frameMat);
  backing.position.set(0, boardCy, 0);
  backing.castShadow = true;
  backing.receiveShadow = true;
  group.add(backing);

  const tex = new THREE.TextureLoader().load('./billboard-hala.jpg');
  tex.colorSpace = THREE.SRGBColorSpace;
  const posterMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: 0xffffff,
    emissiveMap: tex,
    emissiveIntensity: 0.35,
    roughness: 0.6,
    metalness: 0.04
  });
  const posterFront = new THREE.Mesh(new THREE.PlaneGeometry(boardW, boardH), posterMat);
  posterFront.position.set(0, boardCy, 0.16);
  group.add(posterFront);

  const posterBack = new THREE.Mesh(new THREE.PlaneGeometry(boardW, boardH), posterMat);
  posterBack.position.set(0, boardCy, -0.16);
  posterBack.rotation.y = Math.PI;
  group.add(posterBack);

  scene.add(group);
  return group;
}

/**
 * Vytvoří parkoviště pro osobní auta u hasičárny / autobusového nádraží (podél way/679064018)
 * a vrací asfaltový mesh i pozice parkovacích stání.
 */
export function createBusStationParking(scene, terrain) {
  const group = new THREE.Group();
  const cx = -121.25;
  const cz = -249.0;
  const ux = -33.5 / 45.0;
  const uz = -30.0 / 45.0;
  const nx = -uz;
  const nz = ux;

  const lotW = 15.5;
  const lotL = 42.0;

  const asphaltMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.9,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });

  // Asfaltová plocha rozdělená po mřížce přesně kopírující terén
  const lotGeo = new THREE.PlaneGeometry(lotW, lotL, 6, 16);
  lotGeo.rotateX(-Math.PI / 2);
  const pos = lotGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const lz = pos.getZ(i);
    const wx = cx + nx * lx + ux * lz;
    const wz = cz + nz * lx + uz * lz;
    pos.setXYZ(i, wx, terrain.getSurfaceHeight(wx, wz) + 0.21, wz);
  }
  lotGeo.computeVertexNormals();
  const lotMesh = new THREE.Mesh(lotGeo, asphaltMat);
  lotMesh.receiveShadow = true;
  lotMesh.renderOrder = 3;
  group.add(lotMesh);

  // Bílé čáry pro obě řady parkovacích stání
  const lineAngle = -Math.atan2(nz, nx);
  for (let t = -19.25; t <= 19.3; t += 5.5) {
    for (const sideOff of [-5.0, 5.0]) {
      const wx = cx + nx * sideOff + ux * t;
      const wz = cz + nz * sideOff + uz * t;
      const lineGeo = new THREE.PlaneGeometry(4.6, 0.14);
      lineGeo.rotateX(-Math.PI / 2);
      const line = new THREE.Mesh(lineGeo, lineMat);
      line.position.set(wx, terrain.getSurfaceHeight(wx, wz) + 0.23, wz);
      line.rotation.y = lineAngle;
      line.renderOrder = 4;
      group.add(line);
    }
  }

  // Krajní podélné bílé ohraničující čáry
  const axisAngle = -Math.atan2(uz, ux);
  for (const borderOff of [-7.4, 7.4]) {
    const bGeo = new THREE.PlaneGeometry(38.5, 0.14, 14, 1);
    bGeo.rotateX(-Math.PI / 2);
    const bPos = bGeo.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const along = bPos.getX(i);
      const wx = cx + nx * borderOff + ux * along;
      const wz = cz + nz * borderOff + uz * along;
      bPos.setXYZ(i, wx, terrain.getSurfaceHeight(wx, wz) + 0.23, wz);
    }
    const border = new THREE.Mesh(bGeo, lineMat);
    border.renderOrder = 4;
    group.add(border);
  }
  void axisAngle;

  // Souřadnice parkovacích stání pro zaparkovaná auta (čelem ke středové uličce)
  const slots = [];
  const headLeft = Math.atan2(nx, nz);
  const headRight = Math.atan2(-nx, -nz);
  for (let t = -16.5; t <= 16.6; t += 5.5) {
    slots.push({ x: cx + nx * -5.0 + ux * t, z: cz + nz * -5.0 + uz * t, h: headLeft });
    slots.push({ x: cx + nx * 5.0 + ux * t, z: cz + nz * 5.0 + uz * t, h: headRight });
  }

  scene.add(group);
  return { groundMesh: lotMesh, slots };
}

/**
 * Postaví 3 výdejní boxy (AlzaBox, Z-BOX, PPL Box) na tři strany prostranství u autobusového nádraží.
 */
export function createParcelBoxes(scene, terrain, collisionWorld = null) {
  const group = new THREE.Group();

  const makeBoxTex = (brand, mainHex, accentHex, textHex) => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = mainHex;
    ctx.fillRect(0, 0, 512, 256);

    // Horní pruh s názvem
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 512, 46);
    ctx.fillStyle = textHex;
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(brand, 256, 24);

    // Mřížka výdejních schránek
    const cols = 8;
    const rows = 4;
    const padX = 18;
    const startY = 58;
    const cellW = (512 - padX * 2) / cols;
    const cellH = (244 - startY) / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        if (col === 3 && (r === 1 || r === 2)) continue; // místo pro obrazovku
        const x = padX + col * cellW + 3;
        const y = startY + r * cellH + 3;
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x, y, cellW - 6, cellH - 6);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, cellW - 6, cellH - 6);
      }
    }

    // Dotykový ovládací panel uprostřed
    const px = padX + 3 * cellW + 4;
    const py = startY + cellH + 4;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(px, py, cellW - 8, cellH * 2 - 8);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(px + 6, py + 8, cellW - 20, cellH - 6);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  // Pozice na 3 stranách obdélníku chodníků naproti zastávkám (všechny čelem dovnitř ke středu plácku)
  const centerX = -91.8;
  const centerZ = -222.5;
  const boxes = [
    {
      x: -87.0,
      z: -230.6,
      rotY: Math.atan2(8.9, -11.6) + Math.PI, // vlevo od hráče čelem dovnitř
      brand: 'AlzaBox',
      main: '#15803d',
      accent: '#84cc16',
      text: '#0f172a',
      bodyColor: 0x166534
    },
    {
      x: -88.2,
      z: -219.2,
      rotY: Math.atan2(centerX - -88.2, centerZ - -219.2), // v čele před hráčem čelem k němu
      brand: 'GLS Box',
      main: '#0c236e',
      accent: '#f59e0b',
      text: '#0f172a',
      bodyColor: 0x0a1c59
    },
    {
      x: -99.5,
      z: -215.2,
      rotY: Math.atan2(centerX - -99.5, centerZ - -215.2), // napravo u pravého chodníku čelem dovnitř
      brand: 'Z-BOX',
      main: '#b91c1c',
      accent: '#f8fafc',
      text: '#b91c1c',
      bodyColor: 0x991b1b
    }
  ];

  const boxW = 5.0;
  const boxH = 2.25;
  const boxD = 0.78;

  for (const b of boxes) {
    const by = terrain.getSurfaceHeight(b.x, b.z);
    const bg = new THREE.Group();
    bg.position.set(b.x, by, b.z);
    bg.rotation.y = b.rotY;

    const bodyMat = new THREE.MeshStandardMaterial({ color: b.bodyColor, roughness: 0.55, metalness: 0.15 });
    const frontMat = new THREE.MeshStandardMaterial({
      map: makeBoxTex(b.brand, b.main, b.accent, b.text),
      roughness: 0.5,
      metalness: 0.1
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH + 0.5, boxD), bodyMat);
    body.position.set(0, boxH * 0.5 - 0.25, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    bg.add(body);

    const front = new THREE.Mesh(new THREE.PlaneGeometry(boxW - 0.08, boxH - 0.08), frontMat);
    front.position.set(0, boxH * 0.5, boxD * 0.5 + 0.015);
    bg.add(front);

    // Malý horní kšilt
    const roof = new THREE.Mesh(new THREE.BoxGeometry(boxW + 0.16, 0.08, boxD + 0.25), bodyMat);
    roof.position.set(0, boxH + 0.04, 0.06);
    roof.castShadow = true;
    bg.add(roof);

    group.add(bg);

    if (collisionWorld) {
      const cos = Math.cos(b.rotY);
      const sin = Math.sin(b.rotY);
      const hw = boxW * 0.5;
      const hd = boxD * 0.5;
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
        roofY: by + boxH + 0.1,
        points: pts
      });
    }
  }

  scene.add(group);
  return group;
}



/**
 * Přidá 4 autobusové zastávky (skleněné přístřešky s lavičkou) do prostoru autobusového nádraží.
 */
export function createBusStops(scene, terrain, collisionWorld = null) {
  const group = new THREE.Group();
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    metalness: 0.2,
    transparent: true,
    opacity: 0.55
  });
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.75 });

  // Pozice a natočení 4 zastávek podél smyčky a chodníku u autobusového nádraží
  const stops = [
    { x: -63.0, z: -211.5, rotY: -2.17 },  // u chodníku před budovou vedle nádraží (v rovině s pravou zastávkou)
    { x: -76.8, z: -222.0, rotY: 1.15 },   // vlevo od hráče podél smyčky
    { x: -80.2, z: -235.5, rotY: 2.35 },   // vpravo od hráče (1. zastávka)
    { x: -92.5, z: -246.8, rotY: 2.35 }    // vpravo od hráče (2. zastávka)
  ];

  for (const st of stops) {
    const sy = terrain.getSurfaceHeight(st.x, st.z);
    const sg = new THREE.Group();
    sg.position.set(st.x, sy, st.z);
    sg.rotation.y = st.rotY;

    const sRoof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 2.1), darkSteelMat);
    sRoof.position.set(0, 2.55, 0);
    sRoof.rotation.x = 0.08;
    sRoof.castShadow = true;
    sg.add(sRoof);

    const sBack = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.35, 0.08), glassMat);
    sBack.position.set(0, 1.25, -0.85);
    sg.add(sBack);

    const bench = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 0.45), benchMat);
    bench.position.set(0, 0.48, -0.45);
    sg.add(bench);

    for (const px of [-3.1, 0, 3.1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.75, 0.12), darkSteelMat);
      post.position.set(px, 1.25, -0.85);
      post.castShadow = true;
      sg.add(post);
    }

    group.add(sg);

    if (collisionWorld) {
      const cos = Math.cos(st.rotY);
      const sin = Math.sin(st.rotY);
      const hw = 3.25;
      const hd = 0.25;
      const pts = [
        [-hw, -0.85 - hd],
        [hw, -0.85 - hd],
        [hw, -0.85 + hd],
        [-hw, -0.85 + hd]
      ].map(([lx, lz]) => ({
        x: st.x + lx * cos + lz * sin,
        z: st.z - lx * sin + lz * cos
      }));
      const xs = pts.map((p) => p.x);
      const zs = pts.map((p) => p.z);
      collisionWorld.addBuilding({
        minX: Math.min(...xs),
        maxX: Math.max(...xs),
        minZ: Math.min(...zs),
        maxZ: Math.max(...zs),
        roofY: sy + 2.7,
        points: pts
      });
    }
  }

  scene.add(group);
  return group;
}



/**
 * Vytvoří samostatnou scénu barokního interiéru kostela sv. Markéty
 * (bez kolize se sousedním zámkem, s vlastním osvětlením, freskami, lavicemi a oltářem).
 */
export function createKostelInteriorScene() {
  const intScene = new THREE.Scene();
  const indoorCollisionWorld = new CollisionWorld(8);
  intScene.background = new THREE.Color(0x231a16);
  intScene.fog = new THREE.FogExp2(0x2b201b, 0.008);

  const hemi = new THREE.HemisphereLight(0xfffbeb, 0x78553a, 1.5);
  intScene.add(hemi);

  const dir = new THREE.DirectionalLight(0xfff7ed, 0.85);
  dir.position.set(-8, 24, 6);
  intScene.add(dir);

  const rx = 16;
  const rz = 14;
  const naveH = 15;
  const drumH = 5.5;

  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf5ebd6, roughness: 0.72, side: THREE.DoubleSide });
  const ochreMat = new THREE.MeshStandardMaterial({ color: 0xd9a043, roughness: 0.65 });
  const marblePilMat = new THREE.MeshStandardMaterial({ color: 0xb98374, roughness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.8 });
  const redCarpetMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.88 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.75 });
  const whiteStatueMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  const altarpieceMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.55 });
  const windowGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });

  // Šachovnicová mramorová podlaha
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 256;
  floorCanvas.height = 256;
  const flctx = floorCanvas.getContext('2d');
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      flctx.fillStyle = (x + y) % 2 === 0 ? '#f5ebe0' : '#8c4a32';
      flctx.fillRect(x * 64, y * 64, 64, 64);
    }
  }
  const floorTex = new THREE.CanvasTexture(floorCanvas);
  floorTex.wrapS = THREE.RepeatWrapping;
  floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.colorSpace = THREE.SRGBColorSpace;
  floorTex.repeat.set(14, 14);
  const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.42 });

  const naveFloor = new THREE.Mesh(new THREE.CylinderGeometry(rx + 0.5, rx + 0.5, 0.2, 32), floorMat);
  naveFloor.scale.set(1, 1, rz / rx);
  naveFloor.position.set(0, -0.1, 0);
  intScene.add(naveFloor);

  const apseW = 12;
  const apseD = 12;
  const apseX = rx + apseW * 0.42;
  const apseFloor = new THREE.Mesh(new THREE.BoxGeometry(apseW, 0.2, apseD), floorMat);
  apseFloor.position.set(apseX, -0.1, 0);
  intScene.add(apseFloor);

  // Vnitřní barokní stěna lodi (mramorové pilastry + horní freskový pás)
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = 512;
  wallCanvas.height = 256;
  const wctx = wallCanvas.getContext('2d');
  wctx.fillStyle = '#eadcc8';
  wctx.fillRect(0, 0, 512, 256);
  const fGrad = wctx.createLinearGradient(0, 0, 0, 74);
  fGrad.addColorStop(0, '#c29b70');
  fGrad.addColorStop(0.5, '#9f7b65');
  fGrad.addColorStop(1, '#dec9ab');
  wctx.fillStyle = fGrad;
  wctx.fillRect(0, 0, 512, 74);
  for (let i = 0; i < 4; i++) {
    const bx = i * 128;
    wctx.fillStyle = '#b98374';
    wctx.fillRect(bx + 6, 74, 24, 182);
    wctx.fillStyle = '#d4af37';
    wctx.fillRect(bx + 4, 74, 28, 12);
    wctx.fillStyle = '#6b4f3b';
    wctx.fillRect(bx + 48, 114, 54, 92);
  }
  const wallTex = new THREE.CanvasTexture(wallCanvas);
  wallTex.wrapS = THREE.RepeatWrapping;
  wallTex.colorSpace = THREE.SRGBColorSpace;
  wallTex.repeat.set(3, 1);
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.7, side: THREE.BackSide });

  // Východní strana (+X, theta = PI/2) zůstává otevřená do presbytáře k hlavnímu oltáři
  const apseGap = 0.42;
  const innerNave = new THREE.Mesh(
    new THREE.CylinderGeometry(rx, rx, naveH, 32, 1, true, Math.PI / 2 + apseGap, Math.PI * 2 - apseGap * 2),
    wallMat
  );
  innerNave.scale.set(1, 1, rz / rx);
  innerNave.position.set(0, naveH / 2, 0);
  intScene.add(innerNave);

  // Zlacená římsa pod tamburem
  const cornice = new THREE.Mesh(new THREE.CylinderGeometry(rx * 0.85, rx, 0.9, 32, 1, true), ochreMat);
  cornice.material = new THREE.MeshStandardMaterial({ color: 0xd9a043, roughness: 0.6, side: THREE.DoubleSide });
  cornice.scale.set(1, 1, rz / rx);
  cornice.position.set(0, naveH, 0);
  intScene.add(cornice);

  // Tambur s prosvětlenými okny
  const drumRx = rx * 0.84;
  const drumRz = rz * 0.84;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(drumRx, drumRx, drumH, 32, 1, true), creamMat);
  drum.scale.set(1, 1, drumRz / drumRx);
  drum.position.set(0, naveH + drumH / 2, 0);
  intScene.add(drum);

  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const dWin = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.2, 0.25), windowGlowMat);
    dWin.position.set(Math.cos(a) * (drumRx - 0.15), naveH + drumH / 2, Math.sin(a) * (drumRz - 0.15));
    dWin.rotation.y = -a + Math.PI / 2;
    intScene.add(dWin);
  }

  // Fresková kopule
  const frescoCanvas = document.createElement('canvas');
  frescoCanvas.width = 512;
  frescoCanvas.height = 512;
  const fctx = frescoCanvas.getContext('2d');
  const radGrad = fctx.createRadialGradient(256, 256, 28, 256, 256, 256);
  radGrad.addColorStop(0, '#fef3c7');
  radGrad.addColorStop(0.35, '#e6b87d');
  radGrad.addColorStop(0.7, '#9c6b4e');
  radGrad.addColorStop(1, '#6b4c3b');
  fctx.fillStyle = radGrad;
  fctx.fillRect(0, 0, 512, 512);
  fctx.strokeStyle = 'rgba(250, 204, 21, 0.5)';
  fctx.lineWidth = 6;
  for (let r = 80; r <= 230; r += 50) {
    fctx.beginPath();
    fctx.arc(256, 256, r, 0, Math.PI * 2);
    fctx.stroke();
  }
  const frescoTex = new THREE.CanvasTexture(frescoCanvas);
  frescoTex.colorSpace = THREE.SRGBColorSpace;
  const domeMat = new THREE.MeshStandardMaterial({ map: frescoTex, roughness: 0.65, side: THREE.BackSide });
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(drumRx, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat
  );
  dome.scale.set(1, 0.85, drumRz / drumRx);
  dome.position.set(0, naveH + drumH, 0);
  intScene.add(dome);

  // Pilastry se zlacenými hlavicemi
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    if (Math.abs(Math.sin(a)) < 0.25) continue;
    const px = Math.cos(a) * (rx - 0.7);
    const pz = Math.sin(a) * (rz - 0.7);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(1.1, naveH, 0.9), marblePilMat);
    pil.position.set(px, naveH / 2, pz);
    pil.rotation.y = -a + Math.PI / 2;
    intScene.add(pil);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.9, 1.15), goldMat);
    cap.position.set(px, naveH - 0.5, pz);
    cap.rotation.y = -a + Math.PI / 2;
    intScene.add(cap);
  }

  // Červený koberec + dřevěné lavice
  const carpet = new THREE.Mesh(new THREE.BoxGeometry(rx * 2.15, 0.04, 2.3), redCarpetMat);
  carpet.position.set(2.5, 0.02, 0);
  intScene.add(carpet);

  for (const rowSide of [-1, 1]) {
    for (let b = 0; b < 7; b++) {
      const bx = -rx * 0.55 + b * 2.2;
      const bz = rowSide * 3.5;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 4.0), darkWoodMat);
      seat.position.set(bx, 0.28, bz);
      intScene.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 4.0), darkWoodMat);
      back.position.set(bx - 0.28, 0.55, bz);
      intScene.add(back);

      indoorCollisionWorld.addBuilding({
        minX: bx - 0.38,
        maxX: bx + 0.34,
        minZ: bz - 2.0,
        maxZ: bz + 2.0,
        roofY: 0.65
      });
    }
  }

  // Zlacená kazatelna vlevo u presbytáře (s podstavcem a stříškou)
  const pulpitX = rx * 0.72;
  const pulpitZ = -rz * 0.48;
  const pulpitPost = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 3.0, 8), marblePilMat);
  pulpitPost.position.set(pulpitX, 1.5, pulpitZ);
  intScene.add(pulpitPost);
  indoorCollisionWorld.addBuilding({
    minX: pulpitX - 0.45,
    maxX: pulpitX + 0.45,
    minZ: pulpitZ - 0.45,
    maxZ: pulpitZ + 0.45,
    roofY: 3.0
  });

  const pulpit = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.65, 2.1, 8), goldMat);
  pulpit.position.set(pulpitX, 3.8, pulpitZ);
  intScene.add(pulpit);

  const pulpitCanopy = new THREE.Mesh(new THREE.ConeGeometry(1.25, 1.1, 8), goldMat);
  pulpitCanopy.position.set(pulpitX, 6.4, pulpitZ);
  intScene.add(pulpitCanopy);

  // Presbytář + hlavní oltář na východní straně (+X)
  const apseBack = new THREE.Mesh(new THREE.BoxGeometry(0.6, naveH, apseD), creamMat);
  apseBack.position.set(apseX + apseW / 2, naveH / 2, 0);
  intScene.add(apseBack);
  for (const side of [-1, 1]) {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(apseW, naveH, 0.6), creamMat);
    sideWall.position.set(apseX, naveH / 2, side * (apseD / 2));
    intScene.add(sideWall);
  }
  const apseCeiling = new THREE.Mesh(new THREE.BoxGeometry(apseW, 0.4, apseD), creamMat);
  apseCeiling.position.set(apseX, naveH, 0);
  intScene.add(apseCeiling);

  const sanctuaryStep = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.45, apseD * 0.78), redCarpetMat);
  sanctuaryStep.position.set(apseX + 1.4, 0.225, 0);
  intScene.add(sanctuaryStep);

  const altarTable = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.25, 3.8), whiteStatueMat);
  altarTable.position.set(apseX + 2.6, 1.05, 0);
  intScene.add(altarTable);
  indoorCollisionWorld.addBuilding({
    minX: apseX + 1.85,
    maxX: apseX + 3.35,
    minZ: -1.9,
    maxZ: 1.9,
    roofY: 1.7
  });

  const tabernacle = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.9, 1.2), goldMat);
  tabernacle.position.set(apseX + 3.4, 2.3, 0);
  intScene.add(tabernacle);

  const altarpieceFrame = new THREE.Mesh(new THREE.BoxGeometry(0.5, 9.8, 5.2), goldMat);
  altarpieceFrame.position.set(apseX + apseW / 2 - 0.55, 6.4, 0);
  intScene.add(altarpieceFrame);

  const altarpiecePainting = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.8, 4.3), altarpieceMat);
  altarpiecePainting.position.set(apseX + apseW / 2 - 0.6, 6.4, 0);
  intScene.add(altarpiecePainting);

  for (const sSide of [-1, 1]) {
    const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.48, 2.8, 8), whiteStatueMat);
    statue.position.set(apseX + 4.0, 3.2, sSide * 3.2);
    intScene.add(statue);
  }

  // Vstupní dveře na západní straně (-X) pro orientaci při odchodu
  const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.4, 3.0), darkWoodMat);
  exitDoor.position.set(-rx + 0.25, 2.2, 0);
  intScene.add(exitDoor);

  // Teplá světla interiéru
  const naveLight = new THREE.PointLight(0xffe4b5, 2.8, 50, 1.0);
  naveLight.position.set(0, 13, 0);
  intScene.add(naveLight);

  const altarLight = new THREE.PointLight(0xffedd5, 3.0, 36, 1.0);
  altarLight.position.set(apseX, 8, 0);
  intScene.add(altarLight);

  return {
    scene: intScene,
    spawnPos: new THREE.Vector3(-11.5, 0, 0),
    collisionWorld: indoorCollisionWorld,
    rx,
    rz
  };
}

/**
 * Sportovní areál Jaroměřice nad Rokytnou (atletický ovál, fotbalové hřiště a hřiště u Legionářské).
 */
export function createSportovniAreal(scene, terrain, collisionWorld = null) {
  const group = new THREE.Group();

  // Posunuto do volného zeleného prostoru mimo silnici
  const cx = -356.0;
  const cz = 9.5;
  const pitchL = 104.97;
  const pitchW = 59.22;
  const ang = 0.625875;
  const cosA = Math.cos(ang);
  const sinA = Math.sin(ang);

  const toWorld = (lx, lz) => ({
    x: cx + lx * cosA - lz * sinA,
    z: cz + lx * sinA + lz * cosA
  });

  const halfL = pitchL / 2; // 52.485
  const rIn = pitchW / 2 + 1.2; // 30.81
  const rOut = rIn + 6.8; // 37.61

  // 1. Tartanová běžecká dráha s bílými pruhy
  const trackCanvas = document.createElement('canvas');
  trackCanvas.width = 512;
  trackCanvas.height = 128;
  const tctx = trackCanvas.getContext('2d');
  tctx.fillStyle = '#a63a2b';
  tctx.fillRect(0, 0, 512, 128);
  tctx.fillStyle = 'rgba(255,255,255,0.82)';
  for (let lane = 0; lane <= 6; lane++) {
    const y = Math.round((lane / 6) * 124) + 1;
    tctx.fillRect(0, y, 512, lane === 0 || lane === 6 ? 3 : 2);
  }
  const trackTex = new THREE.CanvasTexture(trackCanvas);
  trackTex.wrapS = THREE.RepeatWrapping;
  trackTex.repeat.set(16, 1);
  trackTex.colorSpace = THREE.SRGBColorSpace;

  const trackMat = new THREE.MeshStandardMaterial({
    map: trackTex,
    roughness: 0.88,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  // Vygenerujeme plynulý uzavřený stadionový pás po obvodu dráhy (přizpůsobený terénu)
  const perimeterPts = [];
  const straightSegs = 12;
  const arcSegs = 24;
  // Horní rovinka (+Z)
  for (let i = 0; i < straightSegs; i++) {
    const lx = -halfL + (i / straightSegs) * pitchL;
    perimeterPts.push({ cx: lx, cz: 0, nx: 0, nz: 1, u: i / straightSegs });
  }
  // Pravý oblouk (+X)
  for (let i = 0; i < arcSegs; i++) {
    const a = Math.PI / 2 - (i / arcSegs) * Math.PI;
    perimeterPts.push({ cx: halfL, cz: 0, nx: Math.cos(a), nz: Math.sin(a), u: 1 + i / arcSegs });
  }
  // Dolní rovinka (-Z)
  for (let i = 0; i < straightSegs; i++) {
    const lx = halfL - (i / straightSegs) * pitchL;
    perimeterPts.push({ cx: lx, cz: 0, nx: 0, nz: -1, u: 2 + i / straightSegs });
  }
  // Levý oblouk (-X)
  for (let i = 0; i < arcSegs; i++) {
    const a = -Math.PI / 2 - (i / arcSegs) * Math.PI;
    perimeterPts.push({ cx: -halfL, cz: 0, nx: Math.cos(a), nz: Math.sin(a), u: 3 + i / arcSegs });
  }

  const nP = perimeterPts.length;
  const trackPos = [];
  const trackUv = [];
  const trackIdx = [];
  for (let i = 0; i <= nP; i++) {
    const pt = perimeterPts[i % nP];
    const uVal = i === nP ? 4 : pt.u;
    const inW = toWorld(pt.cx + pt.nx * rIn, pt.cz + pt.nz * rIn);
    const outW = toWorld(pt.cx + pt.nx * rOut, pt.cz + pt.nz * rOut);
    trackPos.push(inW.x, terrain.getSurfaceHeight(inW.x, inW.z) + 0.14, inW.z);
    trackPos.push(outW.x, terrain.getSurfaceHeight(outW.x, outW.z) + 0.14, outW.z);
    trackUv.push(uVal, 0, uVal, 1);
  }
  for (let i = 0; i < nP; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    trackIdx.push(a, b, c, b, d, c);
  }
  const trackGeo = new THREE.BufferGeometry();
  trackGeo.setAttribute('position', new THREE.Float32BufferAttribute(trackPos, 3));
  trackGeo.setAttribute('uv', new THREE.Float32BufferAttribute(trackUv, 2));
  trackGeo.setIndex(trackIdx);
  trackGeo.computeVertexNormals();
  const trackMesh = new THREE.Mesh(trackGeo, trackMat);
  trackMesh.receiveShadow = true;
  trackMesh.renderOrder = 2;
  group.add(trackMesh);

  // 2. Šedomodré půlkruhové sektory za brankami
  const dZoneMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.9,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  for (const side of [-1, 1]) {
    const dPos = [];
    const dIdx = [];
    const radialRings = 6;
    for (let rIdx = 0; rIdx <= radialRings; rIdx++) {
      const r = (rIdx / radialRings) * rIn;
      for (let i = 0; i <= arcSegs; i++) {
        const a = side === 1
          ? -Math.PI / 2 + (i / arcSegs) * Math.PI
          : Math.PI / 2 + (i / arcSegs) * Math.PI;
        const pW = toWorld(side * halfL + Math.cos(a) * r, Math.sin(a) * r);
        dPos.push(pW.x, terrain.getSurfaceHeight(pW.x, pW.z) + 0.16, pW.z);
      }
    }
    const ringStride = arcSegs + 1;
    for (let rIdx = 0; rIdx < radialRings; rIdx++) {
      for (let i = 0; i < arcSegs; i++) {
        const a = rIdx * ringStride + i;
        const b = a + 1;
        const c = a + ringStride;
        const d = c + 1;
        dIdx.push(a, b, c, b, d, c);
      }
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.Float32BufferAttribute(dPos, 3));
    dGeo.setIndex(dIdx);
    dGeo.computeVertexNormals();
    const dMesh = new THREE.Mesh(dGeo, dZoneMat);
    dMesh.receiveShadow = true;
    dMesh.renderOrder = 3;
    group.add(dMesh);
  }

  // 3. Fotbalové hřiště uvnitř oválu s pruhy trávy a bílým lajnováním
  const pitchCanvas = document.createElement('canvas');
  pitchCanvas.width = 1024;
  pitchCanvas.height = 512;
  const pctx = pitchCanvas.getContext('2d');
  for (let i = 0; i < 16; i++) {
    pctx.fillStyle = i % 2 === 0 ? '#3f7d3a' : '#4a8b44';
    pctx.fillRect(i * 64, 0, 64, 512);
  }
  pctx.strokeStyle = 'rgba(255,255,255,0.92)';
  pctx.lineWidth = 5;
  const m = 18;
  pctx.strokeRect(m, m, 1024 - m * 2, 512 - m * 2);
  // Středová čára a kruh
  pctx.beginPath();
  pctx.moveTo(512, m);
  pctx.lineTo(512, 512 - m);
  pctx.stroke();
  pctx.beginPath();
  pctx.arc(512, 256, 72, 0, Math.PI * 2);
  pctx.stroke();
  pctx.fillStyle = '#ffffff';
  pctx.beginPath();
  pctx.arc(512, 256, 6, 0, Math.PI * 2);
  pctx.fill();
  // Pokutová území a malá vápna
  for (const s of [-1, 1]) {
    const xBase = s === -1 ? m : 1024 - m;
    pctx.strokeRect(s === -1 ? xBase : xBase - 145, 256 - 140, 145, 280);
    pctx.strokeRect(s === -1 ? xBase : xBase - 52, 256 - 68, 52, 136);
    pctx.beginPath();
    pctx.arc(xBase - s * 98, 256, 56, s === -1 ? -0.65 : Math.PI - 0.65, s === -1 ? 0.65 : Math.PI + 0.65);
    pctx.stroke();
  }
  const pitchTex = new THREE.CanvasTexture(pitchCanvas);
  pitchTex.colorSpace = THREE.SRGBColorSpace;
  const pitchMat = new THREE.MeshStandardMaterial({
    map: pitchTex,
    roughness: 0.9,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });

  const pitchGeo = new THREE.PlaneGeometry(pitchL, pitchW, 16, 10);
  pitchGeo.rotateX(-Math.PI / 2);
  const pPos = pitchGeo.attributes.position;
  for (let i = 0; i < pPos.count; i++) {
    const lx = pPos.getX(i);
    const lz = pPos.getZ(i);
    const wPos = toWorld(lx, lz);
    pPos.setXYZ(i, wPos.x, terrain.getSurfaceHeight(wPos.x, wPos.z) + 0.19, wPos.z);
  }
  pitchGeo.computeVertexNormals();
  const pitchMesh = new THREE.Mesh(pitchGeo, pitchMat);
  pitchMesh.receiveShadow = true;
  pitchMesh.renderOrder = 4;
  group.add(pitchMesh);

  // 4. Fotbalové branky na obou koncích hřiště
  const goalMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
  const netMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  for (const side of [-1, 1]) {
    const gw = 7.32;
    const gh = 2.44;
    const gd = 1.6;
    const gPos = toWorld(side * (halfL - 0.6), 0);
    const gy = terrain.getSurfaceHeight(gPos.x, gPos.z) + 0.19;
    const goalGroup = new THREE.Group();
    goalGroup.position.set(gPos.x, gy, gPos.z);
    goalGroup.rotation.y = -ang + (side === 1 ? 0 : Math.PI);

    for (const ps of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, gh, 8), goalMat);
      post.position.set(0, gh / 2, ps * (gw / 2));
      goalGroup.add(post);
    }
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, gw + 0.16, 8), goalMat);
    crossbar.rotation.x = Math.PI / 2;
    crossbar.position.set(0, gh, 0);
    goalGroup.add(crossbar);

    const netBack = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), netMat);
    netBack.rotation.y = Math.PI / 2;
    netBack.position.set(gd, gh / 2, 0);
    goalGroup.add(netBack);
    group.add(goalGroup);
  }

  // 5. Dětské hřiště v trojúhelníku na jihozápadní straně u Legionářské
  const playPadMat = new THREE.MeshStandardMaterial({
    color: 0xd6c7a9,
    roughness: 0.92,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const playRingMat = new THREE.MeshStandardMaterial({
    color: 0xe7dcc3,
    roughness: 0.9,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const triLocal = [
    [-108, -10],
    [-91, -18],
    [-94, 14]
  ];
  const triShape = new THREE.Shape();
  triLocal.forEach(([lx, lz], idx) => {
    const wp = toWorld(lx, lz);
    if (idx === 0) triShape.moveTo(wp.x, -wp.z);
    else triShape.lineTo(wp.x, -wp.z);
  });
  triShape.closePath();
  const triGeo = new THREE.ShapeGeometry(triShape);
  triGeo.rotateX(-Math.PI / 2);
  const triPos = triGeo.attributes.position;
  for (let i = 0; i < triPos.count; i++) {
    triPos.setY(i, terrain.getSurfaceHeight(triPos.getX(i), triPos.getZ(i)) + 0.06);
  }
  triGeo.computeVertexNormals();
  const triMesh = new THREE.Mesh(triGeo, playPadMat);
  triMesh.receiveShadow = true;
  group.add(triMesh);

  for (const [lx, lz, rad] of [[-98, -6, 3.6], [-96, 3, 4.4]]) {
    const wp = toWorld(lx, lz);
    const ringGeo = new THREE.CircleGeometry(rad, 20);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMesh = new THREE.Mesh(ringGeo, playRingMat);
    ringMesh.position.set(wp.x, terrain.getSurfaceHeight(wp.x, wp.z) + 0.08, wp.z);
    group.add(ringMesh);
  }

  // 6. Malá tribuna a střídačky podél rovinky
  const standMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 });
  const roofBenchMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
  for (const [lx, lz, len, w, h] of [
    [0, rOut + 3.2, 34, 3.6, 2.2],
    [-18, -(rOut + 2.4), 6.0, 1.8, 2.1],
    [18, -(rOut + 2.4), 6.0, 1.8, 2.1]
  ]) {
    const wp = toWorld(lx, lz);
    const wy = terrain.getSurfaceHeight(wp.x, wp.z);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(len, h, w), standMat);
    stand.position.set(wp.x, wy + h / 2, wp.z);
    stand.rotation.y = -ang;
    stand.castShadow = true;
    stand.receiveShadow = true;
    group.add(stand);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 0.4, 0.25, w + 0.5), roofBenchMat);
    roof.position.set(wp.x, wy + h + 0.15, wp.z);
    roof.rotation.y = -ang;
    group.add(roof);

    if (collisionWorld) {
      const hl = len / 2;
      const hw = w / 2;
      const pts = [
        toWorld(lx - hl, lz - hw),
        toWorld(lx + hl, lz - hw),
        toWorld(lx + hl, lz + hw),
        toWorld(lx - hl, lz + hw)
      ];
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;
      }
      collisionWorld.addBuilding({
        minX,
        maxX,
        minZ,
        maxZ,
        minY: wy - 0.5,
        maxY: wy + h + 0.5,
        roofY: wy + h + 0.5,
        points: pts
      });
    }
  }

  scene.add(group);
  return group;
}


