import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const Experience = () => {
  const skillBarsRef = useRef([]);

  useEffect(() => {
    // GSAP-style animation for skill bars
    skillBarsRef.current.forEach((bar, index) => {
      if (bar) {
        setTimeout(() => {
          bar.style.width = bar.getAttribute("data-width");
        }, index * 100);
      }
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const experiences = [
    {
      title: "Education",
      items: [
        {
          period: "2023 - PRESENT",
          title: "Bachelor's (Internet of Things)",
          subtitle: "Dayalbagh Educational Institute",
          description:
            "Pursuing a Bachelor’s in IoT, focusing on embedded systems, IoT-enabled automation, and UAV. Hands-on projects include smart polyhouse systems, IoT-based irrigation setups, and AI-powered drone solutions.",
        },
        {
          period: "2020 - 2023",
          title: "High School & Intermediate",
          subtitle: "REI Intermediate College",
          description:
            "Completed high school with a focus on science and mathematics. Actively participated in coding competitions, robotics workshops, and technology innovation programs.",
        },
      ],
    },
    {
      title: "Work Experience",
      items: [
        {
          period: "2025",
          title: "Founder & IoT Developer",
          subtitle: "IOTsolveZ",
          description:
            "Founded IOTsolveZ to develop IoT and UAV-based solutions for automation, smart farming, and environmental monitoring. Lead design and development of  IoT devices, and AI-enabled drones.",
        },
        {
          period: "2024 - 2025",
          title: "Operations Anlayticst",
          subtitle: "Lightspeed Logistics",
          description:
            "Gaining hands-on experience in logistics operations and customer management. Learning how to handle public interactions, streamline workflows in a professional environment.",
        },
      ],
    },
  ];

const skills = [
  { name: "IoT Development", width: "95%" },
  { name: "Embedded Systems (Arduino/ESP32)", width: "90%" },
  { name: "Drone Development", width: "85%" },
  { name: "Python Programming", width: "70%" },
  { name: "UI/UX Design", width: "60%" },
  { name: "UAV Assembly & Automation", width: "80%" }
];


  return (
    <section id='Experience' className="min-h-screen px-4 py-16 md:px-8 lg:px-16">
      {/* Education & Certifications Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto mb-24"
      >
        <motion.h2
          className="text-3xl md:text-4xl mb-6 lg:text-[2.6rem] font-semibold tracking-wide capitalize leading-tight text-gray-900"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Let's Have a Look at
          <br />
          my <span className="text-[#fc441b]">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* First Row - Education & Work Experience */}
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-14 lg:gap-16 relative mb-16">
            {/* Decorative element left */}
            <motion.div
              variants={itemVariants}
              className="absolute -left-3 top-8 w-3 h-3 bg-[#fc441b]"
            />

            {/* Card 1 - Education */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="flex-1 border border-[#fc441b]/30 rounded-lg p-6 bg-white/80 backdrop-blur-sm transition-all duration-300 relative group shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#fc441b] mb-6 text-center">
                {experiences[0].title}
              </h3>

              <div className="relative z-10 space-y-8">
                {experiences[0].items.map((item, index) => (
                  <div key={index}>
                    <p className="text-gray-500 text-base uppercase tracking-wider">
                      {item.period}
                    </p>
                    <h3 className="text-[#fc441b] text-xl md:text-2xl font-bold">
                      {item.title}
                    </h3>
                    <p className="text-black font-bold mb-4 uppercase text-sm">
                      {item.subtitle}
                    </p>
                    <div className="border-l-4 border-[#fc441b] pl-4">
                      <p className="text-gray-900 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Separator line (except for last item) */}
                    {index < experiences[0].items.length - 1 && (
                      <div className="w-full mt-6">
                        <div className="h-1 w-8 bg-[#fc441b] rounded-xl my-2" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 2 - Work Experience */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="flex-1 border border-[#fc441b]/30 rounded-lg p-6 bg-white/80 backdrop-blur-sm transition-all duration-300 relative group shadow-lg"
            >
              <h3 className="text-2xl font-bold text-[#fc441b] mb-6 text-center">
                {experiences[1].title}
              </h3>

              <div className="relative z-10 space-y-8">
                {experiences[1].items.map((item, index) => (
                  <div key={index}>
                    <p className="text-gray-500 text-base uppercase tracking-wider">
                      {item.period}
                    </p>
                    <h3 className="text-[#fc441b] text-xl md:text-2xl font-bold">
                      {item.title}
                    </h3>
                    <p className="text-black font-bold mb-4 uppercase text-sm">
                      {item.subtitle}
                    </p>
                    <div className="border-l-4 border-[#fc441b] pl-4">
                      <p className="text-gray-900 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Separator line (except for last item) */}
                    {index < experiences[1].items.length - 1 && (
                      <div className="w-full mt-6">
                        <div className="h-1 w-8 bg-[#fc441b] rounded-xl my-2" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Decorative element right */}
              <motion.div
                variants={itemVariants}
                className="absolute -right-3 bottom-8 w-3 h-3 bg-[#fc441b]"
              />
            </motion.div>
          </div>
        </div>

        {/* Center mouse icon with lines */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center items-center mt-12 relative"
        >
          {/* Left line */}
          <div className="h-px bg-[#fc441b]/30 flex-1 max-w-[300px]" />

          {/* Mouse icon */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-[#fc441b] rounded-full flex items-start justify-center p-1 mx-6"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 bg-[#fc441b] rounded-full"
            />
          </motion.div>

          {/* Right line */}
          <div className="h-px bg-[#fc441b]/30 flex-1 max-w-[300px]" />
        </motion.div>
      </motion.div>

      {/* Skills Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-6xl mx-auto relative"
      >
        <motion.div
          variants={itemVariants}
          className="border border-[#fc441b]/30 rounded-lg p-8 md:p-12 bg-white/80 backdrop-blur-sm relative overflow-hidden shadow-lg"
        >
          {/* Decorative elements */}
          <div className="absolute top-6 left-6 w-4 h-4 bg-[#fc441b]" />
          <div className="absolute bottom-6 right-6 w-4 h-4 bg-[#fc441b]" />

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900"
          >
            My Skills
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-center text-gray-600 text-sm uppercase tracking-wider mb-12"
          >
            Continuously learning and expanding my skill set to deliver
            exceptional results
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="space-y-2"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-900 text-sm font-medium uppercase tracking-wide">
                    {skill.name}
                  </span>
                  <span className="text-[#fc441b] text-sm font-bold">
                    {skill.width}
                  </span>
                </div>
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    ref={(el) => (skillBarsRef.current[index] = el)}
                    data-width={skill.width}
                    className="h-full bg-gradient-to-r from-[#fc441b] to-orange-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: "0%" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
