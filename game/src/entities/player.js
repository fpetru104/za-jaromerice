import * as THREE from 'three';

/**
 * Hráč s pohledem třetí osoby (WASD + myš + skok + sprint).
 */
export class PlayerController {
  constructor(scene, terrain, collisionWorld) {
    this.terrain = terrain;
    this.collisionWorld = collisionWorld;

    this.position = new THREE.Vector3(201.5, 0, 13);
    this.velocityY = 0;
    this.onGround = true;
    this.yaw = 0;
    this.radius = 0.45;
    this.active = true;
    this.flying = false;
    this.indoorMode = false;
    this.flyBoost = 1.0;
    this.walkPhase = 0;
    this.touchMoveX = 0;
    this.touchMoveY = 0;
    this.landmarkGroup = null;
    this.groundMeshes = null;
    this.indoorCollisionWorld = null;
    this.cars = null;
    this.raycaster = new THREE.Raycaster();
    this.downDir = new THREE.Vector3(0, -1, 0);
    this.rayOrigin = new THREE.Vector3();

    this.mesh = this.createCharacterMesh();
    scene.add(this.mesh);
    this.snapToTerrain();
  }

  setLandmarkGroup(group) {
    this.landmarkGroup = group;
  }

  setGroundMeshes(meshes) {
    this.groundMeshes = meshes;
  }

  setRoofMeshes(meshes) {
    this.roofMeshes = meshes || [];
  }

  setIndoorCollisionWorld(world) {
    this.indoorCollisionWorld = world;
  }

  getRoadSurfaceHeight(x, z, currentY) {
    if (!this.groundMeshes?.length || this.indoorMode) return -Infinity;
    this.rayOrigin.set(x, currentY + 1.4, z);
    this.raycaster.set(this.rayOrigin, this.downDir);
    this.raycaster.far = 4.0;
    const hits = this.raycaster.intersectObjects(this.groundMeshes, false);
    return hits.length > 0 ? hits[0].point.y + 0.03 : -Infinity;
  }

  getRoofSurfaceHeight(x, z, currentY) {
    if (!this.roofMeshes?.length || this.indoorMode) return -Infinity;
    this.rayOrigin.set(x, currentY + 1.4, z);
    this.raycaster.set(this.rayOrigin, this.downDir);
    this.raycaster.far = 6.0;
    const hits = this.raycaster.intersectObjects(this.roofMeshes, false);
    return hits.length > 0 ? hits[0].point.y + 0.02 : -Infinity;
  }

  setCars(cars) {
    this.cars = cars;
  }

  resolveCarCollisions() {
    if (!this.cars || this.indoorMode) return -Infinity;
    let carRoofY = -Infinity;

    for (let i = 0; i < this.cars.length; i++) {
      const c = this.cars[i];
      const dx = this.position.x - c.position.x;
      const dz = this.position.z - c.position.z;
      if (dx * dx + dz * dz > 12) continue;

      const cos = Math.cos(c.heading);
      const sin = Math.sin(c.heading);
      const lx = dx * cos - dz * sin;
      const lz = dx * sin + dz * cos;

      const halfW = (c.modelType === 'bus' ? 1.25 : 0.88) + this.radius;
      const halfL = (c.modelType === 'bus' ? 5.1 : c.modelType === 'roomster' ? 2.12 : 1.78) + this.radius;
      const roofH = c.position.y + (c.modelType === 'bus' ? 3.05 : c.modelType === 'roomster' ? 1.52 : 1.4);

      if (Math.abs(lx) < halfW && Math.abs(lz) < halfL) {
        if (this.position.y >= roofH - 0.35) {
          if (roofH > carRoofY) carRoofY = roofH;
        } else {
          const penX = halfW - Math.abs(lx);
          const penZ = halfL - Math.abs(lz);
          let pushLx = 0;
          let pushLz = 0;
          if (penX < penZ) {
            pushLx = lx >= 0 ? penX : -penX;
          } else {
            pushLz = lz >= 0 ? penZ : -penZ;
          }
          this.position.x += pushLx * cos + pushLz * sin;
          this.position.z += -pushLx * sin + pushLz * cos;
        }
      }
    }
    return carRoofY;
  }

  getCustomLandmarkHeight(x, z, currentY) {
    if (!this.landmarkGroup || this.indoorMode) return -Infinity;
    this.rayOrigin.set(x, currentY + 1.4, z);
    this.raycaster.set(this.rayOrigin, this.downDir);
    this.raycaster.far = 80;
    const hits = this.raycaster.intersectObjects(this.landmarkGroup.children, true);
    if (hits.length > 0) {
      return hits[0].point.y;
    }
    return -Infinity;
  }

  createCharacterMesh() {
    const group = new THREE.Group();

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4c293, roughness: 0.62 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x3b261a, roughness: 0.78 });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.58 });
    const jacketTrimMat = new THREE.MeshStandardMaterial({ color: 0x075985, roughness: 0.65 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.68 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.76 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });

    // 1. Plynule tvarovaná bunda/trup pomocí LatheGeometry (bez ostrých skoků)
    const torsoProfile = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.19, 0.02),
      new THREE.Vector2(0.205, 0.14),
      new THREE.Vector2(0.195, 0.28),
      new THREE.Vector2(0.225, 0.46),
      new THREE.Vector2(0.215, 0.60),
      new THREE.Vector2(0.135, 0.66),
      new THREE.Vector2(0.08, 0.68)
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 20);
    const torso = new THREE.Mesh(torsoGeo, shirtMat);
    torso.scale.set(1.08, 1.0, 0.72);
    torso.position.y = 0.82;
    group.add(torso);

    // Spodní lem bundy + pánev/sed kalhot (bezešvé napojení nohou na trup)
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.205, 0.06, 20), jacketTrimMat);
    hem.scale.set(1.07, 1.0, 0.73);
    hem.position.y = 0.84;
    group.add(hem);

    const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 12), pantsMat);
    pelvis.scale.set(1.08, 0.78, 0.74);
    pelvis.position.y = 0.79;
    group.add(pelvis);

    // Límeček a krk
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.028, 8, 18), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.49;
    group.add(collar);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.13, 14), skinMat);
    neck.position.y = 1.54;
    group.add(neck);

    // 2. Detailněji tvarovaná hlava s ušima, obličejem a vrstvenými vlasy
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.72;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.175, 22, 16), skinMat);
    head.scale.set(0.94, 1.06, 0.98);
    headGroup.add(head);

    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), skinMat);
      ear.scale.set(0.55, 1.0, 0.75);
      ear.position.set(side * 0.162, -0.01, -0.01);
      headGroup.add(ear);
    }

    // Vlasy (horní klenba posunutá dozadu nad čelo + zadní zátylek)
    const hairTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.181, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.48),
      hairMat
    );
    hairTop.scale.set(0.97, 1.02, 1.01);
    hairTop.rotation.x = -0.28;
    hairTop.position.set(0, 0.02, -0.015);
    headGroup.add(hairTop);

    const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.168, 16, 12), hairMat);
    hairBack.scale.set(0.94, 0.85, 0.72);
    hairBack.position.set(0, -0.02, -0.065);
    headGroup.add(hairBack);

    // Oči, obočí, nos a jemný úsměv
    for (const ex of [-0.058, 0.058]) {
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), eyeWhiteMat);
      sclera.scale.set(1.0, 1.08, 0.5);
      sclera.position.set(ex, 0.01, 0.158);
      headGroup.add(sclera);

      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), eyeMat);
      iris.scale.set(1.0, 1.0, 0.6);
      iris.position.set(ex, 0.01, 0.164);
      headGroup.add(iris);

      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.032, 4, 6), hairMat);
      brow.rotation.z = Math.PI / 2;
      brow.position.set(ex, 0.044, 0.158);
      headGroup.add(brow);
    }

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), skinMat);
    nose.scale.set(0.85, 1.0, 1.1);
    nose.position.set(0, -0.018, 0.172);
    headGroup.add(nose);

    const mouth = new THREE.Mesh(
      new THREE.TorusGeometry(0.024, 0.0045, 6, 10, Math.PI * 0.75),
      hairMat
    );
    mouth.rotation.z = Math.PI * 1.125;
    mouth.position.set(0, -0.052, 0.156);
    headGroup.add(mouth);

    group.add(headGroup);

    // 3. Plynule napojené a zúžené paže (ramenní kloub vnořený do bundy -> předloktí -> ruka)
    const armProfile = [
      new THREE.Vector2(0.005, 0.0),
      new THREE.Vector2(0.072, 0.02),
      new THREE.Vector2(0.070, 0.14),
      new THREE.Vector2(0.062, 0.28),
      new THREE.Vector2(0.052, 0.42),
      new THREE.Vector2(0.038, 0.44)
    ];
    const armGeo = new THREE.LatheGeometry(armProfile, 14);
    armGeo.rotateX(Math.PI); // od shora (0) dolů (-0.44)

    const createArm = (side) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.235, 1.40, 0);

      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), shirtMat);
      armPivot.add(shoulder);

      const sleeve = new THREE.Mesh(armGeo, shirtMat);
      armPivot.add(sleeve);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.050, 0.04, 12), jacketTrimMat);
      cuff.position.y = -0.43;
      armPivot.add(cuff);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), skinMat);
      hand.scale.set(0.85, 1.15, 0.92);
      hand.position.y = -0.48;
      armPivot.add(hand);

      return armPivot;
    };

    this.leftArm = createArm(-1);
    this.rightArm = createArm(1);
    group.add(this.leftArm);
    group.add(this.rightArm);

    // 4. Plynule napojené zúžené nohy (stehno -> lýtko -> kotník -> teniska s bílou podrážkou)
    const legProfile = [
      new THREE.Vector2(0.005, 0.0),
      new THREE.Vector2(0.095, 0.02),
      new THREE.Vector2(0.092, 0.18),
      new THREE.Vector2(0.080, 0.36),
      new THREE.Vector2(0.072, 0.54),
      new THREE.Vector2(0.064, 0.68),
      new THREE.Vector2(0.045, 0.70)
    ];
    const legGeo = new THREE.LatheGeometry(legProfile, 14);
    legGeo.rotateX(Math.PI); // od kyčle (0) dolů (-0.70)

    const createLeg = (side) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(side * 0.11, 0.79, 0);

      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.094, 12, 10), pantsMat);
      legPivot.add(hip);

      const legMesh = new THREE.Mesh(legGeo, pantsMat);
      legPivot.add(legMesh);

      const shoeUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.066, 0.11, 6, 12), shoeMat);
      shoeUpper.rotation.x = Math.PI / 2;
      shoeUpper.scale.set(1.0, 1.0, 0.78);
      shoeUpper.position.set(0, -0.73, 0.045);
      legPivot.add(shoeUpper);

      const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.112, 6, 12), soleMat);
      sole.rotation.x = Math.PI / 2;
      sole.scale.set(1.03, 1.03, 0.28);
      sole.position.set(0, -0.768, 0.045);
      legPivot.add(sole);

      return legPivot;
    };

    this.leftLeg = createLeg(-1);
    this.rightLeg = createLeg(1);
    group.add(this.leftLeg);
    group.add(this.rightLeg);

    group.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    return group;
  }

  snapToTerrain() {
    const terrainY = this.terrain.getSurfaceHeight(this.position.x, this.position.z);
    const roadY = this.getRoadSurfaceHeight(this.position.x, this.position.z, terrainY);
    this.position.y = Math.max(terrainY, roadY);
    this.mesh.position.copy(this.position);
  }

  setActive(active) {
    this.active = active;
    this.mesh.visible = active;
    if (!active) {
      this.flying = false;
    }
  }

  toggleFly() {
    if (!this.active) return false;
    this.flying = !this.flying;
    this.flyBoost = 1.0;
    this.velocityY = 0;
    if (this.flying && this.onGround) {
      this.position.y += 0.6;
      this.onGround = false;
    }
    return this.flying;
  }

  update(dt, keys, cameraYaw) {
    if (!this.active) return 0;

    let moveForward = this.touchMoveY;
    let moveRight = this.touchMoveX;
    if (keys.has('KeyW') || keys.has('ArrowUp')) moveForward += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) moveForward -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) moveRight += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) moveRight -= 1;

    const isMoving = Math.abs(moveForward) > 0.05 || Math.abs(moveRight) > 0.05;
    const isSprinting = keys.has('ShiftLeft') || keys.has('ShiftRight');

    if (this.flying && isSprinting) {
      this.flyBoost = Math.min(8.0, this.flyBoost + dt * 2.8);
    } else {
      this.flyBoost = Math.max(1.0, this.flyBoost - dt * 6.0);
    }

    const speed = this.flying
      ? 22.0 * this.flyBoost
      : isSprinting ? 11.5 : 6.2;

    let currentSpeed = 0;

    if (isMoving) {
      const sin = Math.sin(cameraYaw);
      const cos = Math.cos(cameraYaw);

      // Směr vpřed podle kamery: (-sin, -cos)
      let dirX = -sin * moveForward + cos * moveRight;
      let dirZ = -cos * moveForward - sin * moveRight;
      const len = Math.hypot(dirX, dirZ) || 1;
      dirX /= len;
      dirZ /= len;

      let nextX = this.position.x + dirX * speed * dt;
      let nextZ = this.position.z + dirZ * speed * dt;

      if (!this.indoorMode) {
        // 3D horizontální kolize s modely dominant (kostelní věže, kupole, křídla zámku)
        if (this.landmarkGroup) {
          const moveVec = new THREE.Vector3(dirX, 0, dirZ);
          for (const hOff of [0.6, 1.35]) {
            this.rayOrigin.set(this.position.x, this.position.y + hOff, this.position.z);
            this.raycaster.set(this.rayOrigin, moveVec);
            this.raycaster.far = this.radius + speed * dt + 0.15;
            const hits = this.raycaster.intersectObjects(this.landmarkGroup.children, true);
            if (hits.length > 0 && hits[0].face) {
              const hitNormal = hits[0].face.normal
                .clone()
                .transformDirection(hits[0].object.matrixWorld);
              hitNormal.y = 0;
              if (hitNormal.lengthSq() > 1e-4) {
                hitNormal.normalize();
                const dot = (nextX - this.position.x) * hitNormal.x + (nextZ - this.position.z) * hitNormal.z;
                if (dot < 0) {
                  nextX -= hitNormal.x * dot;
                  nextZ -= hitNormal.z * dot;
                }
              }
            }
          }
        }

        const resolved = this.collisionWorld.resolveCircle(nextX, nextZ, this.radius, this.position.y);
        this.position.x = resolved.x;
        this.position.z = resolved.z;
      } else if (this.indoorCollisionWorld) {
        const resolved = this.indoorCollisionWorld.resolveCircle(nextX, nextZ, this.radius, this.position.y);
        this.position.x = resolved.x;
        this.position.z = resolved.z;
      } else {
        this.position.x = nextX;
        this.position.z = nextZ;
      }

      this.yaw = Math.atan2(dirX, dirZ);
      this.walkPhase += dt * (isSprinting ? 14 : 9);
      currentSpeed = speed;
    } else {
      this.walkPhase = 0;
      const activeCol = this.indoorMode ? this.indoorCollisionWorld : this.collisionWorld;
      if (activeCol) {
        const resolved = activeCol.resolveCircle(this.position.x, this.position.z, this.radius, this.position.y);
        this.position.x = resolved.x;
        this.position.z = resolved.z;
      }
    }

    const carRoofY = this.resolveCarCollisions();
    const terrainYAfter = this.indoorMode ? 0 : this.terrain.getSurfaceHeight(this.position.x, this.position.z, this.position.y);
    const activeColForRoof = this.indoorMode ? this.indoorCollisionWorld : this.collisionWorld;
    const boxRoofAfter = activeColForRoof ? activeColForRoof.getRoofHeightAt(this.position.x, this.position.z) : -Infinity;
    const roadYAfter = this.flying ? -Infinity : this.getRoadSurfaceHeight(this.position.x, this.position.z, this.position.y);
    const roofMeshYAfter = boxRoofAfter > -Infinity ? this.getRoofSurfaceHeight(this.position.x, this.position.z, this.position.y) : -Infinity;
    const customRoofAfter = this.position.y > terrainYAfter + 1.5 ? this.getCustomLandmarkHeight(this.position.x, this.position.z, this.position.y) : -Infinity;
    const groundY = Math.max(terrainYAfter, roadYAfter, roofMeshYAfter, boxRoofAfter, customRoofAfter, carRoofY);

    if (this.flying) {
      const vSpeed = 14.0 * Math.min(4.2, this.flyBoost);
      let vert = 0;
      if (keys.has('Space')) vert += 1;
      if (keys.has('KeyC') || keys.has('ControlLeft')) vert -= 1;

      this.position.y += vert * vSpeed * dt;
      if (this.position.y <= groundY) {
        this.position.y = groundY;
        this.flying = false;
        this.onGround = true;
      }
      this.leftLeg.rotation.x = 0.15;
      this.rightLeg.rotation.x = -0.15;
      this.leftArm.rotation.x = -0.25;
      this.rightArm.rotation.x = -0.25;
    } else {
      // Skok a gravitace
      if (keys.has('Space') && this.onGround) {
        this.velocityY = 7.2;
        this.onGround = false;
      }

      this.velocityY -= 20 * dt;
      this.position.y += this.velocityY * dt;

      if (this.position.y <= groundY) {
        this.position.y = groundY;
        this.velocityY = 0;
        this.onGround = true;
      }

      // Animace nohou a paží
      const swing = Math.sin(this.walkPhase) * 0.48;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
      this.leftArm.rotation.x = -swing * 0.85;
      this.rightArm.rotation.x = swing * 0.85;
    }

    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.yaw;

    return currentSpeed;
  }
}
