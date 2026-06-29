// //Dektop View

// import React from "react";

// // --- Icons ---
// import { FaTools } from "react-icons/fa";
// import { Icon } from "@iconify/react";

// // --- Step Data ---
// const steps = [
//   { step: "STEP 1", label: "BUILD YOUR\nTEAM", icon: <FaTools className="w-14 h-14 text-white" size={40} /> },
//   { step: "STEP 2", label: "COMPETE ACROSS\nINDIA", icon: <Icon icon="game-icons:indian-palace" className="w-14 h-14 text-white" width={40} height={40} /> },
//   { step: "STEP 3", label: "EARN NATIONAL\nRANKING & VALUE", icon: <Icon icon="solar:ranking-linear" className="w-14 h-14 text-white" width={40} height={40} /> },
//   { step: "STEP 4", label: "JOIN THE\nLEAGUE", icon: <Icon icon="boxicons:community" className="w-14 h-14 text-white" width={40} height={40} /> },
// ];

// // --- Step Circle ---
// const StepCircle: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
//   <div className="relative flex items-center justify-center">
//     {/* Outer dark ring */}
//     <div className="w-34 h-34 rounded-full bg-[#2a2a2a] flex items-center justify-center">
//       {/* Blue glowing inner ring */}
//       <div
//         className="w-28 h-28 rounded-full flex items-center justify-center bg-[#1a1a2e]"
//         style={{
//           border: "3px solid blue",
//         }}
//       >
//         {icon}
//       </div>
//     </div>
//   </div>
// );

// // --- Main Section ---
// const UserJourney: React.FC = () => {
//   return (
//     <section className="w-full bg-black py-16 px-8 mt-[-15] rounded-2xl">
//       {/* Header */}
//       <div className="text-center mb-14">
//         <p className="text-red-500 uppercase text-2xl tracking-widest mb-2">
//           USER JOURNEY
//         </p>
//         <h2
//           className="text-white font-bold uppercase text-4xl md:text-5xl tracking-wide mb-3"
//           style={{ fontFamily: "'Orbitron', sans-serif" }}
//         >
//           YOUR PATH TO THE LEAGUE
//         </h2>
//         <p className="text-gray-500 font-bold text-xl">Lorem Ipsum Lorem Ipsum Lorem Ipsum</p>
//       </div>

//       {/* Steps Row */}
//       <div className="relative flex items-start justify-center max-w-4xl mx-auto">

//         {/* Blue line — behind circles */}
//         <div
//           className="absolute left-0 right-0 z-0"
//           style={{
//             top: "56px",
//             height: "4px",
//             background: "blue",
//           }}
//         />

//         {/* Steps */}
//         <div className="relative z-10 flex items-start justify-between w-full">
//           {steps.map((s, i) => (
//             <div key={i} className="flex flex-col items-center flex-1 min-w-[130px] mr-32">
//               <StepCircle icon={s.icon} />
//               <div className="w-px h-10 border-2 border-white mb-3" />
//               <p className="text-red-500 text-m tracking-widest mb-2">{s.step}</p>
//               <p className="text-white text-m uppercase text-center leading-snug max-w-[140px]">
//                 {s.label.replace(/\n/g, " ")}
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default UserJourney;


//Responsive View 

import React from "react";
import { FaTools } from "react-icons/fa";
import { Icon } from "@iconify/react";

// ---------------- Step Data ----------------

const steps = [
  {
    step: "STEP 1",
    label: "BUILD YOUR\nTEAM",
    icon: <FaTools className="w-10 h-10 sm:w-12 sm:h-12 text-white" />,
  },
  {
    step: "STEP 2",
    label: "COMPETE ACROSS\nINDIA",
    icon: (
      <Icon
        icon="game-icons:indian-palace"
        className="text-white"
        width={44}
        height={44}
      />
    ),
  },
  {
    step: "STEP 3",
    label: "EARN NATIONAL\nRANKING & VALUE",
    icon: (
      <Icon
        icon="solar:ranking-linear"
        className="text-white"
        width={44}
        height={44}
      />
    ),
  },
  {
    step: "STEP 4",
    label: "JOIN THE\nLEAGUE",
    icon: (
      <Icon
        icon="boxicons:community"
        className="text-white"
        width={44}
        height={44}
      />
    ),
  },
];

// ---------------- Step Circle ----------------

const StepCircle: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <div className="relative flex items-center justify-center">
    <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-[#2a2a2a] flex items-center justify-center">
      <div
        className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-[#1a1a2e] flex items-center justify-center"
        style={{
          border: "3px solid blue",
        }}
      >
        {icon}
      </div>
    </div>
  </div>
);

// ---------------- Main Section ----------------

const UserJourney: React.FC = () => {
  return (
    <section className="w-full bg-black py-16 md:py-20 px-5 sm:px-8 lg:px-12 rounded-2xl">

      {/* Header */}

      <div className="text-center mb-14">

        <p className="text-red-500 uppercase tracking-widest text-lg sm:text-xl lg:text-2xl mb-3">
          USER JOURNEY
        </p>

        <h2
          className="text-white font-bold uppercase text-3xl sm:text-4xl lg:text-5xl mb-4"
          style={{
            fontFamily: "'Orbitron', sans-serif",
          }}
        >
          YOUR PATH TO THE LEAGUE
        </h2>

        <p className="text-gray-500 text-base sm:text-lg lg:text-xl font-semibold">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>

      </div>

      {/* Desktop Layout */}

      <div className="hidden lg:block relative max-w-7xl mx-auto">

        {/* Blue Line */}

        <div
          className="absolute left-0 right-0"
          style={{
            top: "64px",
            height: "4px",
            background: "blue",
            zIndex: 0,
          }}
        />

        <div className="relative z-10 grid grid-cols-4 gap-8">

          {steps.map((step, index) => (

            <div
              key={index}
              className="flex flex-col items-center"
            >
              <StepCircle icon={step.icon} />

              <div className="w-px h-10 border-l-2 border-white mt-2 mb-3" />

              <p className="text-red-500 uppercase tracking-widest text-sm mb-2">
                {step.step}
              </p>

              <p className="text-white uppercase text-center leading-relaxed whitespace-pre-line font-medium">
                {step.label}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Mobile & Tablet Layout */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:hidden max-w-3xl mx-auto">

        {steps.map((step, index) => (

          <div
            key={index}
            className="flex flex-col items-center text-center"
          >

            <StepCircle icon={step.icon} />

            <div className="w-px h-8 border-l-2 border-white mt-3 mb-3" />

            <p className="text-red-500 uppercase tracking-widest text-sm mb-2">
              {step.step}
            </p>

            <p className="text-white uppercase whitespace-pre-line leading-relaxed font-medium">
              {step.label}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default UserJourney;