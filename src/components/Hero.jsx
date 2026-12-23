"use client";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Github } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 sm:pt-32 pt-24 overflow-hidden">
      <div className="max-w-6xl w-full flex flex-col items-center text-center relative">
        {/* MAIN CONTENT - CENTERED */}
        <div className="flex flex-col items-center">
          {/* Small hello */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 border border-gray-800 rounded-full text-base font-medium select-none"
          >
            Hello There!
          </motion.h2>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl Saira md:text-8xl pt-5 sm:pt-0 font-bold text-gray-900"
          >
            <span className="md:text-6xl">I'm </span>
            <span className="text-[#ff451b]">Manvinder Singh</span>
            <br />
            Dhillon
          </motion.h1>

          {/* IMAGE SECTION - CENTERED */}
          <div className="relative flex justify-center items-center sm:-mt-24 select-none">
            {/* Image */}
            <img
              src="/di.png"
              alt="Manvinder Singh Dhillon - IoT Developer and Drone Enthusiast"
              width="549"
              height="455"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 rounded-lg max-h-[500px] object-cover w-full max-w-[500px] sm:max-w-none sm:w-auto"
            />
            <div className="absolute sm:w-110 w-110 h-55 top-15.5 sm:h-110 sm:top-46 bg-[#ff451b] sm:rounded-full rounded-t-full"></div>
          </div>
        </div>

        {/* TESTIMONIAL LEFT SIDE - Mobile: below content, Desktop: absolute left */}
        <div className="sm:mt-0 mt-28 sm:absolute left-6 sm:left-8 sm:top-[60%]  -translate-y-1/2 text-center sm:text-left max-w-xs w-full px- sm:px-0">
          {/* Quote icon with better styling */}
          <div className="flex items-start justify-center sm:justify-start">
            <span className="text-4xl text-[#ff451b] font-serif mr-2 leading-7">
              "
            </span>
            <p className="text-gray-700 italic text-base sm:text-lg leading-relaxed">
              An <span className="text-gray-900 font-bold">IoT Developer</span>{" "}
              and <span className="text-gray-900 font-bold">Drone</span>{" "}
              Enthusiast. I build smart, connected systems that make technology
              work for people. Founder of
              <span className="text-gray-900 font-bold"> IoTSolvez,</span>{" "}
              turning ideas into intelligent automation.
            </p>
          </div>
        </div>

        {/* SOCIAL MEDIA RIGHT SIDE - Mobile: below content, Desktop: absolute right */}
        <div className="sm:mt-0 sm:absolute right-0 top-[65%] -translate-y-1/2 text-center sm:text-right w-full sm:w-auto px-4 sm:px-0">
          <h2 className="text-lg font-bold text-gray-900">Follow Me</h2>
          <div className="flex justify-center sm:justify-end mt-1 gap-3">
            <a
              href="https://github.com/manvinderdhillon5-arch"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-white hover:text-[#ff451b] bg-black p-1.5 rounded-full transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/manvinder-singh-dhillon-337a75328/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-white hover:text-[#ff451b] bg-black p-1.5 rounded-full transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/dhillxn_manas/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="text-white hover:text-[#ff451b] bg-black p-1.5 rounded-full transition-colors"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
