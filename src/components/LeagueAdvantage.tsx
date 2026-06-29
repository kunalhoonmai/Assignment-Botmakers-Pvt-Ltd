// //Desktop View

// import React from "react";
// import { Icon } from "@iconify/react";

// // --- Features Data ---
// const features = [
//   {
//     icon: "mdi:medal-outline",
//     iconColor: "#ef4444",
//     title: "NATIONAL RECOGNITION",
//     desc: '"Benchmark your skills on India\'s\n official robotics leaderboard."',
//   },
//   {
//     icon: "mdi:gavel",
//     iconColor: "#ef4444",
//     title: "FAIR JUDGING",
//     desc: '"Compete with confidence under \nstandardized, expert-led evaluation."',
//   },
//   {
//     icon: "mdi:briefcase-outline",
//     iconColor: "#ef4444",
//     title: "CAREER OPS",
//     desc: '"Bridge the gap between arena\n victories and top-tier tech placements."',
//   },
//   {
//     icon: "mdi:lightning-bolt",
//     iconColor: "#ef4444",
//     title: "HIGH - ENERGY ECO",
//     desc: '"Join a nationwide community of elite \ninnovators and robotics athletes."',
//   },
// ];

// // --- Leaderboard Players ---
// const players = [
//   { rank: "02", name: "Player Name", score: 22000 },
//   { rank: "03", name: "Player Name", score: 20930 },
//   { rank: "04", name: "Player Name", score: 19500 },
//   { rank: "05", name: "Player Name", score: 15050 },
//   { rank: "06", name: "Player Name", score: 13855 },
//   { rank: "07", name: "Player Name", score: 10954 },
//   { rank: "08", name: "Player Name", score: 9057 },
// ];

// // --- Leaderboard Component ---
// const Leaderboard: React.FC = () => (
//   <div
//     className="rounded-2xl overflow-hidden border border-[#2a3a5a] flex flex-col w-full max-w-xs"
//     style={{
//       background: "linear-gradient(160deg, #0a0a1a 60%, #0d1a3a 100%)",
//       boxShadow: "0 0 40px rgba(30,60,180,0.3)",
//     }}
//   >
//     {/* Header */}
//     <div className="text-center py-4 border-b border-[#1a2a4a]">
//       <p
//         className="text-white font-bold tracking-widest text-sm uppercase"
//         style={{ fontFamily: "'Orbitron', sans-serif" }}
//       >
//         LEADERBOARD
//       </p>
//     </div>

//     {/* Top Player */}
//     <div className="flex flex-col items-center py-6 border-b border-[#1a2a4a]">
//       {/* Avatar */}
//       <div className="w-16 h-16 rounded-full bg-yellow-500/20 border-2 border-yellow-400 flex items-center justify-center mb-2">
//         <Icon icon="mdi:account" width={36} height={36} color="#FFB800" />
//       </div>
//       <p className="text-gray-400 text-xs mb-1">#01 · Player Name</p>
//       <p
//         className="text-white font-extrabold text-3xl"
//         style={{ fontFamily: "'Orbitron', sans-serif" }}
//       >
//         508754
//       </p>
//     </div>

//     {/* Rankings List */}
//     <div className="flex flex-col divide-y divide-[#1a2a4a]">
//       {players.map((p, i) => (
//         <div key={i} className="flex items-center justify-between px-4 py-2.5">
//           <div className="flex items-center gap-3">
//             <span className="text-gray-500 text-xs w-5">{p.rank}</span>
//             {/* Avatar */}
//             <div className="w-7 h-7 rounded-full bg-[#1a2a4a] flex items-center justify-center">
//               <Icon icon="mdi:account" width={16} height={16} color="#888" />
//             </div>
//             <span className="text-gray-300 text-xs">{p.name}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="text-white text-xs font-bold">{p.score.toLocaleString()}</span>
//             {/* Shield icon */}
//             <div className="w-5 h-5 rounded-sm bg-pink-500/20 flex items-center justify-center">
//               <Icon icon="mdi:shield-outline" width={12} height={12} color="#f472b6" />
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// // --- Main Section ---
// const LeagueAdvantage: React.FC = () => {
//   return (
//     <section className="w-full bg-[#0d0d0d] py-28 px-28">
//       <div className="flex gap-16 items-start max-w-6xl">

//         {/* Left — Text Content */}
//         <div className="flex-1">
//           {/* Header */}
//           <p
//             className="text-red-500 font-bold uppercase text-lg tracking-wide mb-1"
//             style={{ fontFamily: "'Orbitron', sans-serif" }}
//           >
//             WHY REGISTER ?
//           </p>
//           <h2
//             className="text-white font-extrabold uppercase text-3xl md:text-4xl tracking-wide mb-10"
//             style={{ fontFamily: "'Orbitron', sans-serif" }}
//           >
//             THE LEAGUE ADVANTAGE
//           </h2>

//           {/* Features List */}
//           <div className="flex flex-col gap-8">
//             {features.map((f, i) => (
//               <div key={i} className="flex items-start gap-5">
//                 {/* Icon */}
//                 <div className="shrink-0 w-15 h-15 flex items-center justify-center">
//                   <Icon icon={f.icon} width={40} height={40} color={f.iconColor} />
//                 </div>
//                 {/* Text */}
//                 <div className="ml-4">
//                   <h3 className="text-white font-bold uppercase text-2xl tracking-wide mb-1">
//                     {f.title}
//                   </h3>
//                   <p className="text-gray-400 text-lg leading-relaxed whitespace-pre-line">{f.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right — Leaderboard */}
//         <div className="shrink-0 w-72">
//           <Leaderboard />
//         </div>

//       </div>
//     </section>
//   );
// };

// export default LeagueAdvantage;

//Responsive View

import React from "react";
import { Icon } from "@iconify/react";

// ---------------- Features ----------------

const features = [
  {
    icon: "mdi:medal-outline",
    iconColor: "#ef4444",
    title: "NATIONAL RECOGNITION",
    desc: `"Benchmark your skills on India's\nofficial robotics leaderboard."`,
  },
  {
    icon: "mdi:gavel",
    iconColor: "#ef4444",
    title: "FAIR JUDGING",
    desc: `"Compete with confidence under\nstandardized, expert-led evaluation."`,
  },
  {
    icon: "mdi:briefcase-outline",
    iconColor: "#ef4444",
    title: "CAREER OPS",
    desc: `"Bridge the gap between arena\nvictories and top-tier tech placements."`,
  },
  {
    icon: "mdi:lightning-bolt",
    iconColor: "#ef4444",
    title: "HIGH-ENERGY ECO",
    desc: `"Join a nationwide community of elite\ninnovators and robotics athletes."`,
  },
];

// ---------------- Leaderboard Data ----------------

const players = [
  { rank: "02", name: "Player Name", score: 22000 },
  { rank: "03", name: "Player Name", score: 20930 },
  { rank: "04", name: "Player Name", score: 19500 },
  { rank: "05", name: "Player Name", score: 15050 },
  { rank: "06", name: "Player Name", score: 13855 },
  { rank: "07", name: "Player Name", score: 10954 },
  { rank: "08", name: "Player Name", score: 9057 },
];

// ---------------- Leaderboard ----------------

const Leaderboard: React.FC = () => (
  <div
    className="w-full max-w-sm rounded-2xl overflow-hidden border border-[#2a3a5a]"
    style={{
      background:
        "linear-gradient(160deg, #0a0a1a 60%, #0d1a3a 100%)",
      boxShadow: "0 0 40px rgba(30,60,180,0.3)",
    }}
  >
    {/* Header */}

    <div className="py-4 border-b border-[#1a2a4a] text-center">

      <p
        className="text-white uppercase tracking-widest font-bold text-sm"
        style={{
          fontFamily: "'Orbitron', sans-serif",
        }}
      >
        LEADERBOARD
      </p>

    </div>

    {/* Top Player */}

    <div className="flex flex-col items-center py-6 border-b border-[#1a2a4a]">

      <div className="w-16 h-16 rounded-full bg-yellow-500/20 border-2 border-yellow-400 flex items-center justify-center mb-3">

        <Icon
          icon="mdi:account"
          width={36}
          height={36}
          color="#FFB800"
        />

      </div>

      <p className="text-gray-400 text-xs mb-1">
        #01 · Player Name
      </p>

      <p
        className="text-white font-extrabold text-3xl"
        style={{
          fontFamily: "'Orbitron', sans-serif",
        }}
      >
        508754
      </p>

    </div>

    {/* Rankings */}

    <div className="divide-y divide-[#1a2a4a]">

      {players.map((player, index) => (

        <div
          key={index}
          className="flex items-center justify-between px-4 py-3"
        >

          <div className="flex items-center gap-3">

            <span className="text-gray-500 text-xs w-5">
              {player.rank}
            </span>

            <div className="w-7 h-7 rounded-full bg-[#1a2a4a] flex items-center justify-center">

              <Icon
                icon="mdi:account"
                width={16}
                height={16}
                color="#888"
              />

            </div>

            <span className="text-gray-300 text-xs">
              {player.name}
            </span>

          </div>

          <div className="flex items-center gap-2">

            <span className="text-white text-xs font-bold">
              {player.score.toLocaleString()}
            </span>

            <div className="w-5 h-5 rounded-sm bg-pink-500/20 flex items-center justify-center">

              <Icon
                icon="mdi:shield-outline"
                width={12}
                height={12}
                color="#f472b6"
              />

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>
);

// ---------------- Main Section ----------------

const LeagueAdvantage: React.FC = () => {
  return (
    <section className="w-full bg-[#0d0d0d] py-16 md:py-20 lg:py-24 px-5 sm:px-8 lg:px-16">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center lg:items-start">

        {/* Left */}

        <div className="flex-1 w-full">

          <p
            className="text-red-500 uppercase font-bold tracking-widest text-lg text-center lg:text-left mb-2"
            style={{
              fontFamily: "'Orbitron', sans-serif",
            }}
          >
            WHY REGISTER?
          </p>

          <h2
            className="text-white font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-center lg:text-left mb-10"
            style={{
              fontFamily: "'Orbitron', sans-serif",
            }}
          >
            THE LEAGUE ADVANTAGE
          </h2>

          {/* Features */}

          <div className="space-y-8">

            {features.map((feature, index) => (

              <div
                key={index}
                className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left"
              >

                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center">

                  <Icon
                    icon={feature.icon}
                    width={40}
                    height={40}
                    color={feature.iconColor}
                  />

                </div>

                <div>

                  <h3 className="text-white uppercase font-bold text-xl lg:text-2xl mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 whitespace-pre-line leading-relaxed text-base lg:text-lg">
                    {feature.desc}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Right */}

        <div className="w-full sm:w-[360px] lg:w-[320px] flex justify-center">

          <Leaderboard />

        </div>

      </div>

    </section>
  );
};

export default LeagueAdvantage;