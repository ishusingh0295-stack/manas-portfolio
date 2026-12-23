import * as THREE from "three";
import { TUNNEL } from "./constants";

export function createNeonWorld(scene) {
  const { width, height, floorY } = TUNNEL;

  // Neon Studio Lighting
  scene.add(new THREE.HemisphereLight(0xf0abfc, 0x0f172a, 1.15));

  const pinkLight = new THREE.PointLight(0xff2a85, 12, 50);
  pinkLight.position.set(-6, 4, 2);
  scene.add(pinkLight);

  const cyanLight = new THREE.PointLight(0x22d3ee, 12, 50);
  cyanLight.position.set(6, 5, 2);
  scene.add(cyanLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 1.8);
  rimLight.position.set(0, 6, 4);
  scene.add(rimLight);

  // Scrolling Floor Grid
  const floorGrids = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.GridHelper(40, 22, 0xff2a85, 0x831843);
    g.position.set(0, floorY, -i * 40);
    g.scale.x = width / 20;
    scene.add(g);
    floorGrids.push(g);
  }

  // Left & Right Neon Wireframe Walls
  const wallSegments = [];
  const wallGeo = new THREE.PlaneGeometry(40, height, 16, 8);
  const wallWireMat = new THREE.MeshBasicMaterial({
    color: 0xff2a85,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  });

  for (let i = 0; i < 4; i++) {
    const leftWall = new THREE.Mesh(wallGeo, wallWireMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-width / 2, height / 2 + floorY, -i * 40);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeo, wallWireMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(width / 2, height / 2 + floorY, -i * 40);
    scene.add(rightWall);

    wallSegments.push(leftWall, rightWall);
  }

  // Glowing Neon Tunnel Rib Arches
  const arches = [];
  const archLeftGeo = new THREE.BoxGeometry(0.14, height, 0.14);
  const archTopGeo = new THREE.BoxGeometry(width, 0.14, 0.14);
  const archMatCyan = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const archMatPink = new THREE.MeshBasicMaterial({ color: 0xff2a85 });

  for (let i = 0; i < 8; i++) {
    const arch = new THREE.Group();
    const mat = i % 2 === 0 ? archMatCyan : archMatPink;
    const l = new THREE.Mesh(archLeftGeo, mat);
    l.position.set(-width / 2, height / 2 + floorY, 0);
    const r = new THREE.Mesh(archLeftGeo, mat);
    r.position.set(width / 2, height / 2 + floorY, 0);
    const t = new THREE.Mesh(archTopGeo, mat);
    t.position.set(0, height + floorY, 0);
    arch.add(l, r, t);
    arch.position.z = -i * 18;
    scene.add(arch);
    arches.push(arch);
  }

  // Overhead Cyan & Emerald Laser Strips
  const ceilingStrips = [];
  const stripGeo = new THREE.BoxGeometry(0.08, 0.04, 18);
  const stripMatCyan = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const stripMatGreen = new THREE.MeshBasicMaterial({ color: 0x34d399 });
  for (let i = 0; i < 18; i++) {
    const strip = new THREE.Mesh(
      stripGeo,
      i % 2 === 0 ? stripMatCyan : stripMatGreen
    );
    strip.position.set(((i % 4) - 1.5) * 2.5, height + floorY - 0.1, -i * 9);
    scene.add(strip);
    ceilingStrips.push(strip);
  }

  // Cyberpunk City Skyline Outside Tunnel
  const buildings = [];
  const bldgMat = new THREE.MeshStandardMaterial({
    color: 0x070314,
    emissive: 0x2e1065,
    emissiveIntensity: 0.4,
  });
  const bldgEdgeMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
  });
  for (let i = 0; i < 16; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const h = 11 + (i % 5) * 4.5;
    const bGeo = new THREE.BoxGeometry(4.5, h, 5.5);
    const bMesh = new THREE.Mesh(bGeo, bldgMat);
    const bWire = new THREE.Mesh(bGeo, bldgEdgeMat);
    const group = new THREE.Group();
    group.add(bMesh, bWire);
    group.position.set(
      side * (width / 2 + 4.5 + (i % 3) * 2),
      h / 2 - 2,
      -i * 10
    );
    scene.add(group);
    buildings.push(group);
  }

  // Speed-Warp Starfield Particles
  const starCount = 200;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * (width - 1);
    starPos[i * 3 + 1] = -1 + Math.random() * (height - 1);
    starPos[i * 3 + 2] = -Math.random() * 115;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0x22d3ee,
    size: 0.14,
    transparent: true,
    opacity: 0.85,
  });
  scene.add(new THREE.Points(starGeo, starMat));

  const updateWorld = (dt, scrollSpeed, isBoosting) => {
    floorGrids.forEach((g) => {
      g.position.z += scrollSpeed * dt;
      if (g.position.z > 40) g.position.z -= 160;
    });
    wallSegments.forEach((w) => {
      w.position.z += scrollSpeed * dt;
      if (w.position.z > 40) w.position.z -= 160;
    });
    arches.forEach((a) => {
      a.position.z += scrollSpeed * dt;
      if (a.position.z > 18) a.position.z -= 144;
    });
    ceilingStrips.forEach((s) => {
      s.position.z += scrollSpeed * 1.4 * dt;
      if (s.position.z > 20) s.position.z -= 162;
    });
    buildings.forEach((b) => {
      b.position.z += scrollSpeed * 0.85 * dt;
      if (b.position.z > 20) b.position.z -= 160;
    });

    const posAttr = starGeo.getAttribute("position");
    const starMult = isBoosting ? 2.4 : 1.6;
    for (let i = 0; i < starCount; i++) {
      let z = posAttr.getZ(i) + scrollSpeed * starMult * dt;
      if (z > 8) z = -110;
      posAttr.setZ(i, z);
    }
    posAttr.needsUpdate = true;
    starMat.color.setHex(isBoosting ? 0xf97316 : 0x22d3ee);
  };

  return { updateWorld };
}
