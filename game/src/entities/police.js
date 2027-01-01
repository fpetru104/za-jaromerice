import * as THREE from 'three';
import { CarEntity } from './car.js';

const STATION_X = -73.6;
const STATION_Z = -138.0;

/**
 * Policie, služebna, policejní auta, pokuty a vězení při neuhrazení.
 */
export class PoliceSystem {
  constructor(scene, terrain, collisionWorld, cars, weaponSystem, player, garageSystem, autobazar) {
    this.scene = scene;
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;
    this.cars = cars;
    this.weaponSystem = weaponSystem;
    this.player = player;
    this.garageSystem = garageSystem;
    this.autobazar = autobazar;

    this.stationPos = new THREE.Vector3(STATION_X, 0, STATION_Z);
    this.wantedLevel = 0;
    this.wantedFine = 0;
    this.fineDue = 0;
    this.fineTimer = 0;
    this.escapeTimer = 0;
    this.catchTimer = 0;
    this.sirenTimer = 0;
    this.inPrison = false;
    this.findRoadPath = null;

    this.policeUnits = []; // { car, homeX, homeZ, homeHeading, lightRed, lightBlue, speed }
    this.officers = [];

    this.buildStationSign();
    this.spawnPoliceFleet();
    this.buildHudAndPrisonOverlay();
    this.refreshPositions();
  }

  buildStationSign() {
    this.stationGroup = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 });
    for (const sx of [-1.2, 1.2]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.5, 0.14), postMat);
      post.position.set(sx, 1.25, 0);
      post.castShadow = true;
      this.stationGroup.add(post);
    }

    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 112;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 112);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 104);
    ctx.fillStyle = '#60a5fa';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('POLICIE ČR', 128, 48);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('Obvodní oddělení', 128, 84);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;

    const signMat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffffff,
      emissiveMap: tex,
      emissiveIntensity: 0.3
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.15, 0.14), signMat);
    sign.position.y = 2.75;
    this.stationGroup.add(sign);
    this.scene.add(this.stationGroup);
  }

  addPoliceDetails(car) {
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.25 });
    const redLightMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.5 });
    const blueLightMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 0.5 });

    for (const s of [-0.82, 0.82]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 2.7), stripeMat);
      stripe.position.set(s, 0.72, 0.1);
      car.mesh.add(stripe);

      const yStripe = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 2.65), yellowMat);
      yStripe.position.set(s, 0.62, 0.1);
      car.mesh.add(yStripe);
    }

    const barBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.1, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    barBase.position.set(0, 1.56, 0.12);
    car.mesh.add(barBase);

    const lightRed = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.26), redLightMat);
    lightRed.position.set(-0.28, 1.6, 0.12);
    car.mesh.add(lightRed);

    const lightBlue = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.26), blueLightMat);
    lightBlue.position.set(0.28, 1.6, 0.12);
    car.mesh.add(lightBlue);

    return { redLightMat, blueLightMat };
  }

  spawnPoliceFleet() {
    const spots = [
      { x: -58.8, z: -129.0, h: -0.25, model: 'skoda_octavia' },
      { x: -58.6, z: -122.5, h: -0.25, model: 'vw_passat' },
      { x: 166.5, z: 26.5, h: 1.5, model: 'skoda_octavia' },
      { x: -68.5, z: 493.0, h: 0.0, model: 'vw_tiguan' }
    ];

    for (const sp of spots) {
      const car = new CarEntity(this.scene, this.terrain, this.collisionWorld, {
        model: sp.model,
        color: 0xf8fafc,
        x: sp.x,
        z: sp.z,
        heading: sp.h,
        displayName: 'Policie ČR'
      });
      car.isPolice = true;
      const { redLightMat, blueLightMat } = this.addPoliceDetails(car);
      if (this.cars) this.cars.push(car);
      this.policeUnits.push({
        car,
        model: sp.model,
        homeX: sp.x,
        homeZ: sp.z,
        homeHeading: sp.h,
        redLightMat,
        blueLightMat,
        respawnTimer: 0,
        route: [],
        routeIdx: 0,
        repathTimer: 0,
        officer: this.createOfficerMesh()
      });
    }
  }

  createOfficerMesh() {
    const g = new THREE.Group();
    const uniformMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.78 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4c293, roughness: 0.62 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.5 });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.62, 12), uniformMat);
    torso.position.y = 1.12;
    torso.castShadow = true;
    g.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), skinMat);
    head.position.y = 1.62;
    head.castShadow = true;
    g.add(head);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.11, 14), capMat);
    cap.position.y = 1.76;
    g.add(cap);

    const legGeo = new THREE.CapsuleGeometry(0.068, 0.42, 4, 8);
    const leftLeg = new THREE.Mesh(legGeo, pantsMat);
    leftLeg.position.set(-0.1, 0.44, 0);
    leftLeg.castShadow = true;
    g.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, pantsMat);
    rightLeg.position.set(0.1, 0.44, 0);
    rightLeg.castShadow = true;
    g.add(rightLeg);

    g.visible = false;
    this.scene.add(g);
    const officer = {
      group: g,
      leftLeg,
      rightLeg,
      x: 0,
      z: 0,
      phase: 0,
      active: false,
      health: 80,
      dead: false,
      respawnTimer: 0
    };
    g.traverse((o) => {
      o.userData.policeOfficer = officer;
    });
    return officer;
  }

  applyOfficerHit(officer, dmg) {
    if (!officer || officer.dead) return;
    officer.health -= dmg;
    this.reportCrime(4000, 'Útok na policistu');
    if (officer.health <= 0) {
      officer.dead = true;
      officer.respawnTimer = 60;
      officer.group.rotation.x = Math.PI * 0.5;
      officer.group.position.y = this.terrain.getSurfaceHeight(officer.x, officer.z) + 0.22;
    }
  }

  buildHudAndPrisonOverlay() {
    this.hudEl = document.createElement('div');
    this.hudEl.style.cssText =
      'position:fixed;top:56px;right:16px;z-index:45;display:none;padding:9px 14px;border-radius:12px;background:rgba(15,23,42,0.92);color:#f87171;border:1px solid rgba(239,68,68,0.65);font:700 13px/1.3 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.5);pointer-events:none;';
    document.body.appendChild(this.hudEl);

    this.fineHudEl = document.createElement('div');
    this.fineHudEl.style.cssText =
      'position:fixed;top:102px;right:16px;z-index:45;display:none;padding:9px 14px;border-radius:12px;background:rgba(15,23,42,0.92);color:#fbbf24;border:1px solid rgba(245,158,11,0.65);font:700 13px/1.3 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.5);pointer-events:none;';
    document.body.appendChild(this.fineHudEl);

    this.prisonEl = document.createElement('div');
    this.prisonEl.style.cssText =
      'position:fixed;inset:0;z-index:95;display:none;flex-direction:column;align-items:center;justify-content:center;background:#020617;color:#f8fafc;font-family:system-ui,sans-serif;padding:24px;text-align:center;';
    this.prisonEl.innerHTML = `
      <div style="font-size:32px;font-weight:900;color:#ef4444;letter-spacing:0.06em;margin-bottom:8px;">JSI VE VĚZENÍ</div>
      <div id="prison-desc" style="font-size:15px;color:#cbd5e1;max-width:460px;margin-bottom:20px;line-height:1.5;"></div>
      <div style="width:min(360px,84vw);height:10px;border-radius:999px;background:#1e293b;overflow:hidden;border:1px solid rgba(255,255,255,0.12);">
        <div id="prison-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#dc2626,#f59e0b);transition:width 0.15s linear;"></div>
      </div>
    `;
    document.body.appendChild(this.prisonEl);
  }

  setRoadFinder(fn) {
    this.findRoadPath = fn;
  }

  refreshPositions() {
    const sy = this.terrain.getSurfaceHeight(STATION_X, STATION_Z);
    this.stationPos.set(STATION_X, sy, STATION_Z);
    this.stationGroup.position.copy(this.stationPos);
    for (const u of this.policeUnits) {
      u.car.snapToTerrain();
    }
  }

  reportCrime(fineAmount = 1500, reason = 'Výtržnost') {
    if (this.inPrison) return;
    if (this.policeUnits.every((u) => u.car.exploded || u.car.occupied || u.car.takenByPlayer)) return;
    this.wantedFine += fineAmount;
    this.wantedLevel = Math.min(3, Math.max(1, Math.ceil(this.wantedFine / 3000)));
    this.escapeTimer = 0;
    this.weaponSystem.showToast(`Policie po tobě pátrá (${reason})! Pokuta: ${this.weaponSystem.formatKc(this.wantedFine)}`, 3.5);
  }

  replaceStolenUnit(u) {
    u.car.isPolice = false;
    u.redLightMat.emissiveIntensity = 0.2;
    u.blueLightMat.emissiveIntensity = 0.2;

    const newCar = new CarEntity(this.scene, this.terrain, this.collisionWorld, {
      model: u.model || 'skoda_octavia',
      color: 0xf8fafc,
      x: u.homeX,
      z: u.homeZ,
      heading: u.homeHeading,
      displayName: 'Policie ČR'
    });
    newCar.isPolice = true;
    const { redLightMat, blueLightMat } = this.addPoliceDetails(newCar);
    if (this.cars) this.cars.push(newCar);

    u.car = newCar;
    u.redLightMat = redLightMat;
    u.blueLightMat = blueLightMat;
    u.respawnTimer = 0;
  }

  resetUnitsHome() {
    for (const u of this.policeUnits) {
      if (u.car.occupied || u.car.takenByPlayer) {
        this.replaceStolenUnit(u);
      } else {
        u.car.repair();
        u.car.occupied = false;
        u.car.takenByPlayer = false;
        u.car.position.set(u.homeX, 0, u.homeZ);
        u.car.heading = u.homeHeading;
        u.car.speed = 0;
        u.car.snapToTerrain();
        u.redLightMat.emissiveIntensity = 0.4;
        u.blueLightMat.emissiveIntensity = 0.4;
      }
      u.route = [];
      u.routeIdx = 0;
      u.repathTimer = 0;
      if (u.officer) {
        u.officer.active = false;
        u.officer.dead = false;
        u.officer.health = 80;
        u.officer.group.rotation.x = 0;
        u.officer.group.visible = false;
      }
    }
  }

  handleArrest(onArrestReset) {
    const fine = this.wantedFine;
    this.wantedLevel = 0;
    this.wantedFine = 0;
    this.catchTimer = 0;
    this.hudEl.style.display = 'none';

    if (this.weaponSystem.money >= fine) {
      this.weaponSystem.money -= fine;
      this.weaponSystem.updateWeaponVisibility();
      this.resetUnitsHome();
      this.weaponSystem.showToast(`Zadržen policií! Zaplacena pokuta ${this.weaponSystem.formatKc(fine)}.`, 5.0);
      return;
    }

    // Nemá na pokutu -> má 5 minut (300 s) na sehnání peněz, jinak jde do vězení
    this.fineDue += fine;
    if (this.fineTimer <= 0) this.fineTimer = 300;
    this.resetUnitsHome();
    this.weaponSystem.showToast(
      `Zadržen! Pokuta ${this.weaponSystem.formatKc(this.fineDue)} – máš 5 minut na sehnání peněz, jinak vězení!`,
      5.5
    );
  }

  sendToPrison(fine, onArrestReset) {
    this.inPrison = true;
    this.fineDue = 0;
    this.fineTimer = 0;
    this.fineHudEl.style.display = 'none';
    document.exitPointerLock?.();
    this.weaponSystem.setAiming(false);
    this.weaponSystem.setFiring(false);

    const descEl = this.prisonEl.querySelector('#prison-desc');
    const barEl = this.prisonEl.querySelector('#prison-bar');
    if (descEl) {
      descEl.textContent = `Nestihl jsi včas uhradit pokutu ${this.weaponSystem.formatKc(fine)}. Odpykáváš si trest – hotovost u sebe, zbraně a náboje byly zabaveny (peníze v bance i auta zůstávají v bezpečí).`;
    }
    if (barEl) barEl.style.width = '0%';
    this.prisonEl.style.display = 'flex';

    // Zabavení pouze hotovosti u sebe, zbraní a nábojů (peníze v bance i auta zůstávají)
    this.weaponSystem.money = 0;
    this.weaponSystem._lastSavedMoney = 0;
    this.weaponSystem.weapons = ['none'];
    this.weaponSystem.selectedIdx = 0;
    this.weaponSystem.ammo = 0;
    this.weaponSystem.updateWeaponVisibility();

    let prog = 0;
    const timer = setInterval(() => {
      prog += 5;
      if (barEl) barEl.style.width = `${Math.min(100, prog)}%`;
      if (prog >= 100) {
        clearInterval(timer);
        this.prisonEl.style.display = 'none';
        this.inPrison = false;
        this.resetUnitsHome();
        if (onArrestReset) onArrestReset(STATION_X, STATION_Z - 2.5);
        this.weaponSystem.showToast('Propuštěn z vězení. Hotovost u sebe a zbraně byly zabaveny!', 5.0);
      }
    }, 180);
  }

  update(dt, targetPos, isRidingBus, onArrestReset) {
    // Obnova zničených policejních aut po 60 sekundách (bez obnovení pátrání)
    for (const u of this.policeUnits) {
      if (u.car.exploded && !u.car.occupied) {
        u.respawnTimer = (u.respawnTimer ?? 0) + dt;
        if (u.respawnTimer >= 60) {
          u.car.repair();
          u.car.position.set(u.homeX, 0, u.homeZ);
          u.car.heading = u.homeHeading;
          u.car.speed = 0;
          u.car.impactVx = 0;
          u.car.impactVz = 0;
          u.car.angularVel = 0;
          u.car.snapToTerrain();
          u.redLightMat.emissiveIntensity = 0.4;
          u.blueLightMat.emissiveIntensity = 0.4;
          u.respawnTimer = 0;
        }
      } else {
        u.respawnTimer = 0;
      }
    }

    if (this.inPrison) return;

    // Odpočet 5 minut na sehnání peněz na neuhrazenou pokutu
    if (this.fineDue > 0) {
      if (this.weaponSystem.money >= this.fineDue) {
        const paid = this.fineDue;
        this.weaponSystem.money -= paid;
        this.weaponSystem.updateWeaponVisibility();
        this.fineDue = 0;
        this.fineTimer = 0;
        this.fineHudEl.style.display = 'none';
        this.weaponSystem.showToast(`Pokuta ${this.weaponSystem.formatKc(paid)} uhrazena! Vyhnul jsi se vězení.`, 4.5);
      } else {
        this.fineTimer = Math.max(0, this.fineTimer - dt);
        const mins = Math.floor(this.fineTimer / 60);
        const secs = String(Math.floor(this.fineTimer % 60)).padStart(2, '0');
        this.fineHudEl.style.display = 'block';
        this.fineHudEl.textContent = `Pokuta k úhradě: ${this.weaponSystem.formatKc(this.fineDue)} · Čas ${mins}:${secs}`;
        if (this.fineTimer <= 0) {
          this.sendToPrison(this.fineDue, onArrestReset);
          return;
        }
      }
    } else {
      this.fineHudEl.style.display = 'none';
    }

    if (this.wantedLevel <= 0) {
      this.hudEl.style.display = 'none';
      for (const u of this.policeUnits) {
        if (u.officer) {
          u.officer.active = false;
          u.officer.group.visible = false;
        }
      }
      return;
    }

    // Pokud jsou všechna policejní auta zničena nebo zabraná hráčem, pátrání okamžitě končí
    if (this.policeUnits.every((u) => u.car.exploded || u.car.occupied || u.car.takenByPlayer)) {
      this.wantedLevel = 0;
      this.wantedFine = 0;
      this.catchTimer = 0;
      this.hudEl.style.display = 'none';
      this.weaponSystem.showToast('Všechna policejní auta zničena nebo zabrána! Úspěšně jsi unikl.', 4.0);
      return;
    }

    // Pokud jsou všechna policejní auta zničena nebo zabraná hráčem, pátrání okamžitě končí
    if (this.policeUnits.every((u) => u.car.exploded || u.car.occupied || u.car.takenByPlayer)) {
      this.wantedLevel = 0;
      this.wantedFine = 0;
      this.catchTimer = 0;
      this.hudEl.style.display = 'none';
      this.weaponSystem.showToast('Všechna policejní auta zničena nebo zabrána! Úspěšně jsi unikl.', 4.0);
      return;
    }

    const stars = '★ '.repeat(this.wantedLevel).trim();
    this.sirenTimer += dt;
    if (this.sirenTimer >= 1.1) {
      this.sirenTimer = 0;
      window.__hrejSound?.playSiren();
    }

    const flash = Math.sin(performance.now() * 0.016) > 0;
    let closestDist = Infinity;

    for (const u of this.policeUnits) {
      const c = u.car;
      if (c.exploded || c.occupied || c.takenByPlayer) {
        if (u.officer && u.officer.active && !u.officer.dead) {
          u.officer.active = false;
          u.officer.group.visible = false;
        }
        continue;
      }

      u.redLightMat.emissiveIntensity = flash ? 2.4 : 0.2;
      u.blueLightMat.emissiveIntensity = flash ? 0.2 : 2.4;

      const dx = targetPos.x - c.position.x;
      const dz = targetPos.z - c.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < closestDist) closestDist = dist;

      // Pronásledování hráče po silnicích v perimetru 500 m
      if (dist > 4.2 && dist < 500 && !isRidingBus && this.findRoadPath) {
        u.repathTimer -= dt;
        const targetMoved = Math.hypot(targetPos.x - (u.lastTargetX ?? 1e9), targetPos.z - (u.lastTargetZ ?? 1e9));
        if (u.route.length === 0 || (u.repathTimer <= 0 && targetMoved > 14)) {
          u.repathTimer = 2.8;
          u.lastTargetX = targetPos.x;
          u.lastTargetZ = targetPos.z;
          const path = this.findRoadPath(c.position.x, c.position.z, targetPos.x, targetPos.z);
          if (path && path.length > 0) {
            u.route = path;
            u.routeIdx = 0;
            if (path.length >= 2) {
              const sdx = path[1].x - path[0].x;
              const sdz = path[1].z - path[0].z;
              const dot = (c.position.x - path[0].x) * sdx + (c.position.z - path[0].z) * sdz;
              if (dot > 0 || Math.hypot(path[0].x - c.position.x, path[0].z - c.position.z) < 7.5) {
                u.routeIdx = 1;
              }
            }
          }
        }

        let aimX = targetPos.x;
        let aimZ = targetPos.z;
        let canDrive = false;

        if (u.route.length > 0 && u.routeIdx < u.route.length) {
          const wp = u.route[u.routeIdx];
          const wDist = Math.hypot(wp.x - c.position.x, wp.z - c.position.z);
          if (wDist < 3.8 && u.routeIdx < u.route.length - 1) {
            u.routeIdx++;
          }
          if (u.routeIdx < u.route.length) {
            const curWp = u.route[u.routeIdx];
            const curDist = Math.hypot(curWp.x - c.position.x, curWp.z - c.position.z);
            if (u.routeIdx === u.route.length - 1 && curDist < 4.0 && dist < 24) {
              aimX = targetPos.x;
              aimZ = targetPos.z;
              canDrive = true;
            } else if (curDist > 0.4) {
              aimX = curWp.x;
              aimZ = curWp.z;
              canDrive = true;
            }
          }
        }

        if (canDrive && !u.officer?.active) {
          const wdx = aimX - c.position.x;
          const wdz = aimZ - c.position.z;
          const wDist = Math.hypot(wdx, wdz) || 1;
          const ux = wdx / wDist;
          const uz = wdz / wDist;
          const moveSpeed = Math.min(20, 11 + this.wantedLevel * 2.8);
          const nx = c.position.x + ux * moveSpeed * dt;
          const nz = c.position.z + uz * moveSpeed * dt;
          const ny = this.terrain.getSurfaceHeight(nx, nz);

          let blocked = false;
          if (this.collisionWorld) {
            const res = this.collisionWorld.resolveCircle(nx, nz, c.radius + 0.3, ny);
            if (res.hit) {
              c.position.x = res.x;
              c.position.z = res.z;
              blocked = true;
            }
          }
          if (!blocked) {
            c.position.x = nx;
            c.position.z = nz;
          }
          c.heading = Math.atan2(-ux, -uz);
          c.snapToTerrain();
          for (const w of c.wheels) w.rotation.x -= moveSpeed * dt * 2.6;
        }
      }

      // Pěší policista vystoupí z auta, když je hlídka blízko hráče (dostihne ho i mimo silnici)
      if (u.officer) {
        if (u.officer.dead) {
          u.officer.respawnTimer -= dt;
          if (u.officer.respawnTimer <= 0) {
            u.officer.dead = false;
            u.officer.health = 80;
            u.officer.active = false;
            u.officer.group.rotation.x = 0;
            u.officer.group.visible = false;
          }
          continue;
        }
        const atEndOfRoad = u.route.length > 0 && u.routeIdx >= u.route.length - 1;
        if (!isRidingBus && ((dist < 26 && atEndOfRoad) || dist < 18)) {
          if (!u.officer.active) {
            u.officer.active = true;
            u.officer.x = c.position.x + Math.cos(c.heading) * 1.6;
            u.officer.z = c.position.z - Math.sin(c.heading) * 1.6;
            u.officer.group.visible = true;
          }
        } else if (u.officer.active && (dist > 52 || isRidingBus)) {
          u.officer.active = false;
          u.officer.group.visible = false;
        }

        if (u.officer.active) {
          const odx = targetPos.x - u.officer.x;
          const odz = targetPos.z - u.officer.z;
          const oDist = Math.hypot(odx, odz);
          if (oDist < closestDist) closestDist = oDist;
          if (oDist > 1.2) {
            const runSpeed = 6.2;
            let nx = u.officer.x + (odx / oDist) * runSpeed * dt;
            let nz = u.officer.z + (odz / oDist) * runSpeed * dt;
            const ny = this.terrain.getSurfaceHeight(nx, nz);
            if (this.collisionWorld) {
              const res = this.collisionWorld.resolveCircle(nx, nz, 0.45, ny);
              if (res.hit) {
                nx = res.x;
                nz = res.z;
              }
            }
            u.officer.x = nx;
            u.officer.z = nz;
            u.officer.group.position.set(nx, this.terrain.getSurfaceHeight(nx, nz), nz);
            u.officer.group.rotation.y = Math.atan2(odx, odz);
            u.officer.phase += dt * 11;
            const sw = Math.sin(u.officer.phase) * 0.55;
            u.officer.leftLeg.rotation.x = sw;
            u.officer.rightLeg.rotation.x = -sw;
          }
        }
      }
    }

    this.hudEl.style.display = 'block';
    const distTxt = Number.isFinite(closestDist) ? `${Math.round(closestDist)} m / 500 m` : '---';
    this.hudEl.textContent = `POLICIE ${stars} · Pokuta: ${this.weaponSystem.formatKc(this.wantedFine)} · Hlídka: ${distTxt}`;

    const isFlying = this.player.active && this.player.flying;
    if (closestDist < 4.6 && !isRidingBus && !isFlying) {
      this.catchTimer += dt;
      if (this.catchTimer >= 0.45) {
        this.handleArrest(onArrestReset);
      }
    } else {
      this.catchTimer = Math.max(0, this.catchTimer - dt);
    }

    if (closestDist >= 500) {
      this.wantedLevel = 0;
      this.wantedFine = 0;
      this.hudEl.style.display = 'none';
      this.resetUnitsHome();
      this.weaponSystem.showToast('Úspěšně jsi unikl policii (mimo perimetr 500 m)!', 4.0);
    }
  }
}
