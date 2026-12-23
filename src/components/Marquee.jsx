import React from "react";

const Marquee = () => {
  const items = [
    "IoT Innovation",
    "Embedded Systems",
    "Autonomous Drones & Robotics",
    "IoT Innovation",
    "Embedded Systems",
    "Autonomous Drones & Robotics",
  ];

  return (
    <div className="w-full bg-orange-500 py-5 overflow-hidden ">
      {/* Slight rotation for angled motion */}
      <div className="bg-white py-5 overflow-hidden rotate-[-3deg] select-none">
        <div className="relative flex">
          {/* Duplicate marquee contents for seamless looping */}
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, copyIndex) => (
              <div key={copyIndex} className="flex items-center space-x-8 mr-8">
                {items.map((text, i) => (
                  <React.Fragment key={i}>
                    <span className="text-black text-xl font-bold tracking-wide">
                      {text}
                    </span>
                    {/* Dot Separator */}
                    <div className="w-4 h-4 bg-orange-500 rounded-full" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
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
          display: flex;
          animation: marquee 25s linear infinite;
          width: max-content;
        }
        .animate-marquee:hover {
          cursor: default;
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
//

// import React from "react";

// const Marquee = () => {
//   const items = [
//     "IoT Innovation",
//     "Embedded Systems",
//     "Autonomous Drones & Robotics",
//     "IoT Innovation",
//     "Embedded Systems",
//     "Autonomous Drones & Robotics",
//   ];

//   return (
//     <div className="w-full py-10 overflow-hidden">
//       {/* Slight rotation for angled motion */}
//       <div className="bg-black py-5 overflow-hidden rotate-[-3deg]">
//         <div className="relative flex">
//           {/* Duplicate marquee contents for seamless looping */}
//           <div className="flex animate-marquee whitespace-nowrap">
//             {[...Array(2)].map((_, copyIndex) => (
//               <div key={copyIndex} className="flex items-center space-x-8 mr-8">
//                 {items.map((text, i) => (
//                   <React.Fragment key={i}>
//                     <span className="text-white text-xl font-bold tracking-wide">
//                       {text}
//                     </span>
//                     {/* Dot Separator */}
//                     <div className="w-4 h-4 bg-orange-500 rounded-full" />
//                   </React.Fragment>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes marquee {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }
//         .animate-marquee {
//           display: flex;
//           animation: marquee 25s linear infinite;
//           width: max-content;
//         }
//         .animate-marquee:hover {
//           cursor: default;
//           animation-play-state: paused;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Marquee;
