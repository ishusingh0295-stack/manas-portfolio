import { Suspense, lazy, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Gamepad2 } from "lucide-react";

const DroneModel = lazy(() => import("./DroneModel"));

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
          animation-play-state: ${isPaused ? "paused" : "running"};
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
          animation-play-state: ${isPaused ? "paused" : "running"};
          display: flex;
          width: max-content;
          cursor: default;
        }
      `}</style>
    </div>
  );
};

// Main About Component
const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const cardRef = useRef(null);
  const [isLightCard, setIsLightCard] = useState(false);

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
          <div
            className={`relative rounded-2xl sm:rounded-3xl pt-5 sm:pt-6 overflow-hidden border shadow-md transition-colors duration-300 ${
              isLightCard
                ? "bg-zinc-100 border-zinc-200/80"
                : "bg-black border-zinc-800/80"
            }`}
          >
            <div className="relative z-10 space-y-2">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.5, duration: 0.6 }}
                className={`text-lg sm:text-xl md:text-2xl font-semibold text-center px-4 transition-colors duration-300 ${
                  isLightCard ? "text-zinc-900" : "text-white"
                }`}
              >
                Solutions I Build
              </motion.h3>

              {/* 3D Drone Model - Lazy Loaded */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ delay: 0.7, duration: 1.2 }}
                className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80"
              >
                <Suspense fallback={<div className="w-full h-full" />}>
                  <DroneModel cardRef={cardRef} isLight={isLightCard} />
                </Suspense>
              </motion.div>
            </div>

            {/* Launch Neon Drone Game Link */}
            <Link
              to="/game"
              className={`absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-20 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer border ${
                isLightCard
                  ? "bg-white/90 text-zinc-900 border-zinc-300 hover:border-[#fc441b] hover:text-[#fc441b]"
                  : "bg-zinc-900/85 text-zinc-200 border-zinc-700 hover:border-[#fc441b] hover:text-[#fc441b]"
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              Play Game
            </Link>

            {/* Theme Toggle Dot */}
            <motion.button
              type="button"
              onClick={() => setIsLightCard((prev) => !prev)}
              aria-label={
                isLightCard
                  ? "Switch drone card to dark theme"
                  : "Switch drone card to light theme"
              }
              title={
                isLightCard ? "Switch to dark theme" : "Switch to light theme"
              }
              initial={{ opacity: 0, scale: 0 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
              }
              transition={{ delay: 1.1, duration: 0.5 }}
              className={`absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full cursor-pointer transition-all duration-300 hover:scale-125 ${
                isLightCard
                  ? "bg-zinc-800 hover:bg-black"
                  : "bg-zinc-500 hover:bg-zinc-300"
              }`}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
