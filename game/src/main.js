import * as THREE from 'three';
import { TerrainSystem } from './world/terrain.js';
import { loadMapWorld } from './world/mapLoader.js';
import { createChateauPark } from './world/park.js';
import { createBuildingLabel } from './world/textures.js';
import { LANDMARK_LOCATIONS, createEbottHill, createNamestiMiru, createSportovniAreal, createKostelInteriorScene, createSportHallBillboard, createBusStops, createParcelBoxes, createBusStationParking } from './world/landmarks.js';
import { wgs84ToMeters, metersToWgs84 } from './world/geo.js';
import { CollisionWorld } from './physics/collision.js';
import { PlayerController } from './entities/player.js';
import { CarEntity, resolveCarCollisions } from './entities/car.js';
import { TrafficSystem } from './entities/traffic.js';
import { WeaponSystem } from './entities/weapons.js';
import { AutobazarKudlacek } from './world/autobazar.js';
import { TaxiSystem } from './entities/taxi.js';
import { SoundSystem } from './systems/audio.js';
import { loadSaveState, writeSaveState } from './systems/saveState.js';
import { GarageSystem } from './world/garage.js';
import { GasStationSystem } from './world/gasStation.js';
import { ParcelDeliverySystem } from './entities/parcels.js';
import { PedestrianSystem } from './entities/pedestrians.js';
import { PoliceSystem } from './entities/police.js';

const appEl = document.getElementById('app');
const statusEl = document.getElementById('status-text');
const modeBadgeEl = document.getElementById('mode-badge');
const speedEl = document.getElementById('speed-text');
const coordsEl = document.getElementById('coords-text');
const mapOpenBtnEl = document.getElementById('map-open-btn');
const mapModalEl = document.getElementById('map-modal');
const mapCanvasEl = document.getElementById('map-canvas');
const mapCloseBtnEl = document.getElementById('map-close-btn');
const mapZoomCityEl = document.getElementById('map-zoom-city');
const mapZoomRegionEl = document.getElementById('map-zoom-region');
const interiorBtnEl = document.getElementById('interior-btn');

// Scéna, kamera, renderer
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xc7dce8, 0.00048);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.25, 3500);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
appEl.appendChild(renderer.domElement);

// Procedurální atmosférická obloha se sluncem a oparem u horizontu
const sunDirVec = new THREE.Vector3(140, 145, 110).normalize();
const skyDome = new THREE.Mesh(
  new THREE.SphereGeometry(2800, 32, 20),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: sunDirVec },
      uNight: { value: 0.0 }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform float uNight;
      varying vec3 vWorldDir;
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 zenith = mix(vec3(0.28, 0.54, 0.82), vec3(0.03, 0.05, 0.14), uNight);
        vec3 horizon = mix(vec3(0.80, 0.88, 0.93), vec3(0.08, 0.12, 0.22), uNight);
        vec3 col = mix(horizon, zenith, pow(h, 0.55));
        float sunAmt = max(dot(d, uSunDir), 0.0);
        col += vec3(1.0, 0.92, 0.74) * pow(sunAmt, 14.0) * 0.28 * (1.0 - uNight);
        col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9985, 0.9998, sunAmt) * 0.9 * (1.0 - uNight);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  })
);
scene.add(skyDome);

// Osvětlení (chladná obloha + teplý odraz země + pozdně odpolední slunce)
const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x6b604d, 0.95);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.85);
sunLight.position.set(140, 145, 110);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 20;
sunLight.shadow.camera.far = 900;
sunLight.shadow.bias = -0.0004;
sunLight.shadow.normalBias = 0.03;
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
player.setCars(cars);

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
const WORLD_CAR_MODELS = ['up', 'roomster', 'vw_golf', 'vw_passat', 'vw_tiguan', 'vw_beetle', 'vw_transporter', 'skoda_fabia', 'skoda_octavia', 'skoda_kodiaq'];
parkingSlots.forEach((slot, idx) => {
  const color = PARKING_COLORS[idx % PARKING_COLORS.length];
  const parkedCar = new CarEntity(scene, terrain, collisionWorld, {
    model: WORLD_CAR_MODELS[idx % WORLD_CAR_MODELS.length],
    color,
    x: slot.x,
    z: slot.z,
    heading: slot.h + (idx % 2 === 0 ? 0.03 : -0.02)
  });
  cars.push(parkedCar);
});
let activeCar = null;
const soundSystem = new SoundSystem();
window.__hrejSound = soundSystem;
const savedData = loadSaveState();

const weaponSystem = new WeaponSystem(scene, terrain, player, cars, collisionWorld);
if (savedData) {
  if (typeof savedData.money === 'number') {
    weaponSystem.money = savedData.money;
    weaponSystem._lastSavedMoney = savedData.money;
  }
  if (typeof savedData.bankMoney === 'number') weaponSystem.bankMoney = savedData.bankMoney;
  if (typeof savedData.ammo === 'number') weaponSystem.ammo = savedData.ammo;
  if (Array.isArray(savedData.weapons) && savedData.weapons.length > 0) {
    weaponSystem.weapons = savedData.weapons;
    weaponSystem.selectedIdx = Math.min(1, weaponSystem.weapons.length - 1);
  }
  weaponSystem.updateWeaponVisibility();
}

const autobazar = new AutobazarKudlacek(scene, terrain, collisionWorld, cars, weaponSystem, player);
const taxiSystem = new TaxiSystem(scene, terrain, collisionWorld, cars, weaponSystem, player);
const garageSystem = new GarageSystem(scene, terrain, collisionWorld, cars, weaponSystem, player, savedData?.ownedCars || []);
const gasStation = new GasStationSystem(scene, terrain, collisionWorld, weaponSystem, player);
const parcelSystem = new ParcelDeliverySystem(scene, terrain, weaponSystem, player);
const pedestrianSystem = new PedestrianSystem(scene, terrain, collisionWorld);
weaponSystem.pedestrianSystem = pedestrianSystem;
const policeSystem = new PoliceSystem(scene, terrain, collisionWorld, cars, weaponSystem, player, garageSystem, autobazar);
window.__hrejPolice = policeSystem;

const persistGame = () => {
  writeSaveState({
    money: weaponSystem.money,
    bankMoney: weaponSystem.bankMoney,
    ammo: weaponSystem.ammo,
    weapons: weaponSystem.weapons,
    ownedCars: garageSystem.ownedCars
  });
};
weaponSystem.onStateChange = persistGame;
garageSystem.onChange = persistGame;
autobazar.onBuyCar = (spec) => garageSystem.addOwnedCar(spec);

// Pouliční lampy pro noční režim
const nightLights = [];
for (const [lx, lz] of [[182, 42], [198, 28], [-82, -225], [-92, 495], [318, -118]]) {
  const pl = new THREE.PointLight(0xfef08a, 0, 38, 1.5);
  pl.position.set(lx, terrain.getSurfaceHeight(lx, lz) + 6.5, lz);
  scene.add(pl);
  nightLights.push(pl);
}

let dayCycleTime = 0.25; // 0..1 (0.25 = den, 0.75 = noc)
let autoDayCycle = true;
const dayNightBtn = document.createElement('button');
dayNightBtn.type = 'button';
dayNightBtn.textContent = '☀️ Den [N]';
dayNightBtn.style.cssText =
  'position:fixed;top:14px;right:16px;z-index:45;padding:7px 12px;border-radius:10px;background:rgba(15,23,42,0.84);color:#fde047;border:1px solid rgba(250,204,21,0.35);font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;';
document.body.appendChild(dayNightBtn);
dayNightBtn.addEventListener('click', () => {
  autoDayCycle = false;
  dayCycleTime = (dayCycleTime >= 0.5 ? 0.22 : 0.76);
});

// Mini-mapa v levém dolním rohu
const minimapCanvas = document.createElement('canvas');
minimapCanvas.width = 164;
minimapCanvas.height = 164;
minimapCanvas.style.cssText =
  'position:fixed;left:16px;bottom:124px;z-index:40;width:164px;height:164px;border-radius:18px;border:2px solid rgba(255,255,255,0.22);background:rgba(15,23,42,0.85);box-shadow:0 10px 28px rgba(0,0,0,0.45);pointer-events:none;';
document.body.appendChild(minimapCanvas);
const minimapCtx = minimapCanvas.getContext('2d');

const DEV_POINT_X = 492.8;
const DEV_POINT_Z = 31.5;
const devRing = new THREE.Mesh(
  new THREE.RingGeometry(1.6, 2.2, 28).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
);
devRing.position.set(DEV_POINT_X, terrain.getSurfaceHeight(DEV_POINT_X, DEV_POINT_Z) + 0.12, DEV_POINT_Z);
scene.add(devRing);
let wasInsideDevPoint = false;

const extraPromptEl = document.createElement('button');
extraPromptEl.type = 'button';
extraPromptEl.style.cssText =
  'position:fixed;left:50%;bottom:284px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.92);color:#67e8f9;border:1px solid rgba(56,189,248,0.55);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;';
document.body.appendChild(extraPromptEl);
extraPromptEl.addEventListener('click', () => {
  const refPos = activeCar ? activeCar.position : player.position;
  if (gasStation.isNearStation(refPos)) gasStation.openMenu(activeCar);
  else if (garageSystem.isNearGarage(player.position)) garageSystem.openMenu();
  else if (parcelSystem.isNearHub(player.position)) parcelSystem.openMenu();
});

const taxiPromptEl = document.createElement('button');
taxiPromptEl.type = 'button';
taxiPromptEl.style.cssText =
  'position:fixed;left:50%;bottom:236px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.92);color:#fde047;border:1px solid rgba(250,204,21,0.55);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;';
document.body.appendChild(taxiPromptEl);
taxiPromptEl.addEventListener('click', () => {
  if (!activeCar && taxiSystem.isNearTaxi(player.position)) toggleVehicle();
});

const autobazarPromptEl = document.createElement('button');
autobazarPromptEl.type = 'button';
autobazarPromptEl.style.cssText =
  'position:fixed;left:50%;bottom:188px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.92);color:#facc15;border:1px solid rgba(250,204,21,0.55);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;';
document.body.appendChild(autobazarPromptEl);
autobazarPromptEl.addEventListener('click', () => autobazar.openMenu());

// Stav vstupů a kamery
const keys = new Set();
let cameraYaw = 0.2;
let cameraPitch = 0.35;
let cameraDist = 11;
let busCamYaw = 0.35;
let busCamYawOffset = 0;
let busCamPitch = 0.72;
let busCamDist = 125;
let middleMouseDown = false;

// Samostatné prostředí interiéru kostela sv. Markéty
const kostelPos = wgs84ToMeters(LANDMARK_LOCATIONS.kostel.lon, LANDMARK_LOCATIONS.kostel.lat);
const churchInterior = createKostelInteriorScene();
player.setIndoorCollisionWorld(churchInterior.collisionWorld);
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
  // Postavíme hráče bezpečně na ulici před hlavní vchod kostela (mimo zdi a textury)
  player.position.set(kostelPos.x - 24, 0, kostelPos.z);
  player.velocityY = 0;
  player.onGround = true;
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
let mapOpen = false;
let busMenuOpen = false;
let mapTrip = null;
let lastSpacePress = 0;

// Modální okno výběru okolní obce pro čekající autobus na autobusovém nádraží
const busMenuEl = document.createElement('div');
busMenuEl.style.cssText =
  'position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.68);backdrop-filter:blur(4px);';
document.body.appendChild(busMenuEl);

const busPromptEl = document.createElement('button');
busPromptEl.type = 'button';
busPromptEl.textContent = 'Nastoupit do autobusu [E]';
busPromptEl.style.cssText =
  'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.9);color:#fde047;border:1px solid rgba(250,204,21,0.5);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;';
document.body.appendChild(busPromptEl);
busPromptEl.addEventListener('click', () => openBusMenu());

function closeBusMenu() {
  busMenuOpen = false;
  busMenuEl.style.display = 'none';
}

function openBusMenu(busObj = null) {
  if (!trafficSystem || trafficSystem.isShuttleRiding() || activeCar) return;
  const targetBus = busObj || trafficSystem.getNearestStationBus(player.position) || trafficSystem.shuttleBus;
  document.exitPointerLock?.();
  busMenuOpen = true;

  const villages = [
    { key: 'blatnice', label: 'Blatnice' },
    { key: 'bohusice', label: 'Bohušice' },
    { key: 'bonov', label: 'Boňov' },
    { key: 'lesunky', label: 'Lesůňky' },
    { key: 'lukov', label: 'Lukov' },
    { key: 'ohrazenice', label: 'Ohrazenice' },
    { key: 'popovice', label: 'Popovice' },
    { key: 'prilozany', label: 'Příložany' },
    { key: 'pristpo', label: 'Příštpo' },
    { key: 'ratiborice', label: 'Ratibořice' },
    { key: 'vacenovice', label: 'Vacenovice' }
  ];

  const card = document.createElement('div');
  card.style.cssText =
    'width:min(420px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.18);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.55);';

  const title = document.createElement('div');
  title.textContent = 'Autobusová linka · Vyber cílovou obec (3 Kč/km)';
  title.style.cssText = 'font-size:15px;font-weight:700;margin-bottom:4px;color:#facc15;';
  card.appendChild(title);

  const cashInfo = document.createElement('div');
  cashInfo.textContent = `Hotovost: ${weaponSystem.formatKc(weaponSystem.money)}`;
  cashInfo.style.cssText = 'font-size:13px;font-weight:600;color:#4ade80;margin-bottom:12px;';
  card.appendChild(cashInfo);

  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;';

  const startRide = (destX, destZ, label, fare) => {
    if (weaponSystem.money < fare) {
      weaponSystem.showToast(`Nemáš dost peněz na jízdenku (${fare} Kč)! Zajdi k bankomatu.`);
      return;
    }
    weaponSystem.money -= fare;
    weaponSystem.updateWeaponVisibility();
    weaponSystem.showToast(`Jízdenka ${label}: -${fare} Kč`);
    closeBusMenu();
    player.setActive(false);
    player.flying = false;
    busCamYawOffset = 0;
    busCamPitch = 0.72;
    busCamYaw = targetBus?.heading ?? 0;
    cameraDist = Math.max(cameraDist, 14);
    trafficSystem.startShuttleTrip(destX, destZ, label, (busPos) => {
      player.position.set(busPos.x + 2.8, busPos.y, busPos.z);
      player.snapToTerrain();
      player.setActive(true);
      modeBadgeEl.textContent = 'Chůze';
    }, targetBus);
  };

  for (const v of villages) {
    const loc = LANDMARK_LOCATIONS[v.key];
    if (!loc) continue;
    const { x, z } = wgs84ToMeters(loc.lon, loc.lat);
    const distKm = trafficSystem.estimateShuttleDistance(x, z, targetBus) / 1000;
    const fare = Math.max(1, Math.round(distKm * 3));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = `<div style="font-weight:700;">${v.label}</div><div style="font-size:11px;color:#fde047;">${distKm.toFixed(1)} km · ${fare} Kč</div>`;
    btn.style.cssText =
      'padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#1e293b;color:#f8fafc;font:600 13px/1.25 system-ui,sans-serif;cursor:pointer;text-align:left;';
    btn.addEventListener('click', () => startRide(x, z, v.label, fare));
    grid.appendChild(btn);
  }
  card.appendChild(grid);

  const backDistKm = trafficSystem.estimateShuttleDistance(-72.5, -238.5, targetBus) / 1000;
  const backFare = backDistKm < 0.05 ? 0 : Math.max(1, Math.round(backDistKm * 3));
  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.textContent =
    backFare > 0
      ? `Zpět na Autobusové nádraží (${backDistKm.toFixed(1)} km · ${backFare} Kč)`
      : 'Zpět na Autobusové nádraží Jaroměřice';
  backBtn.style.cssText =
    'width:100%;padding:9px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:#0c4a6e;color:#e0f2fe;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;';
  backBtn.addEventListener('click', () => startRide(-72.5, -238.5, 'Autobusové nádraží', backFare));
  card.appendChild(backBtn);

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.textContent = 'Zavřít [Esc]';
  cancelBtn.style.cssText =
    'width:100%;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#94a3b8;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;';
  cancelBtn.addEventListener('click', closeBusMenu);
  card.appendChild(cancelBtn);

  busMenuEl.innerHTML = '';
  busMenuEl.appendChild(card);
  busMenuEl.style.display = 'flex';
}

const mapView = { cx: 40, cz: 30, scale: 0.42 }; // px per meter

const isInsideJaromerice = (x, z) => x >= -750 && x <= 950 && z >= -650 && z <= 750;

const startMapRoadTrip = (destX, destZ, speedRate = 320, onDone = null) => {
  const isCar = Boolean(activeCar);
  const startPos = isCar ? activeCar.position : player.position;
  let route = mapStats?.findRoadPath ? mapStats.findRoadPath(startPos.x, startPos.z, destX, destZ) : [];
  if (!route || route.length === 0) {
    route = [{ x: startPos.x, z: startPos.z }];
  } else if (Math.hypot(route[0].x - startPos.x, route[0].z - startPos.z) > 2.0) {
    route.unshift({ x: startPos.x, z: startPos.z });
  }
  const last = route[route.length - 1];
  if (Math.hypot(last.x - destX, last.z - destZ) > 2.5) {
    route.push({ x: destX, z: destZ });
  }
  if (route.length < 2) {
    if (onDone) onDone();
    return;
  }

  const cumDist = [0];
  let totalDist = 0;
  for (let i = 1; i < route.length; i++) {
    totalDist += Math.hypot(route[i].x - route[i - 1].x, route[i].z - route[i - 1].z);
    cumDist.push(totalDist);
  }
  if (totalDist < 3) {
    if (isCar) {
      activeCar.position.set(destX, 0, destZ);
      activeCar.snapToTerrain();
    } else {
      player.position.set(destX, 0, destZ);
      player.snapToTerrain();
    }
    if (onDone) onDone();
    return;
  }

  const dx0 = route[1].x - route[0].x;
  const dz0 = route[1].z - route[0].z;
  const initHeading = Math.atan2(-dx0, -dz0);
  busCamYaw = initHeading;
  if (isCar) activeCar.speed = 0;
  else {
    player.flying = false;
    player.velocityY = 0;
  }

  mapTrip = {
    routePts: route,
    cumDist,
    totalDist,
    time: 0,
    duration: Math.max(1.4, Math.min(9.0, totalDist / speedRate)),
    isCar,
    heading: initHeading,
    speed: 0,
    onDone
  };
};

const launchBusFromStation = (destX, destZ, destLabel) => {
  if (!trafficSystem?.shuttleBus || trafficSystem.isShuttleRiding()) return;
  if (trafficSystem.shuttleBus.entity?.exploded) {
    weaponSystem.showToast('Autobus byl zničen! Nelze odjet.', 3.5);
    return;
  }

  const waitX = -72.5;
  const waitZ = -238.5;
  const sb = trafficSystem.shuttleBus;
  const waitY = terrain.getSurfaceHeight(waitX, waitZ) + 0.24;
  sb.position.set(waitX, waitY, waitZ);
  sb.mesh.position.copy(sb.position);

  const distKm = trafficSystem.estimateShuttleDistance(destX, destZ, sb) / 1000;
  const fare = Math.max(1, Math.round(distKm * 3));
  if (weaponSystem.money < fare) {
    weaponSystem.showToast(`Nemáš dost peněz na jízdenku autobusem (${fare} Kč)! Zajdi k bankomatu.`, 4.5);
    return;
  }

  if (activeCar) {
    activeCar.occupied = false;
    activeCar = null;
  }
  weaponSystem.money -= fare;
  weaponSystem.updateWeaponVisibility();
  weaponSystem.showToast(`Odjezd autobusem · Jízdenka ${destLabel}: -${fare} Kč`, 4.0);

  player.setActive(false);
  player.flying = false;
  busCamYawOffset = 0;
  busCamPitch = 0.72;
  busCamYaw = sb.heading ?? 0;
  trafficSystem.startShuttleTrip(destX, destZ, destLabel, (busPos) => {
    player.position.set(busPos.x + 2.8, busPos.y, busPos.z);
    player.snapToTerrain();
    player.setActive(true);
    modeBadgeEl.textContent = 'Chůze';
  }, sb);
};

const teleportToWorld = (x, z, destLabel = 'Mimo Jaroměřice') => {
  if (inChurchInterior) exitChurchInterior();
  const isCar = Boolean(activeCar);
  const startPos = isCar ? activeCar.position : player.position;
  const playerInCity = isInsideJaromerice(startPos.x, startPos.z);
  const destInCity = isInsideJaromerice(x, z);

  // Z obcí mimo Jaroměřice není teleport přes mapu povolen – pouze rychlý transport autobusem
  if (!playerInCity) {
    weaponSystem.showToast('Z obcí je možný pouze rychlý transport autobusem! Nastup do autobusu [E].', 4.5);
    return;
  }

  // Z Jaroměřic při kliknutí mimo Jaroměřice se postava přesune k autobusovému nádraží k autobusu (nastoupení je na hráči)
  if (!destInCity) {
    const waitX = -70.0;
    const waitZ = -236.0;
    if (Math.hypot(startPos.x - waitX, startPos.z - waitZ) < 12) {
      weaponSystem.showToast('Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.', 4.0);
    } else {
      weaponSystem.showToast('Přesun k autobusu na autobusové nádraží…', 3.0);
      startMapRoadTrip(waitX, waitZ, 380, () => {
        weaponSystem.showToast('Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.', 4.0);
      });
    }
    return;
  }

  startMapRoadTrip(x, z, 320, null);
};

const getMapPins = () => {
  const districts = new Set(['bonov', 'ohrazenice', 'popovice', 'prilozany', 'ratiborice', 'vacenovice']);
  const villages = new Set(['blatnice', 'bohusice', 'lesunky', 'lukov', 'pristpo']);
  const pins = [];
  for (const [key, loc] of Object.entries(LANDMARK_LOCATIONS)) {
    const { x, z } = wgs84ToMeters(loc.lon, loc.lat);
    const cat = villages.has(key) ? 'village' : districts.has(key) ? 'district' : 'landmark';
    pins.push({ key, label: loc.label.replace(' Jaroměřice nad Rokytnou', ''), x, z, cat });
  }
  pins.push({ key: 'sportovni_areal', label: 'Sportovní areál', x: -351.0, z: 8.5, cat: 'landmark' });
  pins.push({ key: 'autobusove_nadrazi', label: 'Autobusové nádraží', x: -74.0, z: -188.0, cat: 'landmark' });
  pins.push({ key: 'bankomat', label: 'Bankomat (Radnice)', x: 203.8, z: 47.2, cat: 'landmark' });
  pins.push({ key: 'strelnice', label: 'Střelnice (Obchod)', x: 332.8, z: 228.8, cat: 'landmark' });
  pins.push({ key: 'auto', label: 'Auto', x: car.position.x, z: car.position.z, cat: 'landmark' });
  pins.push({ key: 'autobazar', label: 'Autobazar Kudláček', x: -92.0, z: 502.0, cat: 'landmark' });
  pins.push({ key: 'taxi', label: 'Taxi stanoviště', x: -51.5, z: -216.8, cat: 'landmark' });
  pins.push({ key: 'garage', label: 'Vlastní garáž', x: 319.0, z: -117.5, cat: 'landmark' });
  pins.push({ key: 'fuel', label: 'Čerpací stanice', x: -167.5, z: 609.0, cat: 'landmark' });
  pins.push({ key: 'police', label: 'Policie ČR · Služebna', x: -73.6, z: -138.0, cat: 'landmark' });
  pins.push({ key: 'dev_405', label: 'K Ráji 405 (Dev +100k)', x: DEV_POINT_X, z: DEV_POINT_Z, cat: 'landmark' });
  return pins;
};

const drawTeleportMap = () => {
  if (!mapOpen || !mapCanvasEl) return;
  const rect = mapCanvasEl.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(300, Math.round(rect.width));
  const h = Math.max(240, Math.round(rect.height));
  if (mapCanvasEl.width !== w * dpr || mapCanvasEl.height !== h * dpr) {
    mapCanvasEl.width = w * dpr;
    mapCanvasEl.height = h * dpr;
  }
  const ctx = mapCanvasEl.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  const toScreen = (wx, wz) => ({
    sx: w * 0.5 + (wx - mapView.cx) * mapView.scale,
    sy: h * 0.5 + (wz - mapView.cz) * mapView.scale
  });

  // Parky
  if (mapStats?.parkPolys) {
    ctx.fillStyle = 'rgba(21, 128, 61, 0.42)';
    for (const poly of mapStats.parkPolys) {
      if (poly.length < 3) continue;
      ctx.beginPath();
      poly.forEach((p, idx) => {
        const { sx, sy } = toScreen(p.x, p.z);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.closePath();
      ctx.fill();
    }
  }

  // Vodní toky
  if (mapStats?.waterPaths) {
    ctx.strokeStyle = '#0284c7';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const wp of mapStats.waterPaths) {
      if (wp.pts.length < 2) continue;
      ctx.lineWidth = Math.max(1.5, wp.width * mapView.scale * 0.7);
      ctx.beginPath();
      wp.pts.forEach((p, idx) => {
        const { sx, sy } = toScreen(p.x, p.z);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
    }
  }

  // Silnice a cesty
  if (mapStats?.roadPaths) {
    ctx.strokeStyle = '#64748b';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(1, 5.5 * mapView.scale);
    for (const path of mapStats.roadPaths) {
      if (path.length < 2) continue;
      ctx.beginPath();
      path.forEach((p, idx) => {
        const { sx, sy } = toScreen(p.x, p.z);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
    }
  }

  // Teleport špendlíky
  const pins = getMapPins();
  const catColor = { landmark: '#facc15', district: '#4ade80', village: '#38bdf8' };
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  for (const pin of pins) {
    const { sx, sy } = toScreen(pin.x, pin.z);
    if (sx < -40 || sx > w + 40 || sy < -20 || sy > h + 20) continue;
    ctx.fillStyle = catColor[pin.cat];
    ctx.beginPath();
    ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const tw = ctx.measureText(pin.label).width;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
    ctx.fillRect(sx + 8, sy - 8, tw + 8, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(pin.label, sx + 12, sy);
  }

  // Pozice hráče / auta
  const pPos = activeCar ? activeCar.position : player.position;
  const { sx: px, sy: py } = toScreen(pPos.x, pPos.z);
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(px, py, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();
};

const setMapPreset = (mode) => {
  if (mode === 'region') {
    mapView.cx = -100;
    mapView.cz = 200;
    mapView.scale = 0.068;
    mapZoomRegionEl?.classList.add('active');
    mapZoomCityEl?.classList.remove('active');
  } else {
    mapView.cx = 40;
    mapView.cz = 30;
    mapView.scale = 0.42;
    mapZoomCityEl?.classList.add('active');
    mapZoomRegionEl?.classList.remove('active');
  }
  drawTeleportMap();
};

const toggleMapModal = (forceState = null) => {
  mapOpen = forceState !== null ? forceState : !mapOpen;
  mapModalEl?.classList.toggle('hidden', !mapOpen);
  if (mapOpen) {
    keys.clear();
    document.exitPointerLock?.();
    drawTeleportMap();
    requestAnimationFrame(drawTeleportMap);
  }
};

mapOpenBtnEl?.addEventListener('click', () => toggleMapModal(true));
mapCloseBtnEl?.addEventListener('click', () => toggleMapModal(false));
mapZoomCityEl?.addEventListener('click', () => setMapPreset('city'));
mapZoomRegionEl?.addEventListener('click', () => setMapPreset('region'));
mapModalEl?.addEventListener('click', (e) => {
  if (e.target === mapModalEl) toggleMapModal(false);
});

let mapDrag = null;
mapCanvasEl?.addEventListener('pointerdown', (e) => {
  mapDrag = { x: e.clientX, y: e.clientY, cx: mapView.cx, cz: mapView.cz, moved: false };
  mapCanvasEl.setPointerCapture?.(e.pointerId);
});
mapCanvasEl?.addEventListener('pointermove', (e) => {
  if (!mapDrag) return;
  const dx = e.clientX - mapDrag.x;
  const dy = e.clientY - mapDrag.y;
  if (Math.hypot(dx, dy) > 4) mapDrag.moved = true;
  mapView.cx = mapDrag.cx - dx / mapView.scale;
  mapView.cz = mapDrag.cz - dy / mapView.scale;
  drawTeleportMap();
});
mapCanvasEl?.addEventListener('pointerup', (e) => {
  if (!mapDrag) return;
  const wasClick = !mapDrag.moved;
  mapDrag = null;
  if (!wasClick) return;

  const rect = mapCanvasEl.getBoundingClientRect();
  const sx = e.clientX - rect.left;
  const sy = e.clientY - rect.top;
  const w = rect.width;
  const h = rect.height;

  // Nejprve zkontrolujeme kliknutí na špendlík (v okruhu 16 px)
  const pins = getMapPins();
  let bestPin = null;
  let bestDist = 16;
  for (const pin of pins) {
    const psx = w * 0.5 + (pin.x - mapView.cx) * mapView.scale;
    const psy = h * 0.5 + (pin.z - mapView.cz) * mapView.scale;
    const d = Math.hypot(sx - psx, sy - psy);
    if (d < bestDist) {
      bestDist = d;
      bestPin = pin;
    }
  }
  if (bestPin) {
    const zOff = bestPin.key === 'auto' ? 2.5 : 18;
    teleportToWorld(bestPin.x, bestPin.z + zOff, bestPin.label);
    toggleMapModal(false);
    return;
  }

  // Jinak teleport na libovolné kliknuté místo na mapě
  const wx = mapView.cx + (sx - w * 0.5) / mapView.scale;
  const wz = mapView.cz + (sy - h * 0.5) / mapView.scale;
  teleportToWorld(wx, wz, 'Mimo Jaroměřice');
  toggleMapModal(false);
});
mapCanvasEl?.addEventListener('wheel', (e) => {
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
  mapView.scale = Math.max(0.03, Math.min(2.5, mapView.scale * factor));
  drawTeleportMap();
}, { passive: false });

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
    const refPos = activeCar ? activeCar.position : player.position;
    if (inChurchInterior) {
      exitChurchInterior();
    } else if (gasStation.isNearStation(refPos) && !trafficSystem?.isShuttleRiding()) {
      gasStation.openMenu(activeCar);
    } else if (garageSystem.isNearGarage(player.position) && !activeCar && !trafficSystem?.isShuttleRiding()) {
      garageSystem.openMenu();
    } else if (parcelSystem.isNearHub(player.position) && !activeCar && !trafficSystem?.isShuttleRiding()) {
      parcelSystem.openMenu();
    } else if (weaponSystem.isNearAtm(player.position) && !activeCar && !trafficSystem?.isShuttleRiding()) {
      weaponSystem.openAtmMenu();
    } else if (weaponSystem.isNearShootingRange(player.position) && !activeCar && !trafficSystem?.isShuttleRiding()) {
      weaponSystem.openShopMenu();
    } else if (weaponSystem.isNearTargetRange(player.position) && !activeCar && !trafficSystem?.isShuttleRiding()) {
      weaponSystem.toggleTargetMinigame();
    } else if (autobazar.isNearInteraction(player.position) && !activeCar && !trafficSystem?.isShuttleRiding()) {
      autobazar.openMenu();
    } else if (trafficSystem?.isNearShuttleBus(player.position) && !activeCar && !trafficSystem.isShuttleRiding()) {
      openBusMenu();
    } else if (!toggleVehicle() && !activeCar && Math.hypot(player.position.x - kostelPos.x, player.position.z - kostelPos.z) < 26) {
      enterChurchInterior();
    }
  }
  if (e.code === 'KeyH' && activeCar) {
    soundSystem.playHorn();
  }
  if (e.code === 'KeyN') {
    autoDayCycle = false;
    dayCycleTime = dayCycleTime >= 0.5 ? 0.22 : 0.76;
  }
  if (e.code === 'KeyT') {
    terrain.enabled = !terrain.enabled;
    terrain.updateGeometry();
    player.snapToTerrain();
    cars.forEach((c) => c.snapToTerrain());
    autobazar.refreshPositions();
    taxiSystem.refreshPositions();
    garageSystem.refreshPositions();
    gasStation.refreshPositions();
    parcelSystem.refreshPositions();
    policeSystem.refreshPositions();
    devRing.position.y = terrain.getSurfaceHeight(DEV_POINT_X, DEV_POINT_Z) + 0.12;
  }
  if (e.code === 'KeyO' && mapStats?.toggleOrtofotoRoofs) {
    mapStats.toggleOrtofotoRoofs();
  }
  if (e.code === 'KeyM') {
    toggleMapModal();
  }
  if (e.code === 'Escape') {
    if (mapOpen) toggleMapModal(false);
    if (busMenuOpen) closeBusMenu();
    if (autobazar.menuOpen) autobazar.closeMenu();
    if (garageSystem.menuOpen) garageSystem.closeMenu();
    if (gasStation.menuOpen) gasStation.closeMenu();
    if (parcelSystem.menuOpen) parcelSystem.closeMenu();
    if (weaponSystem.menuOpen) weaponSystem.closeMenus();
    else if (weaponSystem.minigameActive && !mapOpen && !busMenuOpen && !autobazar.menuOpen) weaponSystem.stopTargetMinigame();
  }
});

window.addEventListener('keyup', (e) => keys.delete(e.code));

renderer.domElement.addEventListener('click', () => {
  if (document.pointerLockElement !== renderer.domElement) {
    renderer.domElement.requestPointerLock?.();
  }
});

renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('mousedown', (e) => {
  if (mapOpen || busMenuOpen || weaponSystem.menuOpen || autobazar.menuOpen || garageSystem.menuOpen || gasStation.menuOpen || parcelSystem.menuOpen) return;
  if (e.button === 1) {
    e.preventDefault();
    middleMouseDown = true;
  } else if (e.button === 0 && document.pointerLockElement === renderer.domElement) {
    if (!activeCar && !inChurchInterior) {
      weaponSystem.setFiring(true);
      weaponSystem.shoot(camera);
    }
  } else if (e.button === 2) {
    if (!activeCar && !inChurchInterior) {
      weaponSystem.setAiming(true);
    }
  }
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 1) {
    middleMouseDown = false;
  } else if (e.button === 0) {
    weaponSystem.setFiring(false);
  } else if (e.button === 2) {
    weaponSystem.setAiming(false);
  }
});

window.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement === renderer.domElement || middleMouseDown) {
    if (trafficSystem?.isShuttleRiding()) {
      busCamYawOffset -= e.movementX * 0.004;
      busCamPitch = Math.max(0.12, Math.min(1.42, busCamPitch + e.movementY * 0.0035));
    } else {
      cameraYaw -= e.movementX * 0.0028;
      cameraPitch = Math.max(0.08, Math.min(1.35, cameraPitch + e.movementY * 0.0025));
    }
  }
});

window.addEventListener(
  'wheel',
  (e) => {
    if (trafficSystem?.isShuttleRiding()) {
      busCamDist = Math.max(12, Math.min(280, busCamDist + e.deltaY * 0.08));
      return;
    }
    if (!mapOpen && !activeCar && !inChurchInterior && weaponSystem.hasAnyWeapon() && !e.ctrlKey && !e.shiftKey) {
      weaponSystem.cycleWeapon(e.deltaY > 0 ? 1 : -1);
      return;
    }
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
      if (c.exploded || c.lockedForSale) continue;
      const d = player.position.distanceTo(c.position);
      if (d < bestDist) {
        bestDist = d;
        nearest = c;
      }
    }
    if (nearest) {
      nearest.occupied = true;
      nearest.takenByPlayer = true;
      if (nearest.isPolice) {
        policeSystem.reportCrime(4000, 'Krádež policejního auta');
      }
      activeCar = nearest;
      player.setActive(false);
      const MODEL_LABELS = {
        bus: 'Autobus',
        roomster: 'Roomster',
        vw_golf: 'VW Golf',
        vw_passat: 'VW Passat',
        vw_tiguan: 'VW Tiguan',
        vw_transporter: 'VW Transporter',
        vw_beetle: 'VW Brouk',
        skoda_fabia: 'Škoda Fabia',
        skoda_octavia: 'Škoda Octavia',
        skoda_kodiaq: 'Škoda Kodiaq',
        up: 'VW up!'
      };
      modeBadgeEl.textContent = nearest.displayName || MODEL_LABELS[nearest.modelType] || 'VW up!';
      modeBadgeEl.classList.add('driving');
      return true;
    }
  }
  return false;
}

// =========================================================================
// DOTYKOVÉ OVLÁDÁNÍ PRO MOBILY A TABLETY (joystick, kamera, pinch zoom, akce)
// =========================================================================
const joystickEl = document.getElementById('touch-joystick');
const knobEl = document.getElementById('touch-knob');
const btnTouchFly = document.getElementById('btn-touch-fly');
const btnTouchSprint = document.getElementById('btn-touch-sprint');
const btnTouchDown = document.getElementById('btn-touch-down');
const btnTouchAction = document.getElementById('btn-touch-action');
const btnTouchRepair = document.getElementById('btn-touch-repair');
const btnTouchJump = document.getElementById('btn-touch-jump');

let joyTouchId = null;
const updateJoystick = (clientX, clientY) => {
  if (!joystickEl || !knobEl) return;
  const rect = joystickEl.getBoundingClientRect();
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  const maxR = rect.width * 0.38;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
  const nx = dx / maxR;
  const ny = -dy / maxR;
  player.touchMoveX = nx;
  player.touchMoveY = ny;
  if (activeCar) {
    activeCar.touchSteer = -nx;
    activeCar.touchThrottle = ny;
  }
};

const resetJoystick = () => {
  joyTouchId = null;
  if (knobEl) knobEl.style.transform = 'translate(0px, 0px)';
  player.touchMoveX = 0;
  player.touchMoveY = 0;
  if (activeCar) {
    activeCar.touchSteer = 0;
    activeCar.touchThrottle = 0;
  }
};

joystickEl?.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (joyTouchId === null && e.changedTouches.length > 0) {
    const t = e.changedTouches[0];
    joyTouchId = t.identifier;
    updateJoystick(t.clientX, t.clientY);
  }
}, { passive: false });

joystickEl?.addEventListener('touchmove', (e) => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) {
      updateJoystick(t.clientX, t.clientY);
      break;
    }
  }
}, { passive: false });

joystickEl?.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) resetJoystick();
  }
});
joystickEl?.addEventListener('touchcancel', resetJoystick);

// Otáčení kamery tahem prstu po scéně + pinch-to-zoom dvěma prsty
let camTouchId = null;
let lastCamX = 0;
let lastCamY = 0;
let lastPinchDist = 0;

renderer.domElement.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1 && camTouchId === null) {
    const t = e.touches[0];
    camTouchId = t.identifier;
    lastCamX = t.clientX;
    lastCamY = t.clientY;
  } else if (e.touches.length === 2) {
    camTouchId = null;
    lastPinchDist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
  }
}, { passive: true });

renderer.domElement.addEventListener('touchmove', (e) => {
  if (e.touches.length === 1 && camTouchId !== null) {
    const t = e.touches[0];
    if (t.identifier === camTouchId) {
      cameraYaw -= (t.clientX - lastCamX) * 0.0055;
      cameraPitch = Math.max(0.08, Math.min(1.35, cameraPitch + (t.clientY - lastCamY) * 0.0045));
      lastCamX = t.clientX;
      lastCamY = t.clientY;
    }
  } else if (e.touches.length === 2) {
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    if (lastPinchDist > 0) {
      cameraDist = Math.max(4, Math.min(45, cameraDist - (dist - lastPinchDist) * 0.08));
    }
    lastPinchDist = dist;
  }
}, { passive: true });

renderer.domElement.addEventListener('touchend', (e) => {
  if (e.touches.length === 0) {
    camTouchId = null;
    lastPinchDist = 0;
  }
});

// Akční tlačítka na mobilu
const bindHoldKey = (el, code) => {
  if (!el) return;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    keys.add(code);
    el.classList.add('is-active');
  });
  const release = () => {
    keys.delete(code);
    el.classList.remove('is-active');
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('pointerleave', release);
};

bindHoldKey(btnTouchJump, 'Space');
bindHoldKey(btnTouchDown, 'KeyC');

let touchSprintOn = false;
btnTouchSprint?.addEventListener('click', () => {
  touchSprintOn = !touchSprintOn;
  if (touchSprintOn) keys.add('ShiftLeft');
  else keys.delete('ShiftLeft');
  btnTouchSprint.classList.toggle('is-active', touchSprintOn);
});

btnTouchFly?.addEventListener('click', () => {
  if (!player.active) return;
  const flying = player.toggleFly();
  modeBadgeEl.textContent = flying ? 'Létání' : 'Chůze';
  btnTouchFly.classList.toggle('is-active', flying);
  btnTouchDown?.classList.toggle('hidden', !flying);
});

btnTouchAction?.addEventListener('click', () => {
  if (inChurchInterior) {
    exitChurchInterior();
  } else if (!toggleVehicle() && !activeCar && Math.hypot(player.position.x - kostelPos.x, player.position.z - kostelPos.z) < 26) {
    enterChurchInterior();
  }
  if (activeCar) {
    btnTouchAction.textContent = 'Vystoupit';
    btnTouchFly?.classList.add('hidden');
    btnTouchDown?.classList.add('hidden');
    btnTouchJump && (btnTouchJump.textContent = 'Brzda');
  } else {
    btnTouchAction.textContent = 'Auto [E]';
    btnTouchFly?.classList.remove('hidden');
    btnTouchDown?.classList.toggle('hidden', !player.flying);
    btnTouchJump && (btnTouchJump.textContent = 'Skok');
  }
});

btnTouchRepair?.addEventListener('click', () => {
  activeCar?.repair();
});

const loadingScreenEl = document.getElementById('loading-screen');
const loadingBarEl = document.getElementById('loading-bar');
const loadingStatusEl = document.getElementById('loading-status');

function setLoadingProgress(pct, text) {
  if (loadingBarEl) loadingBarEl.style.width = `${pct}%`;
  if (loadingStatusEl && text) loadingStatusEl.textContent = text;
}

function hideLoadingScreen() {
  if (!loadingScreenEl) return;
  loadingScreenEl.style.opacity = '0';
  setTimeout(() => {
    loadingScreenEl.style.display = 'none';
  }, 460);
}

// Inicializace terénu a GeoJSON světa
async function init() {
  try {
    setLoadingProgress(20, 'Načítám výškopisný terén (ČÚZK DEM)…');
    const hasDem = await terrain.loadOptionalDem('/terrain.json');
    const terrainMesh = terrain.createMesh(12000, 480);
    scene.add(terrainMesh);

    setLoadingProgress(45, 'Načítám budovy, silnice a řeku (map.geojson)…');
    const stats = await loadMapWorld(scene, terrain, collisionWorld);
    mapStats = stats;
    player.setLandmarkGroup(stats.landmarkGroup);
    player.setRoofMeshes(stats.roofMeshes);
    player.setGroundMeshes(stats.roadMeshes);
    setLoadingProgress(75, 'Stavím park, náměstí, dopravu a linkové autobusy…');
    trafficSystem = new TrafficSystem(scene, terrain, collisionWorld, stats.roadPaths, cars, 96, stats.busRoute, stats.findRoadPath);
    const villageCoords = ['blatnice', 'bohusice', 'bonov', 'lesunky', 'lukov', 'ohrazenice', 'popovice', 'prilozany', 'pristpo', 'ratiborice', 'vacenovice']
      .map((k) => {
        const loc = LANDMARK_LOCATIONS[k];
        if (!loc) return null;
        const m = wgs84ToMeters(loc.lon, loc.lat);
        return { key: k, label: loc.label, x: m.x, z: m.z };
      })
      .filter(Boolean);
    trafficSystem.spawnVillageBuses(villageCoords);
    taxiSystem.setRoadFinder(stats.findRoadPath);
    parcelSystem.setRoadFinder(stats.findRoadPath);
    policeSystem.setRoadFinder(stats.findRoadPath);
    const parkStats = createChateauPark(scene, terrain, collisionWorld);
    const namestiMeshes = createNamestiMiru(scene, terrain, collisionWorld);
    const busParking = createBusStationParking(scene, terrain);
    if (busParking?.slots) {
      const pColors = [0xdc2626, 0x2563eb, 0xf8fafc, 0x16a34a, 0x94a3b8, 0xf97316, 0x1e293b, 0xeab308];
      busParking.slots.forEach((slot, idx) => {
        if (idx % 3 === 1) return; // pár míst volných
        const parked = new CarEntity(scene, terrain, collisionWorld, {
          model: WORLD_CAR_MODELS[idx % WORLD_CAR_MODELS.length],
          color: pColors[idx % pColors.length],
          x: slot.x,
          z: slot.z,
          heading: slot.h + (idx % 2 === 0 ? 0.03 : -0.02)
        });
        cars.push(parked);
      });
    }
    player.setGroundMeshes([
      ...(stats.roadMeshes || []),
      ...(parkStats?.walkMeshes || []),
      ...(namestiMeshes || []),
      ...(busParking?.groundMesh ? [busParking.groundMesh] : [])
    ]);
    createSportovniAreal(scene, terrain, collisionWorld);
    createSportHallBillboard(scene, terrain, collisionWorld);
    createBusStops(scene, terrain, collisionWorld);
    createParcelBoxes(scene, terrain, collisionWorld);

    // Zelený kopec Hora Ebott + štítek na vrcholu
    const ebott = createEbottHill(scene, terrain);
    scene.add(createBuildingLabel('Hora Ebott', ebott.pos.x, ebott.baseY + ebott.peakH + 5, ebott.pos.z));
    const demLabel = hasDem ? 'ČÚZK DEM' : 'údolí Rokytné';
    statusEl.textContent = `Načteno (${stats.sourceName}): ${stats.buildingCount} budov, ${stats.roadCount} cest, ${stats.landmarkCount} dominant (${demLabel})`;
  } catch (err) {
    statusEl.textContent = `Chyba načtení mapy: ${err.message}`;
  } finally {
    player.snapToTerrain();
    weaponSystem.refreshPositions();
    autobazar.refreshPositions();
    taxiSystem.refreshPositions();
    garageSystem.refreshPositions();
    gasStation.refreshPositions();
    parcelSystem.refreshPositions();
    policeSystem.refreshPositions();
    devRing.position.y = terrain.getSurfaceHeight(DEV_POINT_X, DEV_POINT_Z) + 0.12;
    cars.forEach((c) => c.snapToTerrain());
    setLoadingProgress(100, 'Svět připraven!');
    setTimeout(hideLoadingScreen, 250);
  }
}

init();

// Herní smyčka
const clock = new THREE.Clock();

// Kamera třetí osoby s ochranou proti průniku do budov a terénu (spring-arm kolize)
const camRaycaster = new THREE.Raycaster();
const camOriginVec = new THREE.Vector3();
const camDirVec = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());

  let playerSpeed = 0;
  if (mapTrip) {
    mapTrip.time += dt;
    const rawT = Math.min(1, mapTrip.time / mapTrip.duration);
    const smoothT = rawT * rawT * (3 - 2 * rawT);
    const targetDist = smoothT * mapTrip.totalDist;

    let seg = 0;
    while (seg < mapTrip.cumDist.length - 2 && mapTrip.cumDist[seg + 1] < targetDist) seg++;
    const d0 = mapTrip.cumDist[seg];
    const d1 = mapTrip.cumDist[seg + 1];
    const segLen = Math.max(0.01, d1 - d0);
    const localT = Math.max(0, Math.min(1, (targetDist - d0) / segLen));

    const p0 = mapTrip.routePts[seg];
    const p1 = mapTrip.routePts[seg + 1];
    const dx = p1.x - p0.x;
    const dz = p1.z - p0.z;
    const ux = dx / segLen;
    const uz = dz / segLen;

    const laneOff = mapTrip.isCar ? 1.5 : 0;
    const nx = p0.x + dx * localT - uz * laneOff;
    const nz = p0.z + dz * localT + ux * laneOff;
    const ny = terrain.getSurfaceHeight(nx, nz) + (mapTrip.isCar ? 0.24 : 0.03);
    mapTrip.heading = Math.atan2(-ux, -uz);
    const deriv = 6 * rawT * (1 - rawT);
    mapTrip.speed = (mapTrip.totalDist / mapTrip.duration) * deriv;
    playerSpeed = mapTrip.speed;

    if (mapTrip.isCar && activeCar) {
      activeCar.position.set(nx, ny, nz);
      activeCar.heading = mapTrip.heading;
      activeCar.mesh.position.copy(activeCar.position);
      activeCar.mesh.rotation.order = 'YXZ';
      activeCar.mesh.rotation.y = mapTrip.heading;
      const yAhead = terrain.getSurfaceHeight(nx + ux * 1.5, nz + uz * 1.5) + 0.24;
      activeCar.mesh.rotation.x = Math.atan2(yAhead - ny, 1.5);
      for (const w of activeCar.wheels) w.rotation.x -= Math.min(45, mapTrip.speed) * dt * 3.0;
    } else {
      player.position.set(nx, ny, nz);
      player.yaw = mapTrip.heading + Math.PI;
      player.walkPhase += dt * 18;
      const swing = Math.sin(player.walkPhase) * 0.55;
      player.leftLeg.rotation.x = swing;
      player.rightLeg.rotation.x = -swing;
      player.leftArm.rotation.x = -swing * 0.85;
      player.rightArm.rotation.x = swing * 0.85;
      player.mesh.position.copy(player.position);
      player.mesh.rotation.y = player.yaw;
    }

    if (rawT >= 1) {
      const wasCar = mapTrip.isCar;
      const doneCb = mapTrip.onDone;
      mapTrip = null;
      if (wasCar && activeCar) activeCar.snapToTerrain();
      else player.snapToTerrain();
      if (doneCb) doneCb();
    }
  } else {
    playerSpeed = player.update(dt, keys, cameraYaw);
  }

  if (inChurchInterior) {
    player.flying = false;
    if (player.position.y < 0) player.position.y = 0;
    player.position.x = Math.max(-13.5, Math.min(20.0, player.position.x));
    player.position.z = Math.max(-11.5, Math.min(11.5, player.position.z));
    player.mesh.position.copy(player.position);
    cameraDist = Math.min(cameraDist, 13.5);
  }
  if (trafficSystem && !inChurchInterior) trafficSystem.update(dt);
  if (!inChurchInterior) resolveCarCollisions(cars);
  // Střídání dne a noci + rozsvěcení světel
  if (autoDayCycle) {
    dayCycleTime = (dayCycleTime + dt * 0.0045) % 1;
  }
  const nightMix = Math.max(0, Math.min(1, 0.5 - 0.5 * Math.cos(dayCycleTime * Math.PI * 2 + Math.PI)));
  skyDome.material.uniforms.uNight.value = nightMix;
  sunLight.intensity = 1.85 - nightMix * 1.45;
  hemiLight.intensity = 0.95 - nightMix * 0.65;
  scene.fog.color.setRGB(
    0.80 * (1 - nightMix) + 0.05 * nightMix,
    0.88 * (1 - nightMix) + 0.08 * nightMix,
    0.93 * (1 - nightMix) + 0.16 * nightMix
  );
  for (const pl of nightLights) {
    pl.intensity = nightMix * 28;
  }
  for (const c of cars) {
    if (c.lightMat && !c.exploded) {
      c.lightMat.emissiveIntensity = 0.65 + nightMix * 1.8;
    }
  }
  if (window.__hrejClockDialMat) {
    window.__hrejClockDialMat.emissiveIntensity = nightMix * 0.95;
  }
  dayNightBtn.textContent = nightMix > 0.45 ? '🌙 Noc [N]' : '☀️ Den [N]';

  weaponSystem.update(dt, cameraYaw, camera);
  autobazar.update(dt);
  pedestrianSystem.update(dt, player, cars);
  parcelSystem.update(activeCar ? activeCar.position : player.position);
  const devRef = activeCar ? activeCar.position : player.position;
  const insideDev = Math.hypot(devRef.x - DEV_POINT_X, devRef.z - DEV_POINT_Z) < 2.6;
  if (insideDev && !wasInsideDevPoint) {
    weaponSystem.money += 100000;
    weaponSystem.updateWeaponVisibility();
    weaponSystem.showToast('Vývojářský bonus (K Ráji 405): +100 000 Kč!', 3.5);
  }
  wasInsideDevPoint = insideDev;
  policeSystem.update(dt, activeCar ? activeCar.position : player.position, Boolean(trafficSystem?.isShuttleRiding()), (px, pz) => {
    if (activeCar) {
      activeCar.occupied = false;
      activeCar = null;
    }
    mapTrip = null;
    keys.clear();
    player.flying = false;
    player.velocityY = 0;
    player.onGround = true;
    player.indoorMode = false;
    player.setActive(true);
    player.position.set(px, 0, pz);
    player.snapToTerrain();
    modeBadgeEl.textContent = 'Chůze';
    modeBadgeEl.classList.remove('driving');
    persistGame();
  });
  taxiSystem.update(dt, activeCar, (tx, tz, onArrived) => {
    startMapRoadTrip(tx, tz, 360, () => {
      activeCar = null;
      if (onArrived) onArrived();
      player.position.set(tx + 2.2, 0, tz - 2.0);
      player.snapToTerrain();
      player.setActive(true);
      modeBadgeEl.textContent = 'Chůze';
      modeBadgeEl.classList.remove('driving');
    });
  });
  let activeCarSpeed = 0;
  for (const c of cars) {
    if (mapTrip && mapTrip.isCar && c === activeCar) {
      activeCarSpeed = mapTrip.speed;
      continue;
    }
    const s = c.update(dt, keys);
    if (c === activeCar) activeCarSpeed = s;
  }

  const ridingBus = trafficSystem?.getRidingBus();
  const isRidingBus = Boolean(ridingBus);
  const isMapTrip = Boolean(mapTrip);
  const activePos = ridingBus
    ? ridingBus.position
    : activeCar
      ? activeCar.position
      : player.position;
  const activeSpeed = ridingBus
    ? ridingBus.speed
    : activeCar
      ? activeCarSpeed
      : playerSpeed;

  // Kamera třetí osoby s kolizí proti stěnám budov a terénu (při timelapsu autobusu / mapy vzdálený pohled z výšky)
  const aiming = weaponSystem.isAiming && !activeCar && !isRidingBus && !isMapTrip && !inChurchInterior && weaponSystem.currentWeapon !== 'none';
  if (!mapOpen && !busMenuOpen && !weaponSystem.menuOpen && !autobazar.menuOpen && !garageSystem.menuOpen && !gasStation.menuOpen && !parcelSystem.menuOpen) {
    const zoomIn = keys.has('Equal') || keys.has('NumpadAdd') || keys.has('PageUp');
    const zoomOut = keys.has('Minus') || keys.has('NumpadSubtract') || keys.has('PageDown');
    if (zoomIn || zoomOut) {
      const dir = (zoomOut ? 1 : 0) - (zoomIn ? 1 : 0);
      if (isRidingBus) {
        busCamDist = Math.max(12, Math.min(280, busCamDist + dir * 65 * dt));
      } else {
        cameraDist = Math.max(4, Math.min(45, cameraDist + dir * 22 * dt));
      }
    }
  }

  const targetFov = aiming ? 48 : (isRidingBus || isMapTrip) ? 52 : 60;
  if (Math.abs(camera.fov - targetFov) > 0.1) {
    camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 12);
    camera.updateProjectionMatrix();
  }

  const hasPistolOut = !activeCar && !isRidingBus && !isMapTrip && !inChurchInterior && weaponSystem.currentWeapon !== 'none';
  const targetY = activePos.y + ((isRidingBus || isMapTrip) ? 1.5 : activeCar?.modelType === 'bus' ? 2.2 : activeCar ? 1.6 : hasPistolOut ? 2.28 : 1.7);
  if (isRidingBus || isMapTrip) {
    const targetBusYaw = (ridingBus ? ridingBus.heading : mapTrip.heading) + busCamYawOffset;
    let diff = targetBusYaw - busCamYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    busCamYaw += diff * Math.min(1, dt * 4.5);
  }
  const useYaw = (isRidingBus || isMapTrip) ? busCamYaw : cameraYaw;
  const usePitch = isRidingBus ? busCamPitch : isMapTrip ? 0.58 : cameraPitch;
  const dirXCam = Math.sin(useYaw) * Math.cos(usePitch);
  const dirYCam = Math.sin(usePitch);
  const dirZCam = Math.cos(useYaw) * Math.cos(usePitch);
  let effectiveDist = isRidingBus ? busCamDist : isMapTrip ? (mapTrip.isCar ? 82 : 46) : aiming ? Math.min(cameraDist, 3.1) : cameraDist;

  if (!inChurchInterior && !isRidingBus && !isMapTrip) {
    if (mapStats?.landmarkGroup) {
      camDirVec.set(dirXCam, dirYCam, dirZCam);
      for (const yOff of [0, -0.35]) {
        camOriginVec.set(activePos.x, targetY + yOff, activePos.z);
        camRaycaster.set(camOriginVec, camDirVec);
        camRaycaster.far = effectiveDist;
        const lmHits = camRaycaster.intersectObjects(mapStats.landmarkGroup.children, true);
        if (lmHits.length > 0) {
          effectiveDist = Math.min(effectiveDist, Math.max(0.25, lmHits[0].distance - 0.38));
        }
      }
    }

    for (let d = 0.25; d <= effectiveDist; d += 0.25) {
      const sx = activePos.x + dirXCam * d;
      const sy = targetY + dirYCam * d;
      const sz = activePos.z + dirZCam * d;
      const res = collisionWorld.resolveCircle(sx, sz, 0.42, sy);
      if (res.collided) {
        effectiveDist = Math.min(effectiveDist, Math.max(0.25, d - 0.35));
        break;
      }
    }
  }

  if (!activeCar && player?.mesh) {
    player.mesh.visible = effectiveDist >= 0.55;
  }

  const rightX = Math.cos(useYaw);
  const rightZ = -Math.sin(useYaw);
  const shoulderOff = aiming ? 0.55 : 0;
  const lookAtX = activePos.x + rightX * shoulderOff;
  const lookAtZ = activePos.z + rightZ * shoulderOff;

  const camX = lookAtX + dirXCam * effectiveDist;
  let camY = targetY + dirYCam * effectiveDist;
  const camZ = lookAtZ + dirZCam * effectiveDist;

  if (!inChurchInterior) {
    const minGroundCamY = terrain.getSurfaceHeight(camX, camZ) + 0.45;
    if (camY < minGroundCamY) camY = minGroundCamY;
  }

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookAtX, targetY, lookAtZ);
  skyDome.position.copy(camera.position);

  // Stínová kamera sleduje hráče/auto
  sunLight.position.set(activePos.x + 140, activePos.y + 145, activePos.z + 110);
  sunLight.target.position.copy(activePos);

  // Aktualizace HUD
  if (inChurchInterior) {
    modeBadgeEl.textContent = 'Kostel sv. Markéty';
    interiorBtnEl?.classList.remove('hidden');
    if (interiorBtnEl) interiorBtnEl.textContent = 'Odejít z kostela [E]';
    busPromptEl.style.display = 'none';
  } else if (ridingBus) {
    modeBadgeEl.textContent = `Autobus → ${ridingBus.destLabel}`;
    busPromptEl.style.display = 'none';
    interiorBtnEl?.classList.add('hidden');
  } else {
    if (!activeCar) {
      modeBadgeEl.textContent = player.flying ? 'Létání' : 'Chůze';
    }
    const nearBus = !activeCar && !busMenuOpen && trafficSystem?.isNearShuttleBus(player.position);
    busPromptEl.style.display = nearBus ? 'block' : 'none';

    const nearBazar = !activeCar && !autobazar.menuOpen && !weaponSystem.menuOpen && autobazar.isNearInteraction(player.position);
    if (nearBazar) {
      autobazarPromptEl.textContent = autobazar.getPromptText(player.position);
      autobazarPromptEl.style.display = 'block';
    } else {
      autobazarPromptEl.style.display = 'none';
    }

    const nearTaxi = !activeCar && !autobazar.menuOpen && !weaponSystem.menuOpen && taxiSystem.isNearTaxi(player.position);
    if (nearTaxi) {
      taxiPromptEl.textContent = taxiSystem.getPromptText();
      taxiPromptEl.style.display = 'block';
    } else {
      taxiPromptEl.style.display = 'none';
    }

    const refPos = activeCar ? activeCar.position : player.position;
    if (!autobazar.menuOpen && !weaponSystem.menuOpen && !garageSystem.menuOpen && !gasStation.menuOpen && !parcelSystem.menuOpen) {
      if (gasStation.isNearStation(refPos)) {
        extraPromptEl.textContent = activeCar ? 'Benzínka · Natankovat / Opravit [E]' : 'Benzínka (přijeď autem)';
        extraPromptEl.style.display = 'block';
      } else if (!activeCar && garageSystem.isNearGarage(player.position)) {
        extraPromptEl.textContent = 'Vlastní garáž · Vyvolat auto [E]';
        extraPromptEl.style.display = 'block';
      } else if (!activeCar && parcelSystem.isNearHub(player.position)) {
        extraPromptEl.textContent = 'Rozvoz balíků (AlzaBox / GLS / Z-BOX) [E]';
        extraPromptEl.style.display = 'block';
      } else {
        extraPromptEl.style.display = 'none';
      }
    } else {
      extraPromptEl.style.display = 'none';
    }

    const nearKostel =
      !activeCar &&
      !nearBus &&
      Math.hypot(player.position.x - kostelPos.x, player.position.z - kostelPos.z) < 26;
    if (interiorBtnEl) {
      interiorBtnEl.classList.toggle('hidden', !nearKostel);
      if (nearKostel) interiorBtnEl.textContent = 'Vstoupit do kostela [E]';
    }
  }
  const kmh = Math.round(activeSpeed * 3.6);
  speedEl.textContent = activeCar
    ? `${kmh} km/h · Palivo ${Math.round(activeCar.fuel ?? 100)} %`
    : `${kmh} km/h`;

  // Vykreslení mini-mapy v rohu obrazovky
  if (minimapCtx) {
    const mw = 164, mh = 164, half = 82, sc = 0.24;
    minimapCtx.clearRect(0, 0, mw, mh);
    minimapCtx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    minimapCtx.fillRect(0, 0, mw, mh);

    if (mapStats?.roadPaths) {
      minimapCtx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      minimapCtx.lineWidth = 2;
      for (const path of mapStats.roadPaths) {
        minimapCtx.beginPath();
        let started = false;
        for (const pt of path) {
          const sx = half + (pt.x - activePos.x) * sc;
          const sy = half + (pt.z - activePos.z) * sc;
          if (!started) {
            minimapCtx.moveTo(sx, sy);
            started = true;
          } else {
            minimapCtx.lineTo(sx, sy);
          }
        }
        minimapCtx.stroke();
      }
    }

    const drawMarker = (wx, wz, col, r = 4.5) => {
      const mx = Math.max(8, Math.min(mw - 8, half + (wx - activePos.x) * sc));
      const my = Math.max(8, Math.min(mh - 8, half + (wz - activePos.z) * sc));
      minimapCtx.fillStyle = col;
      minimapCtx.beginPath();
      minimapCtx.arc(mx, my, r, 0, Math.PI * 2);
      minimapCtx.fill();
    };
    drawMarker(-92, 502, '#eab308', 3.5);
    drawMarker(319, -117.5, '#38bdf8', 3.5);
    drawMarker(-167.5, 609.0, '#ef4444', 3.5);
    drawMarker(-73.6, -138.0, '#3b82f6', 3.5);
    if (taxiSystem.missionActive && taxiSystem.currentJob) {
      drawMarker(taxiSystem.currentJob.x, taxiSystem.currentJob.z, '#facc15', 5.5);
    }
    if (parcelSystem.activeJob) {
      drawMarker(parcelSystem.activeJob.x, parcelSystem.activeJob.z, '#22d3ee', 5.5);
    }

    minimapCtx.save();
    minimapCtx.translate(half, half);
    minimapCtx.rotate(-useYaw);
    minimapCtx.fillStyle = '#4ade80';
    minimapCtx.beginPath();
    minimapCtx.moveTo(0, -7);
    minimapCtx.lineTo(5, 6);
    minimapCtx.lineTo(-5, 6);
    minimapCtx.closePath();
    minimapCtx.fill();
    minimapCtx.restore();
  }
  if (btnTouchRepair) {
    btnTouchRepair.classList.toggle('hidden', !(activeCar && activeCar.health < 99));
  }
  if (btnTouchDown && !activeCar) {
    btnTouchDown.classList.toggle('hidden', !player.flying);
    btnTouchFly?.classList.toggle('is-active', player.flying);
  }
  const gps = metersToWgs84(activePos.x, activePos.z);
  coordsEl.textContent = `${gps.lat.toFixed(5)}° N, ${gps.lon.toFixed(5)}° E`;

  renderer.render(inChurchInterior ? churchInterior.scene : scene, camera);
}

animate();
