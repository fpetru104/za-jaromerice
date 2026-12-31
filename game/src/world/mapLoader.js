import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { wgs84ToMeters, computeBounds, computeOrientedBounds } from './geo.js';
import { matchLandmark, createLandmarkModel } from './landmarks.js';
import { getFacadeTexture, getRoofTexture, getRoadTexture, createBuildingLabel } from './textures.js';
import { loadCuzkOrtofotoTexture, projectToOrtofotoUV } from './cuzkOrtofoto.js';

const ROAD_STYLES = {
  primary: { width: 9.0, texType: 'asphalt_marked', yOffset: 0.28 },
  secondary: { width: 7.5, texType: 'asphalt_marked', yOffset: 0.26 },
  tertiary: { width: 6.5, texType: 'asphalt_marked', yOffset: 0.24 },
  residential: { width: 5.2, texType: 'asphalt_plain', yOffset: 0.22 },
  living_street: { width: 4.6, texType: 'asphalt_plain', yOffset: 0.21 },
  unclassified: { width: 4.8, texType: 'asphalt_plain', yOffset: 0.21 },
  service: { width: 3.6, texType: 'asphalt_plain', yOffset: 0.19 },
  track: { width: 3.0, texType: 'track', yOffset: 0.18 },
  footway: { width: 1.8, texType: 'footway', yOffset: 0.16 },
  path: { width: 1.6, texType: 'footway', yOffset: 0.16 },
  cycleway: { width: 2.2, texType: 'track', yOffset: 0.18 }
};

const OSM_COLOR_ALIASES = {
  ochre: '#e2a83b',
  terracotta: '#b84528',
  cream: '#f5ebd6',
  beige: '#e6d7b9',
  grey: '#94a3b8',
  gray: '#94a3b8',
  brown: '#7c4a2d',
  red: '#b91c1c',
  yellow: '#f4cf6b',
  orange: '#ea580c',
  white: '#f8fafc',
  black: '#1e293b',
  green: '#15803d',
  blue: '#1d4ed8'
};

/**
 * Načte GeoJSON, převede WGS84 na metrickou síť, vytáhne 3D budovy podle OSM tagů
 * (`building`, `building:colour`, `roof:colour`, `roof:shape`) a napojí ortofoto ČÚZK (WMS) na střechy.
 */
export async function loadMapWorld(scene, terrain, collisionWorld) {
  let geojson = null;
  let sourceName = 'map.geojson';

  for (const url of [
    'map.geojson',
    '/map.geojson',
    'game/dist/map.geojson',
    '/game/dist/map.geojson',
    'game/public/map.geojson',
    '/game/public/map.geojson',
    'export.geojson',
    '/export.geojson'
  ]) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data?.features?.length) {
          geojson = data;
          sourceName = url;
          break;
        }
      }
    } catch {
      // Pokračujeme na další URL
    }
  }

  if (!geojson) {
    throw new Error('Nepodařilo se načíst map.geojson ani export.geojson');
  }

  // Nejprve vyhloubíme koryta všech vodních toků v terénu, aby hladina ležela pod úrovní mostů a břehů
  const waterwayCarves = [];
  for (const feature of geojson.features) {
    const props = feature.properties || {};
    const geom = feature.geometry;
    if (geom?.type === 'LineString' && props.waterway && geom.coordinates?.length >= 2) {
      const isRiver = props.waterway === 'river';
      const halfWidth = isRiver ? 5.5 : 2.1;
      const bankWidth = isRiver ? 3.2 : 2.2;
      const depth = isRiver ? 1.45 : 0.95;
      const pts = geom.coordinates.map(([lon, lat]) => wgs84ToMeters(lon, lat));
      const segs = [];
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;
        if (i < pts.length - 1) {
          const q = pts[i + 1];
          const dx = q.x - p.x;
          const dz = q.z - p.z;
          const lenSq = dx * dx + dz * dz;
          if (lenSq > 1e-4) segs.push({ ax: p.x, az: p.z, dx, dz, lenSq });
        }
      }
      if (segs.length > 0) {
        const pad = halfWidth + bankWidth + 2;
        waterwayCarves.push({
          minX: minX - pad,
          maxX: maxX + pad,
          minZ: minZ - pad,
          maxZ: maxZ + pad,
          halfWidth,
          bankWidth,
          depth,
          segs
        });
      }
    }
  }
  terrain.setWaterways(waterwayCarves);

  const wallGeomsByStyle = new Map();
  const roofGeomsByStyle = new Map();
  const ortofotoRoofGeoms = [];
  const roadGeomsByColor = new Map();
  const roadPaths = [];
  const interVillageRoads = [];
  const waterGeoms = [];
  const waterPaths = [];
  const parkGeoms = [];
  const parkPolys = [];
  const landmarkGroup = new THREE.Group();
  const labelGroup = new THREE.Group();

  let buildingCount = 0;
  let roadCount = 0;
  let waterCount = 0;
  let landmarkCount = 0;

  for (const feature of geojson.features) {
    const props = feature.properties || {};
    const geom = feature.geometry;
    if (!geom || !geom.coordinates) continue;

    if (geom.type === 'Polygon' && props.building) {
      if (feature.id === 'way/1053581828' || feature.id === 'way/1053581829') continue;
      const ring = geom.coordinates[0];
      if (!ring || ring.length < 4) continue;

      const pts = ring.slice(0, -1).map(([lon, lat]) => wgs84ToMeters(lon, lat));
      if (feature.id === 'way/358381417') {
        for (const p of pts) {
          p.x -= 0.25;
          p.z += 1.1;
        }
      }
      const bounds = computeBounds(pts);
      const baseY = terrain.getHeight(bounds.centerX, bounds.centerZ);

      const landmarkType = matchLandmark(feature.id, props, {
        x: bounds.centerX,
        z: bounds.centerZ
      });

      // Pro OD Rokytná otevřeme v přízemí průchod pro pěší podchod (way/1249449510) podél hotelu Opera
      let odRokytaGroundPts = null;
      if (landmarkType === 'od_rokyta') {
        const px0 = 5.74;
        const pz0 = -50.87;
        const pdx = -8.37 - px0;
        const pdz = -65.98 - pz0;
        const plen = Math.hypot(pdx, pdz);
        const pnx = -pdz / plen;
        const pnz = pdx / plen;
        const pd0 = px0 * pnx + pz0 * pnz;
        const clipped = clipPolygonHalfPlane(pts, pnx, pnz, pd0 + 1.8);
        if (clipped && clipped.length >= 3) {
          odRokytaGroundPts = clipped;
        }
      }

      // Kolize registrujeme pro všechny budovy (u OD Rokytná podle oříznutého přízemí, aby šlo projít podchodem)
      const area = computePolygonArea(pts);
      const centerDist = Math.hypot(bounds.centerX, bounds.centerZ);
      const seed = Math.abs(Math.sin(bounds.centerX * 12.9898 + bounds.centerZ * 78.233) * 43758.5453) % 1;
      const facadeStyle =
        landmarkType === 'hotel_opera'
          ? 'hotel_opera'
          : landmarkType === 'radnice'
            ? 'radnice'
            : pickBuildingStyle(props, area, centerDist);
      const height =
        landmarkType === 'zs_breziny'
          ? 12.8
          : landmarkType === 'k_raji_405'
            ? 5.8
            : landmarkType === 'radnice'
              ? 8.8
              : landmarkType === 'stara_zbrojnice'
                ? 6.8
                : landmarkType === 'od_rokyta'
                  ? 8.6
                  : landmarkType === 'hotel_opera'
                    ? 11.2
                    : estimateBuildingHeight(props, facadeStyle, area);

      const colPts = odRokytaGroundPts || pts;
      const colBounds = odRokytaGroundPts ? computeBounds(colPts) : bounds;
      const landmarkRoofH =
        landmarkType === 'kostel'
          ? 34
          : landmarkType === 'zamek'
            ? 19.5
            : landmarkType === 'nadrazi'
              ? 11.5
              : height;
      const isFullCustomLandmark =
        landmarkType &&
        landmarkType !== 'zs_breziny' &&
        landmarkType !== 'k_raji_405' &&
        landmarkType !== 'radnice' &&
        landmarkType !== 'stara_zbrojnice' &&
        landmarkType !== 'od_rokyta' &&
        landmarkType !== 'hotel_opera';

      if (landmarkType !== 'zamek') {
        collisionWorld.addBuilding({
          minX: colBounds.minX,
          maxX: colBounds.maxX,
          minZ: colBounds.minZ,
          maxZ: colBounds.maxZ,
          points: colPts,
          roofY: baseY + (landmarkType ? landmarkRoofH : height),
          skipRoofBox: Boolean(isFullCustomLandmark)
        });
      }

      if (landmarkType) {
        const obb = computeOrientedBounds(pts);
        landmarkGroup.add(createLandmarkModel(landmarkType, bounds, baseY, obb, collisionWorld));
        if (props.name) {
          const cleanName = props.name.replace(/\s*\(ve výstavbě\)/i, '');
          const labelY = landmarkType === 'kostel' ? baseY + 51 : baseY + 34;
          labelGroup.add(createBuildingLabel(cleanName, obb.centerX, labelY, obb.centerZ));
        }
        landmarkCount++;
        if (
          landmarkType !== 'zs_breziny' &&
          landmarkType !== 'k_raji_405' &&
          landmarkType !== 'radnice' &&
          landmarkType !== 'stara_zbrojnice' &&
          landmarkType !== 'od_rokyta' &&
          landmarkType !== 'hotel_opera'
        ) {
          continue;
        }
      }

      // U ZŠ Otokara Březiny ořízneme severní U-část OSM polygonu, aby nepřečnívala do dvora před historickou fasádu
      const renderPts =
        landmarkType === 'zs_breziny'
          ? clipPolygonMinZ(pts, wgs84ToMeters(15.8898, 49.09434).z)
          : pts;
      if (!renderPts || renderPts.length < 3) continue;

      const facadeColor =
        landmarkType === 'hotel_opera' || landmarkType === 'radnice'
          ? new THREE.Color(0xffffff)
          : parseOsmColor(
              props['building:colour'],
              pickDefaultFacadeColor(facadeStyle, seed)
            );

      // Obvodové stěny s metrickými UV a barvou fasády (`building:colour` nebo chytrá paleta)
      const pushWall = (wGeo) => {
        if (!wGeo) return;
        applyVertexColor(wGeo, facadeColor);
        let bucket = wallGeomsByStyle.get(facadeStyle);
        if (!bucket) {
          bucket = [];
          wallGeomsByStyle.set(facadeStyle, bucket);
        }
        bucket.push(wGeo);
      };

      let minCornerY = baseY;
      for (const p of renderPts) {
        const py = terrain.getSurfaceHeight(p.x, p.z);
        if (py < minCornerY) minCornerY = py;
      }
      const wallBottomY = minCornerY - 1.2;

      if (odRokytaGroundPts) {
        // Přízemí s otevřeným podchodem + horní patra nad podchodem
        pushWall(createBuildingWallGeometry(odRokytaGroundPts, wallBottomY, baseY + 3.4 - wallBottomY, 3.4));
        pushWall(createBuildingWallGeometry(pts, baseY + 3.4, height + 0.5 - 3.4, height - 3.4));

        // Strop podchodu a stropní světla nad cestou way/1249449510
        const pLen = Math.hypot(-8.37 - 5.74, -65.98 - -50.87);
        const underpassGroup = new THREE.Group();
        const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.9, side: THREE.DoubleSide });
        const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
        const ceiling = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.25, pLen + 1.2), ceilingMat);
        ceiling.position.set((-8.37 + 5.74) / 2 - 1.1, baseY + 3.4, (-65.98 + -50.87) / 2 + 1.0);
        ceiling.rotation.y = Math.atan2(-8.37 - 5.74, -65.98 - -50.87);
        underpassGroup.add(ceiling);
        for (const t of [-0.32, 0, 0.32]) {
          const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.35), lampMat);
          lamp.position.set(0, -0.15, t * pLen);
          ceiling.add(lamp);
        }
        scene.add(underpassGroup);
      } else {
        pushWall(createBuildingWallGeometry(renderPts, wallBottomY, baseY + height - wallBottomY, height));
      }

      // Střecha podle `roof:shape` nebo chytré typologie (natočená přesně podle obvodových zdí OBB)
      const roofShape = feature.id === 'way/358383658' ? 'flat' : resolveRoofShape(props, facadeStyle);
      const obbRoof = computeOrientedBounds(renderPts);
      const rectangularity = area / Math.max(1, obbRoof.length * obbRoof.thickness);
      const isComplexShape = renderPts.length > 10 || rectangularity < 0.78;
      const useFlatRoof = roofShape === 'flat' || isComplexShape;
      const roofH = Math.min(3.6, Math.max(1.5, obbRoof.thickness * 0.24));
      const defaultRoofHex = useFlatRoof ? 0x94a3b8 : 0xb84528;
      const roofColor = parseOsmColor(props['roof:colour'], defaultRoofHex);

      let roofGeo = null;
      if (useFlatRoof) {
        roofGeo = createFlatPolygonGeometry(renderPts, baseY + height)?.toNonIndexed() || null;
      } else if (roofShape === 'gabled') {
        roofGeo = createGabledRoofGeometry(renderPts, obbRoof, baseY + height, roofH);
      } else {
        roofGeo = createHippedRoofGeometry(renderPts, obbRoof, baseY + height, roofH);
      }

      if (roofGeo) {
        const uvCheck = projectToOrtofotoUV(bounds.centerX, bounds.centerZ);
        if (uvCheck.inside) {
          // Pro budovy uvnitř ČÚZK ortofoto rozsahu mapujeme světové UV souřadnice
          const ortoGeo = roofGeo.clone();
          applyOrtofotoUVs(ortoGeo);
          applyVertexColor(ortoGeo, new THREE.Color(0xffffff));
          ortofotoRoofGeoms.push(ortoGeo);
        }

        // Záložní/přepínatelná procedurální střecha s `roof:colour`
        applyVertexColor(roofGeo, roofColor);
        const roofMatKey = useFlatRoof ? 'flat' : 'tile';
        let rBucket = roofGeomsByStyle.get(roofMatKey);
        if (!rBucket) {
          rBucket = [];
          roofGeomsByStyle.set(roofMatKey, rBucket);
        }
        rBucket.push(roofGeo);
      }

      // Štít s názvem pro pojmenované budovy (u dominant byl štítek již přidán výše)
      if (props.name && !landmarkType) {
        labelGroup.add(
          createBuildingLabel(props.name, bounds.centerX, baseY + height + 6.5, bounds.centerZ)
        );
      }

      buildingCount++;
    } else if (geom.type === 'LineString' && props.highway) {
      if (feature.id === 'way/1424222923' || feature.id === 'way/1424222924') continue;
      const style = ROAD_STYLES[props.highway] || ROAD_STYLES.residential;
      const pts = geom.coordinates.map(([lon, lat]) => wgs84ToMeters(lon, lat));
      // Servisní silnice na náměstí Míru nesmí oddělovat parkoviště – náměstí je souvislá dlažba
      if (props.highway === 'service' && pts.some((p) => p.x >= 145 && p.x <= 228 && p.z >= -32 && p.z <= 42)) {
        continue;
      }
      const bridgeLift = props.bridge === 'yes' ? 0.42 : 0;
      const ribbon = createRibbonGeometry(pts, style.width, style.yOffset + bridgeLift, terrain);
      if (ribbon) {
        let bucket = roadGeomsByColor.get(style.texType);
        if (!bucket) {
          bucket = [];
          roadGeomsByColor.set(style.texType, bucket);
        }
        bucket.push(ribbon);
        roadCount++;
      }
      if (['primary', 'secondary', 'tertiary', 'residential', 'unclassified'].includes(props.highway)) {
        let totalLen = 0;
        for (let i = 1; i < pts.length; i++) {
          totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
        }
        if (totalLen >= 18) {
          roadPaths.push(pts);
          if (['primary', 'secondary', 'tertiary', 'unclassified'].includes(props.highway)) {
            interVillageRoads.push({ pts, width: style.width });
          }
        }
      }
    } else if (geom.type === 'LineString' && props.waterway) {
      const isRiver = props.waterway === 'river';
      const width = isRiver ? 11.0 : 4.2;
      const waterDepthOffset = isRiver ? 0.62 : 0.48;
      const pts = geom.coordinates.map(([lon, lat]) => wgs84ToMeters(lon, lat));
      const ribbon = createRibbonGeometry(pts, width, waterDepthOffset, terrain);
      if (ribbon) {
        waterGeoms.push(ribbon);
        waterPaths.push({ pts, width });
        waterCount++;
      }
    } else if (geom.type === 'Polygon' && props.natural === 'water') {
      const ring = geom.coordinates[0];
      if (ring && ring.length >= 4) {
        const pts = ring.slice(0, -1).map(([lon, lat]) => wgs84ToMeters(lon, lat));
        const bounds = computeBounds(pts);
        const avgY = terrain.getSurfaceHeight(bounds.centerX, bounds.centerZ) + 0.22;
        const flat = createFlatPolygonGeometry(pts, avgY);
        if (flat) {
          waterGeoms.push(flat);
          waterCount++;
        }
      }
    } else if (geom.type === 'Polygon' && props.leisure === 'park') {
      const ring = geom.coordinates[0];
      if (ring && ring.length >= 4) {
        const pts = ring.slice(0, -1).map(([lon, lat]) => wgs84ToMeters(lon, lat));
        const bounds = computeBounds(pts);
        const parkGeo = createTerrainPolygonGeometry(pts, bounds, 0.15, terrain);
        if (parkGeo) {
          parkGeoms.push(parkGeo);
          parkPolys.push(pts);
        }
      }
    }
  }

  // Sloučení stěn podle stylu fasády (s vertexColors pro `building:colour`)
  for (const [style, geoms] of wallGeomsByStyle.entries()) {
    const merged = mergeGeometries(geoms, false);
    if (!merged) continue;
    const mat = new THREE.MeshStandardMaterial({
      map: getFacadeTexture(style),
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.04,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // Procedurální střechy (podporují `roof:colour` a slouží i pro přepnutí / mimo ortofoto)
  const proceduralRoofGroup = new THREE.Group();
  for (const [roofStyle, geoms] of roofGeomsByStyle.entries()) {
    const merged = mergeGeometries(geoms, false);
    if (!merged) continue;
    const mat = new THREE.MeshStandardMaterial({
      map: getRoofTexture(roofStyle),
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    proceduralRoofGroup.add(mesh);
  }
  scene.add(proceduralRoofGroup);

  // Vrstva střech s ČÚZK ortofotem (WMS)
  const ortofotoRoofGroup = new THREE.Group();
  ortofotoRoofGroup.visible = false;
  if (ortofotoRoofGeoms.length > 0) {
    const mergedOrto = mergeGeometries(ortofotoRoofGeoms, false);
    if (mergedOrto) {
      const ortoMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.82,
        metalness: 0.04,
        side: THREE.DoubleSide
      });
      const ortoMesh = new THREE.Mesh(mergedOrto, ortoMat);
      ortoMesh.position.y = 0.03; // Mírně nad procedurální střechou bez Z-fightingu
      ortoMesh.castShadow = true;
      ortoMesh.receiveShadow = true;
      ortofotoRoofGroup.add(ortoMesh);
      scene.add(ortofotoRoofGroup);

      // Asynchronně stáhneme ČÚZK WMS ortofoto a aktivujeme vrstvu
      loadCuzkOrtofotoTexture().then((tex) => {
        if (tex) {
          ortoMat.map = tex;
          ortoMat.needsUpdate = true;
          ortofotoRoofGroup.visible = true;
        }
      });
    }
  }

  // Sloučení silnic podle typu textury (hlavní silnice s čarami mají prioritu nad vedlejšími bez Z-fightingu)
  const roadMeshes = [];
  for (const [texType, geoms] of roadGeomsByColor.entries()) {
    const merged = mergeGeometries(geoms, false);
    if (!merged) continue;
    const isMarked = texType === 'asphalt_marked';
    const isPlain = texType === 'asphalt_plain';
    const polyFactor = isMarked ? -4 : (isPlain ? -3 : -2);
    const mat = new THREE.MeshStandardMaterial({
      map: getRoadTexture(texType),
      roughness: 0.9,
      metalness: 0.03,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: polyFactor,
      polygonOffsetUnits: polyFactor
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    mesh.renderOrder = isMarked ? 4 : (isPlain ? 3 : 2);
    scene.add(mesh);
    roadMeshes.push(mesh);
  }

  // Řeka Rokytná a vodní plochy
  if (waterGeoms.length > 0) {
    const mergedWater = mergeGeometries(waterGeoms, false);
    if (mergedWater) {
      const waterMat = new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        roughness: 0.2,
        metalness: 0.35,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3
      });
      const waterMesh = new THREE.Mesh(mergedWater, waterMat);
      waterMesh.receiveShadow = true;
      waterMesh.renderOrder = 3;
      scene.add(waterMesh);
    }
  }

  // Parky
  if (parkGeoms.length > 0) {
    const mergedParks = mergeGeometries(parkGeoms, false);
    if (mergedParks) {
      const parkMat = new THREE.MeshStandardMaterial({
        color: 0x15803d,
        roughness: 0.95,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      });
      const parkMesh = new THREE.Mesh(mergedParks, parkMat);
      parkMesh.receiveShadow = true;
      parkMesh.renderOrder = 1;
      scene.add(parkMesh);
    }
  }

  // Stromy podél silnic mezi obcemi (InstancedMesh pro plynulý výkon)
  if (interVillageRoads.length > 0) {
    const treePlacements = [];
    const treeGrid = new Map();
    const cellSz = 16;
    const isNearExistingTree = (tx, tz) => {
      const cx = Math.floor(tx / cellSz);
      const cz = Math.floor(tz / cellSz);
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          const list = treeGrid.get(`${cx + dx},${cz + dz}`);
          if (!list) continue;
          for (const p of list) {
            if ((p.x - tx) * (p.x - tx) + (p.z - tz) * (p.z - tz) < 169) return true;
          }
        }
      }
      return false;
    };
    const addTreePt = (tx, tz, sc, shade) => {
      const cx = Math.floor(tx / cellSz);
      const cz = Math.floor(tz / cellSz);
      const k = `${cx},${cz}`;
      let list = treeGrid.get(k);
      if (!list) {
        list = [];
        treeGrid.set(k, list);
      }
      list.push({ x: tx, z: tz });
      treePlacements.push({ x: tx, z: tz, sc, shade });
    };

    let tSeed = 1337;
    const nextRand = () => {
      tSeed = (tSeed * 1664525 + 1013904223) >>> 0;
      return tSeed / 4294967296;
    };

    for (const road of interVillageRoads) {
      const pts = road.pts;
      const sideOffset = road.width * 0.5 + 3.4;
      let distAcc = 12;
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const dx = p1.x - p0.x;
        const dz = p1.z - p0.z;
        const segLen = Math.hypot(dx, dz);
        if (segLen < 1) continue;
        const ux = dx / segLen;
        const uz = dz / segLen;
        const nx = -uz;
        const nz = ux;

        let d = distAcc;
        while (d < segLen) {
          const bx = p0.x + ux * d;
          const bz = p0.z + uz * d;
          // Mimo hustou zástavbu centra Jaroměřic
          const inCore = bx >= -520 && bx <= 620 && bz >= -480 && bz <= 580;
          if (!inCore && Math.abs(bx) < 4200 && Math.abs(bz) < 4200) {
            for (const side of [-1, 1]) {
              if (nextRand() < 0.18) continue;
              const jitter = (nextRand() - 0.5) * 1.4;
              const tx = bx + nx * side * (sideOffset + jitter);
              const tz = bz + nz * side * (sideOffset + jitter);
              if (collisionWorld.queryCircle(tx, tz, 4.2).length > 0) continue;
              if (isNearExistingTree(tx, tz)) continue;
              addTreePt(tx, tz, 0.85 + nextRand() * 0.55, nextRand());
            }
          }
          d += 28 + nextRand() * 10;
        }
        distAcc = d - segLen;
      }
    }

    if (treePlacements.length > 0) {
      const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 3.2, 6);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.92 });
      const crownGeo = new THREE.DodecahedronGeometry(2.3, 1);
      const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 });

      const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treePlacements.length);
      const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, treePlacements.length);
      trunkInst.frustumCulled = false;
      crownInst.frustumCulled = false;

      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      const greens = [0x166534, 0x15803d, 0x1e7e34, 0x226b2a];

      for (let i = 0; i < treePlacements.length; i++) {
        const tp = treePlacements[i];
        const gy = terrain.getSurfaceHeight(tp.x, tp.z);

        dummy.position.set(tp.x, gy + 1.5 * tp.sc, tp.z);
        dummy.scale.set(tp.sc, tp.sc, tp.sc);
        dummy.rotation.set(0, tp.shade * Math.PI * 2, 0);
        dummy.updateMatrix();
        trunkInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(tp.x, gy + 3.9 * tp.sc, tp.z);
        dummy.scale.set(tp.sc * 1.08, tp.sc * 1.15, tp.sc * 1.08);
        dummy.updateMatrix();
        crownInst.setMatrixAt(i, dummy.matrix);

        col.setHex(greens[Math.floor(tp.shade * greens.length) % greens.length]);
        crownInst.setColorAt(i, col);
      }

      trunkInst.instanceMatrix.needsUpdate = true;
      crownInst.instanceMatrix.needsUpdate = true;
      if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
      scene.add(trunkInst);
      scene.add(crownInst);
    }
  }

  scene.add(landmarkGroup);
  scene.add(labelGroup);

  const { busRoute, findRoadPath } = buildRoadNetwork(geojson);

  return {
    sourceName,
    buildingCount,
    roadCount,
    waterCount,
    landmarkCount,
    roadPaths,
    busRoute,
    findRoadPath,
    roadMeshes,
    roofMeshes: proceduralRoofGroup.children,
    waterPaths,
    parkPolys,
    landmarkGroup,
    toggleOrtofotoRoofs: () => {
      if (ortofotoRoofGroup.children.length === 0) return false;
      ortofotoRoofGroup.visible = !ortofotoRoofGroup.visible;
      return ortofotoRoofGroup.visible;
    }
  };
}

function parseOsmColor(raw, fallbackHex) {
  if (!raw || typeof raw !== 'string') return new THREE.Color(fallbackHex);
  const cleaned = raw.trim().toLowerCase();
  const mapped = OSM_COLOR_ALIASES[cleaned] || cleaned;
  try {
    return new THREE.Color(mapped);
  } catch {
    return new THREE.Color(fallbackHex);
  }
}

function applyVertexColor(geo, color) {
  const count = geo.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function applyOrtofotoUVs(geo) {
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const { u, v } = projectToOrtofotoUV(pos.getX(i), pos.getZ(i));
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

function isPointInPoly2D(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x, zi = pts[i].z;
    const xj = pts[j].x, zj = pts[j].z;
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi || 1e-9) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function createTerrainPolygonGeometry(pts, bounds, yOffset, terrain) {
  if (pts.length < 3) return null;

  const shape = new THREE.Shape();
  pts.forEach((p, idx) => {
    if (idx === 0) shape.moveTo(p.x, -p.z);
    else shape.lineTo(p.x, -p.z);
  });
  shape.closePath();

  const baseGeo = new THREE.ShapeGeometry(shape);
  baseGeo.rotateX(-Math.PI / 2);
  const nonIdx = baseGeo.toNonIndexed();
  const srcPos = nonIdx.attributes.position;

  // Rozdělíme trojúhelníky s hranou delší než 16 m tak, aby obrys zůstal 100% přesný podél zdi
  let tris = [];
  for (let i = 0; i < srcPos.count; i += 3) {
    tris.push([
      { x: srcPos.getX(i), z: srcPos.getZ(i) },
      { x: srcPos.getX(i + 1), z: srcPos.getZ(i + 1) },
      { x: srcPos.getX(i + 2), z: srcPos.getZ(i + 2) }
    ]);
  }

  const maxEdgeSq = 3.5 * 3.5;
  for (let pass = 0; pass < 10; pass++) {
    const nextTris = [];
    let splitAny = false;
    for (const [a, b, c] of tris) {
      const dab = (b.x - a.x) ** 2 + (b.z - a.z) ** 2;
      const dbc = (c.x - b.x) ** 2 + (c.z - b.z) ** 2;
      const dca = (a.x - c.x) ** 2 + (a.z - c.z) ** 2;
      const maxD = Math.max(dab, dbc, dca);
      if (maxD <= maxEdgeSq) {
        nextTris.push([a, b, c]);
        continue;
      }
      splitAny = true;
      if (dab >= dbc && dab >= dca) {
        const m = { x: (a.x + b.x) * 0.5, z: (a.z + b.z) * 0.5 };
        nextTris.push([a, m, c], [m, b, c]);
      } else if (dbc >= dab && dbc >= dca) {
        const m = { x: (b.x + c.x) * 0.5, z: (b.z + c.z) * 0.5 };
        nextTris.push([a, b, m], [a, m, c]);
      } else {
        const m = { x: (c.x + a.x) * 0.5, z: (c.z + a.z) * 0.5 };
        nextTris.push([a, b, m], [m, b, c]);
      }
    }
    tris = nextTris;
    if (!splitAny) break;
  }

  const positions = new Float32Array(tris.length * 9);
  const uvs = new Float32Array(tris.length * 6);
  for (let i = 0; i < tris.length; i++) {
    const [a, b, c] = tris[i];
    const ya = terrain.getSurfaceHeight(a.x, a.z) + yOffset;
    const yb = terrain.getSurfaceHeight(b.x, b.z) + yOffset;
    const yc = terrain.getSurfaceHeight(c.x, c.z) + yOffset;
    const pIdx = i * 9;
    positions[pIdx] = a.x;
    positions[pIdx + 1] = ya;
    positions[pIdx + 2] = a.z;
    positions[pIdx + 3] = b.x;
    positions[pIdx + 4] = yb;
    positions[pIdx + 5] = b.z;
    positions[pIdx + 6] = c.x;
    positions[pIdx + 7] = yc;
    positions[pIdx + 8] = c.z;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function clipPolygonHalfPlane(pts, nx, nz, minD) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const da = a.x * nx + a.z * nz;
    const db = b.x * nx + b.z * nz;
    const aIn = da >= minD;
    const bIn = db >= minD;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = (minD - da) / (db - da || 1e-9);
      out.push({ x: a.x + t * (b.x - a.x), z: a.z + t * (b.z - a.z) });
    } else if (!aIn && bIn) {
      const t = (minD - da) / (db - da || 1e-9);
      out.push({ x: a.x + t * (b.x - a.x), z: a.z + t * (b.z - a.z) });
      out.push(b);
    }
  }
  return out;
}

function clipPolygonMinZ(pts, minZ) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const aIn = a.z >= minZ;
    const bIn = b.z >= minZ;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = (minZ - a.z) / (b.z - a.z);
      out.push({ x: a.x + t * (b.x - a.x), z: minZ });
    } else if (!aIn && bIn) {
      const t = (minZ - a.z) / (b.z - a.z);
      out.push({ x: a.x + t * (b.x - a.x), z: minZ });
      out.push(b);
    }
  }
  return out;
}

function computePolygonArea(pts) {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.x * b.z - b.x * a.z;
  }
  return Math.abs(sum) * 0.5;
}

function estimateBuildingHeight(props, style, area) {
  if (props.height) {
    const parsed = parseFloat(String(props.height).replace(',', '.'));
    if (!Number.isNaN(parsed) && parsed > 1) return parsed;
  }
  if (props['building:levels']) {
    const levels = parseFloat(props['building:levels']);
    if (!Number.isNaN(levels) && levels > 0) return levels * 3.2;
  }
  switch (style) {
    case 'apartments':
      return 12.8;
    case 'industrial':
      return area > 900 ? 8.2 : 6.8;
    case 'garage':
      return 2.8;
    case 'historic':
      return 8.8;
    case 'commercial':
      return 7.2;
    default:
      return area > 160 ? 6.6 : 5.4;
  }
}

function pickBuildingStyle(props, area, centerDist) {
  // 1. Explicitní OSM tagy mají přednost
  switch (props.building) {
    case 'apartments':
      return 'apartments';
    case 'industrial':
    case 'warehouse':
      return 'industrial';
    case 'garage':
    case 'garages':
    case 'shed':
      return 'garage';
    case 'commercial':
    case 'retail':
      return 'commercial';
    case 'school':
    case 'public':
    case 'civic':
      return 'historic';
  }

  // 2. Chytrá pravidla pro české maloměsto podle plochy a vzdálenosti od centra
  if (area < 55) {
    return 'garage'; // Drobné objekty na dvorech -> garáže a kůlny
  }
  if (area > 450 && centerDist > 340) {
    return 'industrial'; // Velké obdélníky na okraji -> haly, sklady, supermarkety
  }
  if (centerDist < 320 && area >= 80) {
    return 'historic'; // Řadové městské domy v centru
  }
  return 'house'; // Klasický rodinný dům
}

function pickDefaultFacadeColor(style, seed = 0.5) {
  const pick = (arr) => arr[Math.floor(seed * arr.length) % arr.length];

  switch (style) {
    case 'historic':
      return pick([0xf6d88c, 0xf3e5c8, 0xe2e8f0, 0xf5cba7, 0xf9e79f]);
    case 'apartments':
      return pick([0xdbe3ec, 0xe5e7eb, 0xfde68a, 0xd1fae5]);
    case 'industrial':
      return pick([0x94a3b8, 0x78716c, 0xa8a29e]);
    case 'garage':
      return pick([0xd6d3d1, 0xcbd5e1, 0xe7e5e4]);
    case 'commercial':
      return pick([0xfef3c7, 0xfde68a, 0xe0f2fe]);
    default:
      return pick([0xf5ebd6, 0xfef9e7, 0xfde2c8, 0xe2ece9, 0xeae4e9, 0xf3d5b5]);
  }
}

function resolveRoofShape(props, style) {
  const rs = (props['roof:shape'] || '').toLowerCase();
  if (rs === 'flat') return 'flat';
  if (rs === 'gabled' || rs === 'half-hipped') return 'gabled';
  if (rs === 'hipped' || rs === 'pyramidal') return 'hipped';

  switch (style) {
    case 'industrial':
    case 'garage':
      return 'flat';
    case 'historic':
    case 'commercial':
    case 'apartments':
      return 'hipped';
    default:
      return 'gabled';
  }
}

function createBuildingWallGeometry(pts, baseY, height, roofAlignH = height) {
  if (pts.length < 3) return null;
  const positions = [];
  const uvs = [];
  const indices = [];

  // Zarovnání horního okraje textury na násobek výšky podlaží (3.2 m), aby střecha nikdy nepůlila okna
  const vTop = Math.max(3.2, Math.round(roofAlignH / 3.2) * 3.2);
  const vBot = vTop - height;

  let vOffset = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const edgeLen = Math.hypot(b.x - a.x, b.z - a.z);
    if (edgeLen < 0.05) continue;

    const baseIdx = positions.length / 3;
    positions.push(
      a.x, baseY, a.z,
      b.x, baseY, b.z,
      b.x, baseY + height, b.z,
      a.x, baseY + height, a.z
    );

    uvs.push(
      0, vBot,
      edgeLen, vBot,
      edgeLen, vTop,
      0, vTop
    );

    indices.push(baseIdx, baseIdx + 1, baseIdx + 2);
    indices.push(baseIdx, baseIdx + 2, baseIdx + 3);
    vOffset += 4;
  }

  if (vOffset === 0) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sedlová střecha (gabled) s hřebenem orientovaným přesně podél delší osy budovy (OBB).
 */
function createGabledRoofGeometry(pts, obb, eaveY, roofHeight) {
  if (pts.length < 3) return null;
  const apexY = eaveY + roofHeight;
  const cx = obb.centerX;
  const cz = obb.centerZ;
  const dirX = Math.cos(obb.angle);
  const dirZ = -Math.sin(obb.angle);
  const halfLen = Math.max(0.2, obb.length * 0.5 - 0.25);

  const r1 = { x: cx - dirX * halfLen, z: cz - dirZ * halfLen };
  const r2 = { x: cx + dirX * halfLen, z: cz + dirZ * halfLen };

  const pickRidge = (p) => {
    const d1 = (p.x - r1.x) ** 2 + (p.z - r1.z) ** 2;
    const d2 = (p.x - r2.x) ** 2 + (p.z - r2.z) ** 2;
    return d1 <= d2 ? r1 : r2;
  };

  const positions = [];
  const uvs = [];

  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const ra = pickRidge(a);
    const rb = pickRidge(b);
    const edgeLen = Math.hypot(b.x - a.x, b.z - a.z);

    if (ra === rb) {
      positions.push(a.x, eaveY, a.z, b.x, eaveY, b.z, ra.x, apexY, ra.z);
      uvs.push(0, 0, edgeLen, 0, edgeLen * 0.5, roofHeight * 1.4);
    } else {
      positions.push(
        a.x, eaveY, a.z,
        b.x, eaveY, b.z,
        rb.x, apexY, rb.z,
        a.x, eaveY, a.z,
        rb.x, apexY, rb.z,
        ra.x, apexY, ra.z
      );
      uvs.push(
        0, 0,
        edgeLen, 0,
        edgeLen, roofHeight * 1.4,
        0, 0,
        edgeLen, roofHeight * 1.4,
        0, roofHeight * 1.4
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Valbová / stanová střecha (hipped) orientovaná přesně podle delší osy budovy (OBB).
 */
function createHippedRoofGeometry(pts, obb, eaveY, roofHeight) {
  if (pts.length < 3) return null;

  const apexY = eaveY + roofHeight;
  const cx = obb.centerX;
  const cz = obb.centerZ;
  const dirX = Math.cos(obb.angle);
  const dirZ = -Math.sin(obb.angle);
  const ratio = obb.length / Math.max(1, obb.thickness);

  const positions = [];
  const uvs = [];

  if (ratio > 1.35) {
    const halfRidge = Math.max(0.4, (obb.length - obb.thickness * 0.72) * 0.5);
    const r1 = { x: cx - dirX * halfRidge, z: cz - dirZ * halfRidge };
    const r2 = { x: cx + dirX * halfRidge, z: cz + dirZ * halfRidge };

    const pickRidge = (p) => {
      const d1 = (p.x - r1.x) ** 2 + (p.z - r1.z) ** 2;
      const d2 = (p.x - r2.x) ** 2 + (p.z - r2.z) ** 2;
      return d1 <= d2 ? r1 : r2;
    };

    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const ra = pickRidge(a);
      const rb = pickRidge(b);
      const edgeLen = Math.hypot(b.x - a.x, b.z - a.z);

      if (ra === rb) {
        positions.push(a.x, eaveY, a.z, b.x, eaveY, b.z, ra.x, apexY, ra.z);
        uvs.push(0, 0, edgeLen, 0, edgeLen * 0.5, roofHeight * 1.4);
      } else {
        positions.push(
          a.x, eaveY, a.z,
          b.x, eaveY, b.z,
          rb.x, apexY, rb.z,
          a.x, eaveY, a.z,
          rb.x, apexY, rb.z,
          ra.x, apexY, ra.z
        );
        uvs.push(
          0, 0,
          edgeLen, 0,
          edgeLen, roofHeight * 1.4,
          0, 0,
          edgeLen, roofHeight * 1.4,
          0, roofHeight * 1.4
        );
      }
    }
  } else {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const edgeLen = Math.hypot(b.x - a.x, b.z - a.z);
      positions.push(a.x, eaveY, a.z, b.x, eaveY, b.z, cx, apexY, cz);
      uvs.push(0, 0, edgeLen, 0, edgeLen * 0.5, roofHeight * 1.4);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Valbová střecha pro členité půdorysy (tvar L, T, U apod.) podle vzdálenosti od obvodových zdí.
 */
function createComplexHippedRoofGeometry(pts, bounds, eaveY, roofHeight) {
  if (pts.length < 3) return null;

  const shape = new THREE.Shape();
  pts.forEach((p, idx) => {
    if (idx === 0) shape.moveTo(p.x, -p.z);
    else shape.lineTo(p.x, -p.z);
  });
  shape.closePath();

  const baseGeo = new THREE.ShapeGeometry(shape);
  baseGeo.rotateX(-Math.PI / 2);
  const nonIdx = baseGeo.toNonIndexed();
  const srcPos = nonIdx.attributes.position;

  let tris = [];
  for (let i = 0; i < srcPos.count; i += 3) {
    tris.push([
      { x: srcPos.getX(i), z: srcPos.getZ(i) },
      { x: srcPos.getX(i + 1), z: srcPos.getZ(i + 1) },
      { x: srcPos.getX(i + 2), z: srcPos.getZ(i + 2) }
    ]);
  }

  const maxEdge = Math.max(2.2, Math.min(4.2, Math.min(bounds.width, bounds.depth) * 0.25));
  const maxEdgeSq = maxEdge * maxEdge;
  for (let pass = 0; pass < 5; pass++) {
    const nextTris = [];
    let splitAny = false;
    for (const [a, b, c] of tris) {
      const dab = (b.x - a.x) ** 2 + (b.z - a.z) ** 2;
      const dbc = (c.x - b.x) ** 2 + (c.z - b.z) ** 2;
      const dca = (a.x - c.x) ** 2 + (a.z - c.z) ** 2;
      const maxD = Math.max(dab, dbc, dca);
      if (maxD > maxEdgeSq) {
        splitAny = true;
        if (dab === maxD) {
          const m = { x: (a.x + b.x) * 0.5, z: (a.z + b.z) * 0.5 };
          nextTris.push([a, m, c], [m, b, c]);
        } else if (dbc === maxD) {
          const m = { x: (b.x + c.x) * 0.5, z: (b.z + c.z) * 0.5 };
          nextTris.push([a, b, m], [a, m, c]);
        } else {
          const m = { x: (c.x + a.x) * 0.5, z: (c.z + a.z) * 0.5 };
          nextTris.push([a, b, m], [m, b, c]);
        }
      } else {
        nextTris.push([a, b, c]);
      }
    }
    tris = nextTris;
    if (!splitAny) break;
  }

  const minEdgeDist = (vx, vz) => {
    let bestSq = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const dx = p2.x - p1.x;
      const dz = p2.z - p1.z;
      const lenSq = dx * dx + dz * dz;
      const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, ((vx - p1.x) * dx + (vz - p1.z) * dz) / lenSq)) : 0;
      const cx = p1.x + t * dx;
      const cz = p1.z + t * dz;
      const dSq = (vx - cx) ** 2 + (vz - cz) ** 2;
      if (dSq < bestSq) bestSq = dSq;
    }
    return Math.sqrt(bestSq);
  };

  const positions = new Float32Array(tris.length * 9);
  const uvs = new Float32Array(tris.length * 6);
  const slope = 0.52;
  for (let i = 0; i < tris.length; i++) {
    const [a, b, c] = tris[i];
    const ya = eaveY + Math.min(roofHeight, minEdgeDist(a.x, a.z) * slope);
    const yb = eaveY + Math.min(roofHeight, minEdgeDist(b.x, b.z) * slope);
    const yc = eaveY + Math.min(roofHeight, minEdgeDist(c.x, c.z) * slope);
    const pIdx = i * 9;
    positions[pIdx] = a.x; positions[pIdx + 1] = ya; positions[pIdx + 2] = a.z;
    positions[pIdx + 3] = b.x; positions[pIdx + 4] = yb; positions[pIdx + 5] = b.z;
    positions[pIdx + 6] = c.x; positions[pIdx + 7] = yc; positions[pIdx + 8] = c.z;
    const uIdx = i * 6;
    uvs[uIdx] = a.x; uvs[uIdx + 1] = a.z;
    uvs[uIdx + 2] = b.x; uvs[uIdx + 3] = b.z;
    uvs[uIdx + 4] = c.x; uvs[uIdx + 5] = c.z;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function subdividePolyline(points, maxSegLen = 8) {
  if (points.length < 2) return points;
  const result = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const segLen = Math.hypot(dx, dz);
    if (segLen > maxSegLen) {
      const steps = Math.ceil(segLen / maxSegLen);
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        result.push({ x: a.x + dx * t, z: a.z + dz * t });
      }
    }
    result.push(b);
  }
  return result;
}

function createRibbonGeometry(rawPoints, width, yOffset, terrain) {
  if (rawPoints.length < 2) return null;
  const points = subdividePolyline(rawPoints, 3.0);
  const halfW = width / 2;
  const positions = [];
  const uvs = [];
  const indices = [];

  const getSegNormal = (a, b) => {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    return { tx: dx / len, tz: dz / len, nx: -dz / len, nz: dx / len };
  };

  let dist = 0;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (i > 0) {
      dist += Math.hypot(p.x - points[i - 1].x, p.z - points[i - 1].z);
    }

    let nx, nz, miterScale = 1;
    if (i === 0) {
      const s = getSegNormal(p, points[1]);
      nx = s.nx;
      nz = s.nz;
    } else if (i === points.length - 1) {
      const s = getSegNormal(points[i - 1], p);
      nx = s.nx;
      nz = s.nz;
    } else {
      const s1 = getSegNormal(points[i - 1], p);
      const s2 = getSegNormal(p, points[i + 1]);
      let mx = s1.nx + s2.nx;
      let mz = s1.nz + s2.nz;
      const mLen = Math.hypot(mx, mz);
      if (mLen < 1e-4) {
        nx = s1.nx;
        nz = s1.nz;
      } else {
        mx /= mLen;
        mz /= mLen;
        const dot = Math.max(0.55, mx * s1.nx + mz * s1.nz);
        nx = mx;
        nz = mz;
        miterScale = 1 / dot;
      }
    }

    const offset = halfW * miterScale;
    const lx = p.x + nx * offset;
    const lz = p.z + nz * offset;
    const rx = p.x - nx * offset;
    const rz = p.z - nz * offset;

    const cy = terrain.getSurfaceHeight(p.x, p.z);
    const ly = Math.max(terrain.getSurfaceHeight(lx, lz), cy) + yOffset;
    const ry = Math.max(terrain.getSurfaceHeight(rx, rz), cy) + yOffset;

    positions.push(lx, ly, lz, rx, ry, rz);
    uvs.push(0, dist, 1, dist);

    if (i < points.length - 1) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  // Zaoblená zakončení na obou koncích úseku, aby na sebe silnice v křižovatkách a zatáčkách plynule navazovaly bez zářezů
  const addEndCap = (p, dirX, dirZ) => {
    const baseIdx = positions.length / 3;
    const cy = terrain.getSurfaceHeight(p.x, p.z) + yOffset;
    positions.push(p.x, cy, p.z);
    uvs.push(0.5, 0);

    const baseAngle = Math.atan2(dirZ, dirX);
    const capSegs = 8;
    for (let k = 0; k <= capSegs; k++) {
      const a = baseAngle - Math.PI / 2 + (k / capSegs) * Math.PI;
      const vx = p.x + Math.cos(a) * halfW;
      const vz = p.z + Math.sin(a) * halfW;
      const vy = Math.max(terrain.getSurfaceHeight(vx, vz), terrain.getSurfaceHeight(p.x, p.z)) + yOffset;
      positions.push(vx, vy, vz);
      uvs.push(k / capSegs, 0);
      if (k > 0) {
        indices.push(baseIdx, baseIdx + k, baseIdx + k + 1);
      }
    }
  };

  const sStart = getSegNormal(points[0], points[1]);
  addEndCap(points[0], -sStart.tx, -sStart.tz);
  const sEnd = getSegNormal(points[points.length - 2], points[points.length - 1]);
  addEndCap(points[points.length - 1], sEnd.tx, sEnd.tz);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createFlatPolygonGeometry(pts, yHeight) {
  if (pts.length < 3) return null;

  const shape = new THREE.Shape();
  pts.forEach((p, idx) => {
    if (idx === 0) shape.moveTo(p.x, -p.z);
    else shape.lineTo(p.x, -p.z);
  });
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, yHeight, 0);
  return geo;
}

/**
 * Sestaví graf skutečné silniční sítě a vrací výchozí linkovou trasu autobusu
 * i obecnou funkci `findRoadPath(sx, sz, ex, ez)` pro jízdu po silnicích.
 */
function buildRoadNetwork(geojson) {
  const allowed = new Set(['primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'service']);
  const nodes = [];
  const edges = [];
  const cellMap = new Map();
  const cellSize = 2.5;

  const getNode = (p) => {
    const gx = Math.round(p.x / cellSize);
    const gz = Math.round(p.z / cellSize);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const bucket = cellMap.get(`${gx + dx},${gz + dz}`);
        if (!bucket) continue;
        for (const idx of bucket) {
          if (Math.hypot(nodes[idx].x - p.x, nodes[idx].z - p.z) < 2.0) return idx;
        }
      }
    }
    const id = nodes.length;
    nodes.push({ x: p.x, z: p.z });
    edges.push([]);
    const key = `${gx},${gz}`;
    let b = cellMap.get(key);
    if (!b) {
      b = [];
      cellMap.set(key, b);
    }
    b.push(id);
    return id;
  };

  for (const f of geojson.features) {
    if (f.geometry?.type === 'LineString' && allowed.has(f.properties?.highway)) {
      const pts = f.geometry.coordinates.map(([lon, lat]) => wgs84ToMeters(lon, lat));
      for (let i = 0; i < pts.length - 1; i++) {
        const u = getNode(pts[i]);
        const v = getNode(pts[i + 1]);
        if (u === v) continue;
        const d = Math.hypot(nodes[u].x - nodes[v].x, nodes[u].z - nodes[v].z);
        edges[u].push({ to: v, d });
        edges[v].push({ to: u, d });
      }
    }
  }

  const findClosest = (x, z) => {
    let best = 0;
    let bd = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const d = Math.hypot(nodes[i].x - x, nodes[i].z - z);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  };

  const shortestPath = (start, goal) => {
    const dist = new Float64Array(nodes.length);
    dist.fill(Infinity);
    const prev = new Int32Array(nodes.length);
    prev.fill(-1);
    dist[start] = 0;

    // Binární min-halda pro O(E log V) místo O(V^2)
    const heap = [{ u: start, d: 0 }];
    while (heap.length > 0) {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length > 0) {
        heap[0] = last;
        let idx = 0;
        const len = heap.length;
        while (true) {
          let s = idx;
          const l = idx * 2 + 1;
          const r = idx * 2 + 2;
          if (l < len && heap[l].d < heap[s].d) s = l;
          if (r < len && heap[r].d < heap[s].d) s = r;
          if (s === idx) break;
          const tmp = heap[idx];
          heap[idx] = heap[s];
          heap[s] = tmp;
          idx = s;
        }
      }
      const u = top.u;
      if (top.d > dist[u]) continue;
      if (u === goal) break;
      for (const e of edges[u]) {
        const nd = dist[u] + e.d;
        if (nd < dist[e.to]) {
          dist[e.to] = nd;
          prev[e.to] = u;
          heap.push({ u: e.to, d: nd });
          let idx = heap.length - 1;
          while (idx > 0) {
            const p = (idx - 1) >> 1;
            if (heap[p].d <= heap[idx].d) break;
            const tmp = heap[p];
            heap[p] = heap[idx];
            heap[idx] = tmp;
            idx = p;
          }
        }
      }
    }

    if (dist[goal] === Infinity) return [];
    const path = [];
    for (let cur = goal; cur !== -1; cur = prev[cur]) path.push(cur);
    return path.reverse();
  };

  const findRoadPath = (sx, sz, ex, ez) => {
    if (nodes.length < 2) return [];
    const u0 = findClosest(sx, sz);
    const u1 = findClosest(ex, ez);
    const idxs = shortestPath(u0, u1);
    return idxs.map((idx) => ({ ...nodes[idx] }));
  };

  let busRoute = [];
  if (nodes.length >= 2) {
    const nMB = findClosest(-1917, 2126);
    const nAN = findClosest(-71.1, -227.1);
    const nTR = findClosest(-1231, -1881);
    const p1 = shortestPath(nMB, nAN);
    const p2 = shortestPath(nAN, nTR);
    busRoute = [...p1, ...p2.slice(1)].map((idx) => ({ ...nodes[idx] }));
  }

  return { busRoute, findRoadPath };
}
