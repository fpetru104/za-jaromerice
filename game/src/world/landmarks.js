import * as THREE from 'three';
import { wgs84ToMeters } from './geo.js';
import { getFacadeTexture, getRoofTexture } from './textures.js';

/**
 * GPS souřadnice hlavních dominant Jaroměřic nad Rokytnou
 * pro spolehlivé rozpoznání i bez ohledu na OSM tagy.
 */
export const LANDMARK_LOCATIONS = {
  namesti: { label: 'Náměstí Míru', lon: 15.8929, lat: 49.09445 },
  zamek: { label: 'Zámek Jaroměřice nad Rokytnou', lon: 15.8919, lat: 49.0938 },
  kostel: { label: 'Kostel sv. Markéty', lon: 15.8910, lat: 49.0939 },
  radnice: { label: 'Radnice', lon: 15.8932, lat: 49.0940 },
  nadrazi: { label: 'Nádraží', lon: 15.8825, lat: 49.0985 },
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
  if (featureId === 'way/358383368') {
    return 'k_raji_405';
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

  const nadraziPos = wgs84ToMeters(LANDMARK_LOCATIONS.nadrazi.lon, LANDMARK_LOCATIONS.nadrazi.lat);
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
export function createLandmarkModel(type, bounds, baseY, obb = null) {
  const group = new THREE.Group();
  const cx = obb && ['nova_zbrojnice', 'stara_zbrojnice', 'autobusove_nadrazi', 'hotel_opera', 'od_rokyta', 'k_raji_405', 'radnice'].includes(type)
    ? obb.centerX
    : bounds.centerX;
  const cz = obb && ['nova_zbrojnice', 'stara_zbrojnice', 'autobusove_nadrazi', 'hotel_opera', 'od_rokyta', 'k_raji_405', 'radnice'].includes(type)
    ? obb.centerZ
    : bounds.centerZ;
  group.position.set(cx, baseY, cz);

  if (type === 'zamek') {
    buildZamek(group, bounds);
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

  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return group;
}

function buildZamek(group, bounds) {
  const w = Math.max(66, Math.min(92, bounds.width * 0.94));
  const d = Math.max(46, Math.min(72, bounds.depth * 0.92));

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4cf6b, roughness: 0.76 });
  const ochreDarkMat = new THREE.MeshStandardMaterial({ color: 0xd9a738, roughness: 0.78 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xfef9e7, roughness: 0.68 });
  const roofMat = new THREE.MeshStandardMaterial({ map: getRoofTexture('tile'), color: 0xc2410c, roughness: 0.65 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.2 });
  const shutterMat = new THREE.MeshStandardMaterial({ color: 0x452719, roughness: 0.75 });

  const mats = { wallMat, ochreDarkMat, trimMat, roofMat, winMat, shutterMat };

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

  // Vstupní pilíře čestného dvora na severní straně
  const gateZ = northZ - northLen / 2 + 1.5;
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.2, 1.4), trimMat);
    pillar.position.set(side * 4.5, 2.1, gateZ);
    group.add(pillar);
  }
  const lowWallL = new THREE.Mesh(new THREE.BoxGeometry(southX - wingThick / 2 - 5, 1.6, 0.7), trimMat);
  lowWallL.position.set(-(southX - wingThick / 2 + 4.5) / 2, 0.8, gateZ);
  group.add(lowWallL);
  const lowWallR = lowWallL.clone();
  lowWallR.position.x = -lowWallL.position.x;
  group.add(lowWallR);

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

  // Sokl a horizontální kordonové římsy mezi patry
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 2.2, depth + 0.4), ochreDarkMat);
  plinth.position.set(x, 1.1, z);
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

  const floorHeights = [4.3, 8.5, 12.6];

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
    new THREE.CylinderGeometry(rx + 0.5, rx + 0.7, 2.4, 24, 1, true, wallStart, wallLen),
    ochreMat
  );
  plinth.scale.set(1, 1, rz / rx);
  plinth.position.set(0, 1.2, -d * 0.04);
  group.add(plinth);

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

  const lanternCap = createBaroqueCupola(2.8, 4.2, slateMat);
  lanternCap.position.set(0, domeTopY + 4.4, -d * 0.04);
  group.add(lanternCap);

  const mainCross = createGoldenCross(2.2, goldMat);
  mainCross.position.set(0, domeTopY + 8.6, -d * 0.04);
  group.add(mainCross);

  // 4. Dvě průčelní zvonice na západní straně (-X, směrem od zámku)
  const towerW = 7.8;
  const towerH = 32.5;
  const towerX = -rx * 0.96;
  const towerZOffset = rz * 0.92;

  for (const side of [-1, 1]) {
    const tx = towerX;
    const tz = -d * 0.04 + side * towerZOffset;

    // Základní tělo věže
    const tBody = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH, towerW), creamMat);
    tBody.position.set(tx, towerH / 2, tz);
    group.add(tBody);

    // Okrové nárožní pilastry
    for (const cx of [-1, 1]) {
      for (const cz of [-1, 1]) {
        const corner = new THREE.Mesh(new THREE.BoxGeometry(1.0, towerH, 1.0), ochreMat);
        corner.position.set(tx + cx * (towerW / 2 - 0.35), towerH / 2, tz + cz * (towerW / 2 - 0.35));
        group.add(corner);
      }
    }

    // Patrové okrové římsy
    for (const ry of [2.4, 10.5, 18.5, 25.5, towerH]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(towerW + 0.5, 0.7, towerW + 0.5), ochreMat);
      band.position.set(tx, ry, tz);
      group.add(band);
    }

    // Zvonicová okna na všech 4 stranách horního patra
    const belfryY = towerH - 3.0;
    for (let f = 0; f < 4; f++) {
      const fa = (f * Math.PI) / 2;
      const bWin = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.8, 0.35), winMat);
      bWin.position.set(
        tx + Math.sin(fa) * (towerW / 2 + 0.05),
        belfryY,
        tz + Math.cos(fa) * (towerW / 2 + 0.05)
      );
      bWin.rotation.y = fa;
      group.add(bWin);
    }

    // Věžní hodiny na západní (-X) i boční straně
    const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.25, 16), goldMat);
    clockRim.rotation.z = Math.PI / 2;
    clockRim.position.set(tx - towerW / 2 - 0.08, 22.0, tz);
    group.add(clockRim);

    const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.28, 16), clockFaceMat);
    clockFace.rotation.z = Math.PI / 2;
    clockFace.position.set(tx - towerW / 2 - 0.1, 22.0, tz);
    group.add(clockFace);

    // Barokní báň věže + zlatý kříž
    const towerCap = createBaroqueCupola(towerW * 0.58, 7.6, slateMat);
    towerCap.position.set(tx, towerH + 0.3, tz);
    group.add(towerCap);

    const tCross = createGoldenCross(1.8, goldMat);
    tCross.position.set(tx, towerH + 7.9, tz);
    group.add(tCross);
  }

  // Spojovací vstupní průčelí mezi věžemi na západní straně (-X) s otevřeným průchodem do kostela
  const facadeD = towerZOffset * 2 - towerW;
  const doorW = 3.2;
  const doorH = 4.6;
  const centerZ = -d * 0.04;
  if (facadeD > doorW + 1) {
    const sideW = (facadeD - doorW) / 2;
    for (const side of [-1, 1]) {
      const sz = centerZ + side * (doorW / 2 + sideW / 2);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(5.6, 17, sideW), creamMat);
      wing.position.set(towerX + 0.2, 8.5, sz);
      group.add(wing);

      const wingPlinth = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.4, sideW + 0.1), ochreMat);
      wingPlinth.position.set(towerX + 0.2, 1.2, sz);
      group.add(wingPlinth);
    }

    // Překlad nad otevřeným vstupem
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.6, 17 - doorH, doorW), creamMat);
    lintel.position.set(towerX + 0.2, doorH + (17 - doorH) / 2, centerZ);
    group.add(lintel);

    const entryTop = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.9, facadeD + 0.4), ochreMat);
    entryTop.position.set(towerX + 0.2, 17.2, centerZ);
    group.add(entryTop);

    // Okrový rám vstupního portálu (průchod zůstává otevřený)
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, doorW + 0.8), ochreMat);
    frameTop.position.set(towerX - 2.65, doorH + 0.25, centerZ);
    group.add(frameTop);
    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.5, doorH, 0.45), ochreMat);
      jamb.position.set(towerX - 2.65, doorH / 2, centerZ + side * (doorW / 2 + 0.18));
      group.add(jamb);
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

  const naveFloor = new THREE.Mesh(new THREE.CylinderGeometry(rx - 0.3, rx - 0.3, 0.2, 24), floorMat);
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
  const w = obb ? Math.min(20, obb.thickness * 0.94) : Math.max(16, Math.min(22, bounds.width));
  const fullD = obb ? obb.length : Math.max(10, Math.min(16, bounds.depth));
  const wallH = 8.8;

  if (obb) {
    // Otočíme o -90°, aby čelní funkcionalistická fasáda (+Z) koukala přímo do náměstí Míru ke kašně
    group.rotation.y = orientAngleToFront(obb.angle, -0.5, -0.86) - Math.PI / 2;
  }

  // Umístíme čelní funkcionalistickou fasádu 0.35 m před OSM podklad při zachování původního půdorysu
  const frontGroup = new THREE.Group();
  frontGroup.position.set(0, 0, fullD / 2 + 0.35);
  group.add(frontGroup);

  const greyMat = new THREE.MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.78 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xe5dec9, roughness: 0.75 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x9a6b3b, roughness: 0.78 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.3 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.6 });
  const boardMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });

  // Levá a středová část (předsazený 2. nadzemní blok RADNICE se sloupem)
  const leftW = w * 0.62;
  const leftX = -w * 0.18;

  // Horní předsazené patro s 5 vysokými okny
  const upperBox = new THREE.Mesh(new THREE.BoxGeometry(leftW, 4.4, 1.4), greyMat);
  upperBox.position.set(leftX, 6.6, 0.4);
  frontGroup.add(upperBox);

  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(leftW * 0.78, 2.7, 0.2), creamMat);
  winFrame.position.set(leftX, 6.4, 1.12);
  frontGroup.add(winFrame);

  for (let i = -2; i <= 2; i++) {
    const wg = new THREE.Mesh(new THREE.BoxGeometry(leftW * 0.12, 2.35, 0.24), glassMat);
    wg.position.set(leftX + i * (leftW * 0.145), 6.4, 1.14);
    frontGroup.add(wg);
  }

  // Přízemí: okno vlevo + zapuštěný vstup se schody a kulatým sloupem
  const groundLeftWin = new THREE.Mesh(new THREE.BoxGeometry(leftW * 0.36, 2.1, 0.25), glassMat);
  groundLeftWin.position.set(leftX - leftW * 0.25, 2.3, 0.05);
  frontGroup.add(groundLeftWin);

  const entryDoor = new THREE.Mesh(new THREE.BoxGeometry(leftW * 0.32, 3.2, 0.25), glassMat);
  entryDoor.position.set(leftX + leftW * 0.18, 1.8, -0.35);
  frontGroup.add(entryDoor);

  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 4.4, 12), creamMat);
  pillar.position.set(leftX + leftW * 0.44, 2.2, 0.85);
  frontGroup.add(pillar);

  const steps = new THREE.Mesh(new THREE.BoxGeometry(leftW * 0.52, 0.45, 1.4), creamMat);
  steps.position.set(leftX + leftW * 0.2, 0.22, 0.55);
  frontGroup.add(steps);

  // Pravá část (krémová okna s hnědým obkladem + modré úřední desky)
  const rightW = w * 0.36;
  const rightX = w * 0.32;

  const rightFacade = new THREE.Mesh(new THREE.BoxGeometry(rightW, wallH, 0.8), greyMat);
  rightFacade.position.set(rightX, wallH / 2, 0);
  frontGroup.add(rightFacade);

  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(rightW * 0.72, 6.2, 0.9), creamMat);
  rightPanel.position.set(rightX, 5.2, 0.02);
  frontGroup.add(rightPanel);

  for (const wy of [3.5, 6.8]) {
    const rw = new THREE.Mesh(new THREE.BoxGeometry(rightW * 0.62, 2.1, 0.96), glassMat);
    rw.position.set(rightX, wy, 0.04);
    frontGroup.add(rw);
  }

  for (const bx of [-rightW * 0.34, rightW * 0.34]) {
    const bTrim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 6.2, 0.95), trimMat);
    bTrim.position.set(rightX + bx, 5.2, 0.03);
    frontGroup.add(bTrim);
  }

  // Modré úřední desky pod oknem
  const board = new THREE.Mesh(new THREE.BoxGeometry(rightW * 0.72, 1.05, 0.16), boardMat);
  board.position.set(rightX, 1.45, 0.48);
  frontGroup.add(board);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w, 0.7, 0.9), whiteMat);
  plinth.position.set(0, 0.35, 0.1);
  frontGroup.add(plinth);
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
  const pavingMat = new THREE.MeshStandardMaterial({ color: 0xe2ca8a, roughness: 0.9 });
  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x3f434a, roughness: 0.92 });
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

  // 2. Zámková dlažba nástupiště + asfaltový pruh pro autobusy + protější ostrůvek
  const platMain = new THREE.Mesh(new THREE.BoxGeometry(len + 12, 0.12, 6.5), pavingMat);
  platMain.position.set(0, 0.06, depth / 2 + 3.25);
  busGroup.add(platMain);

  const busLane = new THREE.Mesh(new THREE.BoxGeometry(len + 16, 0.08, 8.5), asphaltMat);
  busLane.position.set(0, 0.04, depth / 2 + 10.75);
  busGroup.add(busLane);

  const platIsland = new THREE.Mesh(new THREE.BoxGeometry(len + 10, 0.12, 4.2), pavingMat);
  platIsland.position.set(0, 0.06, depth / 2 + 17.1);
  busGroup.add(platIsland);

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
  const baseY = terrain.getHeight(pos.x + 65, pos.z + 65);
  const group = new THREE.Group();
  group.position.set(pos.x, baseY, pos.z);

  const localPts = worldPts.map((p) => ({ x: p.x - pos.x, z: p.z - pos.z }));
  const peakH = 11.0;

  // Vrstevnicový 3D kopec přesně kopírující tvar smyčky (odsazený 2.5 m dovnitř od cesty)
  const rings = [
    { scale: 0.86, y: 0.0 },
    { scale: 0.72, y: peakH * 0.25 },
    { scale: 0.55, y: peakH * 0.55 },
    { scale: 0.36, y: peakH * 0.82 },
    { scale: 0.16, y: peakH }
  ];

  const positions = [];
  const indices = [];
  const n = localPts.length;

  for (const r of rings) {
    for (const p of localPts) {
      positions.push(p.x * r.scale, r.y, p.z * r.scale);
    }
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

  const hillMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.92, side: THREE.DoubleSide });
  const hillMesh = new THREE.Mesh(geo, hillMat);
  hillMesh.castShadow = true;
  hillMesh.receiveShadow = true;
  group.add(hillMesh);

  // Tmavý kráter na vrcholu + stromy po svahu
  const holeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95 });
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.6, 0.4, 16), holeMat);
  hole.position.set(0, peakH - 0.1, 0);
  group.add(hole);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x1b5e20, roughness: 0.88 });

  for (let i = 0; i < 6; i++) {
    const pt = localPts[Math.floor((i / 6) * n)];
    const rx = pt.x * 0.55;
    const rz = pt.z * 0.55;
    const ry = peakH * 0.5;

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 2.2, 7), trunkMat);
    trunk.position.set(rx, ry + 1.1, rz);
    group.add(trunk);

    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.7, 1), crownMat);
    crown.position.set(rx, ry + 2.9, rz);
    group.add(crown);
  }

  scene.add(group);
  return { pos, baseY, peakH };
}

/**
 * Vytvoří dlažbu náměstí Míru, osmihrannou kašnu se stromy a lavičkami
 * a barokní sousoší Nejsvětější Trojice (morový sloup).
 */
export function createNamestiMiru(scene, terrain) {
  const group = new THREE.Group();

  const stonePavingMat = new THREE.MeshStandardMaterial({
    color: 0xd6d3d1,
    roughness: 0.92,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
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

  // 1. Trojúhelníková dlážděná plocha náměstí Míru (mezi ulicemi nám. Míru)
  const plazaWgs84 = [
    [15.89222, 49.09433],
    [15.89333, 49.09468],
    [15.89335, 49.09424],
    [15.89300, 49.09419]
  ];
  const plazaPts = plazaWgs84.map(([lon, lat]) => wgs84ToMeters(lon, lat));
  const shape = new THREE.Shape();
  plazaPts.forEach((p, idx) => {
    if (idx === 0) shape.moveTo(p.x, -p.z);
    else shape.lineTo(p.x, -p.z);
  });
  shape.closePath();

  const plazaCenter = wgs84ToMeters(15.8929, 49.09442);
  const plazaY = terrain.getSurfaceHeight(plazaCenter.x, plazaCenter.z) + 0.14;
  const plazaGeo = new THREE.ShapeGeometry(shape);
  plazaGeo.rotateX(-Math.PI / 2);
  plazaGeo.translate(0, plazaY, 0);
  const plazaMesh = new THREE.Mesh(plazaGeo, stonePavingMat);
  plazaMesh.receiveShadow = true;
  group.add(plazaMesh);

  // 1b. Parkoviště na východní straně náměstí Míru (mezi ulicí nám. Míru a obslužnou cestou)
  const lotW = 14.5;
  const lotL = 40.0;
  const lotCx = 201.5;
  const lotCz = 7.5;
  const lotY = terrain.getHeight(lotCx, lotCz) + 0.06;
  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9, side: THREE.DoubleSide });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });

  const lotGeo = new THREE.PlaneGeometry(lotW, lotL);
  lotGeo.rotateX(-Math.PI / 2);
  const lotMesh = new THREE.Mesh(lotGeo, asphaltMat);
  lotMesh.position.set(lotCx, lotY, lotCz);
  lotMesh.receiveShadow = true;
  group.add(lotMesh);

  // Vodorovné parkovací čáry pro obě řady stání
  for (let z = -11.75; z <= 26.8; z += 5.5) {
    for (const lx of [197.0, 206.0]) {
      const lineGeo = new THREE.PlaneGeometry(4.4, 0.14);
      lineGeo.rotateX(-Math.PI / 2);
      const line = new THREE.Mesh(lineGeo, lineMat);
      line.position.set(lx, lotY + 0.02, z);
      group.add(line);
    }
  }

  // 2. Osmihranná kamenná kašna (přesně na místě way/1205163378) se 4 stromy a lavičkami
  const fountainPos = wgs84ToMeters(15.892989, 49.094367);
  const fy = terrain.getHeight(fountainPos.x, fountainPos.z);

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

  for (const [dx, dz] of [[-5.2, -5.2], [5.2, -5.2], [-5.2, 5.2], [5.2, 5.2]]) {
    const tx = fountainPos.x + dx;
    const tz = fountainPos.z + dz;
    const ty = terrain.getHeight(tx, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 2.8, 7), trunkMat);
    trunk.position.set(tx, ty + 1.4, tz);
    group.add(trunk);
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1, 1), crownMat);
    crown.position.set(tx, ty + 3.8, tz);
    crown.castShadow = true;
    group.add(crown);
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
  }

  // 3. Sousoší Nejsvětější Trojice (morový sloup se dvěma sloupy)
  const colPos = wgs84ToMeters(15.89242, 49.09434);
  const cy = terrain.getHeight(colPos.x, colPos.z);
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
}

/**
 * Vytvoří samostatnou scénu barokního interiéru kostela sv. Markéty
 * (bez kolize se sousedním zámkem, s vlastním osvětlením, freskami, lavicemi a oltářem).
 */
export function createKostelInteriorScene() {
  const intScene = new THREE.Scene();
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
    }
  }

  // Zlacená kazatelna vlevo u presbytáře (s podstavcem a stříškou)
  const pulpitX = rx * 0.72;
  const pulpitZ = -rz * 0.48;
  const pulpitPost = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 3.0, 8), marblePilMat);
  pulpitPost.position.set(pulpitX, 1.5, pulpitZ);
  intScene.add(pulpitPost);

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
    rx,
    rz
  };
}
