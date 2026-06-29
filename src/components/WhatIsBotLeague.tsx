// //Desktop View

// import React from "react";
// import { Icon } from "@iconify/react";

// // --- Features Data ---
// const features = [
//   {
//     number: "1.",
//     title: "STRUCTURED EVENTS",
//     desc: '"From one-off events to a year-\nround competitive season."',
//   },
//   {
//     number: "2.",
//     title: "DIGITAL IDENTITY",
//     desc: '"Your professional robotics\n legacy, tracked and verified."',
//   },
//   {
//     number: "3.",
//     title: "NATIONAL RANKING",
//     desc: '"Benchmark your skills against\n the best engineers in India."',
//   },
//   {
//     number: "4.",
//     title: "CAREER PATHWAY",
//     desc: '"Turning arena victories into real-\nworld industry opportunities."',
//   },
// ];

// // --- Categories Data ---
// const categories = [
//   {
//     icon: "mdi:alpha-m-circle-outline",
//     iconColor: "#FFB800",
//     title: "MINI\nMAKERS",
//     desc: "Where Creativity Meets\n Logic.",
//     border: "border-white",
//   },
//   {
//     icon: "icons8:idea",
//     iconColor: "#FFB800",
//     title: "JUNIOR\nINNOVATORS",
//     desc: "Engineering & Strategy \nFundamentals.",
//     border: "border-white",
//   },
//   {
//     icon: "material-symbols:engineering",
//     iconColor: "#FFB800",
//     title: "YOUNG\nENGINEERS",
//     desc: "Advanced Wireless &\n Autonomous Control.",
//     border: "border-white",
//   },
//   {
//     icon: "hugeicons:bitcoin-mind",
//     iconColor: "#FFB800",
//     title: "ROBO\nMINDS",
//     desc: "Elite Professional \nSports & Robotics.",
//     border: "border-white",
//   },
// ];

// // --- Category Card ---
// const CategoryCard: React.FC<{
//   icon: string;
//   iconColor: string;
//   title: string;
//   desc: string;
//   border: string;
// }> = ({ icon, iconColor, title, desc, border }) => (
//   <div className={`bg-[#1a1a1a] border ${border} rounded-lg p-5 flex flex-col gap-3 flex-1 group cursor-pointer transition-all duration-300 hover:border-yellow-500 hover:bg-yellow-500/10`}>
//     <Icon icon={icon} width={66} height={66} color={iconColor} className="group-hover:text-yellow-400" />
//     <h3
//       className="text-white font-extrabold uppercase text-xl leading-tight whitespace-pre-line group-hover:text-yellow-400 transition-colors duration-300"
//       style={{ fontFamily: "'Orbitron', sans-serif" }}
//     >
//       {title}
//     </h3>
//     <p className="text-gray-400 text-s leading-relaxed whitespace-pre-line mb-6 mt-[-12]">{desc}</p>
//     <button className="flex items-center gap-1 text-red-500 text-xs font-bold uppercase tracking-widest mt-auto hover:text-white transition-colors">
//       LEARN MORE <span className="text-base">→</span>
//     </button>
//   </div>
// );

// // --- Main Section ---
// const WhatIsBotLeague: React.FC = () => {
//   return (
//     <section className="w-full bg-[#111111] py-18 px-22 mt-[-14] px-10">

//       {/* ── WHAT IS BOTLEAGUE ── */}
//       <h2
//         className="text-white font-extrabold uppercase text-3xl md:text-4xl mb-10 ml-12 tracking-wide"
//         style={{ fontFamily: "'Orbitron', sans-serif" }}
//       >
//         WHAT IS BOTLEAGUE?
//       </h2>

//       {/* Features Grid + Image */}
//       <div className="flex gap-4 mb-20">

//         {/* 2x2 Features Grid */}
//         <div className="grid grid-cols-2 gap-y-10 flex-1 ml-6">
//           {features.map((f, i) => (
//             <div key={i}>
//               <p className="text-red-500 text-2xl mb-1">{f.number}</p>
//               <h3 className="text-white font-bold uppercase text-lg mb-1 tracking-wide">
//                 {f.title}
//               </h3>
//               <p className="text-gray-400 text-m leading-relaxed whitespace-pre-line">{f.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* Right side illustration */}
//         <div className="flex items-center justify-center w-66 mr-8 shrink-0">
//           <img
//             src="/botleague.png"
//             alt="Bot-League"
//           />
//         </div>
//       </div>

//       {/* ── CATEGORIES ── */}
//       <h2
//         className="text-white font-extrabold uppercase text-3xl md:text-4xl mb-14 tracking-wide"
//         style={{ fontFamily: "'Orbitron', sans-serif" }}
//       >
//         CATEGORIES
//       </h2>

//       {/* Category Cards */}
//       <div className="flex gap-4">
//         {categories.map((c, i) => (
//           <CategoryCard key={i} {...c} />
//         ))}
//       </div>

//     </section>
//   );
// };

// export default WhatIsBotLeague;


//Responsive View

import React from "react";
import { Icon } from "@iconify/react";

// ---------------- Features ----------------

const features = [
  {
    number: "1.",
    title: "STRUCTURED EVENTS",
    desc: '"From one-off events to a year-\nround competitive season."',
  },
  {
    number: "2.",
    title: "DIGITAL IDENTITY",
    desc: '"Your professional robotics\nlegacy, tracked and verified."',
  },
  {
    number: "3.",
    title: "NATIONAL RANKING",
    desc: '"Benchmark your skills against\nthe best engineers in India."',
  },
  {
    number: "4.",
    title: "CAREER PATHWAY",
    desc: '"Turning arena victories into real-\nworld industry opportunities."',
  },
];

// ---------------- Categories ----------------

const categories = [
  {
    icon: "mdi:alpha-m-circle-outline",
    iconColor: "#FFB800",
    title: "MINI\nMAKERS",
    desc: "Where Creativity Meets\nLogic.",
    border: "border-white",
  },
  {
    icon: "icons8:idea",
    iconColor: "#FFB800",
    title: "JUNIOR\nINNOVATORS",
    desc: "Engineering & Strategy\nFundamentals.",
    border: "border-white",
  },
  {
    icon: "material-symbols:engineering",
    iconColor: "#FFB800",
    title: "YOUNG\nENGINEERS",
    desc: "Advanced Wireless &\nAutonomous Control.",
    border: "border-white",
  },
  {
    icon: "hugeicons:bitcoin-mind",
    iconColor: "#FFB800",
    title: "ROBO\nMINDS",
    desc: "Elite Professional\nSports & Robotics.",
    border: "border-white",
  },
];

// ---------------- Category Card ----------------

interface CategoryCardProps {
  icon: string;
  iconColor: string;
  title: string;
  desc: string;
  border: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  icon,
  iconColor,
  title,
  desc,
  border,
}) => (
  <div
    className={`bg-[#1a1a1a] border ${border} rounded-lg p-5 flex flex-col gap-4
    transition-all duration-300 hover:border-yellow-500 hover:bg-yellow-500/10
    group cursor-pointer h-full`}
  >
    <Icon
      icon={icon}
      width={60}
      height={60}
      color={iconColor}
      className="group-hover:text-yellow-400"
    />

    <h3
      className="text-white font-extrabold uppercase text-xl leading-tight whitespace-pre-line group-hover:text-yellow-400 transition-colors"
      style={{ fontFamily: "'Orbitron', sans-serif" }}
    >
      {title}
    </h3>

    <p className="text-gray-400 leading-relaxed whitespace-pre-line text-sm sm:text-base">
      {desc}
    </p>

    <button className="mt-auto flex items-center gap-2 text-red-500 hover:text-white text-xs font-bold uppercase tracking-widest transition">
      LEARN MORE
      <span className="text-base">→</span>
    </button>
  </div>
);

// ---------------- Main Section ----------------

const WhatIsBotLeague: React.FC = () => {
  return (
    <section className="w-full bg-[#111111] py-16 md:py-20 lg:py-24 px-5 sm:px-8 lg:px-16">

      {/* ---------------- WHAT IS BOTLEAGUE ---------------- */}

      <h2
        className="text-white font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl mb-10 text-center lg:text-left"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        WHAT IS BOTLEAGUE?
      </h2>

      {/* Features + Image */}

      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14 mb-20">

        {/* Features */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 flex-1 w-full">

          {features.map((feature, index) => (
            <div key={index}>
              <p className="text-red-500 text-2xl mb-2">
                {feature.number}
              </p>

              <h3 className="text-white font-bold uppercase text-lg mb-2 tracking-wide">
                {feature.title}
              </h3>

              <p className="text-gray-400 whitespace-pre-line leading-relaxed text-sm sm:text-base">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Illustration */}

        <div className="flex justify-center items-center w-full lg:w-auto shrink-0">

          <img
            src="/botleague.png"
            alt="Bot League"
            className="w-64 sm:w-80 md:w-96 lg:w-[420px] h-auto object-contain"
          />

        </div>

      </div>

      {/* ---------------- CATEGORIES ---------------- */}

      <h2
        className="text-white font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl mb-10 text-center lg:text-left"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        CATEGORIES
      </h2>

      {/* Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {categories.map((category, index) => (
          <CategoryCard
            key={index}
            {...category}
          />
        ))}

      </div>

    </section>
  );
};

export default WhatIsBotLeague;