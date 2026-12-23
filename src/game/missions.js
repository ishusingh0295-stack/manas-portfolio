import * as THREE from "three";
import { DIFFICULTIES } from "./constants";

export function createCourseEntities(scene, difficultyKey = "standard") {
  const cfg = DIFFICULTIES[difficultyKey] || DIFFICULTIES.standard;
  const checkpoints = [];
  const obstacles = [];

  const cpPositions =
    difficultyKey === "standard"
      ? [
          { x: 0, y: 2.2, z: 22 },
          { x: -3.2, y: 3.2, z: 10 },
          { x: 2.8, y: 2.6, z: -2 },
          { x: -2.4, y: 4.0, z: -14 },
          { x: 0, y: 2.5, z: -24 },
        ]
      : difficultyKey === "precision"
      ? [
          { x: 0, y: 2.4, z: 22 },
          { x: 4.2, y: 4.2, z: 11 },
          { x: -4.2, y: 2.2, z: 0 },
          { x: 3.6, y: 5.0, z: -12 },
          { x: -3.6, y: 3.0, z: -24 },
          { x: 4.0, y: 4.4, z: -34 },
          { x: -3.0, y: 2.4, z: -42 },
          { x: 0, y: 2.6, z: -48 },
        ]
      : [
          { x: 0, y: 2.5, z: 16 },
          { x: 0, y: 3.8, z: -12 },
          { x: 0, y: 4.2, z: -44 }, // Hangar Exit Gate!
        ];

  const ringRadius = cfg.checkpointRadius;

  const steelObstacleMat = new THREE.MeshStandardMaterial({
    color: 0x374151,
    metalness: 0.7,
    roughness: 0.4,
  });
  const hazardMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    metalness: 0.3,
    roughness: 0.45,
  });

  const addCheckpoint = (pos, idx) => {
    const group = new THREE.Group();
    const ringMat = new THREE.MeshStandardMaterial({
      color: idx === 0 ? 0xeab308 : 0x6b7280,
      emissive: idx === 0 ? 0xeab308 : 0x000000,
      emissiveIntensity: idx === 0 ? 0.35 : 0,
      metalness: 0.6,
      roughness: 0.35,
    });
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(ringRadius, 0.12, 14, 36),
      ringMat
    );
    group.add(ring);

    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0x1f2937,
      metalness: 0.7,
      roughness: 0.3,
    });
    [-ringRadius, ringRadius].forEach((bx) => {
      const pod = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.42, 0.26),
        beaconMat
      );
      pod.position.set(bx, 0, 0);
      group.add(pod);
    });

    group.position.set(pos.x, pos.y, pos.z);
    scene.add(group);
    checkpoints.push({
      mesh: group,
      ringMat,
      passed: false,
      radius: ringRadius + 0.25,
      index: idx,
    });
  };

  cpPositions.forEach((pos, idx) => addCheckpoint(pos, idx));

  const addBarrier = (x, y, z, w, h, d, motion = null) => {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), steelObstacleMat);
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.04, 0.22, d + 0.04),
      hazardMat
    );
    group.add(body, stripe);
    group.position.set(x, y, z);
    scene.add(group);
    obstacles.push({
      mesh: group,
      hw: w / 2,
      hh: h / 2,
      hd: d / 2,
      baseX: x,
      baseY: y,
      motion,
    });
  };

  if (difficultyKey === "standard" || difficultyKey === "precision") {
    addBarrier(0, 0.9, 16, 12, 1.8, 0.8);
    addBarrier(0, 6.2, -8, 16, 1.4, 0.8);
    addBarrier(-5.2, 3.0, -18, 1.6, 6.0, 1.6);
    addBarrier(5.2, 3.0, -18, 1.6, 6.0, 1.6);
  }

  if (difficultyKey === "precision") {
    addBarrier(0, 3.0, 5, 4.5, 4.2, 0.9, { axis: "x", amp: 5.5, speed: 1.5, phase: 0 });
    addBarrier(0, 3.0, -28, 4.5, 4.2, 0.9, { axis: "x", amp: 5.5, speed: 1.7, phase: 1.5 });
    addBarrier(0, 1.1, -38, 10, 2.2, 0.9);
    addBarrier(0, 6.0, -45, 14, 1.5, 0.9);
  }

  if (difficultyKey === "open") {
    addBarrier(0, 0.9, 4, 10, 1.8, 0.8);
    addBarrier(0, 6.5, -24, 14, 1.4, 0.8);
    // Solid collision walls for the Open Hangar Exit Portal at z = -45
    addBarrier(-16, 7, -45, 10, 14, 1.0);
    addBarrier(16, 7, -45, 10, 14, 1.0);
    addBarrier(0, 12.4, -45, 22, 3.2, 1.0);
  }

  let nextOpenZ = -68;
  let bonusPathUnlocked = false;

  const unlockBonusPath = () => {
    if (bonusPathUnlocked || difficultyKey !== "precision") return;
    bonusPathUnlocked = true;
    // New high-altitude checkpoint path becomes available mid-flight!
    [
      { x: 6.5, y: 6.2, z: -20 },
      { x: 7.5, y: 5.5, z: -38 },
    ].forEach((pos) => {
      addCheckpoint(pos, checkpoints.length);
      const added = checkpoints[checkpoints.length - 1];
      added.ringMat.color.setHex(0x38bdf8);
      added.ringMat.emissive.setHex(0x0284c7);
      added.ringMat.emissiveIntensity = 0.45;
    });
  };

  const updateCourse = (timeSec, playerPos, passedCount = 0) => {
    if (difficultyKey === "precision" && passedCount >= 3) {
      unlockBonusPath();
    }
    for (const obs of obstacles) {
      if (!obs.motion) continue;
      const offset = Math.sin(timeSec * obs.motion.speed + obs.motion.phase) * obs.motion.amp;
      if (obs.motion.axis === "x") {
        obs.mesh.position.x = obs.baseX + offset;
      } else {
        obs.mesh.position.y = obs.baseY + offset;
      }
    }

    // Endless Open Sky spawning once player approaches/exits the hangar
    if (difficultyKey === "open" && playerPos) {
      while (nextOpenZ > playerPos.z - 120) {
        const ringX = playerPos.x + (Math.random() - 0.5) * 18;
        const ringY = 2.5 + Math.random() * 6.5;
        addCheckpoint({ x: ringX, y: ringY, z: nextOpenZ }, checkpoints.length);

        // Outdoor radio/wind towers flanking or near the path
        const towerX = ringX + (Math.random() < 0.5 ? -6.5 : 6.5);
        addBarrier(towerX, 7.0, nextOpenZ - 12, 1.8, 14.0, 1.8);

        nextOpenZ -= 28;
      }
    }
  };

  const disposeCourse = () => {
    checkpoints.forEach((c) => scene.remove(c.mesh));
    obstacles.forEach((o) => scene.remove(o.mesh));
  };

  return { checkpoints, obstacles, updateCourse, disposeCourse };
}
