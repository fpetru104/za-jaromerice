import * as THREE from 'three';
import { TerrainSystem } from './world/terrain.js';
import { loadMapWorld } from './world/mapLoader.js';
import { createChateauPark } from './world/park.js';
import { createMapillaryLayer } from './world/mapillary.js';
import { createBuildingLabel } from './world/textures.js';
import { LANDMARK_LOCATIONS, createEbottHill, createNamestiMiru, createKostelInteriorScene } from './world/landmarks.js';
import { wgs84ToMeters, metersToWgs84 } from './world/geo.js';
import { CollisionWorld } from './physics/collision.js';
import { PlayerController } from './entities/player.js';
import { CarEntity } from './entities/car.js';
import { TrafficSystem } from './entities/traffic.js';

const appEl = document.getElementById('app');
const statusEl = document.getElementById('status-text');
const modeBadgeEl = document.getElementById('mode-badge');
const speedEl = document.getElementById('speed-text');
const coordsEl = document.getElementById('coords-text');
const mapillaryPanelEl = document.getElementById('mapillary-panel');
const mapillaryImgEl = document.getElementById('mapillary-img');
const mapillaryMetaEl = document.getElementById('mapillary-meta');
const mapillaryCloseEl = document.getElementById('mapillary-close');
const interiorBtnEl = document.getElementById('interior-btn');

// Scéna, kamera, renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.FogExp2(0x9bd3ef, 0.00075);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.5, 3500);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
appEl.appendChild(renderer.domElement);

// Osvětlení
const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x3f6212, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
sunLight.position.set(180, 260, 140);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 20;
sunLight.shadow.camera.far = 900;
const d = 260;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
scene.add(sunLight);
scene.add(sunLight.target);

// Systémy světa
const terrain = new TerrainSystem();
const collisionWorld = new CollisionWorld(25);
const player = new PlayerController(scene, terrain, collisionWorld);
const car = new CarEntity(scene, terrain, collisionWorld, {
  model: 'up',
  x: 205.8,
  z: 13,
  heading: Math.PI / 2
});
const roomsterPos = wgs84ToMeters(15.89738, 49.09417);
const roomster = new CarEntity(scene, terrain, collisionWorld, {
  model: 'roomster',
  x: roomsterPos.x,
  z: roomsterPos.z,
  heading: Math.PI / 2
});
const cars = [car, roomster];

// Zaparkovaná pojízdná auta na parkovišti na náměstí Míru
const PARKING_COLORS = [0xdc2626, 0x2563eb, 0x475569, 0xcbd5e1, 0x16a34a, 0xeab308, 0xf8fafc, 0xf97316];
const parkingSlots = [
  { x: 197.2, z: -9.0, h: -Math.PI / 2 },
  { x: 197.2, z: -3.5, h: -Math.PI / 2 },
  { x: 197.2, z: 2.0, h: -Math.PI / 2 },
  { x: 197.2, z: 7.5, h: -Math.PI / 2 },
  { x: 197.2, z: 13.0, h: -Math.PI / 2 },
  { x: 197.2, z: 18.5, h: -Math.PI / 2 },
  { x: 197.2, z: 24.0, h: -Math.PI / 2 },
  { x: 205.8, z: -9.0, h: Math.PI / 2 },
  { x: 205.8, z: -3.5, h: Math.PI / 2 },
  { x: 205.8, z: 2.0, h: Math.PI / 2 },
  { x: 205.8, z: 7.5, h: Math.PI / 2 },
  // slot (205.8, 13.0) je volný pro hráčův bílý VW up!
  { x: 205.8, z: 18.5, h: Math.PI / 2 },
  { x: 205.8, z: 24.0, h: Math.PI / 2 }
];
parkingSlots.forEach((slot, idx) => {
  const isRoomster = idx % 3 === 1;
  const color = PARKING_COLORS[idx % PARKING_COLORS.length];
  const parkedCar = new CarEntity(scene, terrain, collisionWorld, {
    model: isRoomster ? 'roomster' : 'up',
    color,
    x: slot.x,
    z: slot.z,
    heading: slot.h + (idx % 2 === 0 ? 0.03 : -0.02)
  });
  cars.push(parkedCar);
});
let activeCar = null;

// Stav vstupů a kamery
const keys = new Set();
let cameraYaw = 0.2;
let cameraPitch = 0.35;
let cameraDist = 11;

// Samostatné prostředí interiéru kostela sv. Markéty
const kostelPos = wgs84ToMeters(LANDMARK_LOCATIONS.kostel.lon, LANDMARK_LOCATIONS.kostel.lat);
const churchInterior = createKostelInteriorScene();
let inChurchInterior = false;
let savedOutdoorPos = null;
let savedOutdoorYaw = 0.2;
let savedOutdoorDist = 11;

function enterChurchInterior() {
  if (inChurchInterior || activeCar) return;
  savedOutdoorPos = player.position.clone();
  savedOutdoorYaw = cameraYaw;
  savedOutdoorDist = cameraDist;
  inChurchInterior = true;
  player.indoorMode = true;
  player.flying = false;
  player.velocityY = 0;
  player.onGround = true;
  scene.remove(player.mesh);
  churchInterior.scene.add(player.mesh);
  player.position.copy(churchInterior.spawnPos);
  player.mesh.position.copy(player.position);
  cameraYaw = -Math.PI / 2;
  cameraPitch = 0.22;
  cameraDist = 7.5;
}

function exitChurchInterior() {
  if (!inChurchInterior) return;
  inChurchInterior = false;
  player.indoorMode = false;
  churchInterior.scene.remove(player.mesh);
  scene.add(player.mesh);
  if (savedOutdoorPos) {
    player.position.copy(savedOutdoorPos);
  }
  player.snapToTerrain();
  cameraYaw = savedOutdoorYaw;
  cameraDist = savedOutdoorDist;
}

interiorBtnEl?.addEventListener('click', () => {
  if (inChurchInterior) exitChurchInterior();
  else enterChurchInterior();
});
let mapStats = null;
let trafficSystem = null;
let mapillaryLayer = null;
let mapillaryActive = false;
let lastSpacePress = 0;

mapillaryCloseEl?.addEventListener('click', () => {
  mapillaryActive = false;
  mapillaryPanelEl?.classList.add('hidden');
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat && player.active) {
    const now = performance.now();
    if (now - lastSpacePress < 320) {
      const flying = player.toggleFly();
      modeBadgeEl.textContent = flying ? 'Létání' : 'Chůze';
      lastSpacePress = 0;
    } else {
      lastSpacePress = now;
    }
  }
  keys.add(e.code);

  if (e.code === 'KeyE') {
    if (inChurchInterior) {
      exitChurchInterior();
    } else if (!toggleVehicle() && !activeCar && Math.hypot(player.position.x - kostelPos.x, player.position.z - kostelPos.z) < 26) {
      enterChurchInterior();
    }
  }
  if (e.code === 'KeyT') {
    terrain.enabled = !terrain.enabled;
    terrain.updateGeometry();
    player.snapToTerrain();
    cars.forEach((c) => c.snapToTerrain());
  }
  if (e.code === 'KeyO' && mapStats?.toggleOrtofotoRoofs) {
    mapStats.toggleOrtofotoRoofs();
  }
  if (e.code === 'KeyM') {
    mapillaryActive = !mapillaryActive;
    if (!mapillaryActive) {
      mapillaryPanelEl?.classList.add('hidden');
    }
  }
});

window.addEventListener('keyup', (e) => keys.delete(e.code));

renderer.domElement.addEventListener('click', () => {
  renderer.domElement.requestPointerLock?.();
});

window.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement === renderer.domElement) {
    cameraYaw -= e.movementX * 0.0028;
    cameraPitch = Math.max(0.08, Math.min(1.35, cameraPitch + e.movementY * 0.0025));
  }
});

window.addEventListener(
  'wheel',
  (e) => {
    cameraDist = Math.max(4, Math.min(45, cameraDist + e.deltaY * 0.01));
  },
  { passive: true }
);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function toggleVehicle() {
  if (activeCar) {
    // Vystoupit vedle auta
    activeCar.occupied = false;
    player.position.set(activeCar.position.x + 2.4, activeCar.position.y, activeCar.position.z);
    player.setActive(true);
    activeCar = null;
    modeBadgeEl.textContent = player.flying ? 'Létání' : 'Chůze';
    modeBadgeEl.classList.remove('driving');
    return true;
  } else {
    let nearest = null;
    let bestDist = 5.5;
    for (const c of cars) {
      const d = player.position.distanceTo(c.position);
      if (d < bestDist) {
        bestDist = d;
        nearest = c;
      }
    }
    if (nearest) {
      nearest.occupied = true;
      nearest.takenByPlayer = true;
      activeCar = nearest;
      player.setActive(false);
      modeBadgeEl.textContent = nearest.modelType === 'roomster' ? 'Roomster' : 'VW up!';
      modeBadgeEl.classList.add('driving');
      return true;
    }
  }
  return false;
}

// Tlačítka rychlého přesunu
document.querySelectorAll('.teleport-buttons button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    if (target === 'auto') {
      if (activeCar) return;
      player.position.set(car.position.x + 2.5, car.position.y, car.position.z + 2.5);
      player.snapToTerrain();
      return;
    }
    const loc = LANDMARK_LOCATIONS[target];
    if (!loc) return;
    const { x, z } = wgs84ToMeters(loc.lon, loc.lat);
    if (activeCar) {
      activeCar.position.set(x, 0, z + 18);
      activeCar.speed = 0;
      activeCar.snapToTerrain();
    } else {
      player.position.set(x, 0, z + 18);
      player.snapToTerrain();
    }
  });
});

// Inicializace terénu a GeoJSON světa
async function init() {
  const hasDem = await terrain.loadOptionalDem('/terrain.json');
  const terrainMesh = terrain.createMesh(12000, 320);
  scene.add(terrainMesh);

  try {
    const stats = await loadMapWorld(scene, terrain, collisionWorld);
    mapStats = stats;
    trafficSystem = new TrafficSystem(scene, terrain, collisionWorld, stats.roadPaths, cars, 48);
    createChateauPark(scene, terrain);
    createNamestiMiru(scene, terrain);

    // Zelený kopec Hora Ebott + štítek na vrcholu
    const ebott = createEbottHill(scene, terrain);
    scene.add(createBuildingLabel('Hora Ebott', ebott.pos.x, ebott.baseY + ebott.peakH + 5, ebott.pos.z));
    mapillaryLayer = await createMapillaryLayer(scene, terrain);
    const demLabel = hasDem ? 'ČÚZK DEM' : 'údolí Rokytné';
    const mlyLabel = mapillaryLayer ? `, ${mapillaryLayer.count} Mapillary snímků` : '';
    statusEl.textContent = `Načteno (${stats.sourceName}): ${stats.buildingCount} budov, ${stats.roadCount} cest, ${stats.landmarkCount} dominant (${demLabel}${mlyLabel})`;
  } catch (err) {
    statusEl.textContent = `Chyba načtení mapy: ${err.message}`;
  }

  player.snapToTerrain();
  cars.forEach((c) => c.snapToTerrain());
}

init();

// Herní smyčka
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());

  const playerSpeed = player.update(dt, keys, cameraYaw);
  if (inChurchInterior) {
    player.flying = false;
    player.position.y = 0;
    player.position.x = Math.max(-13.5, Math.min(20.0, player.position.x));
    player.position.z = Math.max(-11.5, Math.min(11.5, player.position.z));
    player.mesh.position.copy(player.position);
    cameraDist = Math.min(cameraDist, 13.5);
  }
  if (trafficSystem && !inChurchInterior) trafficSystem.update(dt);
  let activeCarSpeed = 0;
  for (const c of cars) {
    const s = c.update(dt, keys);
    if (c === activeCar) activeCarSpeed = s;
  }

  const activePos = activeCar ? activeCar.position : player.position;
  const activeSpeed = activeCar ? activeCarSpeed : playerSpeed;

  // Kamera třetí osoby
  const targetY = activePos.y + (activeCar ? 1.6 : 1.7);
  const camX = activePos.x + Math.sin(cameraYaw) * Math.cos(cameraPitch) * cameraDist;
  const camY = targetY + Math.sin(cameraPitch) * cameraDist;
  const camZ = activePos.z + Math.cos(cameraYaw) * Math.cos(cameraPitch) * cameraDist;

  camera.position.set(camX, camY, camZ);
  camera.lookAt(activePos.x, targetY, activePos.z);

  // Stínová kamera sleduje hráče/auto
  sunLight.position.set(activePos.x + 140, activePos.y + 220, activePos.z + 110);
  sunLight.target.position.copy(activePos);

  // Aktualizace HUD
  if (inChurchInterior) {
    modeBadgeEl.textContent = 'Kostel sv. Markéty';
    interiorBtnEl?.classList.remove('hidden');
    if (interiorBtnEl) interiorBtnEl.textContent = 'Odejít z kostela [E]';
  } else {
    if (!activeCar) {
      modeBadgeEl.textContent = player.flying ? 'Létání' : 'Chůze';
    }
    const nearKostel =
      !activeCar &&
      Math.hypot(player.position.x - kostelPos.x, player.position.z - kostelPos.z) < 26;
    if (interiorBtnEl) {
      interiorBtnEl.classList.toggle('hidden', !nearKostel);
      if (nearKostel) interiorBtnEl.textContent = 'Vstoupit do kostela [E]';
    }
  }
  speedEl.textContent = `${Math.round(activeSpeed * 3.6)} km/h`;
  const gps = metersToWgs84(activePos.x, activePos.z);
  coordsEl.textContent = `${gps.lat.toFixed(5)}° N, ${gps.lon.toFixed(5)}° E`;

  if (mapillaryActive && mapillaryLayer) {
    const nearest = mapillaryLayer.findNearest(activePos.x, activePos.z, 1500);
    if (nearest) {
      mapillaryPanelEl.classList.remove('hidden');
      if (mapillaryImgEl.dataset.spotId !== String(nearest.id)) {
        mapillaryImgEl.dataset.spotId = String(nearest.id);
        mapillaryImgEl.src = nearest.url;
      }
      mapillaryMetaEl.textContent = `Vzdálenost: ${Math.round(nearest.dist)} m | Azimut: ${Math.round(nearest.angle)}°`;
    }
  }

  renderer.render(inChurchInterior ? churchInterior.scene : scene, camera);
}

animate();
