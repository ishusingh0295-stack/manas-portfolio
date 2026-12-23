import * as THREE from "three";
import { TUNNEL } from "./constants";

// Helper to give neon obstacles a crisp glowing wireframe edge
function createNeonBlock(w, h, d, fillHex, emissiveHex, edgeHex) {
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      color: fillHex,
      emissive: emissiveHex,
      emissiveIntensity: 0.75,
      roughness: 0.3,
    })
  );
  const wire = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({
      color: edgeHex,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    })
  );
  group.add(mesh, wire);
  return group;
}

export function spawnObstacle(scene, obstacles, speed) {
  const zSpawn = -108;
  const roll = Math.random();
  const { width, floorY } = TUNNEL;

  if (roll < 0.2) {
    // 1. Roadblock Barrier (Fly OVER)
    const w = width - 1.2;
    const h = 1.75;
    const mesh = createNeonBlock(w, h, 0.9, 0x9d174d, 0xff2a85, 0xf9a8d4);
    mesh.position.set(0, floorY + h / 2, zSpawn);
    scene.add(mesh);
    obstacles.push({ mesh, hw: w / 2, hh: h / 2, hd: 0.45, type: "barrier" });
  } else if (roll < 0.38) {
    // 2. Overhead Laser Gate (Fly UNDER)
    const w = width - 1.0;
    const h = 2.5;
    const mesh = createNeonBlock(w, h, 0.7, 0x881337, 0xf43f5e, 0xfda4af);
    mesh.position.set(0, 2.25, zSpawn);
    scene.add(mesh);
    obstacles.push({ mesh, hw: w / 2, hh: h / 2, hd: 0.35, type: "overhead" });
  } else if (roll < 0.58) {
    // 3. Sudden Side-Sliding Wall
    const fromLeft = Math.random() < 0.5;
    const w = 4.8;
    const h = 4.4;
    const mesh = createNeonBlock(w, h, 0.95, 0x9a3412, 0xf97316, 0xfdba74);
    const startX = fromLeft ? -width / 2 - 1.6 : width / 2 + 1.6;
    const targetX = fromLeft ? -1.4 : 1.4;
    mesh.position.set(startX, floorY + h / 2, zSpawn);
    scene.add(mesh);
    obstacles.push({
      mesh,
      hw: w / 2,
      hh: h / 2,
      hd: 0.48,
      type: "sliding",
      targetX,
      slideSpeed: 8.5 + (speed - 26) * 0.14,
    });
  } else if (roll < 0.74) {
    // 4. Sweeping Vertical Laser Beam
    const w = width - 1.4;
    const h = 0.42;
    const mesh = createNeonBlock(w, h, 0.45, 0xbe123c, 0xff2a85, 0xffffff);
    mesh.position.set(0, 0.6, zSpawn);
    scene.add(mesh);
    obstacles.push({
      mesh,
      hw: w / 2,
      hh: h / 2,
      hd: 0.25,
      type: "sweeper",
      phase: Math.random() * Math.PI * 2,
    });
  } else if (roll < 0.88) {
    // 5. Tall Neon Pillar
    const w = 2.0;
    const h = 5.6;
    const laneX = (Math.floor(Math.random() * 3) - 1) * 3.2;
    const mesh = createNeonBlock(w, h, 1.4, 0x581c87, 0xa855f7, 0xd8b4fe);
    mesh.position.set(laneX, floorY + h / 2, zSpawn);
    scene.add(mesh);
    obstacles.push({ mesh, hw: w / 2, hh: h / 2, hd: 0.7, type: "pillar" });
  } else {
    // 6. Oncoming Rogue Drone
    const enemyGroup = new THREE.Group();
    const eBody = createNeonBlock(1.15, 0.35, 1.15, 0x111827, 0xdc2626, 0xf87171);
    const eEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xff2a85 })
    );
    eEye.position.set(0, 0, 0.6);
    enemyGroup.add(eBody, eEye);
    enemyGroup.position.set(
      (Math.random() - 0.5) * (width - 2.6),
      -0.35 + Math.random() * 2.8,
      zSpawn
    );
    scene.add(enemyGroup);
    obstacles.push({
      mesh: enemyGroup,
      hw: 0.65,
      hh: 0.35,
      hd: 0.65,
      type: "rogue",
      extraSpeed: 12,
    });
  }
}

export function spawnPickup(scene, pickups, currentHp, maxHp) {
  const zSpawn = -108;
  const isMedkit = currentHp < maxHp && Math.random() < 0.32;
  const xPos = (Math.random() - 0.5) * (TUNNEL.width - 3);
  const yPos = -0.3 + Math.random() * 2.5;

  if (isMedkit) {
    const medGroup = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.85,
      })
    );
    const cross1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.74),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    const cross2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.42, 0.74),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    medGroup.add(box, cross1, cross2);
    medGroup.position.set(xPos, yPos, zSpawn);
    scene.add(medGroup);
    pickups.push({ mesh: medGroup, radius: 0.95, type: "medkit" });
  } else {
    const ringGroup = new THREE.Group();
    const outer = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.09, 12, 28),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    const inner = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.04, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    ringGroup.add(outer, inner);
    ringGroup.position.set(xPos, yPos, zSpawn);
    scene.add(ringGroup);
    pickups.push({ mesh: ringGroup, radius: 1.25, type: "ring" });
  }
}
