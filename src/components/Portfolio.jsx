// import React, { useEffect, useRef } from "react";
// import { motion } from "framer-motion";
// import gsap from "gsap";

// const TrustedCompanies = () => {
//   const cardsRef = useRef([]);

//   const companies = [
//     {
//       id: 1,
//       name: "trust & co.",
//       description:
//         "Fill out the form and the algorithm will offer the right team of experts",
//       tags: [
//         { name: "branding", color: "#d3b19a", textColor: "#5c4033" },
//         { name: "packaging", color: "#70b3b1", textColor: "#2a4a49" },
//       ],
//       image:
//         "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       iconColor: "#000",
//       githubLink: "https://github.com/yourusername/project1",
//       liveLink: "https://yourproject1.com",
//     },
//     {
//       id: 2,
//       name: "tonic",
//       description:
//         "Fill out the form and the algorithm will offer the right team of experts",
//       tags: [
//         { name: "branding", color: "#d3b19a", textColor: "#5c4033" },
//         { name: "marketing", color: "#d05fa2", textColor: "#6a2c4e" },
//       ],
//       image:
//         "https://images.unsplash.com/photo-1613235788366-270e7ac489f3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       iconColor: "#fc441b",
//       githubLink: "https://github.com/yourusername/project2",
//       liveLink: "https://yourproject2.com",
//     },
//     {
//       id: 3,
//       name: "shower gel",
//       description:
//         "Fill out the form and the algorithm will offer the right team of experts",
//       tags: [
//         { name: "branding", color: "#d3b19a", textColor: "#5c4033" },
//         { name: "packaging", color: "#70b3b1", textColor: "#2a4a49" },
//         { name: "marketing", color: "#d05fa2", textColor: "#6a2c4e" },
//       ],
//       image:
//         "https://images.unsplash.com/photo-1673847401561-fcd75a7888c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       iconColor: "#000",
//       githubLink: "https://github.com/yourusername/project3",
//       liveLink: "https://yourproject3.com",
//     },
//   ];

//   useEffect(() => {
//     cardsRef.current.forEach((card, index) => {
//       if (card) {
//         gsap.fromTo(
//           card,
//           { y: 50, opacity: 0 },
//           {
//             y: 0,
//             opacity: 1,
//             duration: 0.8,
//             delay: index * 0.2,
//             ease: "power3.out",
//           }
//         );
//       }
//     });
//   }, []);

//   const handleIconHover = (index, isHovering) => {
//     const iconBox = document.getElementById(`icon-box-${index}`);
//     if (iconBox) {
//       gsap.to(iconBox, {
//         scale: isHovering ? 1.1 : 1,
//         duration: 0.3,
//         ease: "power2.out",
//       });
//     }
//   };

//   // Custom 45 degree arrow SVG
//   const ArrowIcon = () => (
//     <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
//       <path
//         d="M7 17L17 7M17 7H9M17 7V15"
//         stroke="currentColor"
//         strokeWidth="2.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );

//   return (
//     <section className="py-5">
//       <div className="max-w-[76.5rem] w-[90%] mx-auto text-[#111]">
//         {/* Header */}
//         <motion.h2
//           className="text-3xl md:text-4xl lg:text-[2.6rem] font-semibold tracking-wide capitalize leading-tight"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           Let's Have a Look at
//           <br />
//           my <span className="text-[#fc441b]">Projects</span>
//         </motion.h2>

//         {/* Cards Grid */}
//         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {companies.map((company, index) => (
//             <motion.div
//               key={company.id}
//               className="card group"
//               ref={(el) => (cardsRef.current[index] = el)}
//             >
//               {/* Card Inner with Image */}
//               <div className="card-inner" style={{ "--clr": "#fff" }}>
//                 <div className="box">
//                   {/* Image Container */}
//                   <div className="imgBox">
//                     <img
//                       src={company.image}
//                       alt={company.name}
//                       className="w-full h-full object-cover"
//                     />

//                     {/* Links Container - Always Visible Top Left */}
//                     {/* <div className="links-container">
//                       <a
//                         href={company.githubLink}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="link-btn github-btn"
//                       >
//                         <span>GitHub</span>
//                       </a>
//                       <a
//                         href={company.liveLink}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="link-btn live-btn"
//                       >
//                         <span>Live Demo</span>
//                       </a>
//                     </div> */}
//                   </div>

//                   {/* Icon Section */}
//                   <div
//                     className="icon"
//                     onMouseEnter={() => handleIconHover(index, true)}
//                     onMouseLeave={() => handleIconHover(index, false)}
//                   >
//                     <a
//                       href={company.githubLink}
//                       className="iconBox"
//                       id={`icon-box-${index}`}
//                       style={{ backgroundColor: company.iconColor }}
//                     >
//                       <ArrowIcon />
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="content">
//                 <h3 className="text-3xl font-semibold capitalize">
//                   {company.name}
//                 </h3>
//                 <p className="mt-2 mb-3 text-gray-600">{company.description}</p>
//                 <div className="flex items-center flex-wrap gap-2.5">
//                   {company.tags.map((tag, tagIndex) => (
//                     <span
//                       key={tagIndex}
//                       className="tag uppercase font-bold text-xs px-2.5 py-1.5 rounded-3xl"
//                       style={{
//                         backgroundColor: tag.color,
//                         color: tag.textColor,
//                       }}
//                     >
//                       {tag.name}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         .card-inner {
//           position: relative;
//           width: 100%;
//           height: 18.75rem;
//           background: var(--clr);
//           border-radius: 1.25rem;
//           border-bottom-right-radius: 0;
//           overflow: hidden;
//         }

//         .box {
//           width: 100%;
//           height: 100%;
//           background: #fff;
//           border-radius: 1.5rem;
//           overflow: hidden;
//           position: relative;
//         }

//         .imgBox {
//           position: absolute;
//           inset: 0;
//         }

//         .links-container {
//           position: absolute;
//           top: 1rem;
//           left: 1rem;
//           display: flex;
//           gap: 0.5rem;
//           z-index: 10;
//         }

//         .link-btn {
//           padding: 0.5rem 1rem;
//           border-radius: 1.5rem;
//           text-decoration: none;
//           font-weight: 600;
//           font-size: 0.85rem;
//           transition: all 0.3s ease;
//           text-align: center;
//           min-width: 90px;
//           backdrop-filter: blur(10px);
//           border: 1.5px solid rgba(255, 255, 255, 0.8);
//         }

//         .github-btn {
//           background: rgba(0, 0, 0, 0.7);
//           color: white;
//         }

//         .github-btn:hover {
//           background: rgba(0, 0, 0, 0.9);
//           transform: translateY(-2px);
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
//         }

//         .live-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
//         }

//         .icon {
//           position: absolute;
//           bottom: -0.375rem;
//           right: -0.375rem;
//           width: 6rem;
//           height: 6rem;
//           background: var(--clr);
//           border-top-left-radius: 50%;
//           z-index: 20;
//         }

//         .icon::before {
//           position: absolute;
//           content: "";
//           bottom: 0.375rem;
//           left: -1.25rem;
//           background: transparent;
//           width: 1.25rem;
//           height: 1.25rem;
//           border-bottom-right-radius: 1.25rem;
//           box-shadow: 0.313rem 0.313rem 0 0.313rem #fff;
//           z-index: 10;
//         }

//         .icon::after {
//           position: absolute;
//           content: "";
//           top: -1.25rem;
//           right: 0.375rem;
//           background: transparent;
//           width: 1.25rem;
//           height: 1.25rem;
//           border-bottom-right-radius: 1.25rem;
//           box-shadow: 0.313rem 0.313rem 0 0.313rem var(--clr);
//           z-index: 10;
//         }

//         .iconBox {
//           position: absolute;
//           inset: 0.625rem;
//           background: #282828;
//           border-radius: 50%;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           transition: 0.3s;
//           text-decoration: none;
//           color: white;
//         }

//         .iconBox svg {
//           width: 1.5rem;
//           height: 1.5rem;
//         }

//         .content {
//           padding: 0.938rem 0.625rem;
//         }

//         .tag {
//           font-size: 0.8rem;
//         }

//         @media (max-width: 768px) {
//           .card-inner {
//             height: 16rem;
//           }

//           .icon {
//             width: 5rem;
//             height: 5rem;
//           }

//           .links-container {
//             top: 0.75rem;
//             left: 0.75rem;
//             gap: 0.5rem;
//           }

//           .link-btn {
//             padding: 0.4rem 0.8rem;
//             font-size: 0.75rem;
//             min-width: 80px;
//           }
//         }

//         @media (max-width: 480px) {
//           .links-container {
//             flex-direction: column;
//             gap: 0.4rem;
//           }

//           .link-btn {
//             min-width: 70px;
//             padding: 0.35rem 0.7rem;
//             font-size: 0.7rem;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default TrustedCompanies;
// //

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const TrustedCompanies = () => {
  const cardsRef = useRef([]);

  const companies = [
    {
      id: 1,
      name: "Face Detection Drone",
      description:
        "An autonomous UAV system equipped with real-time facial recognition capabilities for security and surveillance applications",
      tags: [
        { name: "UAV", color: "#d3b19a", textColor: "#5c4033" },
        { name: "Autonomous", color: "#70b3b1", textColor: "#2a4a49" },
        { name: "Assembely", color: "#d05fa2", textColor: "#6a2c4e" },
      ],
      image: "https://iotsolvez.vercel.app/work/Face.webp",
      iconColor: "#000",
      githubLink: "https://github.com/yourusername/project1",
    },
    {
      id: 2,
      name: "Personal AI Companion",
      description:
        "An intelligent virtual assistant that learns user preferences and provides personalized recommendations and daily support",
      tags: [
        { name: "ML", color: "#d3b19a", textColor: "#5c4033" },
        { name: "NLP", color: "#d05fa2", textColor: "#6a2c4e" },
        { name: "Personalization", color: "#70b3b1", textColor: "#2a4a49" },
      ],
      image: "https://iotsolvez.vercel.app/work/ai.jpg",
      iconColor: "#fc441b",
      githubLink: "https://github.com/yourusername/project2",
    },
    {
      id: 3,
      name: "Smart Polyhouse Sys",
      description:
        "IoT-based Smart Polyhouse with climate control and plant monitoring at Dayalbagh Botany Dept.",
      tags: [
        { name: "IoT", color: "#d3b19a", textColor: "#5c4033"  },
        { name: "Automation", color: "#d05fa2", textColor: "#6a2c4e" },
        { name: "ESP32", color: "#70b3b1", textColor: "#2a4a49" },
      ],
      image: "https://webfiles.amrita.edu/2025/01/solar-drying-agricultural-food-products-amrita-project-featured-image-phase4.jpg",
      iconColor: "#000",
      githubLink: "https://github.com/yourusername/smart-polyhouse",
    },
  ];

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power3.out",
          }
        );
      }
    });
  }, []);

  // Custom 45 degree arrow SVG
  const ArrowIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 17L17 7M17 7H9M17 7V15"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  // GitHub Icon
  const GithubIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path
        d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <section id="Projects" className="py-5">
      <div className="max-w-[76.5rem] w-[90%] mx-auto text-[#111]">
        {/* Header */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-[2.6rem] font-semibold tracking-wide capitalize leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Let's Have a Look at
          <br />
          my <span className="text-[#fc441b]">Projects</span>
        </motion.h2>

        {/* Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map((company, index) => (
            <motion.div
              key={company.id}
              className="card group"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              {/* Card Inner with Image */}
              <div className="card-inner" style={{ "--clr": "#fff" }}>
                <div className="box">
                  {/* Image Container */}
                  <div className="imgBox">
                    <img
                      src={company.image}
                      alt={`${company.name} project preview`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Icon Section - Fixed hover effect */}
                  <div className="icon">
                    <a
                      href={company.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${company.name} on GitHub`}
                      className="iconBox"
                      style={{ backgroundColor: company.iconColor }}
                    >
                      {/* Icon content with individual hover */}
                      <div className="icon-content">
                        <span className="arrow-icon">
                          <ArrowIcon />
                        </span>
                        <span className="github-icon">
                          <GithubIcon />
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="content bg-[#d0c9bb] rounded-3xl">
                <h3 className="text-3xl font-semibold capitalize">
                  {company.name}
                </h3>
                <p className="mt-2 mb-3 text-gray-600">{company.description}</p>
                <div className="flex items-center flex-wrap gap-2.5">
                  {company.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="tag uppercase font-bold text-xs px-2.5 py-1.5 rounded-3xl"
                      style={{
                        backgroundColor: tag.color,
                        color: tag.textColor,
                      }}
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .card-inner {
          position: relative;
          width: 100%;
          height: 18.75rem;
          background: var(--clr);
          border-radius: 1.25rem;
          border-bottom-right-radius: 0;
          overflow: hidden;
        }

        .box {
          width: 100%;
          height: 100%;
          background: #fff;
          border-radius: 1.5rem;
          overflow: hidden;
          position: relative;
        }

        .imgBox {
          position: absolute;
          inset: 0;
        }

        .icon {
          position: absolute;
          bottom: -0.375rem;
          right: -0.375rem;
          width: 6rem;
          height: 6rem;
          background: var(--clr);
          border-top-left-radius: 50%;
          z-index: 20;
        }

        .icon::before {
          position: absolute;
          content: "";
          bottom: 0.375rem;
          left: -1.25rem;
          background: transparent;
          width: 1.25rem;
          height: 1.25rem;
          border-bottom-right-radius: 1.25rem;
          box-shadow: 0.313rem 0.313rem 0 0.313rem #fff;
          z-index: 10;
        }

        .icon::after {
          position: absolute;
          content: "";
          top: -1.25rem;
          right: 0.375rem;
          background: transparent;
          width: 1.25rem;
          height: 1.25rem;
          border-bottom-right-radius: 1.25rem;
          box-shadow: 0.313rem 0.313rem 0 0.313rem var(--clr);
          z-index: 10;
        }

        .iconBox {
          position: absolute;
          inset: 0.625rem;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          color: white;
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .icon-content {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: all 0.3s ease;
        }

        .icon-content:hover {
          background: white;
          color: #000;
          border-radius: 50%;
          transform: scale(1.1);
        }

        .github-icon {
          display: none;
        }

        .icon-content:hover .arrow-icon {
          display: none;
        }

        .icon-content:hover .github-icon {
          display: block;
        }

        .iconBox svg {
          width: 1.5rem;
          height: 1.5rem;
        }

        .content {
          padding: 0.938rem 0.625rem;
        }

        .tag {
          font-size: 0.8rem;
        }

        @media (max-width: 768px) {
          .card-inner {
            height: 16rem;
          }

          .icon {
            width: 5rem;
            height: 5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default TrustedCompanies;
