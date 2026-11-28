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

    this.mesh = this.createCharacterMesh();
    scene.add(this.mesh);
    this.snapToTerrain();
  }

  createCharacterMesh() {
    const group = new THREE.Group();

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.7 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.65 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 0.3), shirtMat);
    torso.position.y = 1.15;
    group.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.36), skinMat);
    head.position.y = 1.72;
    group.add(head);

    this.leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.75, 0.24), pantsMat);
    this.leftLeg.position.set(-0.14, 0.4, 0);
    group.add(this.leftLeg);

    this.rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.75, 0.24), pantsMat);
    this.rightLeg.position.set(0.14, 0.4, 0);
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
    this.position.y = this.terrain.getHeight(this.position.x, this.position.z);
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

    let moveForward = 0;
    let moveRight = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) moveForward += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) moveForward -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) moveRight += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) moveRight -= 1;

    const isMoving = moveForward !== 0 || moveRight !== 0;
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

      const nextX = this.position.x + dirX * speed * dt;
      const nextZ = this.position.z + dirZ * speed * dt;

      const groundAtNext = this.indoorMode ? 0 : this.terrain.getHeight(nextX, nextZ);
      if (this.indoorMode || (this.flying && this.position.y > groundAtNext + 12)) {
        // V interiéru nebo ve výšce nad střechami se pohybujeme bez venkovních kolizí
        this.position.x = nextX;
        this.position.z = nextZ;
      } else {
        const resolved = this.collisionWorld.resolveCircle(nextX, nextZ, this.radius);
        this.position.x = resolved.x;
        this.position.z = resolved.z;
      }

      this.yaw = Math.atan2(dirX, dirZ);
      this.walkPhase += dt * (isSprinting ? 14 : 9);
      currentSpeed = speed;
    } else {
      this.walkPhase = 0;
    }

    if (this.flying) {
      const vSpeed = 14.0 * Math.min(4.2, this.flyBoost);
      let vert = 0;
      if (keys.has('Space')) vert += 1;
      if (keys.has('KeyC') || keys.has('ControlLeft')) vert -= 1;

      this.position.y += vert * vSpeed * dt;
      const groundY = this.indoorMode ? 0 : this.terrain.getHeight(this.position.x, this.position.z);
      if (this.position.y <= groundY) {
        this.position.y = groundY;
        this.flying = false;
        this.onGround = true;
      }
      this.leftLeg.rotation.x = 0.15;
      this.rightLeg.rotation.x = -0.15;
    } else {
      // Skok a gravitace
      if (keys.has('Space') && this.onGround) {
        this.velocityY = 7.2;
        this.onGround = false;
      }

      this.velocityY -= 20 * dt;
      this.position.y += this.velocityY * dt;

      const groundY = this.indoorMode ? 0 : this.terrain.getHeight(this.position.x, this.position.z);
      if (this.position.y <= groundY) {
        this.position.y = groundY;
        this.velocityY = 0;
        this.onGround = true;
      }

      // Animace nohou
      const swing = Math.sin(this.walkPhase) * 0.45;
      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
    }

    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.yaw;

    return currentSpeed;
  }
}
