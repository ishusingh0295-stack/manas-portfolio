import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import * as THREE from 'three';

// AboutMarquee Component
const AboutMarquee = () => {
  const logos = ["IoT", "Embedded", "Drone Development", "Arduino", "ESP32/8266", "Python", "UAV pilot", "HTML"];
  const [isPaused, setIsPaused] = useState(false);
  
  return (
    <div className="relative w-full overflow-hidden">
      {/* Gradient edges - responsive width */}
      <div className="absolute top-0 left-0 h-full w-12 sm:w-16 md:w-20 bg-gradient-to-r from-[#fff] to-transparent z-20" />
      <div className="absolute top-0 right-0 h-full w-12 sm:w-16 md:w-20 bg-gradient-to-l from-[#fff] to-transparent z-20" />
     
      {/* Marquee container */}
      <div
        className="flex animate-marquee whitespace-nowrap"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {logos.map((logo, idx) => (
          <div
            key={idx}
            className="mx-1.5 sm:mx-2 flex-shrink-0 text-black border border-zinc-600/30 bg-gray-300 px-2.5 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-md sm:rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wide sm:tracking-widest opacity-80"
          >
            {logo}
          </div>
        ))}
        {logos.map((logo, idx) => (
          <div
            key={`dup-${idx}`}
            className="mx-1.5 sm:mx-2 flex-shrink-0 text-black border border-zinc-600/30 bg-gray-300 px-2.5 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-md sm:rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wide sm:tracking-widest opacity-80"
          >
            {logo}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
          animation-play-state: ${isPaused ? 'paused' : 'running'};
          display: flex;
          width: max-content;
          cursor: default;
        }
      `}</style>
    </div>
  );
};

// AboutMarquee2 Component
const AboutMarquee2 = () => {
  const logos = ["IoT", "Embedded", "Drone Development", "Arduino", "ESP32/8266", "Python", "UAV pilot", "HTML"];
  const [isPaused, setIsPaused] = useState(false);
  
  return (
    <div className="relative w-full overflow-hidden">
      {/* Gradient edges - responsive width */}
      <div className="absolute top-0 left-0 h-full w-12 sm:w-16 md:w-20 bg-gradient-to-r from-[#fff] to-transparent z-20" />
      <div className="absolute top-0 right-0 h-full w-12 sm:w-16 md:w-20 bg-gradient-to-l from-[#fff] to-transparent z-20" />
     
      {/* Marquee moving left to right */}
      <div
        className="flex animate-marquee-left whitespace-nowrap"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {[...logos, ...logos].map((logo, idx) => (
          <div
            key={idx}
            className="mx-1.5 sm:mx-2 flex-shrink-0 text-black border border-zinc-600/30 bg-gray-300 px-2.5 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-md sm:rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wide sm:tracking-widest opacity-80"
          >
            {logo}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 20s linear infinite;
          animation-play-state: ${isPaused ? 'paused' : 'running'};
          display: flex;
          width: max-content;
          cursor: default;
        }
      `}</style>
    </div>
  );
};

// 3D Drone Component with Flying Animation
const DroneModel = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const droneRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      50,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight1.position.set(5, 5, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0x4466ff, 0.4);
    directionalLight2.position.set(-5, -5, -5);
    scene.add(directionalLight2);

    // Create Drone
    const droneGroup = new THREE.Group();
    droneRef.current = droneGroup;

    // Drone body (central frame)
    const bodyGeometry = new THREE.BoxGeometry(0.8, 0.3, 0.8);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x2c2c2c,
      metalness: 0.7,
      roughness: 0.3
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    droneGroup.add(body);

    // Camera module (front)
    const cameraGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const cameraMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x1a1a1a,
      metalness: 0.9,
      roughness: 0.1
    });
    const cameraModule = new THREE.Mesh(cameraGeometry, cameraMaterial);
    cameraModule.position.set(0, -0.2, 0.5);
    droneGroup.add(cameraModule);

    // Lens
    const lensGeometry = new THREE.CircleGeometry(0.08, 32);
    const lensMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x4488ff,
      metalness: 1,
      roughness: 0
    });
    const lens = new THREE.Mesh(lensGeometry, lensMaterial);
    lens.position.set(0, -0.2, 0.66);
    droneGroup.add(lens);

    // Create 4 arms and motors
    const armMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x3a3a3a,
      metalness: 0.6,
      roughness: 0.4
    });
    
    const motorMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xff4444,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0xff0000,
      emissiveIntensity: 0.2
    });

    const propellerMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x666666,
      metalness: 0.5,
      roughness: 0.5,
      transparent: true,
      opacity: 0.7
    });

    const positions = [
      { x: 1.5, z: 1.5 },
      { x: -1.5, z: 1.5 },
      { x: 1.5, z: -1.5 },
      { x: -1.5, z: -1.5 }
    ];

    const propellers = [];

    positions.forEach((pos) => {
      // Arm
      const armGeometry = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 8);
      const arm = new THREE.Mesh(armGeometry, armMaterial);
      arm.rotation.z = Math.PI / 2;
      arm.position.set(pos.x / 2, 0, pos.z / 2);
      
      if (pos.z > 0) {
        arm.rotation.y = pos.x > 0 ? -Math.PI / 4 : Math.PI / 4;
      } else {
        arm.rotation.y = pos.x > 0 ? Math.PI / 4 : -Math.PI / 4;
      }
      
      droneGroup.add(arm);

      // Motor
      const motorGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.3, 16);
      const motor = new THREE.Mesh(motorGeometry, motorMaterial);
      motor.position.set(pos.x, 0.15, pos.z);
      droneGroup.add(motor);

      // Propeller group
      const propellerGroup = new THREE.Group();
      
      // Two blades
      for (let i = 0; i < 2; i++) {
        const bladeGeometry = new THREE.BoxGeometry(1.2, 0.02, 0.15);
        const blade = new THREE.Mesh(bladeGeometry, propellerMaterial);
        blade.rotation.y = (Math.PI / 2) * i;
        propellerGroup.add(blade);
      }
      
      propellerGroup.position.set(pos.x, 0.35, pos.z);
      droneGroup.add(propellerGroup);
      propellers.push(propellerGroup);
    });

    // LED indicators
    const ledGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const ledMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x00ff00,
      emissive: 0x00ff00,
      emissiveIntensity: 0.8
    });
    
    [-0.3, 0.3].forEach((x) => {
      const led = new THREE.Mesh(ledGeometry, ledMaterial);
      led.position.set(x, 0.2, -0.3);
      droneGroup.add(led);
    });

    // Initial position - drone starts far away
    droneGroup.position.set(0, 2, -15);
    droneGroup.rotation.x = -0.3; // Tilted forward for flying effect

    scene.add(droneGroup);

    // Animation
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      if (mountRef.current) {
        const rect = mountRef.current.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = (Date.now() - startTimeRef.current) / 1000; // Time in seconds

      // Rotate propellers
      propellers.forEach((prop, i) => {
        prop.rotation.y += i % 2 === 0 ? 0.3 : -0.3;
      });

      if (droneRef.current) {
        // Flying animation - drone comes towards camera
        const flyProgress = Math.min(elapsedTime / 3, 1); // 3 seconds to complete approach
        
        // Smooth easing function
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
        const easedProgress = easeOutCubic(flyProgress);
        
        // Move drone from far (-15) to near (0) on Z axis
        droneRef.current.position.z = -15 + (15 * easedProgress);
        
        // Move drone from high (2) to center (0) on Y axis
        droneRef.current.position.y = 2 - (2 * easedProgress);
        
        // Tilt animation - starts tilted forward, gradually levels out
        const tiltAngle = -0.3 + (0.3 * easedProgress);
        droneRef.current.rotation.x = tiltAngle;
        
        // After reaching position, add gentle floating and rotation
        if (flyProgress >= 1) {
          // Gentle floating motion
          droneRef.current.position.y += Math.sin(Date.now() * 0.001) * 0.15;
          
          // Smooth rotation based on mouse with reduced intensity
          droneRef.current.rotation.y += (mouseX * 0.3 - droneRef.current.rotation.y) * 0.03;
          
          // Gentle tilting based on mouse Y
          const mouseInfluence = mouseY * 0.1;
          droneRef.current.rotation.x += (mouseInfluence - droneRef.current.rotation.x) * 0.02;
          
          // Add gentle side-to-side sway
          droneRef.current.position.x = Math.sin(Date.now() * 0.0008) * 0.2;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (mountRef.current) {
        camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

// Main About Component
const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setMousePosition({ x, y });
      }
    };

    const card = cardRef.current;
    if (card) {
      card.addEventListener("mousemove", handleMouseMove);
      return () => card.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div
      id="About"
      ref={sectionRef}
      className="rounded-2xl sm:rounded-3xl lg:rounded-4xl py-6 px-4 sm:py-8 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-38"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24 2xl:gap-32 py-4 sm:py-6 md:py-8"
      >
        {/* Left Section - About Text */}
        <motion.div variants={itemVariants} className="space-y-6 sm:space-y-8">
          <div className="space-y-4 sm:space-y-6">
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] xl:text-[2.6rem] font-semibold tracking-wide capitalize leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#fc441b]">About</span>{" "}
              <span className="text-black font-normal">me</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed"
            >
              As an{" "}
              <span className="text-black font-bold">IoT Developer</span>,{" "}
              <span className="text-black font-bold">Drone Pilot</span>, and{" "}
              <span className="text-black font-bold">
                Founder of IOTsolveZ{" "}
              </span>
              , I design intelligent systems that merge innovation with
              real-world impact — crafting smart IoT and UAV-based solutions for
              automation, agriculture, and sustainable technology.
            </motion.p>
          </div>

          {/* Marquee Sections */}
          <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6">
            <AboutMarquee />
            <AboutMarquee2 />
          </motion.div>
        </motion.div>

        {/* Right Section - Value Card with 3D Drone */}
        <motion.div
          ref={cardRef}
          variants={itemVariants}
          className="relative group perspective-1000 cursor-default mt-4 lg:mt-0"
        >
          <div className="relative bg-black rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:px-10 md:py-8 overflow-hidden border border-zinc-800 shadow-2xl">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 via-transparent to-transparent opacity-50" />

            <div className="relative z-10 space-y-6 sm:space-y-8">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-lg sm:text-xl md:text-2xl font-semibold text-white text-center"
              >
                Solutions I Build
              </motion.h3>

              {/* 3D Drone Model */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ delay: 0.7, duration: 1.2 }}
                className="relative w-full h-48 sm:h-56 md:h-64 lg:h-72 mx-auto"
              >
                <DroneModel />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.9, duration: 0.6 }}
                className="text-zinc-300 leading-relaxed text-center text-sm sm:text-base"
              >
                From drones to connected sensors, I design intelligent systems
                that enhance efficiency, sustainability, and automation.
              </motion.p>
            </div>

            {/* Corner Accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
              }
              transition={{ delay: 1.1, duration: 0.5 }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-zinc-600 rounded-full"
            />
          </div>

          {/* Glow Effect on Hover - only on larger screens */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-br from-purple-600/0 to-blue-600/0 group-hover:from-purple-600/10 group-hover:to-blue-600/10 rounded-3xl transition-all duration-500 -z-10 blur-xl" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;