import * as THREE from "three";
import { HANGAR } from "./constants";

function createFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#2b3038";
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = "#20242b";
  ctx.lineWidth = 3;
  for (let i = 0; i <= 1024; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  ctx.strokeStyle = "#eab308";
  ctx.lineWidth = 10;
  ctx.strokeRect(220, 24, 584, 976);

  ctx.setLineDash([28, 22]);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(512, 24);
  ctx.lineTo(512, 1000);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "rgba(234, 179, 8, 0.72)";
  ctx.font = "bold 44px monospace";
  ctx.textAlign = "center";
  ["ZONE 01", "ZONE 02", "ZONE 03", "ZONE 04"].forEach((label, idx) => {
    ctx.fillText(label, 512, 160 + idx * 235);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createOutdoorGroundTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Natural meadow & soil base
  ctx.fillStyle = "#3f4f38";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle organic terrain variation
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 2 + Math.random() * 8;
    ctx.fillStyle =
      i % 3 === 0
        ? "rgba(85, 107, 68, 0.25)"
        : i % 3 === 1
        ? "rgba(48, 60, 42, 0.25)"
        : "rgba(101, 95, 72, 0.16)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  return tex;
}

function createSkyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#1d4ed8"); // Deep zenith blue
  grad.addColorStop(0.45, "#60a5fa"); // Mid sky blue
  grad.addColorStop(0.75, "#bae6fd"); // Soft horizon cyan
  grad.addColorStop(1, "#e2e8f0"); // Atmospheric haze
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 256);
  return new THREE.CanvasTexture(canvas);
}

function createSignTexture(title, subtitle, accent = "#eab308") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#11161d";
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 500, 148);

  ctx.fillStyle = accent;
  ctx.font = "bold 36px monospace";
  ctx.textAlign = "center";
  ctx.fillText(title, 256, 72);

  ctx.fillStyle = "#e5e7eb";
  ctx.font = "22px monospace";
  ctx.fillText(subtitle, 256, 118);

  return new THREE.CanvasTexture(canvas);
}

function createHelipad(label, accentHex) {
  const group = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(3.1, 3.3, 0.22, 32),
    new THREE.MeshStandardMaterial({
      color: 0x374151,
      metalness: 0.4,
      roughness: 0.6,
    })
  );
  base.receiveShadow = true;
  group.add(base);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(2.35, 2.75, 40),
    new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.2,
      side: THREE.DoubleSide,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.115;
  group.add(ring);

  const hMat = new THREE.MeshStandardMaterial({ color: 0xf3f4f6, roughness: 0.4 });
  const barL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 1.8), hMat);
  barL.position.set(-0.6, 0.115, 0);
  const barR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 1.8), hMat);
  barR.position.set(0.6, 0.115, 0);
  const barMid = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 0.28), hMat);
  barMid.position.set(0, 0.115, 0);
  group.add(barL, barR, barMid);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.7),
    new THREE.MeshBasicMaterial({
      map: createSignTexture(label, "LANDING ZONE"),
    })
  );
  sign.position.set(0, 0.75, -3.35);
  group.add(sign);

  return group;
}

export function createTestingFacility(scene) {
  const { width, height } = HANGAR;

  const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x1f2937, 0.9);
  scene.add(hemiLight);

  const mainKey = new THREE.DirectionalLight(0xf8fafc, 1.5);
  mainKey.position.set(10, 18, 12);
  mainKey.castShadow = true;
  mainKey.shadow.mapSize.set(1024, 1024);
  mainKey.shadow.camera.near = 2;
  mainKey.shadow.camera.far = 65;
  mainKey.shadow.camera.left = -24;
  mainKey.shadow.camera.right = 24;
  mainKey.shadow.camera.top = 42;
  mainKey.shadow.camera.bottom = -42;
  scene.add(mainKey);

  const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.65);
  fillLight.position.set(-14, 10, -18);
  scene.add(fillLight);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x374151,
    metalness: 0.75,
    roughness: 0.35,
  });
  const wallPanelMat = new THREE.MeshStandardMaterial({
    color: 0x4b5563,
    metalness: 0.45,
    roughness: 0.55,
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe5e7eb,
    metalness: 0.2,
    roughness: 0.45,
  });
  const safetyYellowMat = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    metalness: 0.25,
    roughness: 0.4,
  });
  const ledStripMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xf8fafc,
    emissiveIntensity: 1.4,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    metalness: 0.1,
    roughness: 0.08,
    transmission: 0.65,
    transparent: true,
    opacity: 0.45,
  });

  const floorTex = createFloorTexture();
  const outdoorTex = createOutdoorGroundTexture();
  const skyTex = createSkyTexture();

  let facilityGroup = new THREE.Group();
  scene.add(facilityGroup);

  let outdoorGround = null;
  let skyDome = null;
  let turbineBlades = [];
  let turbineSpeedMult = 1.0;
  let gantryCrane = null;
  let windParticles = null;
  let warningBeacons = [];

  const rebuildStructure = (cfg, padBPos = { x: 0, z: cfg.padBZ }) => {
    facilityGroup.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    scene.remove(facilityGroup);
    facilityGroup = new THREE.Group();
    scene.add(facilityGroup);
    turbineBlades = [];
    outdoorGround = null;
    skyDome = null;
    gantryCrane = null;
    windParticles = null;
    warningBeacons = [];

    const length = cfg.hangarLength;
    const zOffset = -(length - 90) / 2; // Keeps Pad A near z = +32, extends North (-Z)

    // Hangar Floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(width, length),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        metalness: 0.28,
        roughness: 0.32,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = zOffset;
    floor.receiveShadow = true;
    facilityGroup.add(floor);

    // Side Walls & Roof
    const sideWallGeo = new THREE.BoxGeometry(0.5, height, length);
    const leftWall = new THREE.Mesh(sideWallGeo, wallPanelMat);
    leftWall.position.set(-width / 2, height / 2, zOffset);
    const rightWall = new THREE.Mesh(sideWallGeo, wallPanelMat);
    rightWall.position.set(width / 2, height / 2, zOffset);
    facilityGroup.add(leftWall, rightWall);

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(width + 1, 0.4, length),
      steelMat
    );
    roof.position.set(0, height + 0.2, zOffset);
    facilityGroup.add(roof);

    // South End Closed Hangar Door (+Z)
    const southZ = 45;
    const southDoor = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, 0.6),
      steelMat
    );
    southDoor.position.set(0, height / 2, southZ);
    facilityGroup.add(southDoor);

    // North End Hangar Door (-Z): Closed for Standard/Precision, OPEN for Open Sky!
    const northZ = 45 - length;
    if (!cfg.openDoor) {
      const northDoor = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, 0.6),
        steelMat
      );
      northDoor.position.set(0, height / 2, northZ);
      const doorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(22, 10.5, 0.8),
        whiteTrimMat
      );
      doorFrame.position.set(0, 5.25, northZ);
      const doorInner = new THREE.Mesh(
        new THREE.BoxGeometry(20.8, 9.8, 0.9),
        wallPanelMat
      );
      doorInner.position.set(0, 4.9, northZ);
      facilityGroup.add(northDoor, doorFrame, doorInner);
    } else {
      // Open Hangar Portal Frame leading out to the open sky!
      const portalL = new THREE.Mesh(
        new THREE.BoxGeometry(10, height, 0.8),
        steelMat
      );
      portalL.position.set(-width / 2 + 5, height / 2, northZ);
      const portalR = new THREE.Mesh(
        new THREE.BoxGeometry(10, height, 0.8),
        steelMat
      );
      portalR.position.set(width / 2 - 5, height / 2, northZ);
      const portalTop = new THREE.Mesh(
        new THREE.BoxGeometry(width, 3.2, 0.8),
        steelMat
      );
      portalTop.position.set(0, height - 1.6, northZ);

      const exitSign = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, 1.5),
        new THREE.MeshBasicMaterial({
          map: createSignTexture("OPEN AIRSPACE", "PROCEED THROUGH EXIT GATE", "#38bdf8"),
        })
      );
      exitSign.position.set(0, height - 3.6, northZ + 0.5);
      facilityGroup.add(portalL, portalR, portalTop, exitSign);

      // Realistic Outdoor Sky Dome, Runway Apron, Hills, Trees & Wind Turbines
      skyDome = new THREE.Mesh(
        new THREE.SphereGeometry(260, 24, 16),
        new THREE.MeshBasicMaterial({
          map: skyTex,
          side: THREE.BackSide,
          fog: false,
        })
      );
      facilityGroup.add(skyDome);

      // Warm Sun Disc
      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(9, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfef3c7, fog: false })
      );
      sun.position.set(85, 95, -180);
      facilityGroup.add(sun);

      // Concrete Taxiway / Runway Apron extending from Hangar Exit
      const apron = new THREE.Mesh(
        new THREE.PlaneGeometry(18, 95),
        new THREE.MeshStandardMaterial({
          color: 0x374151,
          roughness: 0.75,
          metalness: 0.1,
        })
      );
      apron.rotation.x = -Math.PI / 2;
      apron.position.set(0, 0.01, -92);
      apron.receiveShadow = true;
      facilityGroup.add(apron);

      const taxiLine = new THREE.Mesh(
        new THREE.PlaneGeometry(0.45, 92),
        safetyYellowMat
      );
      taxiLine.rotation.x = -Math.PI / 2;
      taxiLine.position.set(0, 0.02, -92);
      facilityGroup.add(taxiLine);

      // Infinite Natural Meadow Ground Plane
      outdoorGround = new THREE.Mesh(
        new THREE.PlaneGeometry(650, 650),
        new THREE.MeshStandardMaterial({
          map: outdoorTex,
          roughness: 0.95,
          metalness: 0.02,
        })
      );
      outdoorGround.rotation.x = -Math.PI / 2;
      outdoorGround.position.set(0, -0.04, -240);
      outdoorGround.receiveShadow = true;
      facilityGroup.add(outdoorGround);

      // Instanced Pine Trees along Outdoor Perimeter
      const treeCount = 60;
      const trunkInst = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.28, 0.4, 2.4, 6),
        new THREE.MeshStandardMaterial({ color: 0x4b3621, roughness: 0.9 }),
        treeCount
      );
      const crownInst = new THREE.InstancedMesh(
        new THREE.ConeGeometry(2.1, 6.2, 7),
        new THREE.MeshStandardMaterial({ color: 0x2d4c2b, roughness: 0.85 }),
        treeCount
      );
      const treeDummy = new THREE.Object3D();
      for (let t = 0; t < treeCount; t++) {
        const side = t % 2 === 0 ? -1 : 1;
        const tx = side * (20 + (t % 7) * 9);
        const tz = -55 - Math.floor(t / 2) * 11;
        treeDummy.position.set(tx, 1.2, tz);
        treeDummy.updateMatrix();
        trunkInst.setMatrixAt(t, treeDummy.matrix);

        treeDummy.position.set(tx, 4.8, tz);
        treeDummy.updateMatrix();
        crownInst.setMatrixAt(t, treeDummy.matrix);
      }
      facilityGroup.add(trunkInst, crownInst);
    }

    // Instanced Roof Trusses, Columns & LED Bays
    const bayCount = Math.floor(length / 9);
    const trussInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(width, 0.45, 0.45),
      steelMat,
      bayCount
    );
    const ledInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(8.5, 0.16, 0.65),
      ledStripMat,
      bayCount * 2
    );
    const colInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.65, height, 0.65),
      steelMat,
      bayCount * 2
    );

    const dummy = new THREE.Object3D();
    for (let i = 0; i < bayCount; i++) {
      const z = 36 - i * 9;
      dummy.position.set(0, height - 0.5, z);
      dummy.updateMatrix();
      trussInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(-7.5, height - 0.85, z);
      dummy.updateMatrix();
      ledInst.setMatrixAt(i * 2, dummy.matrix);

      dummy.position.set(7.5, height - 0.85, z);
      dummy.updateMatrix();
      ledInst.setMatrixAt(i * 2 + 1, dummy.matrix);

      dummy.position.set(-width / 2 + 0.45, height / 2, z);
      dummy.updateMatrix();
      colInst.setMatrixAt(i * 2, dummy.matrix);

      dummy.position.set(width / 2 - 0.45, height / 2, z);
      dummy.updateMatrix();
      colInst.setMatrixAt(i * 2 + 1, dummy.matrix);
    }
    facilityGroup.add(trussInst, ledInst, colInst);

    // Takeoff Pad A
    const padA = createHelipad("PAD A // TAKEOFF", 0xeab308);
    padA.position.set(0, 0.11, 32);
    facilityGroup.add(padA);

    // Precision Landing Pad B (dynamic position in Standard & Precision)
    if (!cfg.openDoor) {
      const padB = createHelipad("PAD B // TARGET", 0x22c55e);
      padB.position.set(padBPos.x, 0.11, padBPos.z);
      facilityGroup.add(padB);
    }

    // Dynamic Overhead Gantry Crane rolling along ceiling rails
    const craneGroup = new THREE.Group();
    const craneBridge = new THREE.Mesh(
      new THREE.BoxGeometry(width - 2, 0.55, 1.1),
      safetyYellowMat
    );
    craneBridge.position.set(0, height - 1.35, 0);
    const trolley = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.65, 1.3),
      steelMat
    );
    trolley.position.set(0, height - 1.75, 0);
    craneGroup.add(craneBridge, trolley);
    craneGroup.position.z = -10;
    facilityGroup.add(craneGroup);
    gantryCrane = craneGroup;

    // Animated Wind Zone Airflow Particles
    const wpCount = 90;
    const wpPos = new Float32Array(wpCount * 3);
    for (let i = 0; i < wpCount; i++) {
      wpPos[i * 3] = -18 + Math.random() * 36;
      wpPos[i * 3 + 1] = 1.0 + Math.random() * 5.0;
      wpPos[i * 3 + 2] = -12 + Math.random() * 16;
    }
    const wpGeo = new THREE.BufferGeometry();
    wpGeo.setAttribute("position", new THREE.BufferAttribute(wpPos, 3));
    const wpMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.16,
      transparent: true,
      opacity: 0.6,
    });
    windParticles = new THREE.Points(wpGeo, wpMat);
    facilityGroup.add(windParticles);

    // Pulsing Amber Warning Beacons
    [-width / 2 + 1.2, width / 2 - 1.2].forEach((bx) => {
      [-10, 2].forEach((bz) => {
        const beaconMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
        const beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 12, 12),
          beaconMat
        );
        beacon.position.set(bx, 6.2, bz);
        facilityGroup.add(beacon);
        warningBeacons.push(beaconMat);
      });
    });

    // Elevated Glass Control Room (Left Wall)
    const ctrlBase = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 3.6, 18),
      wallPanelMat
    );
    ctrlBase.position.set(-width / 2 + 2.75, 1.8, 12);
    const ctrlFloor = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.35, 18.2),
      whiteTrimMat
    );
    ctrlFloor.position.set(-width / 2 + 2.9, 3.75, 12);
    const ctrlGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 3.1, 17.4),
      glassMat
    );
    ctrlGlass.position.set(-width / 2 + 5.6, 5.45, 12);
    const ctrlRoof = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.35, 18.2),
      steelMat
    );
    ctrlRoof.position.set(-width / 2 + 2.9, 7.15, 12);
    const ctrlSign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.3),
      new THREE.MeshBasicMaterial({
        map: createSignTexture("FLIGHT CONTROL", "OBSERVATION DECK // BAY 01"),
      })
    );
    ctrlSign.rotation.y = Math.PI / 2;
    ctrlSign.position.set(-width / 2 + 5.72, 7.8, 12);
    facilityGroup.add(ctrlBase, ctrlFloor, ctrlGlass, ctrlRoof, ctrlSign);

    // Drone Maintenance Workshop (Right Side)
    for (let i = 0; i < 4; i++) {
      const z = 8 + i * 5.2;
      const cabinet = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 2.2, 3.2),
        steelMat
      );
      cabinet.position.set(width / 2 - 1.3, 1.1, z);
      const bench = new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 0.14, 3.4),
        safetyYellowMat
      );
      bench.position.set(width / 2 - 3.3, 1.0, z);
      const charger = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1.5, 0.55),
        whiteTrimMat
      );
      charger.position.set(width / 2 - 3.4, 0.75, z + 1.9);
      const statusLed = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.12, 0.08),
        new THREE.MeshBasicMaterial({ color: 0x22c55e })
      );
      statusLed.position.set(width / 2 - 3.68, 1.25, z + 1.9);
      facilityGroup.add(cabinet, bench, charger, statusLed);
    }

    // Wind & Stability Turbines
    for (let i = 0; i < 3; i++) {
      const z = -9 + i * 5;
      const housing = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.75, 1.2, 24),
        steelMat
      );
      housing.rotation.z = Math.PI / 2;
      housing.position.set(-width / 2 + 0.8, 3.2, z);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.12, 12, 28),
        safetyYellowMat
      );
      rim.rotation.y = Math.PI / 2;
      rim.position.set(-width / 2 + 1.4, 3.2, z);
      const rotor = new THREE.Group();
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 2.9, 0.28),
          whiteTrimMat
        );
        blade.rotation.x = (Math.PI / 4) * b;
        rotor.add(blade);
      }
      rotor.position.set(-width / 2 + 1.3, 3.2, z);
      facilityGroup.add(housing, rim, rotor);
      turbineBlades.push(rotor);
    }
  };

  const setFacilityMode = (cfg, padBPos) => {
    scene.background = new THREE.Color(cfg.fogColor);
    scene.fog.color.setHex(cfg.fogColor);
    scene.fog.near = cfg.fogNear;
    scene.fog.far = cfg.fogFar;
    hemiLight.intensity = cfg.hemiIntensity;
    mainKey.intensity = cfg.keyIntensity;
    mainKey.color.setHex(cfg.keyColor);
    ledStripMat.emissiveIntensity = cfg.ledIntensity;
    turbineSpeedMult = cfg.turbineMult;
    rebuildStructure(cfg, padBPos);
  };

  let simClock = 0;

  const updateFacility = (dt, playerPos) => {
    simClock += dt;

    turbineBlades.forEach((rotor, idx) => {
      rotor.rotation.x += (7 + idx * 0.6) * turbineSpeedMult * dt;
    });

    if (gantryCrane) {
      gantryCrane.position.z = -12 + Math.sin(simClock * 0.45) * 22;
    }

    if (windParticles) {
      const posAttr = windParticles.geometry.getAttribute("position");
      const windSpeed = 14 * turbineSpeedMult;
      for (let i = 0; i < posAttr.count; i++) {
        let x = posAttr.getX(i) + windSpeed * dt;
        if (x > 18) x = -18;
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;
    }

    const beaconPulse = Math.sin(simClock * 6) > 0 ? 0xf59e0b : 0x451a03;
    warningBeacons.forEach((mat) => mat.color.setHex(beaconPulse));

    if (skyDome && playerPos) {
      skyDome.position.set(playerPos.x, 0, playerPos.z);
    }

    if (outdoorGround && playerPos && playerPos.z < -40) {
      const snapX = Math.round(playerPos.x / 50) * 50;
      const snapZ = Math.min(-220, Math.round(playerPos.z / 50) * 50 - 100);
      outdoorGround.position.x = snapX;
      outdoorGround.position.z = snapZ;
    }
  };

  return { updateFacility, setFacilityMode };
}
