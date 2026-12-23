import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildMavicDrone } from "../utils/mavicBuilder";

const DroneModel = ({ cardRef, isLight = false }) => {
  const mountRef = useRef(null);
  const droneRef = useRef(null);
  const gridRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    const container = mountRef.current;
    const interactiveEl = cardRef?.current || container;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.05, 5.15);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 3-Point Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xf1f5f9, 0x1e2028, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xcbd5e1, 1.1);
    fillLight.position.set(-5, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(0, 4, -6);
    scene.add(rimLight);

    // Ground Grid
    const grid = new THREE.GridHelper(
      10,
      18,
      0xff451b,
      isLight ? 0xd4d4d8 : 0x1f2937
    );
    grid.position.y = -1.26;
    grid.material.transparent = true;
    grid.material.opacity = isLight ? 0.5 : 0.25;
    gridRef.current = grid;
    scene.add(grid);

    // Soft Radial Ground Shadow
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext("2d");
    const grad = sCtx.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.5)");
    grad.addColorStop(0.6, "rgba(0, 0, 0, 0.18)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.25;
    scene.add(shadowPlane);

    const { droneGroup, propellers } = buildMavicDrone();
    droneRef.current = droneGroup;

    // Entry Flight Position
    droneGroup.position.set(0, 1.8, -10);
    droneGroup.rotation.x = -0.35;
    scene.add(droneGroup);

    let mouseX = 0;
    let mouseY = 0;
    let isHovering = false;

    const handleMouseMove = (e) => {
      if (!interactiveEl) return;
      const rect = interactiveEl.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      isHovering = true;
    };

    const handleMouseLeave = () => {
      isHovering = false;
    };

    interactiveEl.addEventListener("mousemove", handleMouseMove);
    interactiveEl.addEventListener("mouseleave", handleMouseLeave);

    let animationId = null;
    let isVisible = true;

    const animate = () => {
      if (!isVisible) {
        animationId = null;
        return;
      }
      animationId = requestAnimationFrame(animate);
      const elapsedTime = (Date.now() - startTimeRef.current) / 1000;

      propellers.forEach((prop, i) => {
        prop.rotation.y += i % 2 === 0 ? 0.65 : -0.65;
      });

      if (droneRef.current) {
        const flyProgress = Math.min(elapsedTime / 2.2, 1);
        const eased = 1 - Math.pow(1 - flyProgress, 3);
        const baseY = 1.8 - 1.65 * eased;

        if (flyProgress >= 1) {
          if (isHovering) {
            const targetX = mouseX * 0.35;
            const targetY = baseY + mouseY * 0.2 + Math.sin(elapsedTime * 2) * 0.06;
            const targetZ = 0;

            droneRef.current.position.x += (targetX - droneRef.current.position.x) * 0.06;
            droneRef.current.position.y += (targetY - droneRef.current.position.y) * 0.06;
            droneRef.current.position.z += (targetZ - droneRef.current.position.z) * 0.06;

            droneRef.current.rotation.y +=
              (mouseX * 0.55 - droneRef.current.rotation.y) * 0.07;
            droneRef.current.rotation.x +=
              (mouseY * 0.2 + 0.08 - droneRef.current.rotation.x) * 0.07;
            droneRef.current.rotation.z +=
              (-mouseX * 0.18 - droneRef.current.rotation.z) * 0.07;
          } else {
            const t = elapsedTime * 1.1;
            const autoX = Math.sin(t) * 0.45;
            const autoY = baseY + Math.sin(t * 2) * 0.16;
            const autoZ = Math.sin(t * 2) * 0.25;

            droneRef.current.position.x += (autoX - droneRef.current.position.x) * 0.04;
            droneRef.current.position.y += (autoY - droneRef.current.position.y) * 0.04;
            droneRef.current.position.z += (autoZ - droneRef.current.position.z) * 0.04;

            const autoYaw = Math.cos(t) * 0.45;
            const autoPitch = 0.08 + Math.cos(t * 2) * 0.12;
            const autoRoll = -Math.cos(t) * 0.2;

            droneRef.current.rotation.y += (autoYaw - droneRef.current.rotation.y) * 0.04;
            droneRef.current.rotation.x += (autoPitch - droneRef.current.rotation.x) * 0.04;
            droneRef.current.rotation.z += (autoRoll - droneRef.current.rotation.z) * 0.04;
          }
        } else {
          droneRef.current.position.z = -10 + 10 * eased;
          droneRef.current.position.y = baseY;
          droneRef.current.rotation.x = -0.35 + 0.43 * eased;
        }

        shadowPlane.position.x = droneRef.current.position.x;
        shadowPlane.position.z = droneRef.current.position.z;
        const shadowScale = Math.max(0.55, 1 - droneRef.current.position.y * 0.18);
        shadowPlane.scale.set(shadowScale, shadowScale, 1);
      }

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animationId === null) {
          animate();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      interactiveEl.removeEventListener("mousemove", handleMouseMove);
      interactiveEl.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [cardRef]);

  // Update ground grid appearance when card theme toggles
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const colorAttr = grid.geometry.getAttribute("color");
    if (colorAttr) {
      const centerColor = new THREE.Color(0xff451b);
      const lineColor = new THREE.Color(isLight ? 0xcbd5e1 : 0x1f2937);
      const count = colorAttr.count;
      const half = count / 2;

      for (let i = 0; i < count; i++) {
        const isCenterAxis =
          i === half - 2 || i === half - 1 || i === count - 2 || i === count - 1;
        const c = isCenterAxis ? centerColor : lineColor;
        colorAttr.setXYZ(i, c.r, c.g, c.b);
      }
      colorAttr.needsUpdate = true;
    }

    grid.material.opacity = isLight ? 0.5 : 0.25;
  }, [isLight]);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default DroneModel;
