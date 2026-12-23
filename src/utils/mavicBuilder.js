import * as THREE from "three";

// Helper: Create sculpted DJI Mavic 3 Pro fuselage using ExtrudeGeometry
function createMavicBodyGeometry() {
  const shape = new THREE.Shape();
  // Top-down silhouette (X = width, Y = length from rear -0.82 to nose +0.82)
  shape.moveTo(0, 0.82);
  shape.bezierCurveTo(0.24, 0.82, 0.36, 0.66, 0.36, 0.35);
  shape.bezierCurveTo(0.36, 0.05, 0.32, -0.35, 0.25, -0.68);
  shape.bezierCurveTo(0.2, -0.8, 0.1, -0.84, 0, -0.84);
  shape.bezierCurveTo(-0.1, -0.84, -0.2, -0.8, -0.25, -0.68);
  shape.bezierCurveTo(-0.32, -0.35, -0.36, 0.05, -0.36, 0.35);
  shape.bezierCurveTo(-0.36, 0.66, -0.24, 0.82, 0, 0.82);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.13,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.045,
    bevelSegments: 4,
    curveSegments: 20,
  });
  // Rotate so X = width, Y = height, Z = length (nose at +Z)
  geo.rotateX(Math.PI / 2);
  geo.translate(0, 0.09, 0);
  return geo;
}

// Helper: Create curved, tapered DJI silent propeller blade
function createPropBladeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0.03, -0.015);
  shape.bezierCurveTo(0.16, -0.042, 0.42, -0.052, 0.62, -0.025);
  shape.lineTo(0.67, -0.008);
  shape.lineTo(0.67, 0.016);
  shape.bezierCurveTo(0.45, 0.042, 0.18, 0.038, 0.03, 0.018);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.007,
    bevelEnabled: true,
    bevelThickness: 0.002,
    bevelSize: 0.002,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geo.rotateX(-Math.PI / 2);
  geo.rotateX(0.14); // Airfoil pitch
  return geo;
}

// Shared builder for the DJI Mavic 3 Pro 3D model
export function buildMavicDrone() {
  const droneGroup = new THREE.Group();

  // Accurate Mavic 3 Pro Materials
  const mavicGrayMat = new THREE.MeshStandardMaterial({
    color: 0x868c94,
    metalness: 0.2,
    roughness: 0.46,
  });
  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x22252b,
    metalness: 0.35,
    roughness: 0.55,
  });
  const gimbalGrayMat = new THREE.MeshStandardMaterial({
    color: 0x5c6169,
    metalness: 0.35,
    roughness: 0.42,
  });
  const brushedSilverMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    metalness: 0.9,
    roughness: 0.2,
  });
  const glassLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x050b16,
    metalness: 0.1,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x15171c,
    metalness: 0.05,
    roughness: 0.85,
  });

    // 1. Sculpted Beveled Mavic 3 Pro Fuselage
    const mainBody = new THREE.Mesh(createMavicBodyGeometry(), mavicGrayMat);
    droneGroup.add(mainBody);

    // Dark Lower Belly Core + Downward Vision Sensors + Auxiliary Light
    const belly = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.09, 1.25),
      darkTrimMat
    );
    belly.position.set(0, -0.075, -0.04);
    droneGroup.add(belly);

    [-0.1, 0.1].forEach((x) => {
      const downEye = new THREE.Mesh(
        new THREE.CircleGeometry(0.032, 16),
        glassLensMat
      );
      downEye.rotation.x = Math.PI / 2;
      downEye.position.set(x, -0.122, -0.1);
      droneGroup.add(downEye);
    });

    const auxLight = new THREE.Mesh(
      new THREE.RingGeometry(0.025, 0.04, 16),
      brushedSilverMat
    );
    auxLight.rotation.x = Math.PI / 2;
    auxLight.position.set(0, -0.122, 0.12);
    droneGroup.add(auxLight);

    // Top Battery Power Button & 4 Green Charge LEDs
    const powerBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.015, 20),
      darkTrimMat
    );
    powerBtn.position.set(0, 0.146, -0.32);
    droneGroup.add(powerBtn);

    const batLedMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    [-0.022, -0.008, 0.008, 0.022].forEach((x) => {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.005, 8, 8),
        batLedMat
      );
      led.position.set(x, 0.153, -0.32);
      droneGroup.add(led);
    });

    // Side Cooling Louver Gills (Left & Right)
    [-1, 1].forEach((side) => {
      [-0.2, -0.28, -0.36].forEach((z) => {
        const gill = new THREE.Mesh(
          new THREE.BoxGeometry(0.02, 0.055, 0.032),
          darkTrimMat
        );
        gill.position.set(side * 0.34, 0.02, z);
        droneGroup.add(gill);
      });
    });

    // Front Brow Cooling Intake Slot
    const browVent = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.028, 0.05),
      darkTrimMat
    );
    browVent.position.set(0, 0.075, 0.84);
    droneGroup.add(browVent);

    // Front Corner Cheek Fisheye Vision Sensors (Left & Right)
    [-1, 1].forEach((side) => {
      const bezel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.062, 0.055, 18),
        darkTrimMat
      );
      bezel.rotation.x = Math.PI / 2;
      bezel.rotation.z = -side * 0.42;
      bezel.position.set(side * 0.31, 0.02, 0.78);
      droneGroup.add(bezel);

      const eye = new THREE.Mesh(
        new THREE.CircleGeometry(0.038, 18),
        glassLensMat
      );
      eye.rotation.y = side * 0.42;
      eye.position.set(side * 0.325, 0.02, 0.805);
      droneGroup.add(eye);
    });

    // Rear Dual Vision Sensor Pods (Signature Mavic 3 Rear Ears)
    [-1, 1].forEach((side) => {
      const rearPod = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 16, 14),
        darkTrimMat
      );
      rearPod.scale.set(0.95, 0.78, 1.25);
      rearPod.position.set(side * 0.2, 0.025, -0.82);
      droneGroup.add(rearPod);

      const rearEye = new THREE.Mesh(
        new THREE.CircleGeometry(0.032, 16),
        glassLensMat
      );
      rearEye.rotation.y = Math.PI + side * 0.2;
      rearEye.position.set(side * 0.2, 0.025, -0.938);
      droneGroup.add(rearEye);
    });

    // Rear Heatsink & Green Status LED
    const rearGrille = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.07, 0.06),
      darkTrimMat
    );
    rearGrille.position.set(0, 0.01, -0.86);
    droneGroup.add(rearGrille);

    const rearLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.018, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x22c55e })
    );
    rearLed.position.set(0, -0.025, -0.885);
    droneGroup.add(rearLed);

    // 2. Hasselblad Triple-Camera Gimbal (Inverted Triangle)
    const gimbalGroup = new THREE.Group();
    gimbalGroup.position.set(0, -0.22, 0.72);

    // Upper Gimbal Yoke
    const yoke = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.07, 0.22),
      darkTrimMat
    );
    yoke.position.set(0, 0.125, -0.04);
    gimbalGroup.add(yoke);

    // Side Gimbal Heatsink Drums
    [-0.165, 0.165].forEach((x) => {
      const drum = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.072, 0.055, 18),
        darkTrimMat
      );
      drum.rotation.z = Math.PI / 2;
      drum.position.set(x, -0.01, 0);
      gimbalGroup.add(drum);
    });

    // Beveled Hasselblad Camera Shell
    const camShape = new THREE.Shape();
    camShape.moveTo(-0.11, 0.11);
    camShape.lineTo(0.11, 0.11);
    camShape.lineTo(0.13, 0.03);
    camShape.lineTo(0.09, -0.11);
    camShape.lineTo(-0.09, -0.11);
    camShape.lineTo(-0.13, 0.03);
    camShape.closePath();

    const camShellGeo = new THREE.ExtrudeGeometry(camShape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 3,
    });
    camShellGeo.translate(0, 0, -0.1);
    const camShell = new THREE.Mesh(camShellGeo, gimbalGrayMat);
    gimbalGroup.add(camShell);

    // Recessed Dark Inner Faceplate
    const faceplate = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.2, 0.02),
      darkTrimMat
    );
    faceplate.position.set(0, 0, 0.112);
    gimbalGroup.add(faceplate);

    // Three Distinct Camera Barrels (Top-Left, Top-Right, Bottom-Center Main)
    const lenses = [
      { x: -0.058, y: 0.044, r: 0.04 },
      { x: 0.058, y: 0.044, r: 0.04 },
      { x: 0, y: -0.052, r: 0.046 },
    ];

    lenses.forEach((l) => {
      const outerRing = new THREE.Mesh(
        new THREE.CylinderGeometry(l.r + 0.01, l.r + 0.012, 0.03, 22),
        darkTrimMat
      );
      outerRing.rotation.x = Math.PI / 2;
      outerRing.position.set(l.x, l.y, 0.122);
      gimbalGroup.add(outerRing);

      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(l.r - 0.004, 22),
        glassLensMat
      );
      glass.position.set(l.x, l.y, 0.138);
      gimbalGroup.add(glass);

      const innerRing = new THREE.Mesh(
        new THREE.RingGeometry(l.r * 0.48, l.r * 0.56, 18),
        brushedSilverMat
      );
      innerRing.position.set(l.x, l.y, 0.139);
      gimbalGroup.add(innerRing);
    });

    // Subtle Hasselblad Lip Accent Bar
    const hasselbladBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.012, 0.012),
      brushedSilverMat
    );
    hasselbladBar.position.set(0, -0.108, 0.12);
    gimbalGroup.add(hasselbladBar);

    droneGroup.add(gimbalGroup);

    // 3. Mavic 3 Pro Arms, Angled Front Legs, Motors & Curved Propellers
    const armConfigs = [
      { x: 1.46, y: 0.09, z: 1.02, ax: 0.3, ay: 0.06, az: 0.32, front: true, side: 1 },
      { x: -1.46, y: 0.09, z: 1.02, ax: -0.3, ay: 0.06, az: 0.32, front: true, side: -1 },
      { x: 1.28, y: -0.02, z: -1.16, ax: 0.24, ay: -0.03, az: -0.44, front: false, side: 1 },
      { x: -1.28, y: -0.02, z: -1.16, ax: -0.24, ay: -0.03, az: -0.44, front: false, side: -1 },
    ];

    const propellers = [];
    const bladeGeo = createPropBladeGeometry();

    const propBladeMat = new THREE.MeshStandardMaterial({
      color: 0x1e2229,
      metalness: 0.25,
      roughness: 0.45,
    });
    const propTipMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      metalness: 0.2,
      roughness: 0.45,
    });
    const blurDiscMat = new THREE.MeshBasicMaterial({
      color: 0xe5e7eb,
      transparent: true,
      opacity: 0.075,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const frontNavMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const rearNavMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });

    armConfigs.forEach((pos) => {
      // Hinge Knuckle
      const hinge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, 0.085, 14),
        darkTrimMat
      );
      hinge.position.set(pos.ax, pos.ay, pos.az);
      droneGroup.add(hinge);

      // Tapered Oval-ish Carbon/Gray Arm
      const startVec = new THREE.Vector3(pos.ax, pos.ay, pos.az);
      const endVec = new THREE.Vector3(pos.x, pos.y, pos.z);
      const armVec = new THREE.Vector3().subVectors(endVec, startVec);
      const armLen = armVec.length();

      const armMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.052, armLen, 12),
        mavicGrayMat
      );
      armMesh.scale.set(1.15, 1, 0.72);
      armMesh.position.copy(startVec).addScaledVector(armVec, 0.5);
      armMesh.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        armVec.clone().normalize()
      );
      droneGroup.add(armMesh);

      // Motor Pod
      const pod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.088, 0.09, 20),
        mavicGrayMat
      );
      pod.position.set(pos.x, pos.y - 0.01, pos.z);
      droneGroup.add(pod);

      // Angled Front Landing Legs
      if (pos.front) {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.022, 0.34, 10),
          mavicGrayMat
        );
        leg.position.set(pos.x + pos.side * 0.045, pos.y - 0.19, pos.z);
        leg.rotation.z = pos.side * 0.26;
        droneGroup.add(leg);

        const foot = new THREE.Mesh(
          new THREE.SphereGeometry(0.026, 10, 10),
          rubberMat
        );
        foot.position.set(pos.x + pos.side * 0.09, pos.y - 0.35, pos.z);
        droneGroup.add(foot);
      } else {
        const rearFoot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.018, 0.12, 10),
          mavicGrayMat
        );
        rearFoot.position.set(pos.x * 0.98, pos.y - 0.08, pos.z * 0.98);
        droneGroup.add(rearFoot);
      }

      // Navigation LED
      const navLed = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 10, 10),
        pos.front ? frontNavMat : rearNavMat
      );
      navLed.position.set(pos.x, pos.y - 0.04, pos.z + (pos.front ? 0.075 : -0.075));
      droneGroup.add(navLed);

      // Brushless Motor Bell + Brushed Silver Cap
      const bell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.125, 0.13, 0.065, 24),
        darkTrimMat
      );
      bell.position.set(pos.x, pos.y + 0.055, pos.z);
      droneGroup.add(bell);

      const silverTop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.014, 20),
        brushedSilverMat
      );
      silverTop.position.set(pos.x, pos.y + 0.092, pos.z);
      droneGroup.add(silverTop);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.04, 0.022, 16),
        brushedSilverMat
      );
      cap.position.set(pos.x, pos.y + 0.105, pos.z);
      droneGroup.add(cap);

      // Sculpted Curved DJI Silent Propellers with Orange Tips
      const propGroup = new THREE.Group();
      for (let i = 0; i < 2; i++) {
        const bladeGroup = new THREE.Group();
        const blade = new THREE.Mesh(bladeGeo, propBladeMat);
        bladeGroup.add(blade);

        const tip = new THREE.Mesh(
          new THREE.BoxGeometry(0.065, 0.009, 0.038),
          propTipMat
        );
        tip.position.set(0.66, 0.002, -0.004);
        tip.rotation.x = 0.14;
        bladeGroup.add(tip);

        bladeGroup.rotation.y = Math.PI * i;
        propGroup.add(bladeGroup);
      }
      propGroup.position.set(pos.x, pos.y + 0.098, pos.z);
      droneGroup.add(propGroup);
      propellers.push(propGroup);

      // Soft Motion-Blur Disc
      const blurDisc = new THREE.Mesh(
        new THREE.CircleGeometry(0.68, 32),
        blurDiscMat
      );
      blurDisc.rotation.x = -Math.PI / 2;
      blurDisc.position.set(pos.x, pos.y + 0.096, pos.z);
      droneGroup.add(blurDisc);
    });

  return { droneGroup, propellers };
}
