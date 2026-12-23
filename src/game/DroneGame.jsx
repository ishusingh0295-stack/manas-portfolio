import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildMavicDrone } from "../utils/mavicBuilder";
import {
  DIFFICULTIES,
  FLIGHT_BOUNDS,
  LANDING_PAD_B,
  STORAGE_KEY,
} from "./constants";
import { createTestingFacility } from "./facilityBuilder";
import { createCourseEntities } from "./missions";
import { facilityAudio } from "./audio";
import GameHUD from "./GameHUD";

export default function DroneGame({ onClose }) {
  const mountRef = useRef(null);
  const [gameState, setGameState] = useState("ready"); // ready | playing | paused | complete | crashed
  const [difficulty, setDifficulty] = useState("standard");
  const [cameraMode, setCameraMode] = useState("third"); // third | fpv
  const [gyroEnabled, setGyroEnabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  });
  const [checkpointIndex, setCheckpointIndex] = useState(0);
  const [totalCheckpoints, setTotalCheckpoints] = useState(5);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [missionResult, setMissionResult] = useState(null);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [isMuted, setIsMuted] = useState(false);
  const [telemetry, setTelemetry] = useState({
    speed: 0,
    altitude: 0.4,
    battery: 100,
    heading: 0,
    distance: 0,
    turbo: false,
    flightStatus: "PRE-FLIGHT",
    inWindZone: false,
  });

  const startRef = useRef(null);
  const pauseRef = useRef(null);
  const cameraModeRef = useRef("third");
  const difficultyRef = useRef("standard");
  const gyroEnabledRef = useRef(false);
  const gyroInputRef = useRef({ pitch: 0, roll: 0, baseBeta: null, baseGamma: null });
  const touchVertRef = useRef(0);

  useEffect(() => {
    cameraModeRef.current = cameraMode;
  }, [cameraMode]);

  useEffect(() => {
    difficultyRef.current = difficulty;
  }, [difficulty]);

  useEffect(() => {
    gyroEnabledRef.current = gyroEnabled;
  }, [gyroEnabled]);

  const recenterGyro = () => {
    gyroInputRef.current.baseBeta = null;
    gyroInputRef.current.baseGamma = null;
  };

  const toggleGyro = async () => {
    if (!gyroEnabled) {
      if (
        typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function"
      ) {
        try {
          const perm = await DeviceOrientationEvent.requestPermission();
          if (perm !== "granted") return;
        } catch {
          return;
        }
      }
      recenterGyro();
      setGyroEnabled(true);
    } else {
      setGyroEnabled(false);
      gyroInputRef.current.pitch = 0;
      gyroInputRef.current.roll = 0;
    }
  };

  // Lock page scroll & handle global shortcuts
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key.toLowerCase() === "p") pauseRef.current?.();
      if (e.key.toLowerCase() === "c") {
        setCameraMode((prev) => (prev === "third" ? "fpv" : "third"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // Mobile Gyroscope Listener (Gunship Strike style tilt-to-fly)
  useEffect(() => {
    const onOrientation = (e) => {
      if (!gyroEnabledRef.current || e.beta === null || e.gamma === null) return;
      const g = gyroInputRef.current;
      if (g.baseBeta === null || g.baseGamma === null) {
        g.baseBeta = e.beta;
        g.baseGamma = e.gamma;
      }

      const dBeta = e.beta - g.baseBeta;
      const dGamma = e.gamma - g.baseGamma;
      const deadzone = 3;

      const normPitch =
        Math.abs(dBeta) < deadzone
          ? 0
          : THREE.MathUtils.clamp(-dBeta / 25, -1, 1);
      const normRoll =
        Math.abs(dGamma) < deadzone
          ? 0
          : THREE.MathUtils.clamp(dGamma / 25, -1, 1);

      g.pitch = normPitch;
      g.roll = normRoll;
    };

    window.addEventListener("deviceorientation", onOrientation);
    return () => window.removeEventListener("deviceorientation", onOrientation);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1f242c);
    scene.fog = new THREE.Fog(0x1f242c, 35, 95);

    const camera = new THREE.PerspectiveCamera(
      58,
      container.clientWidth / container.clientHeight,
      0.1,
      140
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const { updateFacility, setFacilityMode } = createTestingFacility(scene);

    // Preserve existing DJI Mavic 3 Pro model
    const { droneGroup: mavicModel, propellers } = buildMavicDrone();
    mavicModel.rotation.y = Math.PI;
    mavicModel.scale.set(0.58, 0.58, 0.58);
    mavicModel.traverse((obj) => {
      if (obj.isMesh) obj.castShadow = true;
    });

    const playerGroup = new THREE.Group();
    playerGroup.add(mavicModel);
    playerGroup.position.set(0, 0.45, 32);
    scene.add(playerGroup);

    let course = createCourseEntities(scene, "standard");
    setTotalCheckpoints(course.checkpoints.length);

    let status = "ready";
    const velocity = new THREE.Vector3();
    let yaw = 0;
    let battery = 100;
    let flightTime = 0;
    let passedCount = 0;
    let activePadB = { x: 0, z: -33 };
    let hudSyncTimer = 0;

    const resetFlight = async () => {
      if (
        gyroEnabledRef.current &&
        typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function"
      ) {
        try {
          await DeviceOrientationEvent.requestPermission();
        } catch {
          setGyroEnabled(false);
        }
      }

      course.disposeCourse();
      const diffKey = difficultyRef.current;
      const diffCfg = DIFFICULTIES[diffKey];

      const padOffsets = diffKey === "standard" ? [0] : [-7, 0, 7];
      const chosenX = padOffsets[Math.floor(Math.random() * padOffsets.length)];
      activePadB = { x: chosenX, z: diffCfg.padBZ };

      setFacilityMode(diffCfg, activePadB);
      course = createCourseEntities(scene, diffKey);
      setTotalCheckpoints(course.checkpoints.length);

      playerGroup.position.set(0, 0.45, 32);
      playerGroup.rotation.set(0, 0, 0);
      velocity.set(0, 0, 0);
      yaw = 0;
      battery = 100;
      flightTime = 0;
      passedCount = 0;
      hudSyncTimer = 0;
      status = "playing";
      recenterGyro();

      // Snap camera immediately to Takeoff Pad A on reset
      camera.position.set(0, 2.45, 36.8);
      camera.lookAt(0, 0.65, 28);
      camera.fov = 58;
      camera.updateProjectionMatrix();

      setMissionResult(null);
      setCheckpointIndex(0);
      setElapsedTime(0);
      setGameState("playing");
    };

    const togglePause = () => {
      if (status === "playing") {
        status = "paused";
        setGameState("paused");
      } else if (status === "paused") {
        status = "playing";
        setGameState("playing");
      }
    };

    startRef.current = resetFlight;
    pauseRef.current = togglePause;

    const keys = {};
    const onKeyDown = (e) => {
      keys[e.code] = true;
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(
          e.code
        )
      ) {
        e.preventDefault();
      }
    };
    const onKeyUp = (e) => {
      keys[e.code] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let lastTime = performance.now();
    let animId = null;

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      updateFacility(dt, playerGroup.position);

      const propSpeed = status === "playing" ? 32 : 12;
      propellers.forEach((p, idx) => {
        p.rotation.y += (idx % 2 === 0 ? propSpeed : -propSpeed) * dt;
      });

      if (status === "playing") {
        const diffCfg = DIFFICULTIES[difficultyRef.current];
        flightTime += dt;
        course.updateCourse(flightTime, playerGroup.position, passedCount);

        battery = Math.max(0, battery - diffCfg.batteryDrain * dt);
        if (battery <= 0) {
          status = "crashed";
          facilityAudio.impact();
          setElapsedTime(flightTime);
          setGameState("crashed");
          setTelemetry((t) => ({
            ...t,
            battery: 0,
            flightStatus: "BATTERY DEPLETED",
          }));
        }

        // Yaw (Q/E + subtle Gunship Strike gyro turn)
        let yawInput = 0;
        if (keys["KeyQ"]) yawInput += 1;
        if (keys["KeyE"]) yawInput -= 1;
        if (gyroEnabledRef.current) {
          yawInput -= gyroInputRef.current.roll * 0.65;
        }
        yaw += yawInput * 1.9 * dt;

        // Thrust (Keyboard + Mobile Gyro + Touch Climb/Descend)
        let forwardInput = 0;
        let strafeInput = 0;
        let vertInput = touchVertRef.current;

        if (keys["KeyW"] || keys["ArrowUp"]) forwardInput += 1;
        if (keys["KeyS"] || keys["ArrowDown"]) forwardInput -= 1;
        if (keys["KeyA"] || keys["ArrowLeft"]) strafeInput -= 1;
        if (keys["KeyD"] || keys["ArrowRight"]) strafeInput += 1;
        if (keys["Space"]) vertInput += 1;
        if (keys["ShiftLeft"] || keys["ShiftRight"]) vertInput -= 1;

        if (gyroEnabledRef.current) {
          forwardInput += gyroInputRef.current.pitch * 1.15;
          strafeInput += gyroInputRef.current.roll * 1.05;
        }

        const isTurbo = Boolean(keys["KeyF"] || keys["KeyB"]);
        const thrust = isTurbo ? 40 : 24;
        const vertThrust = isTurbo ? 22 : 16;
        const sinY = Math.sin(yaw);
        const cosY = Math.cos(yaw);

        const baseFov = container.clientWidth < container.clientHeight ? 70 : 58;
        const targetFov = isTurbo ? baseFov + 12 : baseFov;
        if (Math.abs(camera.fov - targetFov) > 0.1) {
          camera.fov += (targetFov - camera.fov) * 8 * dt;
          camera.updateProjectionMatrix();
        }

        const ax = (-sinY * forwardInput + cosY * strafeInput) * thrust;
        const az = (-cosY * forwardInput - sinY * strafeInput) * thrust;

        velocity.x += ax * dt;
        velocity.z += az * dt;
        velocity.y += vertInput * vertThrust * dt;

        const px = playerGroup.position.x;
        const pz = playerGroup.position.z;

        // Air drag
        const drag = Math.exp(-2.4 * dt);
        velocity.x *= drag;
        velocity.z *= drag;
        velocity.y *= Math.exp(-3.2 * dt);

        const isOutdoor = diffCfg.openDoor && playerGroup.position.z <= -45;

        if (isOutdoor) {
          playerGroup.position.x += velocity.x * dt;
          playerGroup.position.y = THREE.MathUtils.clamp(
            playerGroup.position.y + velocity.y * dt,
            0.35,
            38
          );
          playerGroup.position.z += velocity.z * dt;
        } else {
          playerGroup.position.x = THREE.MathUtils.clamp(
            playerGroup.position.x + velocity.x * dt,
            FLIGHT_BOUNDS.minX,
            FLIGHT_BOUNDS.maxX
          );
          playerGroup.position.y = THREE.MathUtils.clamp(
            playerGroup.position.y + velocity.y * dt,
            FLIGHT_BOUNDS.minY,
            FLIGHT_BOUNDS.maxY
          );
          const minZLimit = diffCfg.openDoor ? -5000 : diffCfg.padBZ - 8;
          playerGroup.position.z = THREE.MathUtils.clamp(
            playerGroup.position.z + velocity.z * dt,
            minZLimit,
            FLIGHT_BOUNDS.maxZ
          );
        }

        const localFwd = -sinY * velocity.x - cosY * velocity.z;
        const localStrafe = cosY * velocity.x - sinY * velocity.z;
        playerGroup.rotation.order = "YXZ";
        playerGroup.rotation.y = yaw;
        playerGroup.rotation.x = THREE.MathUtils.clamp(-localFwd * 0.035, -0.38, 0.38);
        playerGroup.rotation.z = THREE.MathUtils.clamp(-localStrafe * 0.035, -0.38, 0.38);

        // Any-order Checkpoint detection (allows shortcuts!)
        for (const cp of course.checkpoints) {
          if (!cp.passed && playerGroup.position.distanceTo(cp.mesh.position) < cp.radius) {
            cp.passed = true;
            cp.ringMat.color.setHex(0x22c55e);
            cp.ringMat.emissive.setHex(0x22c55e);
            cp.ringMat.emissiveIntensity = 0.35;
            facilityAudio.checkpoint();
            passedCount += 1;
            setCheckpointIndex(passedCount);
            setTotalCheckpoints(course.checkpoints.length);
          }
        }

        // Precision Landing on dynamic Pad B (Standard & Precision modes)
        const dxPad = playerGroup.position.x - activePadB.x;
        const dzPad = playerGroup.position.z - activePadB.z;
        const distPad = Math.hypot(dxPad, dzPad);
        const speedMag = velocity.length();

        if (
          !diffCfg.openDoor &&
          flightTime > 1.5 &&
          distPad < LANDING_PAD_B.radius &&
          playerGroup.position.y <= 0.55 &&
          speedMag <= diffCfg.landingMaxSpeed
        ) {
          status = "complete";
          facilityAudio.landed();

          const totalCps = course.checkpoints.length;
          const usedShortcut = passedCount < totalCps;
          const cpScore = passedCount * 250;
          const landingScore = 500;
          const bonusScore = usedShortcut
            ? Math.max(0, Math.round(100 - flightTime * 2))
            : 300 + Math.max(0, Math.round(250 - flightTime * 4)) + Math.round(battery * 2);
          const totalScore = cpScore + landingScore + bonusScore;

          setMissionResult({
            checkpointsPassed: passedCount,
            cpScore,
            landingScore,
            bonusScore,
            totalScore,
            usedShortcut,
          });

          setBestScore((prev) => {
            const nextBest = Math.max(prev, totalScore);
            try {
              localStorage.setItem(STORAGE_KEY, String(nextBest));
            } catch {
              // Ignore storage errors
            }
            return nextBest;
          });
          setGameState("complete");
        }

        // Obstacle collision check
        for (const obs of course.obstacles) {
          if (
            Math.abs(playerGroup.position.x - obs.mesh.position.x) < obs.hw + 0.52 &&
            Math.abs(playerGroup.position.y - obs.mesh.position.y) < obs.hh + 0.22 &&
            Math.abs(playerGroup.position.z - obs.mesh.position.z) < obs.hd + 0.48
          ) {
            status = "crashed";
            facilityAudio.impact();
            setGameState("crashed");
            setTelemetry((t) => ({ ...t, flightStatus: "HARD IMPACT" }));
            break;
          }
        }

        // Throttle React HUD updates to ~15Hz for zero UI stutter
        hudSyncTimer += dt;
        if (hudSyncTimer >= 0.065 || status !== "playing") {
          hudSyncTimer = 0;
          setElapsedTime(flightTime);

          const headingDeg = (((-yaw * 180) / Math.PI) % 360 + 360) % 360;
          const distanceFlown = Math.max(0, Math.round(32 - playerGroup.position.z));
          const flightStatus =
            status === "complete"
              ? "MISSION COMPLETE"
              : status === "crashed"
              ? "HARD IMPACT"
              : isOutdoor
              ? "OPEN SKY"
              : !diffCfg.openDoor && passedCount >= course.checkpoints.length
              ? "LANDING APPROACH"
              : "AIRBORNE";

          setTelemetry({
            speed: speedMag,
            altitude: Math.max(0, playerGroup.position.y - 0.35),
            battery,
            heading: headingDeg,
            distance: distanceFlown,
            turbo: isTurbo,
            flightStatus,
            inWindZone: false,
          });
        }
      }

      // Camera Update (3rd-person vs 1st-person FPV)
      const sinY = Math.sin(yaw);
      const cosY = Math.cos(yaw);
      if (cameraModeRef.current === "fpv") {
        mavicModel.visible = false;
        camera.position.set(
          playerGroup.position.x - sinY * 0.35,
          playerGroup.position.y - 0.05,
          playerGroup.position.z - cosY * 0.35
        );
        camera.lookAt(
          playerGroup.position.x - sinY * 14,
          playerGroup.position.y - 0.2,
          playerGroup.position.z - cosY * 14
        );
      } else {
        mavicModel.visible = true;
        const targetCamPos = new THREE.Vector3(
          playerGroup.position.x + sinY * 4.8,
          playerGroup.position.y + 2.0,
          playerGroup.position.z + cosY * 4.8
        );
        camera.position.lerp(targetCamPos, 0.12);
        camera.lookAt(
          playerGroup.position.x - sinY * 4,
          playerGroup.position.y + 0.2,
          playerGroup.position.z - cosY * 4
        );
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      course.disposeCourse();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const toggleMute = () => {
    facilityAudio.muted = !facilityAudio.muted;
    setIsMuted(facilityAudio.muted);
  };

  return (
    <div className="fixed inset-0 z-50 h-dvh w-screen touch-none bg-[#1f242c] text-white select-none overflow-hidden">
      <div ref={mountRef} className="w-full h-full" />
      <GameHUD
        gameState={gameState}
        difficulty={difficulty}
        onSelectDifficulty={setDifficulty}
        cameraMode={cameraMode}
        onToggleCamera={() =>
          setCameraMode((prev) => (prev === "third" ? "fpv" : "third"))
        }
        gyroEnabled={gyroEnabled}
        onToggleGyro={toggleGyro}
        onRecenterGyro={recenterGyro}
        telemetry={telemetry}
        checkpointIndex={checkpointIndex}
        totalCheckpoints={totalCheckpoints}
        elapsedTime={elapsedTime}
        missionResult={missionResult}
        bestScore={bestScore}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onTogglePause={() => pauseRef.current?.()}
        onStartOrRestart={() => startRef.current?.()}
        onClose={onClose}
        onVerticalInput={(val) => {
          touchVertRef.current = val;
        }}
      />
    </div>
  );
}
